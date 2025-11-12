// rollup.config.js
import { terser } from "rollup-plugin-terser";

export default {
  input: "src/youverify-module.js",
  output: {
    file: "dist/youverify-module.min.js",
    format: "iife",
    name: "YouverifyModule", // ✅ crée la variable globale accessible dans le navigateur
  },
  plugins: [terser()],
};
