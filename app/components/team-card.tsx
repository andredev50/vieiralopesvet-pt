import { Button } from "~/components/button";
import type { TeamMember } from "~/data/team";

type TeamCardProps = {
  member: TeamMember;
};

export const TeamCard = ({ member }: TeamCardProps) => {
  return (
    <article className="bg-bg-main shadow-card rounded-card overflow-hidden">
      <div className="flex flex-col sm:flex-row">
        <div className="shrink-0">
          <img
            src={member.photo}
            alt={`Portrait of ${member.name}`}
            className="w-full sm:w-48 h-48 object-cover"
          />
        </div>
        <div className="p-6 flex flex-col justify-center">
          <h3 className="text-lg font-bold text-primary">{member.name}</h3>
          <p className="text-text-muted text-sm mb-3">{member.role}</p>
          <p className="text-text-muted text-sm leading-relaxed mb-4">{member.bio}</p>
          <div>
            <Button variant="outline" href="#team">View Profile</Button>
          </div>
        </div>
      </div>
    </article>
  );
};
