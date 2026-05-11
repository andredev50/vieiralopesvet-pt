import { Logo } from "~/components/logo";
import { Button } from "~/components/button";
import { contactInfo } from "~/data/contact";
import {
  copyrightText,
  footerEmergency,
  footerQuickLinks,
  footerServiceLinks,
  footerTagline,
  socialLinks,
} from "~/data/footer";

const instagramIcon = "/images/icons/clinic-interface-and-feature-icons-21-instagram-logo.svg";
const facebookIcon = "/images/icons/clinic-interface-and-feature-icons-22-facebook-logo.svg";
const whatsappIcon = "/images/icons/clinic-interface-and-feature-icons-23-whatsapp-logo.svg";

export const Footer = () => {
  return (
    <footer className="bg-bg-muted border-t border-border-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Logo size="sm" />
            <p className="text-text-muted text-sm mt-4 mb-6">{footerTagline}</p>
            <div className="flex items-center gap-3">
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-primary rounded-full flex items-center justify-center hover:bg-primary-hover transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                aria-label="Instagram"
              >
                <img src={instagramIcon} alt="" role="presentation" className="w-5 h-5" />
              </a>
              <a
                href={socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-primary rounded-full flex items-center justify-center hover:bg-primary-hover transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                aria-label="Facebook"
              >
                <img src={facebookIcon} alt="" role="presentation" className="w-5 h-5" />
              </a>
              <a
                href={socialLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-primary rounded-full flex items-center justify-center hover:bg-primary-hover transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                aria-label="WhatsApp"
              >
                <img src={whatsappIcon} alt="" role="presentation" className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-text-main mb-4">Quick Links</h3>
            <ul className="flex flex-col gap-2">
              {footerQuickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-text-muted text-sm hover:text-text-main transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-text-main mb-4">Services</h3>
            <ul className="flex flex-col gap-2">
              {footerServiceLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-text-muted text-sm hover:text-text-main transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-text-main mb-4">Clinic Info</h3>
            <address className="not-italic flex flex-col gap-2 text-text-muted text-sm">
              <p>{contactInfo.address[0]}</p>
              <p>{contactInfo.address[1]}</p>
              <p>{contactInfo.phone}</p>
              <p>{contactInfo.website}</p>
            </address>
          </div>

          <div>
            <h3 className="font-bold text-primary mb-2">{footerEmergency.heading}</h3>
            <p className="text-text-muted text-sm mb-4">{footerEmergency.description}</p>
            <Button variant="outline" href={`tel:${contactInfo.emergencyPhone.replace(/\s/g, "")}`}>
              {footerEmergency.buttonText}
            </Button>
          </div>
        </div>
      </div>

      <div className="border-t border-border-light py-6 text-center">
        <p className="text-text-muted text-sm">{copyrightText}</p>
      </div>
    </footer>
  );
};
