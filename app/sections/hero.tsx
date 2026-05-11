import { Button } from "~/components/button";
import { heroFeatures, heroHeadline, heroHeartIcon, heroSubheadline } from "~/data/hero";

const calendarIcon = "/images/icons/clinic-interface-and-feature-icons-2-calendar-schedule.svg";
const phoneIcon = "/images/icons/clinic-interface-and-feature-icons-3-contact-phone.svg";
const heroBg = "/images/veterinarian-and-cat-hero-background.png";

export const Hero = () => {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 items-center py-12 lg:py-20">
          <div className="relative z-10">
            <h1 className="text-4xl lg:text-5xl font-bold text-text-main leading-tight mb-4">
              {heroHeadline}{" "}
              <img
                src={heroHeartIcon}
                alt=""
                role="presentation"
                className="w-8 h-8 inline-block align-middle"
              />
            </h1>
            <p className="text-text-muted italic text-lg mb-8">{heroSubheadline}</p>

            <div className="flex flex-wrap gap-4 mb-10">
              <Button variant="primary" icon={calendarIcon} href="#contact">
                Book an Appointment
              </Button>
              <Button variant="secondary" icon={phoneIcon} href="tel:214844066">
                Call Us
              </Button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {heroFeatures.map((feature) => (
                <div key={feature.title} className="flex flex-col items-start">
                  <img src={feature.icon} alt="" role="presentation" className="w-10 h-10 mb-2" />
                  <p className="font-semibold text-text-main text-sm">{feature.title}</p>
                  <p className="text-text-muted text-xs">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="absolute inset-0 bg-gradient-to-r from-bg-main via-bg-main/60 to-transparent z-10" />
            <img
              src={heroBg}
              alt="Veterinarian gently examining a cat"
              className="w-full h-full object-cover rounded-panel"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
