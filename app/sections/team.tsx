import { TeamCard } from "~/components/team-card";
import { teamHeading, teamLabel, teamMembers } from "~/data/team";

export const Team = () => {
  return (
    <section id="team" className="py-16 bg-bg-main">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-primary uppercase tracking-widest text-sm font-semibold mb-2">
            {teamLabel}
          </p>
          <h2 className="text-2xl lg:text-3xl font-bold text-text-main">
            {teamHeading}
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {teamMembers.map((member) => (
            <TeamCard key={member.name} member={member} />
          ))}
        </div>
      </div>
    </section>
  );
};
