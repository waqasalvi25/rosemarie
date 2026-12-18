import { ContactForm } from "@/components/ContactForm";
import { useCinematicPage } from "@/lib/cinematic";
import { usePageMeta } from "@/hooks/usePageMeta";

export default function Contact() {
  usePageMeta({
    title: "Contact | Rosemarie Hernandez Walsh",
    description: "Send a message about Peace, Love & War or connect with author Rosemarie Hernandez Walsh's website team.",
  });

  const scope = useCinematicPage<HTMLElement>();
  return (
    <main ref={scope} data-page>
      <section className="contact-hero" aria-labelledby="contact-title">
        <div className="section-shell contact-hero-grid">
          <div>
            <p className="eyebrow eyebrow-light" data-hero-fade>Contact</p>
            <h1 id="contact-title" className="contact-title" aria-label="Every story starts a conversation.">
              <span data-hero-line><span>Every story starts</span></span>
              <span data-hero-line><span><em>a conversation.</em></span></span>
            </h1>
          </div>
          <p data-hero-fade>Whether the memoir resonated with you, you have a question about the book, or you simply want to reach out, you are welcome here.</p>
        </div>
      </section>
      <section className="contact-form-section" aria-labelledby="form-title">
        <div className="section-shell contact-form-grid">
          <div className="contact-form-intro" data-reveal>
            <p className="eyebrow">Write a message</p>
            <h2 className="display-heading" id="form-title">A note is <em>always welcome.</em></h2>
            <p>Share a few details and your message will be sent privately through the website.</p>
            <div className="contact-detail"><span>01</span><p>Your message is stored securely.</p></div>
            <div className="contact-detail"><span>02</span><p>The project owner receives a notification.</p></div>
            <div className="contact-detail"><span>03</span><p>Your information is never displayed publicly.</p></div>
          </div>
          <div data-reveal><ContactForm /></div>
        </div>
      </section>
    </main>
  );
}
