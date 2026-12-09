const id = process.env.VITE_GA_ID || "";
export const analytics = /^G-[A-Z0-9]+$/.test(id)
  ? `<meta name="ga-id" content="${id}"><script defer src="/analytics.js"></script>`
  : "";
