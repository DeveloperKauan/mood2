import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'
export default defineConfig({plugins:[react(),tailwindcss()],resolve:{alias:{'@':fileURLToPath(new URL('./src',import.meta.url))}},build:{lib:{entry:fileURLToPath(new URL('./src/main.tsx',import.meta.url)),name:'ProbLabGlass',formats:['iife'],fileName:()=> 'glass-ui.bundle.js',cssFileName:'glass-ui'},outDir:'dist',emptyOutDir:true}})
