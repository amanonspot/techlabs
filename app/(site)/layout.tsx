import { Footer } from "@/components/layout/Footer";
import { FloatingCtaButton } from "@/components/layout/FloatingCtaButton";
import { Nav } from "@/components/layout/Nav";
import { StickyCtaBar } from "@/components/layout/StickyCtaBar";
import { ExitIntentPopup } from "@/components/forms/ExitIntentPopup";
import { getGlobalSettings } from "@/lib/sanity/fetch";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const settings = await getGlobalSettings();

  return (
    <>
      <Nav settings={settings} />
      <main id="main" className="pb-24 lg:pb-0">
        {children}
      </main>
      <Footer settings={settings} />
      <FloatingCtaButton />
      <StickyCtaBar />
      <ExitIntentPopup />
    </>
  );
}
