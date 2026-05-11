import type { ServiceItem } from "~/data/services";

type ServiceCardProps = {
  item: ServiceItem;
};

export const ServiceCard = ({ item }: ServiceCardProps) => {
  return (
    <article className="bg-bg-main shadow-card rounded-card p-6 text-center transition-shadow duration-200 hover:shadow-lg">
      <div className="w-16 h-16 rounded-full border-2 border-primary mx-auto flex items-center justify-center mb-4">
        <img src={item.icon} alt="" role="presentation" className="w-8 h-8" />
      </div>
      <h3 className="text-lg font-bold text-primary mb-2">{item.title}</h3>
      <p className="text-text-muted text-sm leading-relaxed">{item.description}</p>
    </article>
  );
};
