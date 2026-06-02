import Header from "./Header";
import Footer from "./Footer";

/**
 * SiteShell: the shared layout chrome (fixed Header + Footer) wrapped around
 * any page's content. The pt-16 offset accounts for the fixed 64px-tall nav.
 */
export default function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <div className="flex-1 pt-16">{children}</div>
      <Footer />
    </div>
  );
}
