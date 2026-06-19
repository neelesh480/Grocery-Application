import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    global: 'window', // Define 'global' as 'window' for browser compatibility
  },
  optimizeDeps: {
    // ensure MUI and its utils/icons are pre-bundled by Vite
    include: [
      '@mui/material',
      '@mui/material/utils',
      '@mui/icons-material',
      // add specific problematic icon/utils if necessary
      '@mui/icons-material/SpatialAudioOffOutlined',
      '@mui/icons-material/utils/createSvgIcon',
      'jspdf',
      'jspdf-autotable',
      'core-js',
      'sockjs-client', // Ensure sockjs-client is also pre-bundled
      'stompjs'        // Ensure stompjs is also pre-bundled
    ],
    esbuildOptions: {
      target: 'es2020'
    }
  },
  ssr: {
    // avoid excluding MUI from SSR externalization so it's properly transformed
    noExternal: [
      '@mui/material',
      '@mui/material/utils',
      '@mui/icons-material'
    ]
  },
  build: {
    commonjsOptions: {
      // transform mixed ESM/CJS modules so CJS from node_modules doesn't leak to the browser
      transformMixedEsModules: true,
      include: [/node_modules/]
    }
  }
})
