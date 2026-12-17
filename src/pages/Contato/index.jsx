import { useState } from "react";

const textos = {
  pt: {
    title: "Contato",
    description: "Dúvidas, sugestões, parcerias ou ajuda? Envie sua mensagem para nós!",
    topic: "Sobre o que é a mensagem?",
    subjects: ["Preciso de ajuda", "Quero dar uma sugestão", "Propor parceria", "Outro assunto"],
    name: "Nome completo",
    email: "E-mail",
    message: "Mensagem",
    submit: "Enviar",
    sending: "Enviando...",
    success: "Mensagem enviada com sucesso! Obrigada pelo contato.",
    failure: "Não foi possível enviar a mensagem. Tente novamente mais tarde.",
  },
  en: {
    title: "Contact",
    description: "Questions, suggestions, partnerships or help? Send us your message!",
    topic: "What is the message about?",
    subjects: ["I need help", "I want to give a suggestion", "Propose a partnership", "Other subject"],
    name: "Full name",
    email: "Email",
    message: "Message",
    submit: "Send",
    sending: "Sending...",
    success: "Message sent successfully. Thank you for contacting us.",
    failure: "We could not send your message. Please try again later.",
  },
};

function Contato() {
  const [language, setLanguage] = useState("pt");
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const copy = textos[language];

  async function handleSubmit(event) {
    event.preventDefault();
    setSending(true);
    setStatus("");
    const form = event.currentTarget;

    try {
      const response = await fetch("https://formspree.io/f/xrblgdeq", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });

      if (!response.ok) throw new Error("Contact form request failed.");
      form.reset();
      setStatus(copy.success);
    } catch {
      setStatus(copy.failure);
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="contato-main">
      <div className="form-panel">
        <div className="language-switcher" aria-label="Idioma">
          <button type="button" aria-pressed={language === "pt"} onClick={() => setLanguage("pt")}>
            Português
          </button>
          <button type="button" aria-pressed={language === "en"} onClick={() => setLanguage("en")}>
            English
          </button>
        </div>
        <h1>{copy.title}</h1>
        <p>{copy.description}</p>
        {status && (
          <p className={status === copy.success ? "form-success" : "form-error"} role={status === copy.success ? "status" : "alert"}>
            {status}
          </p>
        )}
        <form className="app-form form-contato" onSubmit={handleSubmit}>
          <fieldset>
            <legend>{copy.topic}</legend>
            {copy.subjects.map((subject, index) => (
              <label className="checkbox-label" key={subject}>
                <input type="checkbox" name="assunto[]" value={textos.pt.subjects[index]} />
                {subject}
              </label>
            ))}
          </fieldset>
          <label htmlFor="contact-name">{copy.name}</label>
          <input id="contact-name" name="nome" type="text" required />
          <label htmlFor="contact-email">{copy.email}</label>
          <input id="contact-email" name="email" type="email" required />
          <label htmlFor="contact-message">{copy.message}</label>
          <textarea id="contact-message" name="mensagem" rows="6" required />
          <button className="btn" type="submit" disabled={sending}>
            {sending ? copy.sending : copy.submit}
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contato;
