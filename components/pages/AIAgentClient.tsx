'use client';

import {
  Block,
  BookDemoButton,
  ButtonLink,
  IllustrativeNote,
  NextStep,
  PageHero,
  Screen,
  Steps,
} from '@/components/pages/kit/PageKit';

const SCENARIOS = [
  {
    title: 'Answered from the delivery schedule',
    ref: 'Enquiry 5112',
    customer: 'Manager at Coastline Cafés',
    question: 'What time is tomorrow’s delivery to our Marina café? We need someone there to receive it.',
    reply:
      'Tomorrow’s delivery to Coastline Cafés, Marina, is on the 07:00 to 09:00 slot of the Riverside DC morning route. The driver will call 20 minutes before arrival. Would you like us to note a contact name for the drop?',
    outcome: 'Drafted from the delivery schedule, with the route as its source. A customer service agent sent it.',
    signals: ['Matching route and slot found', 'Reply drafted, a person sends'],
  },
  {
    title: 'A short delivery and a credit note',
    ref: 'Enquiry 5115',
    customer: 'Buyer at Greenleaf Grocers',
    question: 'We were six cases of yoghurt short on Tuesday. Will we be credited, and when?',
    reply:
      'The proof of delivery for Tuesday shows 6 cases of yoghurt short. Under our short-delivery policy these are credited within 3 working days. A credit note has been prepared and is waiting for finance to approve it; you will see it on your next statement.',
    outcome: 'Answered from the delivery record and the short-delivery policy. The credit note waits for finance to approve it.',
    signals: ['Delivery record shows 6 cases short', 'Credit note drafted, not issued, until approved'],
  },
  {
    title: 'A warm delivery',
    ref: 'Enquiry 5120',
    customer: 'Store manager at Harbour Mart',
    question: 'Our morning dairy delivery has not arrived, and the driver called to say the truck was warm. What is happening?',
    reply:
      'Your delivery is shipment SH-2104. At 06:52 our dispatch team re-routed the truck to North DC for a temperature check, and the pallets are being tested before anything reaches your store. A replacement delivery is being arranged today, and your account manager, Meera K., will confirm the time.',
    outcome: 'Drafted from the shipment record and the temperature-hold policy. The customer service lead checked it and sent it, and Meera K. was told.',
    signals: ['Matches shipment SH-2104 on temperature hold', 'Account manager told'],
  },
  {
    title: 'An allergen question',
    ref: 'Enquiry 5124',
    customer: 'Head chef at Sunrise Hotels',
    question: 'Does the frozen mango dessert contain nuts? We need the allergen sheet for our menu.',
    reply:
      'According to the product specification sheet, the frozen mango dessert contains milk and is made in a site that also handles tree nuts. The full allergen sheet is attached. Please check it against your menu labelling.',
    outcome: 'Drafted from the product specification sheet. Allergen answers always go to a person to check before they are sent.',
    signals: ['Specification sheet found', 'Allergen answer checked by a person'],
  },
];

const HOW = [
  { k: 'Understand and look up', d: 'The agent works out what is being asked and searches the documents, delivery records and policies it has been given.' },
  { k: 'Answer or hand off', d: 'If it finds a source, it drafts the answer and shows the source, and a person sends it. If not, it hands the question to a person with the details already gathered.' },
  { k: 'Wait for approval, then record', d: 'Anything that would change data, such as issuing a credit note, waits for a person to approve. Every answer and hand-off is kept in Trace and audit.' },
];

export default function AIAgentClient() {
  return (
    <main className="relative bg-bg overflow-hidden">
      <PageHero
        kicker="Ask and search"
        title="Answers first, with the source. A person when it matters."
        lead={
          <p>
            The AI agent answers questions from your documents, records and policies, and shows where each answer
            came from. When it cannot answer, it hands over to a person with the context already gathered.
          </p>
        }
        actions={
          <>
            <BookDemoButton />
            <ButtonLink href="/platform/search-data-ai">How search works</ButtonLink>
          </>
        }
        aside={
          <Screen
            kind="ask"
            alt="Ask screen with a question box and suggested questions about customers at risk"
            caption="Ask in Nia. Illustration with sample data."
          />
        }
      />

      <Block
        title="Four kinds of customer question"
        lead="A worked example from the customer service desk at Kestrel Foods, a fictional chilled and frozen food distributor. The same agent pattern works for any team with documents and a queue."
      >
        <ol className="border-t border-border">
          {SCENARIOS.map(s => (
            <li key={s.ref} className="grid gap-8 border-b border-border py-10 lg:grid-cols-[18rem_1fr] lg:gap-14">
              <div>
                <p className="text-[14px] tabular-nums text-fg-subtle">{s.ref}</p>
                <h3 className="mt-2 font-display text-[22px] font-semibold text-fg-strong">{s.title}</h3>
                <p className="mt-1 text-[15px] text-fg-mid">{s.customer}</p>
                <ul className="mt-5 space-y-1.5 text-[14.5px] text-fg-mid">
                  {s.signals.map(sig => (
                    <li key={sig}>{sig}</li>
                  ))}
                </ul>
              </div>
              <div className="min-w-0 space-y-5">
                <div>
                  <p className="text-[13px] text-fg-subtle">Customer</p>
                  <p className="mt-1 text-[16px] leading-relaxed text-fg-strong">{s.question}</p>
                </div>
                <div className="rounded-xl border border-border bg-bg-elevated p-5">
                  <p className="text-[13px] text-fg-subtle">AI agent</p>
                  <p className="mt-1 text-[16px] leading-relaxed text-fg-mid">{s.reply}</p>
                </div>
                <p className="text-[15px] text-fg-mid">
                  <span className="text-fg-strong">Outcome: </span>
                  {s.outcome}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-8">
          <IllustrativeNote />
        </div>
      </Block>

      <Block title="What the agent does with every question" side>
        <Steps steps={HOW} />
      </Block>

      <NextStep
        title="Follow SH-2104 into the signal chain."
        lead="The warm delivery started as a signal at 06:40. See how a watchlist picked it up and a person approved the next step."
        actions={
          <>
            <ButtonLink href="/decision-intelligence/signal-chain" solid>See the signal chain</ButtonLink>
            <ButtonLink href="/decision-intelligence">Back to the overview</ButtonLink>
          </>
        }
      />
    </main>
  );
}
