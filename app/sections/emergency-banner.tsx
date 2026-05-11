import { Button } from "~/components/button";
import { emergencyBanner } from "~/data/contact";

const serviceIcon = "/images/icons/clinic-interface-and-feature-icons-8-24h-service.svg";

export const EmergencyBanner = () => {
  return (
    <section id="emergency" className="py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-bg-muted rounded-panel px-6 py-6 md:px-8 flex flex-col md:flex-row items-center gap-6">
          <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center shrink-0">
            <img src={serviceIcon} alt="" role="presentation" className="w-7 h-7" />
          </div>

          <div className="flex-1 text-center md:text-left">
            <h2 className="text-lg font-bold text-text-main">{emergencyBanner.heading}</h2>
            <p className="text-text-muted">{emergencyBanner.description}</p>
          </div>

          <Button variant="primary" href="#emergency">
            {emergencyBanner.buttonText}
          </Button>
        </div>
      </div>
    </section>
  );
};
