import "./Contact.css";
import { useRef } from "react";
import emailjs from "@emailjs/browser";
import { toast } from "react-toastify";

export default function ContactPage() {
  const form = useRef();

  const sendEmail = async (event) => {
    event.preventDefault();
    try {
      const result = await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );
      console.log("EmailJS Success:", result);
      toast.success("Message sent successfully!", {
        position: "top-right",
        autoClose: 3000,
        pauseOnHover: true,
      });
      form.current.reset();
    } catch (error) {
      console.error("EmailJS Error:", error);
      toast.error("Failed to send message!", {
        position: "top-right",
        autoClose: 3000,
        pauseOnHover: true,
      });
    }
  };

  return (
    <section className="contactSection" id="contact">
      <div className="container contactGrid">
        <div className="contactCopy">
          <div className="sectionHeading">
            <span>GET IN TOUCH</span>
            <h2>Let’s Build Something Meaningful.</h2>
          </div>
          <p className="contactIntro">Open to full-stack software engineering roles, internships, and technical collaborations. Feel free to reach out directly or send a message using the form.</p>
          <div className="contactLinks">
            <a href="#contact" className="emailCard"><span>✉</span><div><small>Email</small><strong>Contact via form or LinkedIn</strong></div></a>
            <div>
              <a href="https://github.com/rohitshukla-bhagat" target="_blank" rel="noreferrer">GitHub <span>↗</span></a>
              <a href="https://www.linkedin.com/in/rohitshuklabhagat/" target="_blank" rel="noreferrer">LinkedIn <span>↗</span></a>
            </div>
          </div>
        </div>
        <form className="contactForm" ref={form} onSubmit={sendEmail}>
          <div className="formRow">
            <label>Your Email<input type="email" required name="email" placeholder="you@company.com" /></label>
            <label>Your Name<input type="text" required name="name" placeholder="Alex Rivera" /></label>
          </div>
          <label>Subject<input type="text" required name="title" placeholder="Software Engineering Opportunity" /></label>
          <label>Message<textarea required name="message" rows="4" placeholder="Tell me about your team, role, or project..." /></label>
          <div className="formAction"><span /><button type="submit">Send Message <span>➤</span></button></div>
        </form>
      </div>
    </section>
  );
}
