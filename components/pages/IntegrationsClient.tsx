'use client';

import {
  Block,
  BookDemoButton,
  ButtonLink,
  LinkRows,
  PageHero,
  RuledGrid,
  RuledList,
} from '@/components/pages/kit/PageKit';

/** The source types offered in GenX today (Data → Add a source). */
const SOURCES = [
  { k: 'Databases', d: 'PostgreSQL, MySQL, SQL Server and MongoDB.' },
  { k: 'Spreadsheets and ERP exports', d: 'Excel and CSV files become tables that agents query for exact numbers.' },
  { k: 'Documents', d: 'PDF, Word, text, Markdown and HTML, indexed so agents can search them.' },
  { k: 'File stores', d: 'Google Drive, SharePoint and Amazon S3.' },
  { k: 'Work tools', d: 'Help-desk and issue-tracking tools.' },
  { k: 'Anything with an API', d: 'Any REST API, and websites crawled for their content.' },
  { k: 'Live tools', d: 'MCP servers give agents tools they call while they work.' },
];

const HOW = [
  { k: 'Credentials stay protected', d: 'The keys and passwords you give us are encrypted at rest.' },
  { k: 'One organisation per connection', d: 'Each connection belongs to one organisation; no other organisation can see it or its data.' },
  { k: 'Reads run, writes wait', d: 'Agents can read on their own. Anything that changes data in your systems waits for a person to approve it.' },
  { k: 'Large tables import in the background', d: 'Big files and tables are previewed and imported as background jobs, so no screen waits on them.' },
  { k: 'Everything is recorded', d: 'What was read, by which agent, for which answer, is in the audit trail.' },
];

const RELATED = [
  { title: 'Search and data', d: 'What happens to data once it is connected.', href: '/platform/search-data-ai' },
  { title: 'Security and governance', d: 'Isolation, access, approvals and audit.', href: '/platform/security-governance' },
  { title: 'Development tools', d: 'REST API sources and MCP tools for developers.', href: '/platform/development-tools' },
];

export default function IntegrationsClient() {
  return (
    <main className="relative bg-bg overflow-hidden">
      <PageHero
        kicker="Integrations"
        title="Connect the systems you already run. Replace none of them."
        lead={
          <p>
            Nainovate reads from your databases, files and apps, and they stay the source of truth. Below is what GenX
            connects to today. If your system has an API, it can be a source too.
          </p>
        }
        actions={
          <>
            <BookDemoButton />
            <ButtonLink href="/contact">Ask about your system</ButtonLink>
          </>
        }
      />

      <Block title="Sources you can connect today">
        <RuledGrid rows={SOURCES} />
      </Block>

      <Block title="How a connection behaves" lead="The same rules for every source, whether it is a spreadsheet or a production database." side>
        <RuledList rows={HOW} />
      </Block>

      <Block title="Related" side>
        <LinkRows links={RELATED} />
      </Block>
    </main>
  );
}
