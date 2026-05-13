import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";

export default defineConfig({
  plugins: [
    react(),
    babel({
      include: /\.(js|jsx|ts|tsx)$/,

      plugins: ["babel-plugin-react-compiler"],
    }),
  ],
});
