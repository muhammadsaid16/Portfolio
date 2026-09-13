// profile.ts — identity data. Factual only: what the user provided or what is verifiable.
// No invented stats, roles, clients, or history.

export const profile = {
  name: "Hyro",
  role: "Frontend-first full-stack developer",
  positioning: "I build polished products, developer tools, and web applications.",
  github: {
    label: "github.com/muhammadsaid16",
    url: "https://github.com/muhammadsaid16",
  },
  phone: {
    display: "01 20 636 3468",
    raw: "01206363468",
    tel: "tel:+201206363468",
  },
} as const;
