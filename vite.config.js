import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // 👇 Adicione este bloco de código
  server: {
    watch: {
      usePolling: true,
    },
    host: true, // Garante que o servidor seja acessível fora do container
    strictPort: true,
    port: 4000,
  },
});
