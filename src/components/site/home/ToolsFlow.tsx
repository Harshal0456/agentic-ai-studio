export function ToolsFlow() {
  return <div className="art-flow" aria-hidden="true"><svg className="f-svg" viewBox="0 0 560 470">
    <defs><linearGradient id="fhub" x1="0" y1="0" x2="1" y2="1"><stop offset="0" className="hub-start"/><stop offset="1" className="hub-end"/></linearGradient><filter id="fglow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter></defs>
    <text className="f-col" x="8" y="28">COMES IN</text><text className="f-col" x="552" y="28" textAnchor="end">GETS DONE</text>
    {[0,1,2,3].map(i => <path key={`L${i}`} id={`fwL${i}`} className={`f-wire ${i === 3 ? 'dash' : ''}`} d={`M186 ${79+i*100} C 216 ${79+i*100}, 208 229, 232 229`}/>)}
    {[0,1,2,3].map(i => <path key={`R${i}`} id={`fwR${i}`} className={`f-wire ${i === 3 ? 'dash' : ''}`} d={`M328 229 C 352 229, 344 ${79+i*100}, 374 ${79+i*100}`}/>)}
    {['L','R'].flatMap(side => [0,1,2,3].map(i => <circle key={`${side}${i}`} r="4" className="f-pkt"><animateMotion dur="2.8s" begin={`-${(i*.7+(side === 'R' ? 1.2 : 0)).toFixed(1)}s`} repeatCount="indefinite"><mpath href={`#fw${side}${i}`}/></animateMotion></circle>))}
    {[["Messages","WhatsApp, Gmail, web forms"],["Documents","PDFs, scans, photos"],["Spreadsheets","Excel, CSV exports"],["+ Your other tools","Ask us about yours"],["Accounting","Tally, Zoho Books"],["Business systems","ERP, CRM, inventory"],["Reports & alerts","On WhatsApp or email"],["+ Anywhere else","Your systems, your format"]].map(([title,subtitle],i) => { const x = i < 4 ? 8 : 374; const y = 50+(i%4)*100; return <g key={title} className={`f-node ${i%4 === 3 ? 'more' : ''}`}><rect x={x} y={y} width="178" height="58" rx="14"/><text className="nt" x={x+16} y={y+25}>{title}</text><text className="ns" x={x+16} y={y+43}>{subtitle}</text></g>; })}
    <circle cx="280" cy="229" r="60" className="hub-glow" opacity=".25" filter="url(#fglow)"/><rect x="232" y="181" width="96" height="96" rx="26" fill="url(#fhub)"/>
    <text x="280" y="225" textAnchor="middle" className="hub-title">ZETUS</text><text x="280" y="244" textAnchor="middle" className="hub-subtitle">AGENTS</text><text className="f-hub" x="280" y="452" textAnchor="middle">READ · CHECK · ENTER</text>
  </svg></div>;
}
