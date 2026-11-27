'use client';

import Image from 'next/image';
import { Linkedin, Mail } from 'lucide-react';
import { TeamAvatar } from '@/components/sections/TeamAvatar';
import type { TeamMember } from '@/types/team';

/*
  Profile card for /teams. Cards sit side by side, so each one is a single
  column: portrait and identity first, focus areas, then contact. The full
  biography opens inside the card under "Read profile".
*/
export function TeamMemberCard({
  member,
  label,
  isOpen,
  onToggle,
}: {
  member: TeamMember;
  label: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const panelId = `profile-${member.id}`;

  return (
    <article className="flex h-full flex-col rounded-xl border border-border bg-bg-elevated p-6 md:p-8">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
        <TeamAvatar
          src={member.image}
          alt={`${member.name}, ${member.role} at Nainovate`}
          initials={member.initials}
          sizes="(max-width: 640px) 60vw, 160px"
          className="aspect-[4/5] w-40 shrink-0"
        />
        <div className="min-w-0">
          <p className="text-[14px] text-fg-subtle">{label}</p>
          <h3 className="mt-1 font-display text-[28px] leading-tight font-semibold tracking-[-0.02em] text-fg-strong">{member.name}</h3>
          <p className="mt-2 text-[15.5px] text-fg-mid">{member.role}</p>
          {member.location && <p className="mt-2 text-[14px] text-fg-subtle">{member.location}</p>}
        </div>
      </div>

      <p className="mt-6 text-[15.5px] leading-relaxed text-fg-mid">{member.bio}</p>

      {member.focus.length > 0 && (
        <ul className="mt-6 border-t border-border">
          {member.focus.map(item => (
            <li key={item} className="border-b border-border py-2.5 text-[14.5px] text-fg-mid">{item}</li>
          ))}
        </ul>
      )}

      <div id={panelId} hidden={!isOpen} className="mt-6 text-[15.5px] leading-relaxed text-fg-mid">
        <p>{member.detail.background}</p>
        {member.detail.owns.length > 0 && (
          <ul className="mt-4 border-t border-border">
            {member.detail.owns.map(item => (
              <li key={item} className="border-b border-border py-2.5 text-[14.5px]">{item}</li>
            ))}
          </ul>
        )}
        {member.detail.facts.length > 0 && (
          <dl className="mt-4 space-y-2">
            {member.detail.facts.map(fact => (
              <div key={fact.label} className="flex flex-wrap gap-x-3">
                <dt className="text-fg-subtle min-w-[88px]">{fact.label}</dt>
                <dd className="flex-1">{fact.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      <div className="mt-auto pt-8 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="mr-auto -my-2 py-2 text-[14.5px] text-fg-mid underline underline-offset-4 hover:text-fg-strong transition-colors"
        >
          {isOpen ? 'Hide full profile' : 'Read full profile'}
        </button>
        {member.bookingUrl && (
          <a
            href={member.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full border border-border-strong px-4 py-2 text-[14px] font-medium text-fg-strong hover:bg-surface-hover transition-colors"
          >
            Book a call
          </a>
        )}
        {member.links?.linkedin && (
          <a
            href={member.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${member.name} on LinkedIn`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-fg-mid hover:border-border-strong hover:text-fg-strong transition-colors"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>
        )}
        {member.links?.email && (
          <a
            href={`mailto:${member.links.email}`}
            aria-label={`Email ${member.name}`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-fg-mid hover:border-border-strong hover:text-fg-strong transition-colors"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>
        )}
        {member.qrImage && (
          <span className="hidden sm:inline-flex rounded-md bg-white p-1.5" title={`Scan to open ${member.name}’s LinkedIn`}>
            <Image src={member.qrImage} alt={`QR code for ${member.name}’s LinkedIn`} width={44} height={44} />
          </span>
        )}
      </div>
    </article>
  );
}
