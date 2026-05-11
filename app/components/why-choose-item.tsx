const checkmarkIcon = "/images/icons/clinic-interface-and-feature-icons-15-success-checkmark.svg";

type WhyChooseItemProps = {
  text: string;
};

export const WhyChooseItem = ({ text }: WhyChooseItemProps) => {
  return (
    <div className="flex items-start gap-3">
      <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center shrink-0 mt-0.5">
        <img src={checkmarkIcon} alt="" role="presentation" className="w-3.5 h-3.5" />
      </div>
      <p className="text-text-muted text-sm leading-relaxed">{text}</p>
    </div>
  );
};
