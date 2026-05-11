import { Button } from "~/components/button";
import { bookingPanel, contactInfo, contactPanel } from "~/data/contact";

const pawIcon = "/images/icons/clinic-interface-and-feature-icons-16-paw-print.svg";
const smartphoneIcon = "/images/icons/clinic-interface-and-feature-icons-17-smartphone-device.svg";
const emailIcon = "/images/icons/clinic-interface-and-feature-icons-18-email-envelope.svg";
const locationIcon = "/images/icons/clinic-interface-and-feature-icons-19-location-pin.svg";
const calendarIcon = "/images/icons/clinic-interface-and-feature-icons-20-big-calendar.svg";

export const ContactPanels = () => {
  return (
    <section id="contact" className="py-16 bg-bg-main">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-primary text-white rounded-panel p-8">
            <div className="flex flex-col gap-8">
              <div className="flex items-start gap-4">
                <img src={pawIcon} alt="" role="presentation" className="w-16 h-16 shrink-0" />
                <div>
                  <h2 className="text-xl font-bold mb-1">{contactPanel.tagline}</h2>
                  <p className="text-white/80 text-sm">{contactPanel.taglineDescription}</p>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center shrink-0">
                    <img src={smartphoneIcon} alt="" role="presentation" className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-semibold">{contactInfo.phone}</p>
                    <p className="text-white/70 text-xs">{contactPanel.phoneLabel}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center shrink-0">
                    <img src={emailIcon} alt="" role="presentation" className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-semibold">{contactInfo.email}</p>
                    <p className="text-white/70 text-xs">{contactPanel.emailLabel}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center shrink-0">
                    <img src={locationIcon} alt="" role="presentation" className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-semibold">{contactInfo.address[0]}</p>
                    <p className="text-white/70 text-xs">{contactInfo.address[1]}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-bg-muted rounded-panel p-8 relative overflow-hidden">
            <div className="flex flex-col justify-center h-full relative z-10">
              <h2 className="text-xl font-bold text-text-main mb-2">
                {bookingPanel.heading}
              </h2>
              <p className="text-text-muted mb-6">{bookingPanel.description}</p>
              <div>
                <Button variant="primary" href="#contact">
                  {bookingPanel.buttonText}
                </Button>
              </div>
            </div>
            <img
              src={calendarIcon}
              alt=""
              role="presentation"
              className="absolute right-4 bottom-4 w-32 h-32 opacity-20"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
