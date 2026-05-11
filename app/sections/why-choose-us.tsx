import { WhyChooseItem } from "~/components/why-choose-item";
import { whyChooseHeading, whyChooseItems } from "~/data/why-choose-us";

const stethoscopePhoto = "/images/stethoscope-detail-photo.png";
const dogPhoto = "/images/dog-examination-photo-mask.png";

export const WhyChooseUs = () => {
  return (
    <section id="about" className="py-16 bg-bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-8 items-center">
          <div className="relative overflow-hidden rounded-panel">
            <img
              src={stethoscopePhoto}
              alt="Stethoscope detail photograph"
              className="w-full h-64 lg:h-80 object-cover"
              style={{ maskImage: "linear-gradient(to right, black 60%, transparent)", WebkitMaskImage: "linear-gradient(to right, black 60%, transparent)" }}
            />
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-text-main mb-6">
              {whyChooseHeading}
            </h2>
            <div className="flex flex-col gap-4">
              {whyChooseItems.map((item) => (
                <WhyChooseItem key={item} text={item} />
              ))}
            </div>
          </div>

          <div className="flex justify-center">
            <div className="w-64 h-64 rounded-full overflow-hidden">
              <img
                src={dogPhoto}
                alt="Veterinarian examining a dog"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
