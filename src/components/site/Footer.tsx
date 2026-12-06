import { Link } from "@tanstack/react-router";
export function Footer() {
  return <footer className="site-footer"><div className="site-wrap"><div className="top">
    <div><div className="site-logo">ZETUS <span>AI</span></div><p className="tagline">Your business. Automated by agents.</p></div>
    <div className="col"><h4>Company</h4><Link to="/about">About us</Link><Link to="/why-choose-zetus-ai">Why Zetus</Link><Link to="/contact">Contact</Link></div>
    <div className="col"><h4>Legal</h4><Link to="/privacy-policy">Privacy policy</Link><Link to="/terms-of-service">Terms of service</Link></div>
    <div className="col"><h4>Get in touch</h4><a href="mailto:hello@zetusai.com">hello@zetusai.com</a><Link to="/contact">Book a discovery call</Link></div>
  </div><div className="bottom"><span>© 2026 Zetus AI. All rights reserved.</span><span>Zetus AI™. All other trademarks belong to their respective owners.</span></div></div></footer>;
}
