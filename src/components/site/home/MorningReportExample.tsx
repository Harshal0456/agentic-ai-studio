import { useIllustration } from "./useIllustration";
const heights = [48,62,40,70,55,66,84];
const values = [184500,46,62000];
export function formatReportValue(index: number, progress: number) { return `${index === 1 ? '' : '₹'}${Math.round((values[index] ?? 0) * progress).toLocaleString('en-IN')}`; }
function numbers(root: HTMLDivElement, progress: number) { root.querySelectorAll('.kpis b').forEach((el,i) => { el.textContent = formatReportValue(i,progress); }); }
function finish(root: HTMLDivElement) { root.querySelectorAll('.src,.rep-card').forEach(el => el.classList.add('on')); numbers(root,1); root.querySelectorAll<HTMLElement>('.bars i').forEach((el,i) => { el.style.height = `${heights[i] ?? 0}px`; }); }
async function run(root: HTMLDivElement, { wait, frame }: { wait: (ms: number) => Promise<void>; frame: (callback: FrameRequestCallback) => void }) {
  root.querySelectorAll('.src,.rep-card').forEach(el => el.classList.remove('on')); numbers(root,0); root.querySelectorAll<HTMLElement>('.bars i').forEach(el => { el.style.height = '0px'; }); await wait(700);
  for (const chip of root.querySelectorAll('.src')) { chip.classList.add('on'); await wait(480); }
  await wait(250); root.querySelector('.rep-card')?.classList.add('on'); await wait(350);
  const start = performance.now(); const tick = (time: number) => { const t = Math.min((time-start)/1100,1); numbers(root,1-Math.pow(1-t,3)); if (t < 1) frame(tick); }; frame(tick);
  for (const [i,bar] of [...root.querySelectorAll<HTMLElement>('.bars i')].entries()) { bar.style.height = `${heights[i] ?? 0}px`; await wait(90); }
  await wait(470); await wait(5200);
}
export function MorningReportExample() {
  const ref = useIllustration(run, finish);
  return <div className="rep" ref={ref} aria-hidden="true"><div className="rep-src"><small>Compiling from</small>{['Tally','Excel','Gmail'].map(s => <span className="src" key={s}>{s}</span>)}</div>
    <div className="rep-card"><div className="rep-hd"><span className="av">Z</span><div><b>Good morning! Your daily report</b><small>Sat, 7 Dec · 8:00 AM</small></div></div>
      <div className="kpis"><div><small>Sales yesterday</small><b>₹1,84,500</b></div><div><small>Orders</small><b>46</b></div><div><small>Overdue</small><b className="warn">₹62,000</b></div></div>
      <div className="bars">{heights.map((h,i) => <i key={h} className={`${i === 6 ? 'today ' : ''}bar-${i}`}/>)}</div><div className="bar-lbl">{['S','M','T','W','T','T','F'].map((day,i) => <span key={i}>{day}</span>)}</div>
      <div className="rep-note">⚠ 2 payments overdue · reminders already sent</div>
    </div>
  </div>;
}
