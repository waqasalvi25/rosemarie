import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Send } from "lucide-react";
import { contactSchema, submitContact } from "@/lib/contact";

type FieldName = "name" | "email" | "subject" | "message";
type FieldErrors = Partial<Record<FieldName, string>>;

export function ContactForm() {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  const [sent, setSent] = useState(false);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries()) as Record<FieldName | "trap", string>;
    const result = contactSchema.safeParse(values);

    if (!result.success) {
      const nextErrors: FieldErrors = {};
      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as FieldName;
        if (!nextErrors[field]) nextErrors[field] = issue.message;
      });
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setFailed(false);
    setPending(true);

    try {
      const response = await submitContact(result.data);
      if (response.ok) {
        form.reset();
        setSent(true);
      } else {
        setFailed(true);
      }
    } catch {
      setFailed(true);
    } finally {
      setPending(false);
    }
  };

  if (sent) {
    return (
      <div className="contact-success" role="status">
        <span className="contact-success-icon"><Check aria-hidden="true" /></span>
        <p className="eyebrow">Message received</p>
        <h2>Thank you for reaching out.</h2>
        <p>Your message has been sent to the author’s website team.</p>
        <button type="button" className="text-link" onClick={() => setSent(false)}>
          Send another message <ArrowUpRight aria-hidden="true" />
        </button>
      </div>
    );
  }

  const fieldProps = (name: FieldName) => ({
    name,
    id: `contact-${name}`,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
    onChange: () => setErrors((current) => ({ ...current, [name]: undefined })),
  });

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate>
      <div className="form-trap" aria-hidden="true">
        <label htmlFor="contact-trap">Leave this field empty</label>
        <input id="contact-trap" name="trap" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="form-row">
        <div className="form-field">
          <label htmlFor="contact-name">Name</label>
          <input {...fieldProps("name")} type="text" autoComplete="name" maxLength={100} placeholder="Your name" />
          {errors.name && <p className="form-error" id="contact-name-error">{errors.name}</p>}
        </div>
        <div className="form-field">
          <label htmlFor="contact-email">Email</label>
          <input {...fieldProps("email")} type="email" autoComplete="email" maxLength={254} placeholder="you@example.com" />
          {errors.email && <p className="form-error" id="contact-email-error">{errors.email}</p>}
        </div>
      </div>
      <div className="form-field">
        <label htmlFor="contact-subject">Subject</label>
        <input {...fieldProps("subject")} type="text" maxLength={150} placeholder="What would you like to talk about?" />
        {errors.subject && <p className="form-error" id="contact-subject-error">{errors.subject}</p>}
      </div>
      <div className="form-field">
        <label htmlFor="contact-message">Message</label>
        <textarea {...fieldProps("message")} rows={6} maxLength={5000} placeholder="Write your message here…" />
        {errors.message && <p className="form-error" id="contact-message-error">{errors.message}</p>}
      </div>
      {failed && (
        <p className="form-submit-error" role="alert">Your message could not be sent. Please try again.</p>
      )}
      <button type="submit" className="button button-primary form-submit" disabled={pending}>
        {pending ? "Sending your message…" : "Send message"}
        <Send aria-hidden="true" />
      </button>
      <p className="form-privacy">Your details are used only to respond to your message.</p>
    </form>
  );
}
