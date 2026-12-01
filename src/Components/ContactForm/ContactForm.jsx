import "./ContactForm.css";
import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ContactForm = ({ embedded = false }) => {
  const form = useRef();
  const [charCount, setCharCount] = useState(1000);

  const handleTextChange = (e) => {
    setCharCount(1000 - e.target.value.length);
  };

  const sendEmail = (e) => {
    e.preventDefault();

    const serviceId = "service_wwyxdb2";
    const templateId = "template_6hlsqyk";
    const publicKey = "VjMzJjX6yW1uH2_Q0";

    emailjs.sendForm(serviceId, templateId, form.current, publicKey).then(
      (result) => {
        toast.success("Message Sent Successfully!", {
          position: "top-right",
          autoClose: 3000,
          theme: "colored",
        });
        console.log(result.text);
        form.current.reset();
        setCharCount(1000);
      },
      (error) => {
        toast.error(" Failed to send message!", {
          position: "top-right",
          autoClose: 3000,
          theme: "colored",
        });
        console.error(error.text);
      }
    );
  };

  return (
    <>
      <section className="contact" aria-labelledby="contact-title">
        <div className="contact-card">
          <div className="contact-intro">
            <span className="contact-eyebrow">
              <span className="contact-status-dot" aria-hidden="true" />
              LET&apos;S CONNECT
            </span>
            <h2 id="contact-title">Let&apos;s make something meaningful.</h2>
            <p>
              Have an idea, a project, or just want to say hello? Send a
              message and let&apos;s start a conversation.
            </p>
            <div className="contact-note">
              <span className="contact-note-mark" aria-hidden="true">
                ✳
              </span>
              <span>
                <strong>Good things start with a hello.</strong>
                <small>I&apos;ll get back to you as soon as I can.</small>
              </span>
            </div>
          </div>

          <div className="contact-form-panel">
            <div className="contact-form-heading">
              <span>YOUR NEXT BIG IDEA</span>
              <h3>Tell me about it</h3>
            </div>
            <form ref={form} onSubmit={sendEmail} id="form">
              <div className="form-row">
                <div className="contact-field">
                  <label htmlFor="contact-name">Your name</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="user_name"
                    placeholder="e.g. Alex Morgan"
                    autoComplete="name"
                    required
                  />
                </div>
                <div className="contact-field">
                  <label htmlFor="contact-email">Email address</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="user_email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                  />
                </div>
                <div className="contact-field contact-field-wide">
                  <label htmlFor="contact-phone">Phone number</label>
                  <input
                    id="contact-phone"
                    type="tel"
                    name="user_phone"
                    placeholder="10-digit phone number"
                    autoComplete="tel"
                    inputMode="numeric"
                    pattern="[0-9]{10}"
                    title="Enter a 10-digit phone number"
                    required
                  />
                </div>
              </div>

              <div className="contact-field textarea-wrapper">
                <label htmlFor="contact-message">Your message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  maxLength="1000"
                  placeholder="A little about what you have in mind..."
                  className="msgbox"
                  required
                  onChange={handleTextChange}
                  aria-describedby="charCount"
                />
                <div className="char-count" id="charCount" aria-live="polite">
                  {charCount} characters left
                </div>
              </div>

              <button type="submit" className="btn">
                Send your message <span aria-hidden="true">↗</span>
              </button>
              <p className="contact-privacy-note">
                Your details are only used to reply to your message.
              </p>
            </form>
          </div>
        </div>
      </section>

      {!embedded && <ToastContainer />}
    </>
  );
};

export default ContactForm;
