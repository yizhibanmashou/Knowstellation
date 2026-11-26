import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import llmHandler from './api/llm.js';

function localLlmHandlerPlugin(): Plugin {
  return {
    name: 'local-llm-handler',
    configureServer(server) {
      server.middlewares.use('/api/llm', (request, response, next) => {
        void llmHandler(request, response).catch(next);
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  for (const [name, value] of Object.entries(env)) {
    if (name.startsWith('DEEPSEEK_') || name.startsWith('LLM_')) process.env[name] = value;
  }

  return {
    plugins: [react(), localLlmHandlerPlugin()],
    optimizeDeps: {
      entries: ['index.html'],
    },
    server: {
      port: 5173,
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('/node_modules/three/examples/')) return 'three-postprocessing';
            if (id.includes('/node_modules/three/')) return 'three';
            if (id.includes('/node_modules/@xyflow/')) return 'xyflow';
            if (id.includes('/node_modules/katex/')) return 'katex';
          },
        },
      },
    },
  };
});
