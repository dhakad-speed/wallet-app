import js from "@eslint/js";
import globals from "globals";
import VITEHooks from "eslint-plugin- VITE-hooks";
import VITERefresh from "eslint-plugin- VITE-refresh";
import tseslint from "typescript-eslint";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      VITEHooks.configs.flat.recommended,
      VITERefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
  },
]);
