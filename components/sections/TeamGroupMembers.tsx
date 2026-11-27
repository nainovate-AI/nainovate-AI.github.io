'use client';

import { useState } from 'react';
import { TeamMemberCard } from '@/components/sections/TeamMemberCard';
import type { TeamMember } from '@/types/team';

/*
  Profiles side by side, one open at a time. A single profile spans the
  grid's first column only on wide screens and is centred, so it never sits
  alone at the left edge with an empty half beside it.
*/
export function TeamGroupMembers({ people }: { people: { member: TeamMember; label: string }[] }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const single = people.length === 1;

  return (
    <div className={single ? 'max-w-2xl mx-auto' : 'grid gap-6 lg:grid-cols-2 items-stretch'}>
      {people.map(({ member, label }) => (
        <TeamMemberCard
          key={member.id}
          member={member}
          label={label}
          isOpen={openId === member.id}
          onToggle={() => setOpenId(current => (current === member.id ? null : member.id))}
        />
      ))}
    </div>
  );
}
