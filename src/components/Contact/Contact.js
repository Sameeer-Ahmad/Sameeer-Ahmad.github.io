import { useState } from "react";
import { pill } from "../../styles";
import Section from "../Section";

const FORM_URL = "https://formspree.io/f/xkndepek";

const links = [
  {
    label: "Email",
    text: "ahmad17sameer@gmail.com",
    href: "mailto:ahmad17sameer@gmail.com",
  },
  {
    label: "LinkedIn",
    text: "Sameer Ahmad",
    href: "https://www.linkedin.com/in/sameer-ahmad-aa985428b/",
  },
  {
    label: "GitHub",
    text: "Sameeer-Ahmad",
    href: "https://github.com/Sameeer-Ahmad",
  },
];

const labelClass = "block text-sm font-semibold";
const fieldClass =
  "block w-full rounded-none border-b-[1.5px] border-edge bg-transparent py-2.5 text-xl leading-[1.4] transition-[border-color] placeholder:text-[#77777a] hover:border-[#8a8a8c] focus:border-ink focus:shadow-[0_1.5px_0_theme(colors.ink)] focus:outline-none";

const Field = ({ id, label, ...input }) => (
  <div>
    <label className={labelClass} htmlFor={id}>
      {label}
    </label>
    <input id={id} className={`${fieldClass} min-h-[50px]`} {...input} />
  </div>
);

const Contact = () => {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");

  const sendMessage = async (event) => {
    event.preventDefault();
    const form = event.target;
    const message = Object.fromEntries(new FormData(form));
    setSending(true);
    setStatus("");
    try {
      const response = await fetch(FORM_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(message),
      });
      if (!response.ok) throw new Error("Message not sent");
      form.reset();
      setStatus(`Thank you, ${message.username}. Your message has been sent.`);
    } catch (error) {
      setStatus("Your message was not sent. Please try again, or email me.");
    }
    setSending(false);
  };

  return (
    <Section id="contact" title="Contact">
      <div className="mt-7 grid gap-3.5 lg:mt-12 lg:grid-cols-[5fr_7fr] lg:gap-4.5">
        <div className="flex flex-col justify-between gap-14 rounded-[22px] bg-ink px-5.5 pb-3.5 pt-7.5 text-white lg:rounded-card lg:px-10 lg:pb-6.5 lg:pt-11">
          <p className="text-balance text-[clamp(27px,2.9vw,42px)] font-bold leading-[1.1] tracking-[-0.03em] font-wide">
            Send me a message about a role or a project.
          </p>
          <ul>
            {links.map(({ label, text, href }) => (
              <li key={label} className="border-t border-[#3a3a3d] py-[5px]">
                <a
                  className="group -mx-4 flex min-h-[54px] flex-wrap items-center justify-between gap-x-4 gap-y-0.5 rounded-[14px] px-4 py-2 transition-[background-color,color] hover:bg-white hover:text-ink focus-visible:bg-white focus-visible:text-ink"
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                >
                  <span className="text-sm text-mute transition-[color] group-hover:text-inherit group-focus-visible:text-inherit">
                    {label}
                  </span>
                  <b className="font-semibold [overflow-wrap:anywhere]">
                    {text}
                  </b>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <form
          className="grid gap-x-6 gap-y-6.5 rounded-[22px] bg-white px-5.5 pb-6.5 pt-7.5 sm:grid-cols-2 lg:gap-x-9 lg:gap-y-8.5 lg:rounded-card lg:px-10 lg:pb-9 lg:pt-11"
          onSubmit={sendMessage}
        >
          <Field
            id="name"
            label="Name"
            name="username"
            autoComplete="name"
            placeholder="Your full name"
            required
          />
          <Field
            id="email"
            label="Email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            required
          />
          <Field
            id="phone"
            label="Phone (optional)"
            name="phoneNumber"
            type="tel"
            autoComplete="tel"
            placeholder="Your phone number"
          />
          <Field
            id="subject"
            label="Subject"
            name="subject"
            placeholder="Role, project or question"
            required
          />
          <div className="col-span-full">
            <label className={labelClass} htmlFor="message">
              Message
            </label>
            <textarea
              id="message"
              className={`${fieldClass} min-h-24 resize-none [field-sizing:content]`}
              name="message"
              rows="3"
              placeholder="A few lines are enough"
              required
            />
          </div>
          <div className="col-span-full flex flex-wrap items-center gap-x-5 gap-y-3">
            <button
              type="submit"
              className={`${pill} bg-ink px-6.5 text-white max-sm:w-full max-sm:text-center`}
              disabled={sending}
            >
              {sending ? "Sending" : "Send message"}
            </button>
            <p
              className="flex-[1_1_220px] text-sm leading-[1.4] max-sm:text-center"
              role="status"
            >
              {status}
            </p>
          </div>
        </form>
      </div>
    </Section>
  );
};

export default Contact;
