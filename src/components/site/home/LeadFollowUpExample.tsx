import { useIllustration } from "./useIllustration";
function finish(root: HTMLDivElement) { root.querySelectorAll('.enq,.tl-step').forEach(el => el.classList.add('on')); const track = root.querySelector<HTMLElement>('.tl-track i'); if (track) track.style.width = '100%'; }
async function run(root: HTMLDivElement, { wait }: { wait: (ms: number) => Promise<void> }) {
  root.querySelectorAll('.enq,.tl-step').forEach(el => el.classList.remove('on')); const track = root.querySelector<HTMLElement>('.tl-track i'); if (track) track.style.width = '0%'; await wait(600); root.querySelector('.enq')?.classList.add('on'); await wait(800);
  for (const [i,step] of [...root.querySelectorAll('.tl-step')].entries()) { if (track) track.style.width = `${i/3*100}%`; await wait(i === 0 ? 100 : 550); step.classList.add('on'); await wait(900); }
  await wait(3800);
}
export function LeadFollowUpExample() {
  const ref = useIllustration(run,finish);
  return <div className="lead-wrap" ref={ref} aria-hidden="true"><div className="enq"><div className="enq-hd"><span className="new">New enquiry · Website</span><span>10:42 AM</span></div><b>Priya Nair</b><small>Nair Foods</small><p>“Can you share a quote for 200 cartons a month?”</p></div>
    <div className="tl"><div className="tl-track"><i/></div><div className="tl-steps">{[["+2 min","Instant reply","Email with quote and catalogue"],["+5 min","Logged in CRM","New lead, assigned to sales"],["Day 2","Follow-up sent","WhatsApp: “Any questions on the quote?”"],["Day 3","✓ Customer replied","Handed to your sales team"]].map(([when,title,body],i) => <div className={`tl-step ${i === 3 ? 'final' : ''}`} key={when}><span className="dot"/><span className="when">{when}</span><div className="tl-card"><b>{title}</b><small>{body}</small></div></div>)}</div></div>
  </div>;
}
