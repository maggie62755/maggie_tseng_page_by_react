import React, { useEffect, useState } from "react";
import "./Contact.css";
import SectionHeader from "../components/SectionHeader";

const EMAIL = "maggie62755@gmail.com";

const contactMethods = [
  { type: "Email", value: EMAIL, link: `mailto:${EMAIL}`, icon: "email-svgrepo-com.svg" },
  { type: "LinkedIn", value: "linkedin.com/in/maggie62755", link: "https://linkedin.com/in/maggie62755", icon: "linkedin_logo.svg" },
  { type: "GitHub", value: "github.com/maggie62755", link: "https://github.com/maggie62755", icon: "github_icon.svg" },
];

/** Maggie's local time, refreshed every minute; late at night it says so. */
function useTaiwanTime() {
  const read = () => {
    const now = new Date();
    const time = now.toLocaleTimeString("en-GB", { timeZone: "Asia/Taipei", hour: "2-digit", minute: "2-digit" });
    const hour = Number(now.toLocaleString("en-GB", { timeZone: "Asia/Taipei", hour: "2-digit", hour12: false }));
    return { time, asleep: hour < 7 };
  };
  const [state, setState] = useState(read);
  useEffect(() => {
    const id = window.setInterval(() => setState(read()), 60_000);
    return () => window.clearInterval(id);
  }, []);
  return state;
}

const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const { time, asleep } = useTaiwanTime();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <div className="page-container">
      <SectionHeader id="contact" />

      <ul className="contact-methods">
        {contactMethods.map((method) => {
          const external = method.type !== "Email";
          return (
            <li key={method.type} className="contact-card">
              <span className="contact-icon">
                <img src={`${import.meta.env.BASE_URL}images/contact/${method.icon}`} alt="" width={24} height={24} />
              </span>
              <span className="contact-type meta">{method.type}</span>
              <a
                href={method.link}
                className="contact-link"
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
              >
                {method.value}
                {external && <span className="visually-hidden"> (opens in a new tab)</span>}
              </a>
              {method.type === "Email" && (
                <button type="button" className="contact-copy meta" onClick={copyEmail}>
                  {copied ? "Copied ✓" : "Copy"}
                </button>
              )}
            </li>
          );
        })}
      </ul>

      <p className="contact-time meta" aria-live="polite">
        <span className="contact-time__dot" aria-hidden="true" />
        It's {time} in Taiwan (GMT+8){asleep ? " — I'm probably asleep, but I'll read it in the morning." : "."}
      </p>
      <span className="visually-hidden" role="status">{copied ? "Email address copied" : ""}</span>
    </div>
  );
};

export default Contact;
