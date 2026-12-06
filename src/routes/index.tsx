import { createFileRoute, Link } from "@tanstack/react-router";
import { DELIVERY } from "@/lib/delivery";
import { Layout } from "@/components/site/Layout";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Lock, RefreshCw, Zap, Plus } from "lucide-react";
import { ToolsFlow } from "@/components/site/home/ToolsFlow";
import { FreightBillExample } from "@/components/site/home/FreightBillExample";
import { GstMatchExample } from "@/components/site/home/GstMatchExample";
import { MorningReportExample } from "@/components/site/home/MorningReportExample";
import { LeadFollowUpExample } from "@/components/site/home/LeadFollowUpExample";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Zetus AI — Your business. Automated by agents." },
      {
        name: "description",
        content:
          "Zetus AI builds software that takes over the repetitive office work your team does by hand — reading documents, entering data, chasing follow-ups, building reports.",
      },
      { property: "og:title", content: "Zetus AI — Your business. Automated by agents." },
      {
        property: "og:description",
        content:
          "Agentic AI for Indian businesses. Reliable, always on, engineered to last.",
      },
      { property: "og:url", content: "https://zetusai.com/" },
    ],
    links: [{ rel: "canonical", href: "https://zetusai.com/" }],
  }),
  component: Home,
});

function Eyebrow({ index, children }: { index?: string; children: React.ReactNode }) {
  return <div className="eyebrow">{index && <span className="idx">{index}</span>}<span className="bar"/>{children}</div>;
}
function SectionHead({ index, label, title, children }: { index: string; label: string; title: string; children: React.ReactNode }) {
  return <div className="sec-head"><div><Eyebrow index={index}>{label}</Eyebrow><h2>{title}</h2></div><p className="lede">{children}</p></div>;
}
function CallButton() { return <Button asChild className="site-btn site-btn-primary"><Link to="/contact">Book a free discovery call →</Link></Button>; }
const capabilities = [
  { title: "Document reading & data entry", chips: ["Invoices","Receipts","Vouchers"], body: "Photos, PDFs and scans are read, checked against your records and entered into Tally, Zoho Books or your spreadsheets. Anything that doesn't match is flagged for a person. Nobody retypes it." },
  { title: "WhatsApp workflows", chips: ["Orders","Updates","Approvals"], body: "Your customers and team already live on WhatsApp. Agents take orders, send status updates and collect approvals there, with no new app to learn." },
  { title: "Reports & alerts", chips: ["Daily MIS","Exceptions","Dashboards"], body: "The morning report is ready before you are, and you hear about problems while they're still small, not after they've become a crisis." },
  { title: "GST & finance reconciliation", chips: ["GSTR-2B","Purchase register","Books"], body: "GST purchase records are matched line by line against your books in Tally or Zoho Books. Only the mismatches reach your accountant's desk." },
  { title: "Lead follow-ups", chips: ["Enquiries","Reminders","CRM"], body: "Every enquiry from email, WhatsApp or your website gets a reply and a follow-up on time, so leads stop going cold while your team is busy." },
  { title: "Custom apps & internal tools", chips: ["Order apps","QR & barcodes","Portals"], body: "When an off-the-shelf tool doesn't fit how you work, we build one that does, connected to the agents behind it." },
];
const steps = [
  { title: "Understand", when: "Free discovery call", body: "We map your operations and find the manual work that's costing you the most time.", items: ["Process map","Clear scope & quote"] },
  { title: "Set up", when: `Within ${DELIVERY.serverReadyHours} hours`, body: "A private server for your business, secured and monitored from day one.", items: ["Dedicated server","No open ports"] },
  { title: "Go live", when: `Within ${DELIVERY.firstAutomationWeeks} weeks`, body: "Agents built around your process and tested on your own data before they take over.", items: ["Live automations","Connected to your tools"] },
  { title: "Evolve", when: "Ongoing", body: "We keep your agents running and adjust them as your business changes.", items: ["Daily encrypted backups","Weekly security report"] },
];
const reasons = [
  { icon: ShieldCheck, title: "Always reliable", body: "Every output is checked against your own records before it reaches you." },
  { icon: Lock, title: "Your data, your control", body: "Agents run on a private server dedicated to your business. Your data is yours, and it's deleted once it has been processed." },
  { icon: RefreshCw, title: "Self-healing", body: "Agents detect and fix issues automatically, often before you notice anything went wrong." },
  { icon: Zap, title: "Zero disruption", body: "Works around your existing operations. No migration. No retraining. No downtime." },
];
const faqs = [
  ["What kind of businesses do you work with?", "Small and mid-sized businesses in any industry. If your team retypes, chases or compiles something by hand every week, it's a good candidate for an agent."],
  ["Do we need to change our software?", "No. Agents work with the tools you already use, including Tally, Zoho Books, Excel, Gmail and WhatsApp. No migration and no retraining."],
  ["Do we need technical staff to run it?", "No. We build, run and maintain the agents for you. Your team just sees the work getting done."],
  ["Where is our data stored, and is it safe?", "Your data is stored on a private server dedicated to your business, in India. The server has no open ports, data is deleted once it has been processed, and backups are encrypted."],
  ["How quickly can we get started?", "Your private server is ready within 48 hours of sign-off, and your first automations go live within 3 weeks."],
  ["What happens if something breaks?", "Agents are monitored around the clock. Most issues are detected and fixed automatically. Anything that needs a person comes straight to us, and you get a weekly security report on WhatsApp."],
  ["How is a project priced?", "Every business is different, so we scope your project on a free discovery call and give you a clear quote before any work starts."],
];
function Home() {
  return <Layout><div className="homepage">
    <section className="hero"><div className="home-wrap"><div>
      <Eyebrow>AI automation for Indian businesses</Eyebrow>
      <h1>Your business.<br/><em>Automated by agents.</em></h1>
      <p className="lede">The repetitive office work your team does by hand (reading documents, entering data, chasing follow-ups, building reports) done automatically. Every day.</p>
      <div className="ctas"><CallButton/><Button asChild variant="outline" className="site-btn site-btn-ghost"><Link to="/" hash="how">See how it works</Link></Button></div>
      <div className="trust"><span className="eyebrow">Works with</span>{['Tally','Zoho Books','Excel','Gmail','WhatsApp'].map((tool,i) => <span className="contents" key={tool}>{i > 0 && <span className="dot"/>}<span>{tool}</span></span>)}<span className="dot"/><span className="more-tools">+ more</span></div>
    </div><ToolsFlow/></div></section>
    <section className="stats"><div className="home-wrap grid">
      <div className="stat"><div className="num">{DELIVERY.serverReadyHours}<sup>hrs</sup></div><b>Your private server, ready</b><p>Set up, secured and monitored, from sign-off.</p></div>
      <div className="stat"><div className="num">{DELIVERY.firstAutomationWeeks}<sup>weeks</sup></div><b>To your first automations</b><p>Built around your process and tested before they go live.</p></div>
      <div className="stat"><div className="num">24/7</div><b>Monitored around the clock</b><p>Problems are caught early, not when a customer complains.</p></div>
      <div className="stat"><div className="num">India</div><b>Where your data is stored</b><p>On a server dedicated to your business, not a shared cloud.</p></div>
    </div></section>
    <section className="sec"><div className="home-wrap"><SectionHead index="01" label="The problem" title="Sound familiar?">Most businesses don't have a people problem. They're losing hours every day to work a machine should be doing.</SectionHead>
      <ul className="problems">{['Reports compiled manually every morning','Problems discovered after they become crises',"Decisions made on yesterday's data",'Follow-ups missed, leads going cold','Manual work stopping you from scaling'].map((p,i) => <li key={p}><span className="n">0{i+1}</span>{p}</li>)}</ul><p className="kicker">This is what Zetus AI eliminates.</p>
    </div></section>
    <section className="sec bg-soft" id="automate"><div className="home-wrap"><SectionHead index="02" label="What we automate" title="The work your team does by hand. Handled.">Each agent does one job from start to finish. These are the places most businesses start.</SectionHead>
      {capabilities.map((c,i) => <details className="cap" open={i === 0} key={c.title}><summary><span className="n">0{i+1}</span><h3>{c.title}</h3><span className="chips">{c.chips.map(chip => <span className="chip" key={chip}>{chip}</span>)}</span><span className="plus"><Plus size={16}/></span></summary><div className="body">{c.body}</div></details>)}
    </div></section>
    <section className="sec"><div className="home-wrap"><SectionHead index="03" label="Examples" title="What an agent could do for you.">An agent is a small piece of software that does one job start to finish. Here are four examples of the kind of work agents take over. Yours would be built around your own process.</SectionHead>
      <div className="feature"><div className="flow"><FreightBillExample/></div><div className="txt"><div><span className="tag">Example · Transport &amp; logistics</span><h3>Delivery paperwork that enters itself</h3></div><div><p>A driver photographs a freight bill and sends it on WhatsApp. The agent reads it, checks it against the trip record and enters it into the accounts system. If something doesn't match, like an amount that differs from the trip record, it's flagged for your team instead of guessed.</p><p className="outcome">✓ No retyping · ✓ Errors caught before they reach the books</p></div></div></div>
      <div className="pair"><div className="mini"><div className="viz"><GstMatchExample/></div><div className="body"><span className="tag">Example · Accounting &amp; CA firms</span><h3>GST matching, line by line</h3><p>Each month, an agent matches GST purchase records against the books. Instead of checking every line, the accountant reviews only the mismatches.</p><p className="outcome">✓ Only the exceptions need a person</p></div></div>
      <div className="mini"><div className="viz"><MorningReportExample/></div><div className="body"><span className="tag">Example · Any business</span><h3>The morning report, already done</h3><p>The daily report your team builds by hand from Tally, Excel sheets and emails arrives on your phone every morning, ready before you are.</p><p className="outcome">✓ Decisions made on today's numbers</p></div></div></div>
      <div className="feature lead-card"><div className="flow"><LeadFollowUpExample/></div><div className="txt"><div><span className="tag">Example · Sales &amp; enquiries</span><h3>No enquiry left waiting</h3></div><div><p>When an enquiry comes in from your website, email or WhatsApp, the agent replies straight away, logs it in your CRM and follows up on schedule. As soon as the customer responds, your sales team takes over.</p><p className="outcome">✓ Every lead gets a reply · ✓ Your team talks only to interested buyers</p></div></div></div>
    </div></section>
    <section className="sec bg-soft" id="how"><div className="home-wrap"><SectionHead index="04" label="How it works" title="Live in weeks, not months.">A clear path from the first conversation to agents doing your work every day, and getting better at it.</SectionHead>
      <div className="steps">{steps.map((s,i) => <div className="stepc" key={s.title}><span className="n">0{i+1}</span><h3>{s.title}</h3><div className="when">{s.when}</div><p>{s.body}</p><ul>{s.items.map(item => <li key={item}>{item}</li>)}</ul></div>)}</div>
    </div></section>
    <section className="sec" id="why"><div className="home-wrap"><SectionHead index="05" label="Why Zetus" title="How we're different.">Automation is only useful if you can trust it. Everything we build starts there.</SectionHead>
      <div className="why">{reasons.map(({icon:Icon,title,body}) => <div className="whyc" key={title}><span className="ic"><Icon size={22}/></span><h3>{title}</h3><p>{body}</p></div>)}</div><p className="mt-7"><Link to="/why-choose-zetus-ai" className="font-semibold text-primary">See everything that makes Zetus different →</Link></p>
    </div></section>
    <section className="sec bg-soft"><div className="home-wrap faq-grid"><div><Eyebrow index="06">FAQ</Eyebrow><h2>Questions we hear often.</h2><p className="lede mt-[18px]">Something else on your mind? <Link to="/contact" className="font-medium text-primary">Ask us directly →</Link></p></div><div>{faqs.map(([question,answer],i) => <details className="faq" open={i === 0} key={question}><summary>{question}<span className="plus"><Plus size={16}/></span></summary><p>{answer}</p></details>)}</div></div></section>
    <section className="cta"><div className="home-wrap"><h2>Ready to see what's possible?</h2><p>Every business is different. Your automation should be too.</p><CallButton/></div></section>
  </div></Layout>;
}
