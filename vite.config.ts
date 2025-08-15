import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import path from 'path';
import svgr from "vite-plugin-svgr";
const port = Number(process.env.PORT) || 5173;

export default defineConfig({
    plugins: [react(), svgr()],
    resolve: {
        alias: [
            { find: '@apis', replacement: path.resolve(__dirname, 'src/apis') },
            { find: '@assets', replacement: path.resolve(__dirname, 'src/assets') },
            { find: '@atoms', replacement: path.resolve(__dirname, 'src/atoms') },
            { find: '@components', replacement: path.resolve(__dirname, 'src/components') },
            { find: '@container', replacement: path.resolve(__dirname, 'src/container') },
            { find: '@layouts', replacement: path.resolve(__dirname, 'src/layouts') },
            { find: '@pages', replacement: path.resolve(__dirname, 'src/pages') },
            { find: '@styles', replacement: path.resolve(__dirname, 'src/styles') },
            { find: '@types', replacement: path.resolve(__dirname, 'src/types') },
            { find: '@utils', replacement: path.resolve(__dirname, 'src/utils') },
            { find: '@constants', replacement: path.resolve(__dirname, 'src/constants') },
        ],
    },
    server: {
        port,
        watch: {
            ignored: ['**/uploads/**'],
        },
    },
});
