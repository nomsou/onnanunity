import Link from "next/link";
import { Instagram, Linkedin } from "lucide-react";
import { Brand, Office } from "./Editorial";
import { services } from "@/lib/company";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Brand />
            <p>
              Engineering, construction and real estate development.
              <br />
              Established in 1999.
            </p>
          </div>
          <div>
            <h2>Expertise</h2>
            {services.map((s) => (
              <Link key={s.href} href={s.href}>
                {s.name}
              </Link>
            ))}
          </div>
          <div>
            <h2>Company</h2>
            <Link href="/about">About us</Link>
            <Link href="/projects">Projects</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/projects?filter=Completed">
              Completed developments
            </Link>
          </div>
          <div>
            <h2>Contact</h2>
            <Office />
          </div>
        </div>
        <div className="footline">
          <span>© {new Date().getFullYear()} Onnan Unity Co. Ltd.</span>
          <div>
            <a
              href="https://www.instagram.com/onnanunityco"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram size={16} aria-hidden="true" />
              Instagram
            </a>
            <a
              href="https://www.linkedin.com/company/onnan-unity-company-limited/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin size={16} aria-hidden="true" />
              LinkedIn
            </a>
          </div>
          <a
            className="footer-credit"
            href="https://www.nomso.dev/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Designed &amp; Built by <strong>Nomso</strong>
          </a>
        </div>
      </div>
    </footer>
  );
}
