import Link from "next/link";
import {
  FaFacebookF,
  FaGithub,
  FaHandsHelping,
  FaInstagram,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FiMail, FiMapPin } from "react-icons/fi";

const socials = [
  { icon: <FaFacebookF />, href: "https://facebook.com", label: "Facebook" },
  { icon: <FaXTwitter />, href: "https://x.com", label: "X" },
  { icon: <FaInstagram />, href: "https://instagram.com", label: "Instagram" },
  { icon: <FaGithub />, href: "https://github.com", label: "GitHub" },
];

const Footer = () => {
  return (
    <footer className="bg-neutral text-neutral-content">
      <div className="h-1.5 bg-linear-to-r from-primary via-secondary to-accent"></div>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link
            href="/"
            className="flex items-center gap-2 text-2xl font-extrabold text-primary"
          >
            <FaHandsHelping />
            <span>
              Soho<span className="text-secondary">jog</span>
            </span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed opacity-80">
            A community platform where neighbors create, join and track social
            service events across Dhaka. Small acts, shared together.
          </p>
          <div className="mt-5 flex gap-2">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="btn btn-circle btn-sm btn-outline border-neutral-content/40 text-neutral-content hover:border-secondary hover:bg-secondary hover:text-secondary-content"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-lg font-semibold text-secondary">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm opacity-80">
            <li>
              <Link href="/" className="hover:text-primary">Home</Link>
            </li>
            <li>
              <Link href="/events" className="hover:text-primary">Upcoming Events</Link>
            </li>
            <li>
              <Link href="/create-event" className="hover:text-primary">Create Event</Link>
            </li>
            <li>
              <Link href="/joined-events" className="hover:text-primary">Joined Events</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-lg font-semibold text-secondary">
            Event Types
          </h3>
          <ul className="space-y-2 text-sm opacity-80">
            <li>Cleanup Drives</li>
            <li>Tree Plantation</li>
            <li>Donation Programs</li>
            <li>Food Distribution</li>
            <li>Health Camps</li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-lg font-semibold text-secondary">Contact</h3>
          <ul className="space-y-3 text-sm opacity-80">
            <li className="flex items-start gap-2">
              <FiMapPin className="mt-0.5 shrink-0 text-primary" />
              Road 27, Dhanmondi, Dhaka 1209
            </li>
            <li className="flex items-center gap-2">
              <FiMail className="shrink-0 text-primary" />
              hello@sohojog.org
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-neutral-content/10 py-5 text-center text-sm opacity-70">
        © {new Date().getFullYear()} Sohojog. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;