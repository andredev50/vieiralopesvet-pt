import { Button } from "~/components/button";
import { ServiceCard } from "~/components/service-card";
import { services, servicesHeading, servicesLabel, servicesSubheading } from "~/data/services";

export const Services = () => {
  return (
    <section id="services" className="py-16 bg-bg-main">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-primary uppercase tracking-widest text-sm font-semibold mb-2">
            {servicesLabel}
          </p>
          <h2 className="text-2xl lg:text-3xl font-bold text-text-main mb-4">
            {servicesHeading}
          </h2>
          <p className="text-text-muted max-w-2xl mx-auto">
            {servicesSubheading}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-10">
          {services.map((service) => (
            <ServiceCard key={service.title} item={service} />
          ))}
        </div>

        <div className="text-center">
          <Button variant="primary" href="#services">View All Services</Button>
        </div>
      </div>
    </section>
  );
};
