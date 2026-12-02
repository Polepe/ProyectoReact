import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";

export default defineConfig(
  {
    files: ["**/*.{js,ts,tsx}"],
    extends: [tseslint.configs.recommended],
  },
  {
    ignores: ["dist"],
  },
);
