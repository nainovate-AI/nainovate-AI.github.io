import { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';
import { TeamGroupMembers } from '@/components/sections/TeamGroupMembers';
import { Block, PageHero, PrimaryLink, RuledList } from '@/components/pages/solutions/SolutionKit';
import teamData from '@/data/marketing/team.json';
import type { TeamContent } from '@/types/team';

const team = teamData as TeamContent;

export const metadata: Metadata = {
  title: 'Team',
  description:
    'Meet the Nainovate team: the leadership and engineers building GenX and Nia on Nainovate, the enterprise AI decision platform.',
  keywords: 'Nainovate team, Nainovate leadership, AI company Hyderabad',
  alternates: { canonical: '/teams' },
  openGraph: {
    images: ['/images/og-home.jpg'],
    title: 'The Nainovate team',
    description: 'The leadership and engineers building Nainovate, the enterprise AI decision platform.',
  },
};

export default function TeamsPage() {
  const allMembers = team.groups.flatMap(group => group.members);
  const people = team.groups.flatMap(group => group.members.map(member => ({ member, label: group.eyebrow })));

  const teamSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Nainovate Technologies',
    url: 'https://www.nainovate.ai',
    employee: allMembers.map(member => ({
      '@type': 'Person',
      name: member.name,
      jobTitle: member.role,
      description: member.bio,
      worksFor: { '@type': 'Organization', name: 'Nainovate Technologies' },
    })),
  };

  return (
    <main className="relative bg-bg">
      <JsonLd data={teamSchema} />

      <PageHero
        kicker={team.hero.eyebrow}
        title={team.hero.headingTop}
        lead={<p>{team.hero.intro}</p>}
        actions={<PrimaryLink href={team.cta.ctaHref}>{team.cta.ctaLabel}</PrimaryLink>}
      />

      <Block id="leadership" title="Leadership">
        <TeamGroupMembers people={people} />
      </Block>

      <Block
        id="engineering"
        title={team.engineering.headingTop}
        lead="The functions inside the team that builds and runs the platform."
      >
        <ul className="grid gap-x-10 sm:grid-cols-2 border-t border-border">
          {team.engineering.roles.map(role => (
            <li key={role} className="border-b border-border py-4 text-[16.5px] text-fg-strong">{role}</li>
          ))}
        </ul>
      </Block>

      <Block id="how-we-work" title={team.howWeWork.headingTop}>
        <RuledList items={team.howWeWork.principles.map(p => ({ k: p.title, d: p.body }))} />
      </Block>

      <Block id="markets" title={team.markets.headingTop}>
        <RuledList items={team.markets.locations.map(l => ({ k: l.name, d: l.note }))} />
      </Block>

      <Block title={team.cta.headingTop} lead={team.cta.body}>
        <PrimaryLink href={team.cta.ctaHref}>{team.cta.ctaLabel}</PrimaryLink>
        <p className="mt-10 max-w-xl border-t border-border pt-6 text-[15px] text-fg-subtle">{team.cta.hiringNote}</p>
      </Block>
    </main>
  );
}
