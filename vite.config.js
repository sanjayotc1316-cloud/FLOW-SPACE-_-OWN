
import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
    input: {
        main: resolve(import.meta.dirname, 'index.html'),
        tasks: resolve(import.meta.dirname, 'tasks.html')
    }
});
