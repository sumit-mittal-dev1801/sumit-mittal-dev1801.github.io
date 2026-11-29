import type { CreditGroup, CreditPerson } from '../data/story';

const CO_STAR_ROLE = 'Co-stars';

export interface CrewSummary {
  leads: { role: string; person: CreditPerson }[];
  coStarCount: number;
}

export function getCrewSummary(group: CreditGroup | undefined): CrewSummary {
  if (!group) return { leads: [], coStarCount: 0 };

  const leads = group.credits
    .filter((credit) => credit.role !== CO_STAR_ROLE)
    .flatMap((credit) => credit.people.map((person) => ({ role: credit.role, person })));
  const coStarCount = group.credits
    .filter((credit) => credit.role === CO_STAR_ROLE)
    .reduce((total, credit) => total + credit.people.length, 0);

  return { leads, coStarCount };
}
