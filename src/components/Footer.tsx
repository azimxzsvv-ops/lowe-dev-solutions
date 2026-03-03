import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-card py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="h-7 w-7 rounded-md bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-mono font-bold text-xs">
                  CL
                </span>
              </div>
              <span className="font-semibold text-foreground">
                Christopher Lowe
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Software engineer delivering production-grade solutions with clean
              architecture and precision.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground mb-3">
              Quick Links
            </h4>
            <div className="space-y-2">
              {["Services", "Pricing", "Testimonials", "FAQ", "Contact"].map(
                (link) => (
                  <a
                    key={link}
                    href={`#${link.toLowerCase()}`}
                    className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link}
                  </a>
                ),
              )}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground mb-3">
              Contact
            </h4>
            <div className="space-y-3">
              <a
                href="mailto:ryanlowe1255@outlook.com"
                className="flex items-start gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group"
              >
                <Mail className="h-4 w-4 mt-0.5 flex-shrink-0 group-hover:text-primary transition-colors" />
                <span className="break-all">ryanlowe1255@outlook.com</span>
              </a>

              <a
                href="tel:+19141500042"
                className="flex items-start gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group"
              >
                <Phone className="h-4 w-4 mt-0.5 flex-shrink-0 group-hover:text-primary transition-colors" />
                <span>+1 9141500042</span>
              </a>

              <div className="flex items-start gap-2 text-sm text-muted-foreground group">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0 group-hover:text-primary transition-colors" />
                <address className="not-italic">
                  22414 SE 28ND CT
                  <br />
                  Maple Valley, WA 98038
                  <br />
                  United States
                </address>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground mb-3">
              Legal
            </h4>
            <div className="space-y-2">
              <Link
                to="/terms"
                className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Terms & Conditions
              </Link>
              <Link
                to="/privacy"
                className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                to="/refund"
                className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Refund Policy
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Christopher Lowe. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
