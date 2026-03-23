import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <span className={styles.logo}>Clawmation</span>
        <a href="#contact" className={styles.ctaHeader}>
          Get in touch
        </a>
      </header>

      <main>
        <section className={styles.hero}>
          <h1 className={styles.heroTitle}>
            AI <span className={styles.accent}>automation</span> for local
            businesses.
          </h1>
          <p className={styles.heroSub}>
            We set up an AI agent that works like an employee—running workflow
            automation and picking up random tasks so you stay focused on
            customers.
          </p>
          <a href="#contact" className={styles.ctaPrimary}>
            Book a free call
          </a>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionInner}>
            <h2 className={styles.sectionTitle}>What your agent can do</h2>
            <p className={styles.sectionLead}>
              You tell us what eats your time. We deploy an agent trained on your
              workflows—plus whatever odd jobs you’d rather not do yourself.
            </p>
            <ul className={styles.useCases}>
              <li>
                <strong>Reviews & listings</strong>
                <span>
                  Respond to reviews, keep Google Business updated, sync hours
                  and menus.
                </span>
              </li>
              <li>
                <strong>Bookings & scheduling</strong>
                <span>
                  Confirm appointments, send reminders, reschedule via chat or
                  SMS.
                </span>
              </li>
              <li>
                <strong>Lead follow-up</strong>
                <span>
                  Instant reply to forms and calls, qualify and route, never
                  miss a lead.
                </span>
              </li>
              <li>
                <strong>Inbox & calendar</strong>
                <span>
                  Triage email, suggest replies, keep calendar and bookings in
                  sync.
                </span>
              </li>
              <li>
                <strong>Content & listings</strong>
                <span>
                  Draft posts, product copy, and location pages so you publish
                  more with less effort.
                </span>
              </li>
              <li>
                <strong>Reports & data</strong>
                <span>
                  Pull numbers from your tools, weekly summaries, simple
                  dashboards without extra software.
                </span>
              </li>
            </ul>
          </div>
        </section>

        <section className={`${styles.section} ${styles.sectionAlt}`}>
          <div className={styles.sectionInner}>
            <h2 className={styles.sectionTitle}>By industry</h2>
            <p className={styles.sectionLead}>
              Same idea everywhere: an agent that fits how your shop actually
              runs.
            </p>
            <div className={styles.industries}>
            <div className={styles.industryCard}>
              <h3>Restaurants & cafés</h3>
              <p>
                Reservations, review replies, menu updates, and social posts.
                Less admin, more covers.
              </p>
            </div>
            <div className={styles.industryCard}>
              <h3>Retail & boutiques</h3>
              <p>
                Product descriptions, inventory notes, and customer follow-up.
                Stay visible without a full-time marketer.
              </p>
            </div>
            <div className={styles.industryCard}>
              <h3>Home services</h3>
              <p>
                HVAC, plumbing, roofing: after-hours calls, estimate follow-up,
                scheduling and route-friendly dispatch.
              </p>
            </div>
            <div className={styles.industryCard}>
              <h3>Health & wellness</h3>
              <p>
                Salons, gyms, clinics: appointment confirmations, waitlist
                management, and review requests that feel personal.
              </p>
            </div>
            <div className={styles.industryCard}>
              <h3>Professional services</h3>
              <p>
                Consultants, agents, contractors: lead triage, proposal
                follow-up, and client check-ins on autopilot.
              </p>
            </div>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionInner}>
            <h2 className={styles.sectionTitle}>Why an agent, not another app</h2>
            <p className={styles.sectionLead}>
              It’s not a generic chatbot—it’s a role we design with you, then
              keep improving as your business changes.
            </p>
            <ul className={styles.whyList}>
              <li>
                <strong>Like extra capacity</strong> — Handles recurring
                workflows and one-off tasks without adding headcount.
              </li>
              <li>
                <strong>Works in your world</strong> — Email, calendar, chat,
                CRM, files—connected so it operates where you already work.
              </li>
              <li>
                <strong>You define the job</strong> — Clear scope, guardrails,
                and handoffs so it does real work, not guesswork.
              </li>
              <li>
                <strong>We set it up</strong> — Design, deploy, and tune with
                you until it’s useful every week, not a demo that gathers dust.
              </li>
            </ul>
          </div>
        </section>

        <section id="contact" className={styles.contact}>
          <h2 className={styles.contactTitle}>Ready to automate?</h2>
          <p className={styles.contactLead}>
            Tell us what you want off your plate—workflows, admin, or random
            tasks—and we’ll map how an agent could own it.
          </p>
          <a
            href="mailto:hello@clawmation.com"
            className={styles.ctaPrimary}
            target="_blank"
            rel="noopener noreferrer"
          >
            hello@clawmation.com
          </a>
        </section>
      </main>

      <footer className={styles.footer}>
        <p>Clawmation — AI agents for local businesses.</p>
      </footer>
    </div>
  );
}
