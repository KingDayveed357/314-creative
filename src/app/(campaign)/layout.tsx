/**
 * Campaign layout: no main-site header or footer, so the Founding Partners page can be shared
 * on its own. It still uses the shared root layout (fonts, metadata) and the shared form code.
 */
export default function CampaignLayout({ children }: LayoutProps<"/">) {
  return <>{children}</>;
}
