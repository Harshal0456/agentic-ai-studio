import { useIllustration } from "./useIllustration";
function finish(root: HTMLDivElement) { root.querySelectorAll('.gst-row:not(.head)').forEach(el => { el.classList.remove('checking'); el.classList.add('done'); }); root.querySelector('.gst-foot')?.classList.add('on'); }
async function run(root: HTMLDivElement, { wait }: { wait: (ms: number) => Promise<void> }) {
  root.querySelectorAll('.gst-row').forEach(el => el.classList.remove('checking','done')); root.querySelector('.gst-foot')?.classList.remove('on'); await wait(700);
  for (const row of root.querySelectorAll('.gst-row:not(.head)')) { row.classList.add('checking'); await wait(520); row.classList.remove('checking'); row.classList.add('done'); await wait(120); }
  await wait(300); root.querySelector('.gst-foot')?.classList.add('on'); await wait(4000);
}
export function GstMatchExample() {
  const ref = useIllustration(run, finish);
  return <div className="gst" ref={ref} aria-hidden="true"><div className="gst-hd"><b>GSTR-2B vs purchase register</b><span>Nov 2026</span></div>
    <div className="gst-row head"><span>Invoice</span><span className="num">GSTR-2B</span><span className="num">Books</span><span/></div>
    {[["SV/2231","Shree Traders","12,450","12,450","Matched"],["KT/0918","Kaveri Tyres","8,200","8,200","Matched"],["OM/554","Om Logistics","23,600","23,060","Amount differs"],["MP/112","Mehta Packaging","4,720","—","Not in books"],["RS/7781","Ravi Stationers","1,180","1,180","Matched"]].map(([invoice,name,a,b,status]) => <div key={invoice} className={`gst-row ${status !== 'Matched' ? 'bad' : ''}`}><span><b>{invoice}</b><small>{name}</small></span><span className="num">{a}</span><span className="num">{b}</span><span className={`st ${status === 'Matched' ? 'ok' : 'warn'}`}>{status}</span></div>)}
    <div className="gst-foot">✓ 3 matched · 2 sent to your accountant</div>
  </div>;
}
