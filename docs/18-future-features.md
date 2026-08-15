{
"name": "@clinic-os/desktop",
"version": "0.0.1",
"private": true,
"main": "dist-electron/main.js",
"scripts": {
"dev": "vite",
"build": "tsc && vite build && electron-builder",
"preview": "vite preview"
},
"dependencies": {
"@clinic-os/infrastructure": "workspace:_",
"@clinic-os/shared": "workspace:_",
"react": "^18.2.0",
"react-dom": "^18.2.0"
},
"devDependencies": {
"@types/react": "^18.2.66",
"@types/react-dom": "^18.2.22",
"@vitejs/plugin-react": "^4.2.1",
"electron": "^29.1.5",
"electron-builder": "^24.13.3",
"vite": "^5.1.6",
"vite-plugin-electron": "^0.28.4",
"vite-plugin-electron-renderer": "^0.14.5"
}
}
