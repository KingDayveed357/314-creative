# Form backend: Google Apps Script (about 15 minutes, free)

All three forms on the site post to one Google Apps Script (`Code.gs`), which:

- saves each submission to a private Google Sheet, one tab per form:

  | Form | Tab | References |
  |---|---|---|
  | Founding Partners | Applications | FP-0001… |
  | Contact | Enquiries | EN-0001… |
  | Collective | Collective | CO-0001… |

- emails the team,
- emails the sender a confirmation if they gave an address,
- ignores repeat submissions from the same contact within 10 minutes.

The site's server calls the script, so its URL never reaches the browser.

Use a Google account the founders share or control together, such as a studio account, not a personal one. Turn on two-step verification for it: the privacy notice promises this.

## 1. Create the Sheet and script
1. In Google Drive, create a Google Sheet named **314 Creative: submissions**.
2. Open **Extensions → Apps Script**, delete the sample code and paste in all of `Code.gs`.
3. At the top, set:
   - `TEAM_EMAILS`: the founders' addresses, comma separated.
   - `DECISION_DATE`: for example `'Friday 30 January'`.
   - `STUDIO_WHATSAPP`: the studio number as people should see it.
   - `REPLY_WORKING_DAYS`: keep this equal to `replyWorkingDays` in `src/config/site.ts`.
4. Save. Choose **setup** in the function menu and press **Run**. Approve the permissions from the studio account. The three tabs then appear, with headings and Status drop-downs.

## 2. Publish it as a web app
1. Go to **Deploy → New deployment → Web app**.
2. Set **Execute as** to *Me* and **Who has access** to *Anyone*. The server posts without a sign-in. Only the script can write to the Sheet, and the Sheet stays private.
3. Deploy and copy the **Web app URL** (it ends in `/exec`). Opening it should show `{"ok":true,...}`.

## 3. Connect the site
Set `APPLICATIONS_ENDPOINT` to that URL in `.env.local`, and in your host's environment settings. See the main README for the other variables. If the endpoint is missing or down, each form offers the visitor WhatsApp instead, so nothing is lost silently.

## 4. Test before sharing
Send one test through each form, using your own contact details. Check that:
- a row appears in the right tab,
- the team email arrives,
- the confirmation arrives,
- the site shows the reference number.

Then delete the test rows.

## Reviewing submissions
- Track progress in the **Status** column. Use the team columns (Reviewer, Notes, and so on) for internal notes.
- Share the Sheet only with the founders, never by link.
- Delete rows when the retention periods in `src/content/privacy.ts` run out.

## Updating the script
Paste the new `Code.gs` and run `setup` once. Then go to **Deploy → Manage deployments → Edit → New version**. This keeps the same URL, so the site needs no change.

## Limits
Apps Script on a free account has a daily email quota, about 100 recipients at the time of writing; check Google's current quotas. Each submission uses up to four emails. If volume outgrows this, move storage to a database. The server actions in `src/app/**/actions.ts` are the only code that would change.
