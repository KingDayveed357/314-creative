/**
 * 314 Creative: founding partner applications and project enquiries.
 * Receives both website forms, stores each in its own tab of this spreadsheet,
 * emails the team, and emails the sender a confirmation if they gave an address.
 * Requests with kind "enquiry" go to the Enquiries tab, kind "collective" to the Collective tab;
 * everything else is a founding partner application.
 * Setup: see SETUP.md in the same folder.
 */

// ---- Settings: change these ----
const TEAM_EMAILS = 'founder1@example.com, founder2@example.com, founder3@example.com';
const DECISION_DATE = '';          // e.g. 'Friday 30 January'; leave empty to say "once selection is complete"
const STUDIO_WHATSAPP = '';        // shown in the applicant's confirmation email, e.g. '+234 803 000 0000'
const SHEET_NAME = 'Applications';
const ENQUIRY_SHEET = 'Enquiries';
const COLLECTIVE_SHEET = 'Collective';
const REPLY_WORKING_DAYS = 2;     // must match replyWorkingDays in src/config/site.ts
// ---------------------------------

const ENQUIRY_HEADERS = ['Received', 'Reference', 'Status', 'Name', 'Business', 'Contact', 'Situation', 'Needs',
  'Launch', 'Budget', 'About the business', 'Consent', 'Owner', 'Notes', 'Replied on'];
const ENQUIRY_STATUSES = ['New', 'Replied', 'Call booked', 'Recommendation sent', 'Won', 'Not a fit', 'No response'];
const COLLECTIVE_HEADERS = ['Received', 'Reference', 'Status', 'Name', 'Discipline', 'Portfolio', 'Contact',
  'Hours a month', 'City', 'Consent', 'Reviewer', 'Notes', 'Replied on'];
const COLLECTIVE_STATUSES = ['New', 'Reviewing', 'Conversation booked', 'Joined', 'Not now', 'Withdrawn'];
const APPLICATION_STATUSES = ['New', 'Contacted', 'Visit booked', 'Shortlisted', 'Selected', 'Not selected', 'Withdrawn'];

const HEADERS = ['Received', 'Reference', 'Status', 'Business', 'Type', 'Name', 'WhatsApp',
  'Instagram or website', 'Email', 'Biggest challenge', 'Consent', 'Reviewer', 'Notes', 'Visit date', 'Decision sent'];

function doPost(e) {
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');

    if (data.kind === 'enquiry') return enquiry_(data);
    if (data.kind === 'collective') return collective_(data);

    // Spam: the hidden "website" field must stay empty.
    if (data.website) return reply_({ ok: true, ref: 'FP-0000' });

    const clean = {
      business: text_(data.business, 120),
      sector: text_(data.sector, 60),
      name: text_(data.name, 120),
      whatsapp: text_(data.whatsapp, 30),
      online: text_(data.online, 200),
      email: text_(data.email, 160),
      challenge: text_(data.challenge, 2000)
    };
    if (!clean.business || !clean.sector || !clean.name || !clean.challenge) return reply_({ ok: false, error: 'missing' });
    if (clean.whatsapp.replace(/\D/g, '').length < 10) return reply_({ ok: false, error: 'phone' });
    if (clean.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean.email)) clean.email = '';
    if (data.consent !== true) return reply_({ ok: false, error: 'consent' });

    // Rate limit: one application per WhatsApp number every 10 minutes.
    const cache = CacheService.getScriptCache();
    const key = 'wa_' + clean.whatsapp.replace(/\D/g, '');
    if (cache.get(key)) return reply_({ ok: false, error: 'duplicate' });

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    let ref;
    try {
      const sheet = sheet_(SHEET_NAME, HEADERS, APPLICATION_STATUSES);
      ref = 'FP-' + String(sheet.getLastRow()).padStart(4, '0');
      sheet.appendRow([new Date(), ref, 'New', clean.business, clean.sector, clean.name, clean.whatsapp.charAt(0) === "'" ? clean.whatsapp : "'" + clean.whatsapp,
        clean.online, clean.email, clean.challenge, 'Yes', '', '', '', '']);
    } finally {
      lock.releaseLock();
    }
    cache.put(key, '1', 600);

    notifyTeam_(ref, clean);
    if (clean.email) confirmApplicant_(ref, clean);

    return reply_({ ok: true, ref: ref });
  } catch (err) {
    console.error(err);
    return reply_({ ok: false, error: 'server' });
  }
}

// ---- Creative collective applications (the Collective page) ----

function collective_(data) {
  if (data.website) return reply_({ ok: true, ref: 'CO-0000' });

  const clean = {
    name: text_(data.name, 120),
    discipline: text_(data.discipline, 40),
    portfolio: text_(data.portfolio, 300),
    contact: text_(data.contact, 160),
    hours: text_(data.hours, 40),
    city: text_(data.city, 80)
  };
  if (!clean.name || !clean.discipline || !clean.portfolio || !clean.contact) return reply_({ ok: false, error: 'missing' });
  if (!/^https?:\/\/[^\s.]+\.[^\s]+$/i.test(clean.portfolio)) return reply_({ ok: false, error: 'portfolio' });
  if (data.consent !== true) return reply_({ ok: false, error: 'consent' });
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean.contact);
  if (!isEmail && clean.contact.replace(/\D/g, '').length < 10) return reply_({ ok: false, error: 'contact' });

  const cache = CacheService.getScriptCache();
  const key = 'co_' + (isEmail ? clean.contact.toLowerCase() : clean.contact.replace(/\D/g, ''));
  if (cache.get(key)) return reply_({ ok: false, error: 'duplicate' });

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  let ref;
  try {
    const sheet = sheet_(COLLECTIVE_SHEET, COLLECTIVE_HEADERS, COLLECTIVE_STATUSES);
    ref = 'CO-' + String(sheet.getLastRow()).padStart(4, '0');
    sheet.appendRow([new Date(), ref, 'New', clean.name, clean.discipline, clean.portfolio,
      isEmail ? clean.contact : "'" + clean.contact.replace(/^'/, ''), clean.hours, clean.city, 'Yes', '', '', '']);
  } finally {
    lock.releaseLock();
  }
  cache.put(key, '1', 600);

  MailApp.sendEmail({
    to: TEAM_EMAILS,
    subject: ref + ': ' + clean.discipline + ' application from ' + clean.name,
    name: '314 Creative collective',
    replyTo: isEmail ? clean.contact : undefined,
    body: [
      'New creative collective application ' + ref + '.',
      '',
      'Name: ' + clean.name,
      'Discipline: ' + clean.discipline,
      'Portfolio: ' + clean.portfolio,
      'Contact: ' + (isEmail ? clean.contact : clean.contact + '  (https://wa.me/' + toIntl_(clean.contact) + ')'),
      'Hours a month: ' + (clean.hours || '-'),
      'City: ' + (clean.city || '-'),
      '',
      'Track it in the sheet: ' + SpreadsheetApp.getActiveSpreadsheet().getUrl()
    ].join('\n')
  });

  if (isEmail) {
    MailApp.sendEmail({
      to: clean.contact,
      subject: 'We received your application (' + ref + ')',
      name: '314 Creative',
      replyTo: TEAM_EMAILS.split(',')[0].trim(),
      body: [
        'Hello ' + clean.name.split(' ')[0] + ',',
        '',
        'Thank you for applying to work with 314 Creative. Your reference is ' + ref + '.',
        'We\'ll look at your portfolio and reply to you, whatever the answer.',
        '',
        'To correct or delete your details at any time, reply to this email.',
        '',
        '314 Creative, Port Harcourt'
      ].join('\n')
    });
  }
  return reply_({ ok: true, ref: ref });
}

// Lets you open the web app URL in a browser to check it's live.
function doGet() {
  return reply_({ ok: true, service: '314 Creative applications and enquiries' });
}

function sheet_(name, headers, statuses) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.appendRow(headers);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    const rule = SpreadsheetApp.newDataValidation().requireValueInList(statuses, true).build();
    sh.getRange('C2:C1000').setDataValidation(rule);
  }
  return sh;
}

// ---- Project enquiries (the Contact page) ----

function enquiry_(data) {
  if (data.website) return reply_({ ok: true, ref: 'EN-0000' });

  const clean = {
    name: text_(data.name, 120),
    business: text_(data.business, 120),
    contact: text_(data.contact, 160),
    situation: text_(data.situation, 60),
    needs: text_(data.needs, 120),
    timing: text_(data.timing, 40),
    budget: text_(data.budget, 60),
    about: text_(data.about, 3000)
  };
  if (!clean.name || !clean.business || !clean.contact || !clean.situation || !clean.about) return reply_({ ok: false, error: 'missing' });
  if (data.consent !== true) return reply_({ ok: false, error: 'consent' });
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean.contact);
  if (!isEmail && clean.contact.replace(/\D/g, '').length < 10) return reply_({ ok: false, error: 'contact' });

  // One enquiry per contact every 10 minutes.
  const cache = CacheService.getScriptCache();
  const key = 'en_' + (isEmail ? clean.contact.toLowerCase() : clean.contact.replace(/\D/g, ''));
  if (cache.get(key)) return reply_({ ok: false, error: 'duplicate' });

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  let ref;
  try {
    const sheet = sheet_(ENQUIRY_SHEET, ENQUIRY_HEADERS, ENQUIRY_STATUSES);
    ref = 'EN-' + String(sheet.getLastRow()).padStart(4, '0');
    sheet.appendRow([new Date(), ref, 'New', clean.name, clean.business, isEmail ? clean.contact : "'" + clean.contact.replace(/^'/, ''),
      clean.situation, clean.needs, clean.timing, clean.budget, clean.about, 'Yes', '', '', '']);
  } finally {
    lock.releaseLock();
  }
  cache.put(key, '1', 600);

  const contactLine = isEmail ? clean.contact : clean.contact + '  (https://wa.me/' + toIntl_(clean.contact) + ')';
  MailApp.sendEmail({
    to: TEAM_EMAILS,
    subject: ref + ': enquiry from ' + clean.business + ' (' + clean.situation + ')',
    name: '314 Creative enquiries',
    replyTo: isEmail ? clean.contact : undefined,
    body: [
      'New project enquiry ' + ref + '. Reply within ' + REPLY_WORKING_DAYS + ' working days.',
      '',
      'Name: ' + clean.name,
      'Business: ' + clean.business,
      'Contact: ' + contactLine,
      'Where they are: ' + clean.situation,
      'Needs: ' + (clean.needs || '-'),
      'Launch: ' + (clean.timing || '-'),
      'Budget: ' + (clean.budget || '-'),
      '',
      'About the business:',
      clean.about,
      '',
      'Track it in the sheet: ' + SpreadsheetApp.getActiveSpreadsheet().getUrl()
    ].join('\n')
  });

  if (isEmail) {
    MailApp.sendEmail({
      to: clean.contact,
      subject: 'We received your enquiry (' + ref + ')',
      name: '314 Creative',
      replyTo: TEAM_EMAILS.split(',')[0].trim(),
      body: [
        'Hello ' + clean.name.split(' ')[0] + ',',
        '',
        'Thank you for telling us about ' + clean.business + '. Your reference is ' + ref + '.',
        '',
        'What happens next:',
        '1. We read it and reply within ' + REPLY_WORKING_DAYS + ' working days.',
        '2. We suggest a time for a 30-minute call.',
        '3. You get a written recommendation, even if it\'s "not us".',
        '',
        'To correct or delete your details at any time, reply to this email.',
        '',
        '314 Creative, Port Harcourt'
      ].join('\n')
    });
  }
  return reply_({ ok: true, ref: ref });
}

function notifyTeam_(ref, a) {
  const body = [
    'New founding partner application ' + ref,
    '',
    'Business: ' + a.business,
    'Type: ' + a.sector,
    'Name: ' + a.name,
    'WhatsApp: ' + a.whatsapp + '  (https://wa.me/' + toIntl_(a.whatsapp) + ')',
    'Online: ' + (a.online || '-'),
    'Email: ' + (a.email || '-'),
    '',
    'Biggest challenge:',
    a.challenge,
    '',
    'Review it in the sheet: ' + SpreadsheetApp.getActiveSpreadsheet().getUrl()
  ].join('\n');
  MailApp.sendEmail({ to: TEAM_EMAILS, subject: ref + ': ' + a.business + ' applied', body: body, name: '314 Creative applications' });
}

function confirmApplicant_(ref, a) {
  const when = DECISION_DATE ? 'by ' + DECISION_DATE : 'once selection is complete';
  const body = [
    'Hello ' + a.name.split(' ')[0] + ',',
    '',
    'Thank you for applying to the 314 Creative founding partner programme for ' + a.business + '. Your reference is ' + ref + '.',
    '',
    'What happens next:',
    '1. We read every application and will contact you on WhatsApp to arrange a short visit.',
    '2. We choose four businesses and tell every applicant our decision ' + when + '.',
    '',
    'To correct or delete your details at any time, reply to this email' + (STUDIO_WHATSAPP ? ' or message us on WhatsApp at ' + STUDIO_WHATSAPP : '') + '.',
    '',
    '314 Creative, Port Harcourt'
  ].join('\n');
  MailApp.sendEmail({ to: a.email, subject: 'We received your application (' + ref + ')', body: body, name: '314 Creative', replyTo: TEAM_EMAILS.split(',')[0].trim() });
}

function text_(v, max) {
  return String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max)
    // stop spreadsheet formula injection
    .replace(/^[=+\-@]/, "'$&");
}

function toIntl_(phone) {
  const d = phone.replace(/\D/g, '');
  return d.startsWith('0') ? '234' + d.slice(1) : d;
}

function reply_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// Run once from the editor to create the sheet and grant permissions.
function setup() {
  sheet_(SHEET_NAME, HEADERS, APPLICATION_STATUSES);
  sheet_(ENQUIRY_SHEET, ENQUIRY_HEADERS, ENQUIRY_STATUSES);
  sheet_(COLLECTIVE_SHEET, COLLECTIVE_HEADERS, COLLECTIVE_STATUSES);
  console.log('Sheet ready. Team emails: ' + TEAM_EMAILS);
}
