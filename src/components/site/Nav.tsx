import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

function NavigationLinks({ close }: { close?: () => void }) {
  return <><Link to="/" hash="how" onClick={close}>How it works</Link><Link to="/" hash="automate" onClick={close}>What we automate</Link><Link to="/why-choose-zetus-ai" onClick={close}>Why Zetus</Link><Link to="/about" onClick={close}>About us</Link></>;
}
export function Nav() {
  const [open,setOpen] = useState(false);
  return <header className="site-header"><div className="site-wrap">
    <Link to="/" className="site-logo" aria-label="Zetus AI home">ZETUS <span>AI</span></Link>
    <nav className="site-links" aria-label="Main navigation"><NavigationLinks/></nav>
    <div className="flex items-center gap-2"><Button asChild className="site-btn site-btn-primary site-btn-sm"><Link to="/contact">Book a call →</Link></Button><Button variant="ghost" size="icon" className="site-menu-toggle" onClick={() => setOpen(v => !v)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-navigation">{open ? <X size={22}/> : <Menu size={22}/>}</Button></div>
  </div>{open && <nav id="mobile-navigation" className="site-mobile-menu min-[901px]:hidden" aria-label="Mobile navigation"><NavigationLinks close={() => setOpen(false)}/></nav>}</header>;
}
