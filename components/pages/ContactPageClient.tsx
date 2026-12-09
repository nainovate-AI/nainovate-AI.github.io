'use client';

import { useState, useEffect, useRef } from 'react';
import { HeroBackdrop } from '@/components/ui/HeroBackdrop';
import Script from 'next/script';
import JsonLd from '@/components/seo/JsonLd';
import { trackEvent } from '@/lib/analytics';
import { TURNSTILE_SITE_KEY } from '@/lib/turnstile';
import { Container } from '@/components/ui/Container';
import { CTA } from '@/components/ui/CTA';

const BOOK_DEMO = 'https://calendly.com/naveen-nainovate/30min';

const faqs = [
  {
    q: 'What happens after I send this form?',
    a: 'A member of the team reads it and replies by email, usually to set up a call. If you would rather pick a time now, book a 30-minute demo directly.',
  },
  {
    q: 'Who uses Nainovate inside an organisation?',
    a: 'Our engineers, or yours, build and test agents, watchlists and dashboards in GenX; managers and decision makers use them in Nia, the workspace with the Command Center, Ask, recommendations and review queues.',
  },
  {
    q: 'Where does our data go?',
    a: 'Where you choose: our cloud with each organisation kept separate, a dedicated instance, or the AI running on your own GPUs through our worker nodes. Connection credentials are encrypted at rest and access follows each person’s role.',
  },
  {
    q: 'Can we try it before we commit?',
    a: 'Yes. You can try the demo workspace on sample data, and most engagements start with a pilot on one decision, on your own data, judged by your own team.',
  },
];

export default function ContactPageClient() {
  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    mainEntity: {
      '@type': 'Organization',
      name: 'Nainovate Technologies',
      url: 'https://nainovate.ai',
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'Sales',
        email: 'info@nainovate.ai',
        url: 'https://nainovate.ai/contact/',
        availableLanguage: ['English', 'Hindi'],
        areaServed: 'Global',
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'HITEC City, Cyberabad',
        addressLocality: 'Hyderabad',
        addressRegion: 'Telangana',
        postalCode: '500081',
        addressCountry: 'IN',
      },
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    interest: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // A link such as /contact/?interest=investor arrives with its topic chosen.
  // Read from the URL after mount: the page is statically exported.
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get('interest');
    if (wanted && ['demo', 'pricing', 'partnership', 'support', 'investor'].includes(wanted)) {
      setFormData(f => (f.interest ? f : { ...f, interest: wanted }));
    }
  }, []);

  // Cloudflare Turnstile — bot check. Explicit render so it plays nicely with
  // React and gives us a widget id to read/reset. The token is single-use and
  // expires, so we read it at submit time and reset after each send.
  const honeypotRef = useRef<HTMLInputElement>(null);
  const turnstileRef = useRef<HTMLDivElement>(null);
  const turnstileWidgetId = useRef<string | null>(null);
  const [turnstileToken, setTurnstileToken] = useState('');

  useEffect(() => {
    const render = () => {
      if (!turnstileRef.current || !window.turnstile || turnstileWidgetId.current !== null) return;
      turnstileWidgetId.current = window.turnstile.render(turnstileRef.current, {
        sitekey: TURNSTILE_SITE_KEY,
        theme: 'dark',
        callback: (token: string) => setTurnstileToken(token),
        'error-callback': () => setTurnstileToken(''),
        'expired-callback': () => setTurnstileToken(''),
      });
    };
    if (window.turnstile) {
      render();
      return;
    }
    // Script loads async via next/script; poll briefly until the API is ready.
    const poll = setInterval(() => {
      if (window.turnstile) {
        clearInterval(poll);
        render();
      }
    }, 200);
    return () => clearInterval(poll);
  }, []);

  const resetTurnstile = () => {
    setTurnstileToken('');
    if (window.turnstile && turnstileWidgetId.current !== null) {
      window.turnstile.reset(turnstileWidgetId.current);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot: a hidden field no human fills. If it has a value, it's a bot —
    // drop it silently (pretend success so the bot gets no signal to adapt).
    if (honeypotRef.current?.value) {
      setSubmitStatus('success');
      setTimeout(() => setSubmitStatus('idle'), 5000);
      return;
    }

    // Require a Turnstile token before sending. The Apps Script verifies it
    // server-side — the real gate — but blocking here avoids a wasted request.
    if (!turnstileToken) {
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus('idle'), 5000);
      return;
    }

    setIsSubmitting(true);
    try {
      const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyNhq4W7yQo7TinavOG9KlIkd1-j-zjf310CdErCRTsw_pinsfIQNrIy4Wuy0JXV46k/exec';
      const form = new FormData();
      form.append('formGoogleSheetName', 'Sheet1');
      form.append('formGoogleSendEmail', 'info@nainovate.ai');
      form.append('name', `${formData.firstName} ${formData.lastName}`);
      form.append('email', formData.email);
      form.append('company', formData.company);
      form.append('interest', formData.interest);
      form.append('message', formData.message);
      form.append('formDataNameOrder', JSON.stringify(['name', 'email', 'company', 'interest', 'message']));
      // Bot-check fields — the Apps Script verifies these before saving.
      form.append('turnstileToken', turnstileToken);
      form.append('honeypot', honeypotRef.current?.value || '');
      await fetch(SCRIPT_URL, { method: 'POST', body: form });
      trackEvent('contact_submit', { interest: formData.interest || 'unspecified' });
      setSubmitStatus('success');
      setFormData({ firstName: '', lastName: '', email: '', company: '', interest: '', message: '' });
      resetTurnstile();
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } catch (error) {
      console.error('Submission error:', error);
      setSubmitStatus('error');
      resetTurnstile();
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    'w-full px-0 py-3 bg-transparent border-b border-border focus:border-fg-strong outline-none transition-colors duration-300 text-body-md text-fg-strong placeholder:text-fg-faint';

  return (
    <main className="relative bg-bg">
      {/* Turnstile is loaded only where a form uses it: here and in the demo-gate modal. */}
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" />
      <JsonLd data={faqSchema} />
      <JsonLd data={contactSchema} />

      {/* Hero */}
      <section className="relative overflow-hidden pt-28 md:pt-36 pb-12 md:pb-16">
        <HeroBackdrop />
        <Container size="wide" className="relative">
          <div className="max-w-5xl">
            <>
              <p className="text-[15px] text-fg-mid">Contact</p>
            </>
            <>
              <h1 className="lt-ink-title mt-5 font-display text-[40px] leading-[1.04] sm:text-[52px] lg:text-[60px] font-semibold tracking-[-0.035em] text-fg-strong">
                Talk to the team that builds Nainovate.
              </h1>
            </>
            <>
              <p className="mt-7 text-[18px] text-fg-mid max-w-[40rem] leading-relaxed">
                Ask for a demo, pricing, a partnership or the investor deck, or tell us about a decision you
                want to make faster. To pick a time yourself,{' '}
                <a href={BOOK_DEMO} target="_blank" rel="noopener noreferrer" className="text-fg-strong underline underline-offset-4 hover:text-brand">book a 30-minute demo</a>.
              </p>
            </>
          </div>
        </Container>
      </section>

      {/* Form + Info */}
      <section className="pb-20 md:pb-28">
        <Container size="wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Form */}
            <div className="min-w-0 lg:col-span-7">
              <h2 className="font-display text-[28px] sm:text-[32px] font-semibold tracking-[-0.02em] text-fg-strong mb-10">
                Send us a message
              </h2>

              <>
                <form className="space-y-8" onSubmit={handleSubmit}>
                  <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
                    <div>
                      <label className="block text-eyebrow text-fg-mid mb-3">First name</label>
                      <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} required className={inputClass} placeholder="Asha" />
                    </div>
                    <div>
                      <label className="block text-eyebrow text-fg-mid mb-3">Last name</label>
                      <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} required className={inputClass} placeholder="Rao" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-eyebrow text-fg-mid mb-3">Email</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} required className={inputClass} placeholder="asha@company.com" />
                  </div>
                  <div>
                    <label className="block text-eyebrow text-fg-mid mb-3">Company</label>
                    <input type="text" name="company" value={formData.company} onChange={handleChange} required className={inputClass} placeholder="Company name" />
                  </div>
                  <div>
                    <label className="block text-eyebrow text-fg-mid mb-3">Interest</label>
                    <select name="interest" value={formData.interest} onChange={handleChange} required className={`${inputClass} cursor-pointer`}>
                      <option value="" className="bg-bg">Select your interest</option>
                      <option value="demo" className="bg-bg">Product demo</option>
                      <option value="pricing" className="bg-bg">Pricing</option>
                      <option value="partnership" className="bg-bg">Partnership</option>
                      <option value="support" className="bg-bg">Technical support</option>
                      <option value="investor" className="bg-bg">Investor deck</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-eyebrow text-fg-mid mb-3">Message</label>
                    <textarea name="message" value={formData.message} onChange={handleChange} required rows={4} className={`${inputClass} resize-none`} placeholder="What would you like to talk about?" />
                  </div>

                  {/* Honeypot — invisible to humans, off-screen (not display:none,
                      which some bots skip). If filled, the submit is dropped. */}
                  <div aria-hidden="true" className="absolute -left-[9999px] top-0 h-0 w-0 overflow-hidden">
                    <label>
                      Website
                      <input
                        ref={honeypotRef}
                        type="text"
                        name="website"
                        tabIndex={-1}
                        autoComplete="off"
                        defaultValue=""
                      />
                    </label>
                  </div>

                  {/* Cloudflare Turnstile bot-check widget */}
                  <div ref={turnstileRef} className="min-h-[65px]" />

                  {submitStatus === 'success' && (
                    <p className="text-body-md text-success">Thank you. Your message has been sent, and we will reply by email.</p>
                  )}
                  {submitStatus === 'error' && (
                    <p className="text-body-md text-danger">
                      {turnstileToken ? 'Something went wrong. Please try again.' : 'Please complete the verification below, then try again.'}
                    </p>
                  )}

                  <CTA type="submit" disabled={isSubmitting} variant="solid" size="lg">
                    {isSubmitting ? 'Sending…' : 'Send message'}
                  </CTA>
                </form>
              </>
            </div>

            {/* Info sidebar */}
            <aside className="min-w-0 lg:col-span-5 lg:pl-10 lg:border-l lg:border-border">
              <h2 className="font-display text-[22px] font-semibold text-fg-strong">Prefer to talk now?</h2>
              <p className="mt-3 text-[16px] text-fg-mid leading-relaxed">
                Pick a time for a 30-minute demo. Bring one question you wish your data could answer every morning.
              </p>
              <a href={BOOK_DEMO} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex justify-center rounded-full bg-brand-fill px-7 py-3.5 text-[15px] font-semibold text-brand-fg hover:bg-brand-fill-hover transition-colors">
                Book a demo
              </a>
              <dl className="mt-10 border-t border-border">
                <div className="grid grid-cols-[6rem_1fr] gap-4 border-b border-border py-4 text-[15px]">
                  <dt className="text-fg-subtle">Email</dt>
                  <dd><a href="mailto:info@nainovate.ai" className="text-fg-strong hover:text-brand">info@nainovate.ai</a></dd>
                </div>
                <div className="grid grid-cols-[6rem_1fr] gap-4 border-b border-border py-4 text-[15px]">
                  <dt className="text-fg-subtle">Investors</dt>
                  <dd className="text-fg-mid">Choose &ldquo;Investor deck&rdquo; in the form.</dd>
                </div>
              </dl>

              <>
                <div className="pt-10">
                  <h3 className="font-display text-[22px] font-semibold text-fg-strong mb-5">Visit us</h3>
                  <div className="rounded-xl2 border border-border mb-5 w-full overflow-hidden h-[220px] sm:h-[280px]">
                    <iframe
                      title="Nainovate Hyderabad office location"
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d121826.27689281755!2d78.27798406762885!3d17.408372669616604!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb952200059677%3A0xac28e1d107bc3e57!2sAVK%20SRI%20Harsha%20Icon!5e0!3m2!1sen!2sin!4v1753865250238!5m2!1sen!2sin"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                  <address className="not-italic text-body-sm text-fg-mid">
                    <strong className="text-fg-strong text-body-md block mb-1">Nainovate Technologies</strong>
                    HITEC City, Cyberabad<br />
                    Hyderabad, Telangana 500081
                  </address>
                  <p className="mt-2 text-body-sm text-fg-subtle">Also in Oman, through our strategic partner</p>
                </div>
              </>
            </aside>
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="lt-block py-20 md:py-28 border-t border-border">
        <Container size="wide">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <h2 className="font-display text-[34px] leading-[1.08] sm:text-[44px] font-semibold tracking-[-0.03em] text-fg-strong max-w-md">
            Questions before you get in touch
          </h2>

          <div className="border-t border-border">
            {faqs.map((f, i) => {
              const isOpen = openFaq === i;
              return (
                <div key={f.q}>
                  <div className="border-b border-border">
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : i)}
                      className="w-full py-5 flex items-center justify-between gap-6 text-left group focus-visible:outline-none"
                      aria-expanded={isOpen}
                    >
                      <h3 className="text-[17px] text-fg-strong">{f.q}</h3>
                      <span aria-hidden="true" className={`shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-full border border-border-strong text-fg-mid group-hover:text-fg-strong group-hover:border-fg-strong transition-all duration-300 ${isOpen ? 'rotate-45' : ''}`}>
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                      </span>
                    </button>
                    <div
                      className={`grid overflow-hidden transition-all duration-500 ease-out-quart ${isOpen ? 'grid-rows-[1fr] pb-6 opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                    >
                      <div className="min-h-0">
                        <p className="text-[16px] text-fg-mid leading-relaxed pr-10">
                          {f.a}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
