import tailwindcss from '@tailwindcss/vite';
import {defineConfig} from 'vite';
import {tanstackRouter} from '@tanstack/router-plugin/vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
    resolve: {
        alias: {
            '@': path.resolve(__dirname, '../'),
            '@common': path.resolve(__dirname, '../common'),
        },
    },
    plugins: [
        tanstackRouter({
            target: 'react',
            autoCodeSplitting: true,
        }),
        react(),
        tailwindcss(),
    ],
    server: {
        proxy: {
            '/api': {
                target: 'http://server:3000',
                changeOrigin: true,
            },
        },
        watch: {
            usePolling: true,
        },
    },
});
