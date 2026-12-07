import { Outlet } from "react-router-dom";
import NavbarSealCorner from "@/components/navbars/NavbarSealCorner";
import FooterPlumPhone from "@/components/sections/footer/FooterPlumPhone";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="solid" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarSealCorner
          brand="Daung TE Kampot"
          cta={{
            text: "Book a Hut",
            href: "#pricing"
          }}
        />
      </header>
      <main className="flex-grow" data-button="solid" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterPlumPhone
          brand="Daung TE Kampot"
          phone="10.6630531"
          email="info@daungtekampot.com"
          address={[
            "Snam Brampi, Kampot",
            "Cambodia (Plus Code: M47V+6P)"
          ]}
          columns={[
            {
              title: "Explore",
              links: [
                {
                  text: "Water Sports",
                  href: "#services"
                },
                {
                  text: "Huts & Rates",
                  href: "#pricing"
                },
                {
                  text: "Resort Gallery",
                  href: "#gallery"
                }
              ]
            },
            {
              title: "Visit",
              links: [
                {
                  text: "Guest Reviews",
                  href: "#testimonial"
                },
                {
                  text: "Location & Hours",
                  href: "#contact-plum-form"
                },
                {
                  text: "Reserve a Hut",
                  href: "#contact-plum-form"
                }
              ]
            },
            {
              title: "Connect",
              links: [
                {
                  text: "Telegram",
                  href: "https://t.me/daungtekampot"
                },
                {
                  text: "WhatsApp",
                  href: "https://wa.me/10.6630531"
                }
              ]
            }
          ]}
          legal="© 2026 Daung TE Kampot. All rights reserved."
          toTopText="Back to top"
        />
      </footer>
    </div>
  );
}
