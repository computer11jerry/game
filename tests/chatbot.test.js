import { matchResponse, knowledgeBase, quickPrompts } from "../chatbot.js";

const assert = (condition, message) => {
  if (!condition) {
    throw new Error(message);
  }
};

const scenarios = [
  { query: "How do I apply to NOIC?", expected: "admissions" },
  { query: "Tell me about Grade 12 courses", expected: "programs" },
  { query: "What scholarships can I get?", expected: "scholarships" },
  { query: "Do you have residence near campus?", expected: "residence" },
  { query: "I want online classes", expected: "online" },
  { query: "How can I contact an advisor?", expected: "contact" },
];

scenarios.forEach(({ query, expected }) => {
  const response = matchResponse(query);
  assert(response, `Expected a response for "${query}"`);
  assert(
    response.id === expected,
    `Expected topic "${expected}" for "${query}", got "${response.id}"`
  );
});

assert(
  knowledgeBase.length >= 6,
  `Expected at least 6 knowledge entries, got ${knowledgeBase.length}`
);

assert(
  quickPrompts.length >= 4,
  `Expected quick prompts to be seeded, got ${quickPrompts.length}`
);

const unknown = matchResponse("What sports teams do you have?");
assert(
  !unknown,
  "Unexpected match for an unknown topic, fallback should handle this later."
);

console.log("Chatbot keyword matching tests passed.");
