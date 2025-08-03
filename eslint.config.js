import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  { files: ["**/*.{js,mjs,cjs}"], plugins: { js }, extends: ["js/recommended", 'eslint:recommended', 'airbnb-base', 'plugin:prettier/recommended' ], languageOptions: { globals: globals.browser }, rules: {
    // Nếu bạn muốn Prettier báo lỗi như một lỗi ESLint
    'prettier/prettier': 'error',
    // ... các quy tắc tùy chỉnh khác (ví dụ: tắt console.log trong production)
    'no-console': process.env.NODE_ENV === 'production' ? 'error' : 'off',
    'import/prefer-default-export': 'off', // Airbnb specific rule you might want to disable for vanilla js
  } },
]);
