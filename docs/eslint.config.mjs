import js from "@eslint/js";
import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";

const eslintConfig = [
  js.configs.recommended,
  ...nextCoreWebVitals,
  prettier,
  {
    // Nextra _meta files use an anonymous default export by convention.
    files: ["content/**/_meta.js"],
    rules: { "import/no-anonymous-default-export": "off" },
  },
  {
    ignores: [".next/**", "out/**", "public/**", "next-env.d.ts"],
  },
];

export default eslintConfig;
