import React, { useEffect, useRef, useState } from "react";
import { FaCommentDots, FaTimes } from "react-icons/fa";
import "./Chatbot.css";

const initialMessages = [
  {
    role: "assistant",
    text: "Hi! I’m Saurabh’s portfolio assistant. Ask me about his work, skills, projects, or how to get in touch.",
  },
];

const getReply = (question) => {
  const text = question.toLowerCase();

  if (
    /chatbot|yourself|who are you|your name|what are you|are you (an? )?(ai|human)/.test(
      text,
    )
  ) {
    return "I’m a simple, rule-based assistant built into this portfolio. I answer using the information on this site; I’m not a generative AI model and don’t have personal experiences.";
  }

  if (/^(hi|hello|hey)\b/.test(text)) {
    return "Hello! What would you like to know about Saurabh’s skills, experience, or projects?";
  }

  if (/help|what can you|topics|ask you/.test(text)) {
    return "You can ask about Saurabh’s profession, skills, Superchat internship, projects, or contact details.";
  }

  if (/experience|intern|worked|superchat|accrehealth|strikin/.test(text)) {
    return "Saurabh worked as a UI Developer Intern at Superchat LLC in Hyderabad from November 2025 to March 2026. He contributed to product builds including Accrehealth, Strikin, and SuperchatAI.";
  }

  if (/skill|technology|tech stack|know how|proficien/.test(text)) {
    return "His listed skills include React, JavaScript, HTML, CSS, MongoDB, Node.js/API development, Tailwind CSS, and Bootstrap.";
  }

  if (/project|portfolio|built|gen.?ai|job preparation|hospital|grocyqueen/.test(text)) {
    return "Projects include a GenAI Job Preparation Platform (MERN and Gemini), a Hospital Booking Management System, GrocyQueen, a to-do app, an e-commerce app, a weather app, Quiz Guru, and a food delivery app. Visit the Project section to explore them.";
  }

  if (
    /about me|about saurabh|who is saurabh|profession|career|job|role|developer|what do you do/.test(
      text,
    )
  ) {
    return "Saurabh is a React-focused full-stack web developer who builds responsive web applications. His portfolio highlights frontend development as well as work with Node.js, APIs, and MongoDB.";
  }

  if (/contact|email|phone|reach|hire/.test(text)) {
    return "You can email Saurabh at saurbhkmishra@gmail.com or call +91 6205721723. The Contact section also has a message form.";
  }

  if (/location|where.*(live|based)|from/.test(text)) {
    return "The portfolio lists Saurabh’s location as Noida, Uttar Pradesh, India.";
  }

  return "I don’t have that detail in the portfolio yet. I can answer questions about Saurabh’s profession, experience, skills, projects, and contact information.";
};

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState(initialMessages);
  const conversationRef = useRef(null);

  useEffect(() => {
    if (isOpen && conversationRef.current) {
      conversationRef.current.scrollTop = conversationRef.current.scrollHeight;
    }
  }, [isOpen, messages]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const submittedQuestion = question.trim();

    if (!submittedQuestion) {
      return;
    }

    setMessages((currentMessages) => [
      ...currentMessages,
      { role: "user", text: submittedQuestion },
      { role: "assistant", text: getReply(submittedQuestion) },
    ]);
    setQuestion("");
  };

  return (
    <div className="portfolio-chatbot">
      {isOpen && (
        <section
          className="chatbot-panel"
          role="dialog"
          aria-label="Portfolio assistant"
        >
          <div className="chatbot-header">
            <div>
              <strong>Portfolio Assistant</strong>
              <span>Answers from this portfolio</span>
            </div>
            <button
              className="chatbot-close"
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
            >
              <FaTimes aria-hidden="true" />
            </button>
          </div>

          <div
            className="chatbot-messages"
            ref={conversationRef}
            role="log"
            aria-live="polite"
            aria-relevant="additions"
          >
            {messages.map((message, index) => (
              <p
                className={`chatbot-message chatbot-message--${message.role}`}
                key={`${message.role}-${index}`}
              >
                {message.text}
              </p>
            ))}
          </div>

          <form className="chatbot-form" onSubmit={handleSubmit}>
            <label className="chatbot-sr-only" htmlFor="chatbot-question">
              Ask a question about Saurabh
            </label>
            <input
              id="chatbot-question"
              type="text"
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Ask about Saurabh..."
              autoComplete="off"
            />
            <button type="submit" disabled={!question.trim()}>
              Send
            </button>
          </form>
        </section>
      )}

      <button
        className="chatbot-toggle"
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close portfolio assistant" : "Ask about Saurabh"}
      >
        {isOpen ? (
          <FaTimes aria-hidden="true" />
        ) : (
          <FaCommentDots aria-hidden="true" />
        )}
        <span>{isOpen ? "Close chat" : "Ask about me"}</span>
      </button>
    </div>
  );
};

export default Chatbot;
