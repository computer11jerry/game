const isBrowser = typeof window !== "undefined" && typeof document !== "undefined";

export const knowledgeBase = [
  {
    id: "admissions",
    title: "Admissions overview",
    keywords: [
      "admission",
      "apply",
      "application",
      "enrol",
      "enroll",
      "deadline",
      "requirements",
      "documents",
      "entry",
    ],
    response: `
      <p><strong>Here’s how admissions work at NOIC Academy:</strong></p>
      <ul>
        <li>Intakes for September, February, and rolling online cohorts. Applying 6–8 months ahead keeps visa and course selection smooth.</li>
        <li>Submit the last two years of report cards, passport copy, proof of English (IELTS 6.0 / Duolingo 110) or request a NOIC placement test.</li>
        <li>Once accepted, you’ll receive a Letter of Acceptance for study permit use plus a personalized course plan and mentor assignment.</li>
      </ul>
      <p>Questions? Call <a href="tel:+19054722002">+1 (905) 472-2002 ext. 0</a> or email <a href="mailto:admissions@noic.ca">admissions@noic.ca</a>. Average response time is under 24 hours.</p>
    `,
    followUps: [
      "What scholarships are available?",
      "Which documents do I need to upload?",
    ],
    ctas: [
      { label: "Start application", url: "https://noic.ca/apply/" },
      { label: "Email admissions", url: "mailto:admissions@noic.ca" },
    ],
  },
  {
    id: "programs",
    title: "Academic pathways",
    keywords: [
      "program",
      "course",
      "curriculum",
      "ossd",
      "igcse",
      "a-level",
      "ibdp",
      "subject",
      "grade",
    ],
    response: `
      <p>NOIC Academy offers multiple pathways to meet your university goals:</p>
      <ul>
        <li><strong>Ontario Secondary School Diploma (OSSD):</strong> Ministry-inspected, small classes (~15 students), with AP/OUAC guidance embedded.</li>
        <li><strong>IGCSE (ages 14–16) & A-Levels (16–19):</strong> Authorized Cambridge International & Pearson (Edexcel) centre in Markham and online.</li>
        <li><strong>IBDP support:</strong> Dedicated mentorship for HL/SL course selection and exam readiness.</li>
        <li><strong>Online/Hybrid:</strong> Students outside Canada can join live classes while receiving tutoring through partner institutions worldwide.</li>
      </ul>
      <p>Share your target universities and we’ll recommend the exact credits or subjects needed.</p>
    `,
    followUps: [
      "Can I mix online and in-person courses?",
      "What are popular Grade 12 courses?",
    ],
    ctas: [
      { label: "View course list", url: "https://noic.ca/courses/" },
      { label: "Explore IGCSE/A-Level", url: "https://noic.ca/igcse-a-levels/" },
    ],
  },
  {
    id: "online",
    title: "Online OSSD",
    keywords: ["online", "virtual", "remote", "digital", "classin", "canvas"],
    response: `
      <p>The online OSSD mirrors the on-campus experience:</p>
      <ul>
        <li>32 hours of live teaching + 78 hours of guided asynchronous learning per course, with certified Ontario teachers.</li>
        <li>Assessments invigilated by NOIC staff using Respondus, dual cameras, and proctoring protocols to uphold integrity.</li>
        <li>Partner hubs (Vision Overseas, Beijing Royal Prime) provide in-person tutoring, mentorship, and exam supervision.</li>
        <li>Following the 2024 inspection, the Ministry expanded NOIC’s inspection cycle to 3 years thanks to exemplary delivery.</li>
      </ul>
      <p>You still earn a Canadian OSSD and receive guidance from the Markham campus team.</p>
    `,
    followUps: [
      "How are online exams invigilated?",
      "What technology do I need?",
    ],
    ctas: [
      { label: "Ask about online intake", url: "mailto:info@noic.ca" },
    ],
  },
  {
    id: "residence",
    title: "Residence & care",
    keywords: ["residence", "boarding", "housing", "dorm", "homestay", "finch"],
    response: `
      <p>Students can choose NOIC residence or vetted homestays:</p>
      <ul>
        <li>Residence address: <strong>1760 Finch Ave E, North York, ON M2J 5G3</strong> with 24/7 security, meal plans, and shuttle service to campus.</li>
        <li>On-campus pastoral team monitors academics daily and coordinates medical, wellness, and extracurricular schedules.</li>
        <li>Homestay network available for students who prefer family-style living.</li>
      </ul>
      <p>Let us know your arrival date and dietary needs so we can match the best option.</p>
    `,
    followUps: ["How does the mentor program work?", "Can parents visit the dorms?"],
    ctas: [
      { label: "Email residence", url: "mailto:info@noic.ca" },
      { label: "Residence details", url: "https://noic.ca/residence/" },
    ],
  },
  {
    id: "mentorship",
    title: "Mentor & guidance program",
    keywords: ["mentor", "guidance", "support", "counsellor", "counselor"],
    response: `
      <p>Every student is paired with a mentor teacher and a guidance counsellor who:</p>
      <ul>
        <li>Review progress daily, set weekly study plans, and connect with parents.</li>
        <li>Coach you through OUAC/UCAS/Common App submissions and scholarship essays.</li>
        <li>Coordinate IELTS/TOEFL prep, leadership activities, and competition entries such as CEMC math contests.</li>
      </ul>
      <p>You’ll meet them one-on-one at least biweekly, with additional drop-in hours before major deadlines.</p>
    `,
    followUps: [
      "What extracurriculars can I join?",
      "How do parents stay updated?",
    ],
  },
  {
    id: "scholarships",
    title: "Scholarships & outcomes",
    keywords: ["scholarship", "financial", "aid", "tuition", "grant"],
    response: `
      <p>Recent graduating classes secured impressive results:</p>
      <ul>
        <li><strong>82% scholarship rate</strong> (IBDP graduates achieved 100%).</li>
        <li>Average of <strong>10.6 university offers</strong> per student, including the University of Toronto, UBC, McGill, and top UK/US institutions.</li>
        <li>Over <strong>$2 million CAD</strong> in annual scholarship dollars earned collectively.</li>
      </ul>
      <p>Scholarship coaching starts in Grade 11 with essay reviews, mock interviews, and portfolio polishing.</p>
    `,
    followUps: [
      "What are the tuition fees?",
      "How do I strengthen my application?",
    ],
  },
  {
    id: "contact",
    title: "Talk to a person",
    keywords: ["contact", "phone", "email", "call", "visit", "tour"],
    response: `
      <p>You can reach the team anytime:</p>
      <ul>
        <li><strong>Admissions:</strong> +1 (905) 472-2002 ext. 0 · <a href="mailto:admissions@noic.ca">admissions@noic.ca</a></li>
        <li><strong>Guidance:</strong> +1 (905) 472-2002 ext. 105 · <a href="mailto:guidance@noic.ca">guidance@noic.ca</a></li>
        <li><strong>General:</strong> info@noic.ca · forms on <a href="https://noic.ca/contact-us/" target="_blank" rel="noreferrer">noic.ca/contact-us</a></li>
      </ul>
      <p>Book a virtual meeting or in-person campus visit—just share a few preferred times and we’ll confirm within one business day.</p>
    `,
    followUps: [
      "Can I visit the campus?",
      "Who handles student records?",
    ],
    ctas: [
      { label: "Contact form", url: "https://noic.ca/contact-us/" },
      { label: "Call admissions", url: "tel:+19054722002" },
    ],
  },
];

export const quickPrompts = [
  {
    id: "admissions",
    label: "Admissions timeline",
    prompt: "Can you outline the NOIC admissions timeline?",
  },
  {
    id: "programs",
    label: "Choose my pathway",
    prompt: "Which NOIC program fits my university goals?",
  },
  {
    id: "online",
    label: "Online OSSD",
    prompt: "How does the online OSSD work?",
  },
  {
    id: "residence",
    label: "Residence & care",
    prompt: "Tell me about residence options.",
  },
  {
    id: "scholarships",
    label: "Scholarships",
    prompt: "What scholarships and outcomes can I expect?",
  },
  {
    id: "contact",
    label: "Talk to a human",
    prompt: "How can I reach an admission advisor?",
  },
];

export const fallbackResponses = [
  "I didn’t catch that, but I can help with admissions, programs, residence, scholarships, or student life. Could you ask it another way?",
  "That’s a new one! Try asking about OSSD requirements, online learning, or how to schedule a call with admissions.",
];

const supportsLocalStorage = () => {
  try {
    return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
  } catch {
    return false;
  }
};

export class VisitLogger {
  constructor({ storageKey = "noicVisitLog" } = {}) {
    this.storageKey = storageKey;
    this.state = {
      startedAt: new Date().toISOString(),
      contact: { email: "", phone: "", updatedAt: null },
      activities: [],
    };
    this.restore();
  }

  restore() {
    if (!supportsLocalStorage()) return;
    const raw = window.localStorage.getItem(this.storageKey);
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        this.state = {
          ...this.state,
          ...parsed,
          contact: { ...this.state.contact, ...(parsed.contact ?? {}) },
          activities: Array.isArray(parsed.activities) ? parsed.activities : [],
        };
      }
    } catch {
      // ignore corrupt persisted state
    }
  }

  persist() {
    if (!supportsLocalStorage()) return;
    window.localStorage.setItem(this.storageKey, JSON.stringify(this.state));
  }

  recordQuestion({ question, topicId }) {
    if (!question) return null;
    const entry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      type: "question",
      question,
      topicId: topicId ?? null,
      timestamp: new Date().toISOString(),
    };
    this.state.activities.push(entry);
    this.persist();
    return entry;
  }

  setContact({ email, phone }) {
    const normalizedEmail = typeof email === "string" ? email.trim() : undefined;
    const normalizedPhone = typeof phone === "string" ? phone.trim() : undefined;

    let hasChange = false;
    if (normalizedEmail !== undefined && normalizedEmail !== this.state.contact.email) {
      this.state.contact.email = normalizedEmail;
      hasChange = true;
    }
    if (normalizedPhone !== undefined && normalizedPhone !== this.state.contact.phone) {
      this.state.contact.phone = normalizedPhone;
      hasChange = true;
    }

    if (hasChange) {
      this.state.contact.updatedAt = new Date().toISOString();
      this.persist();
    }

    return { ...this.state.contact };
  }

  getSummary() {
    return JSON.parse(JSON.stringify(this.state));
  }

  getPrintableLog() {
    const lines = [
      `Visit started: ${this.state.startedAt}`,
      `Email: ${this.state.contact.email || "N/A"}`,
      `Phone: ${this.state.contact.phone || "N/A"}`,
      "",
      "Questions asked:",
    ];

    if (!this.state.activities.length) {
      lines.push("- none recorded -");
    } else {
      this.state.activities.forEach((entry, index) => {
        lines.push(
          `${index + 1}. ${entry.timestamp} · ${entry.question}${
            entry.topicId ? ` (topic: ${entry.topicId})` : ""
          }`
        );
      });
    }

    return lines.join("\n");
  }

  reset() {
    this.state = {
      startedAt: new Date().toISOString(),
      contact: { email: "", phone: "", updatedAt: null },
      activities: [],
    };
    this.persist();
  }
}

export const matchResponse = (text, forcedId) => {
  if (forcedId) {
    return knowledgeBase.find((entry) => entry.id === forcedId);
  }

  if (!text) return null;
  const normalized = text.toLowerCase();

  if (["hi", "hello", "hey"].some((greet) => normalized.startsWith(greet))) {
    return {
      title: "Welcome",
      response: `
        <p>Hi there! I can answer questions about admissions, programs, scholarships, residence, and life at NOIC Academy.</p>
        <p>Ask me anything or tap a topic to get started.</p>
      `,
      followUps: quickPrompts.slice(0, 3).map((prompt) => prompt.prompt),
    };
  }

  return knowledgeBase.find((entry) =>
    entry.keywords.some((keyword) => normalized.includes(keyword))
  );
};

if (isBrowser) {
  const feedEl = document.querySelector("#chatFeed");
  const formEl = document.querySelector("[data-chat-form]");
  const inputEl = document.querySelector("[data-chat-input]");
  const promptsEl = document.querySelector("[data-prompts]");
  const logFeedEl = document.querySelector("[data-log-feed]");
  const contactSummaryEl = document.querySelector("[data-contact-summary]");
  const downloadLogBtn = document.querySelector("[data-download-log]");
  const clearLogBtn = document.querySelector("[data-clear-log]");
  const contactFormEl = document.querySelector("[data-contact-form]");
  const contactEmailEl = document.querySelector("[data-contact-email]");
  const contactPhoneEl = document.querySelector("[data-contact-phone]");
  const contactFeedbackEl = document.querySelector("[data-contact-feedback]");

  const visitLogger = new VisitLogger();

  const state = {
    messages: [],
  };

  const timeFormatter = new Intl.DateTimeFormat(undefined, {
    hour: "2-digit",
    minute: "2-digit",
  });
  const dateTimeFormatter = new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });

  const formatTime = () => timeFormatter.format(new Date());
  const formatDateTime = (value) => dateTimeFormatter.format(new Date(value ?? Date.now()));

  let contactFeedbackTimeout;

  function setContactFeedback(message, variant = "neutral") {
    if (!contactFeedbackEl) return;
    contactFeedbackEl.textContent = message;
    if (variant === "error") {
      contactFeedbackEl.dataset.variant = "error";
    } else if (variant === "success") {
      contactFeedbackEl.dataset.variant = "success";
    } else {
      delete contactFeedbackEl.dataset.variant;
    }

    if (contactFeedbackTimeout) {
      window.clearTimeout(contactFeedbackTimeout);
    }

    if (message) {
      contactFeedbackTimeout = window.setTimeout(() => {
        contactFeedbackEl.textContent = "";
        delete contactFeedbackEl.dataset.variant;
      }, 3200);
    }
  }

  function handlePrompt(prompt, topicId) {
    addMessage({ role: "user", content: prompt });
    const response = matchResponse(prompt, topicId);
    visitLogger.recordQuestion({
      question: prompt,
      topicId: response?.id ?? topicId ?? null,
    });
    renderVisitLog();
    setTimeout(() => {
      addMessage({
        role: "bot",
        content:
          response?.response ?? fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)],
        followUps: response?.followUps ?? [],
        ctas: response?.ctas ?? [],
      });
    }, 350);
  }

  function createMessageElement({ role, content, followUps = [], ctas = [] }) {
    const article = document.createElement("article");
    article.className = `message message--${role}`;

    const bubble = document.createElement("div");
    bubble.className = "message__bubble";

    if (role === "user") {
      bubble.textContent = content;
    } else {
      bubble.innerHTML = content;
    }

    const meta = document.createElement("div");
    meta.className = "message__meta";
    meta.textContent = role === "user" ? `You · ${formatTime()}` : `NOIC Advisor · ${formatTime()}`;
    bubble.appendChild(meta);

    if (followUps.length || ctas.length) {
      const actions = document.createElement("div");
      actions.className = "message__actions";

      followUps.forEach((prompt) => {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = prompt;
        button.addEventListener("click", () => handlePrompt(prompt));
        actions.appendChild(button);
      });

      ctas.forEach(({ label, url }) => {
        const link = document.createElement("a");
        link.href = url;
        link.target = url.startsWith("http") ? "_blank" : "_self";
        link.rel = "noreferrer";
        link.className = "button button--ghost";
        link.textContent = label;
        actions.appendChild(link);
      });

      bubble.appendChild(actions);
    }

    article.appendChild(bubble);
    return article;
  }

  function renderMessage(message) {
    const element = createMessageElement(message);
    feedEl.appendChild(element);
    feedEl.scrollTop = feedEl.scrollHeight;
  }

  function addMessage(message) {
    state.messages.push(message);
    renderMessage(message);
  }

  function renderVisitLog() {
    if (!logFeedEl && !contactSummaryEl && !downloadLogBtn) return;
    const summary = visitLogger.getSummary();

    if (logFeedEl) {
      logFeedEl.innerHTML = "";
      if (!summary.activities.length) {
        const emptyState = document.createElement("p");
        emptyState.className = "log-panel__empty";
        emptyState.textContent = "Visitor questions will appear here.";
        logFeedEl.appendChild(emptyState);
      } else {
        const fragment = document.createDocumentFragment();
        summary.activities.forEach((entry) => {
          const article = document.createElement("article");
          article.className = "log-entry";

          const question = document.createElement("p");
          question.className = "log-entry__question";
          question.textContent = entry.question;

          const meta = document.createElement("div");
          meta.className = "log-entry__meta";

          const timeLabel = document.createElement("span");
          timeLabel.textContent = formatDateTime(entry.timestamp);
          meta.appendChild(timeLabel);

          if (entry.topicId) {
            const topicLabel = document.createElement("span");
            topicLabel.className = "log-entry__topic";
            topicLabel.textContent = entry.topicId;
            meta.appendChild(topicLabel);
          }

          article.appendChild(question);
          article.appendChild(meta);
          fragment.appendChild(article);
        });
        logFeedEl.appendChild(fragment);
      }
    }

    if (contactSummaryEl) {
      contactSummaryEl.innerHTML = "";
      const { contact } = summary;
      if (!contact.email && !contact.phone) {
        contactSummaryEl.textContent = "No contact details captured yet.";
      } else {
        const detailLine = document.createElement("span");
        const parts = [];
        if (contact.email) parts.push(`Email: ${contact.email}`);
        if (contact.phone) parts.push(`Phone: ${contact.phone}`);
        detailLine.textContent = parts.join(" · ");
        contactSummaryEl.appendChild(detailLine);

        if (contact.updatedAt) {
          contactSummaryEl.appendChild(document.createElement("br"));
          const stamp = document.createElement("span");
          stamp.className = "log-panel__timestamp";
          stamp.textContent = `Updated ${formatDateTime(contact.updatedAt)}`;
          contactSummaryEl.appendChild(stamp);
        }
      }
    }

    if (downloadLogBtn) {
      const hasData =
        summary.activities.length > 0 || !!summary.contact.email || !!summary.contact.phone;
      downloadLogBtn.disabled = !hasData;
    }
  }

  function handleSubmission(event) {
    event.preventDefault();
    const userInput = inputEl.value.trim();
    if (!userInput) return;
    inputEl.value = "";
    handlePrompt(userInput);
  }

  function handleContactSubmission(event) {
    event.preventDefault();
    const email = contactEmailEl?.value.trim() ?? "";
    const phone = contactPhoneEl?.value.trim() ?? "";
    if (!email && !phone) {
      setContactFeedback("Add an email or phone number before saving.", "error");
      return;
    }

    visitLogger.setContact({ email, phone });
    setContactFeedback("Contact saved to the visit log.", "success");
    contactFormEl?.reset();
    renderVisitLog();
  }

  function handleDownloadLog() {
    const logContent = visitLogger.getPrintableLog();
    const blob = new Blob([logContent], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `noic-visit-log-${new Date().toISOString().split("T")[0]}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(link.href);
  }

  function handleClearLog() {
    if (!window.confirm("Clear the current visit log for this browser session?")) return;
    visitLogger.reset();
    renderVisitLog();
    setContactFeedback("Visit log cleared.", "success");
  }

  function initPrompts() {
    quickPrompts.forEach(({ id, label, prompt }) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "prompt-chip";
      button.textContent = label;
      button.addEventListener("click", () => handlePrompt(prompt, id));
      promptsEl.appendChild(button);
    });
  }

  function init() {
    initPrompts();
    renderVisitLog();
    addMessage({
      role: "bot",
      content: `
        <p>Welcome to NOIC Academy! 🎓</p>
        <p>Tell me your goals (e.g., “I want a Canadian OSSD online”, “What are the residence options?”, “How do scholarships work?”) and I’ll share next steps.</p>
      `,
      followUps: quickPrompts.slice(0, 3).map((prompt) => prompt.prompt),
    });
  }

  formEl.addEventListener("submit", handleSubmission);
  contactFormEl?.addEventListener("submit", handleContactSubmission);
  downloadLogBtn?.addEventListener("click", handleDownloadLog);
  clearLogBtn?.addEventListener("click", handleClearLog);
  init();
}
