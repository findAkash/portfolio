import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

import { cloudflare } from "@cloudflare/vite-plugin";

// https://vitejs.dev/config/
export default defineConfig({
  // base: 'www.akashkarmacharya.com.np/portfolio/',
  plugins: [react(), cloudflare()],
});