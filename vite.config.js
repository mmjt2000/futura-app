import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
export default defineConfig({
    plugins: [
        react(),
        VitePWA({
            registerType: 'autoUpdate',
            manifest: {
                name: 'FUTURA – Preparación UNAM 2027',
                short_name: 'FUTURA',
                description: 'Mi camino hacia la UNAM',
                theme_color: '#10b981',
                background_color: '#f8fafc',
                display: 'standalone',
                icons: [
                    { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
                    { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
                ],
            },
        }),
    ],
    server: { port: 5173, host: true },
});
