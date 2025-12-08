# NOIC Academy Recruitment Chatbot

An interactive, front-end-only assistant that helps future NOIC Academy students explore academic pathways, admissions steps, residence options, and ways to contact the school. The experience mirrors the tone and highlights from [noic.ca](https://noic.ca/), so counsellors can embed it into landing pages or microsites for recruiting events.

## What’s inside
- **Chat-first flow** – Quick topic chips, follow-up suggestions, and contextual CTAs keep prospects moving toward application or a call with admissions.
- **NOIC-specific knowledge base** – Responses cite verified information from public NOIC pages (IGCSE/A-Level overview, online OSSD inspection notes, residence details, contact directory, etc.).
- **Zero build setup** – Plain HTML, CSS, and vanilla JS; just open the page in a browser or serve statically.
- **Mobile-ready layout** – Responsive grid keeps the hero story, chat pane, and insights cards readable on tablets and phones.

## Run locally
1. From the repository root, open `index.html` in any modern browser.
2. Start chatting—no backend, API keys, or build steps required.

If you prefer a local web server (for live reload or to avoid CORS restrictions in future integrations), run something like `npx serve .` and visit the printed URL.

## Customization
- **Add new topics:** Extend the `knowledgeBase` array inside `chatbot.js`. Each entry can define keywords, HTML-formatted responses, suggested follow-up prompts, and CTA buttons.
- **Change branding:** Update colors, typography, or layout tokens at the top of `styles.css`.
- **Embed elsewhere:** Drop the `section.chat-panel` markup plus the script onto any page and keep or remove the hero/insights columns as needed.

## Content sources
Key facts embedded in the assistant were pulled on Dec 8, 2025 from the public NOIC website:
- [https://noic.ca/](https://noic.ca/) – navigation, contact banner, global positioning statements.
- [https://noic.ca/igcse-a-levels/](https://noic.ca/igcse-a-levels/) – Cambridge & Pearson program details, teacher highlights.
- [https://noic.ca/noic-online/](https://noic.ca/noic-online/) – Online/blended OSSD inspection summary, live + asynchronous hour breakdown, partner institutions.
- [https://noic.ca/contact-us/](https://noic.ca/contact-us/) – Department emails, phone extensions, residence address.

Feel free to update the copy whenever NOIC publishes new statistics or pathways. The chatbot is intentionally simple so it can evolve into a fully automated assistant later (LLM integration, CRM capture, etc.).