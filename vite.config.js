import { defineConfig } from 'vite'

export default defineConfig({
  // 1. La base debe ser el nombre de tu REPOSITORIO en GitHub entre barras
  base: '/putas-pelis/', 

  // 2. Tu configuración de carpetas actual
  root: 'src',
  publicDir: '../public',
  
  build: {
    outDir: '../dist',
    emptyOutDir: true, // Esto limpia la carpeta dist antes de crear la nueva
  },
})
