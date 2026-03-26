const { defineConfig } = require('@vue/cli-service')

module.exports = defineConfig({
  transpileDependencies: true,
  devServer: {
    host: '0.0.0.0',      // Permite que Docker se comunique con la app
    port: 3000,           // El puerto que espera tu backend
    allowedHosts: 'all'   // Evita el error "Invalid Host Header" al usar proxies/iframes
  }
})
