/** Shared ESLint config for every app/package in the monorepo. */
module.exports = {
  extends: ["next/core-web-vitals", "eslint:recommended"],
  parserOptions: {
    ecmaVersion: "latest",
    sourceType: "module",
  },
  rules: {
    "@next/next/no-html-link-for-pages": "off",
    // Marketing copy is full of contractions ("isn't", "it's") — escaping
    // every apostrophe as &apos; hurts readability for no real benefit.
    "react/no-unescaped-entities": "off",
  },
};
