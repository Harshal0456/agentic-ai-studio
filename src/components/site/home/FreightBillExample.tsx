import { useIllustration } from "./useIllustration";
function finish(root: HTMLDivElement) { root.querySelectorAll('.field, .posted').forEach(el => el.classList.add('on')); root.querySelector('.scan')?.classList.remove('go'); }
async function run(root: HTMLDivElement, { wait }: { wait: (ms: number) => Promise<void> }) {
  root.querySelectorAll('.field, .posted').forEach(el => el.classList.remove('on'));
  const scan = root.querySelector('.scan'); scan?.classList.remove('go'); if (scan instanceof HTMLElement) void scan.offsetWidth; scan?.classList.add('go');
  await wait(900);
  for (const field of root.querySelectorAll('.field')) { field.classList.add('on'); await wait(450); }
  await wait(300); root.querySelector('.posted')?.classList.add('on'); await wait(3600);
}
export function FreightBillExample() {
  const ref = useIllustration(run, finish);
  return <div className="d-wrap" aria-hidden="true" ref={ref}>
    <div className="receipt"><div className="scan"/><h4>FREIGHT BILL</h4><div className="scrib"/>
      {[["Bill no.","SV/2231"],["Date","06-12-26"],["GSTIN","27ABCDE1234F1Z5"],["Freight","10,550"],["GST 18%","1,899"],["Total","12,450"]].map(([label,value]) => <div className={`ln ${label === 'Total' ? 'font-bold' : ''}`} key={label}><span>{label}</span><span>{value}</span></div>)}
      <div className="scrib short"/><div className="stamp">RECEIVED</div>
    </div><div className="d-arrow"><span>→</span><small>reads &amp; checks</small></div>
    <div className="record"><div className="hd"><b>Purchase entry</b><span className="d-chip">Agent</span></div>
      {[["Bill","SV/2231"],["Date","6 Dec 2026"],["GSTIN","27ABCDE1234F1Z5"],["Amount","₹12,450"],["Ledger","Freight inward"]].map(([label,value]) => <div className={`field ${label === 'Amount' ? 'flag' : ''}`} key={label}><span>{label}</span><em>{value}{label === 'Amount' && <small>Trip record: ₹12,400</small>}</em><i>{label === 'Amount' ? '!' : '✓'}</i></div>)}
      <div className="posted">✓ Entered in Tally · 1 line flagged</div>
    </div>
  </div>;
}
