import { FormEvent } from "react";

interface ContactFormProps {
  fallbackEmail: string;
}

const ContactForm = ({ fallbackEmail }: ContactFormProps) => {
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const subject = String(formData.get("subject") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(email)) {
      const emailInput = form.elements.namedItem("email") as HTMLInputElement | null;
      emailInput?.setCustomValidity("Please enter a valid email address.");
      emailInput?.reportValidity();
      return;
    }

    const emailInput = form.elements.namedItem("email") as HTMLInputElement | null;
    emailInput?.setCustomValidity("");

    const whatsappMessage = [
      "New portfolio contact request:",
      `Name: ${name}`,
      `Email: ${email}`,
      `Subject: ${subject}`,
      `Message: ${message}`
    ].join("\n");

    const mailSubject = `Portfolio Contact: ${subject}`;
    const mailBody = [
      "New portfolio contact request:",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      "",
      message
    ].join("\n");
    const mailtoUrl = `mailto:${fallbackEmail}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;

    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappNumber = "917083348167";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    const whatsappWindow = window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    if (!whatsappWindow) {
      window.location.href = mailtoUrl;
      form.reset();
      return;
    }

    // If WhatsApp does not successfully take over, fall back to the system email client.
    const fallbackTimer = window.setTimeout(() => {
      window.location.href = mailtoUrl;
    }, 1800);

    const clearFallbackTimer = () => {
      window.clearTimeout(fallbackTimer);
      window.removeEventListener("blur", clearFallbackTimer);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        clearFallbackTimer();
      }
    };

    window.addEventListener("blur", clearFallbackTimer, { once: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    form.reset();
  };

  return (
    <form onSubmit={onSubmit} className="glass-panel p-6 sm:p-8">
      <h3 className="mb-5 text-xl font-semibold text-slate-900 dark:text-slate-100">Send a Message</h3>

      <div className="grid gap-4">
        <label className="grid gap-2 text-sm text-slate-700 dark:text-slate-300">
          Name
          <input
            name="name"
            type="text"
            placeholder="Your Name"
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30 dark:border-slate-700 dark:bg-slate-900 dark:focus:border-brand-400"
            required
          />
        </label>

        <label className="grid gap-2 text-sm text-slate-700 dark:text-slate-300">
          Email
          <input
            name="email"
            type="email"
            placeholder="you@example.com"
            pattern="^[^\s@]+@[^\s@]+\.[^\s@]{2,}$"
            title="Please enter a valid email address"
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30 dark:border-slate-700 dark:bg-slate-900 dark:focus:border-brand-400"
            required
          />
        </label>

        <label className="grid gap-2 text-sm text-slate-700 dark:text-slate-300">
          Subject
          <input
            name="subject"
            type="text"
            placeholder="How can I help?"
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30 dark:border-slate-700 dark:bg-slate-900 dark:focus:border-brand-400"
            required
          />
        </label>

        <label className="grid gap-2 text-sm text-slate-700 dark:text-slate-300">
          Message
          <textarea
            name="message"
            rows={5}
            placeholder="Write your message"
            className="resize-none rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30 dark:border-slate-700 dark:bg-slate-900 dark:focus:border-brand-400"
            required
          />
        </label>
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex items-center rounded-lg bg-gradient-to-r from-brand-600 to-accent-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
      >
        Send Message
      </button>
    </form>
  );
};

export default ContactForm;
