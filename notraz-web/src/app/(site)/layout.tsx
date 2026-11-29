import Footer from "@/components/Footer";
import Noise from "@/components/Noise";
import Navbar from "@/components/Navbar";
import SmoothScroll from "@/components/SmoothScroll";
import SocialCTA from "@/components/SocialCTA";
import TopTape from "@/components/TopTape";
import WhatsAppFab from "@/components/WhatsAppFab";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <SmoothScroll>
      <Noise />
      <TopTape />
      <Navbar />
      <main>{children}</main>
      <SocialCTA />
      <Footer />
      <WhatsAppFab />
    </SmoothScroll>
  );
}