<template>
  <H2>Buscar usuarios en GitHub</H2>
  <GitHub>

  </GitHub>
</template>

<script>
import GitHub from './components/GitHub.vue';

export default {
  name: 'App',
  components: {
    GitHub
  }
}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
</style>
