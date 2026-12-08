"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navigation } from "@/lib/company";
import { Brand, Action } from "./Editorial";

function Header({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    function update() {
      setScrolled(window.scrollY > 40);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    if (!open) return;
    const button = trigger.current;
    const nav = header.current?.querySelector("nav");
    nav?.querySelector("a")?.focus();
    function dismiss(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        button?.focus();
      }
      if (event.key === "Tab" && nav && button) {
        const last = nav.lastElementChild;
        if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          button.focus();
        }
        if (
          event.shiftKey &&
          document.activeElement === button &&
          last instanceof HTMLElement
        ) {
          event.preventDefault();
          last.focus();
        }
      }
    }
    function wide() {
      if (window.innerWidth > 980) setOpen(false);
    }
    window.addEventListener("resize", wide);
    window.addEventListener("keydown", dismiss);
    return () => {
      window.removeEventListener("keydown", dismiss);
      window.removeEventListener("resize", wide);
    };
  }, [open]);
  return (
    <header
      ref={header}
      className={`site-header ${pathname === "/" && !scrolled && !open ? "overlay" : ""}`}
    >
      <div className="wrap header-row">
        <Brand />
        <button
          ref={trigger}
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
          {open ? "Close" : "Menu"}
        </button>
        <nav
          id="main-nav"
          className={open ? "open" : ""}
          aria-label="Main navigation"
        >
          {navigation.map(([name, url]) => (
            <Link
              key={url}
              href={url}
              aria-current={pathname === url ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {name}
            </Link>
          ))}
          <Link
            className="mobile-enquiry btn"
            href="/contact"
            onClick={() => setOpen(false)}
          >
            Enquire now <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </nav>
        <Action href="/contact">Enquire now</Action>
      </div>
    </header>
  );
}
export default function Navbar() {
  const pathname = usePathname();
  return <Header key={pathname} pathname={pathname} />;
}
