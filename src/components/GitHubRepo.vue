<template>
    <div class="repositorios">
        <a :href="repo.html_url" :title="repo.description">{{ repo.full_name }}</a>
        <span style="text-align: right">{{ repo.forks_count }}</span>
    </div>
   
  
</template>

<script>

export default {
  name: 'GitHubRepo',
  props: {
    repo: Object
  }
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
h3 {
  margin: 40px 0 0;
}
ul {
  list-style-type: none;
  padding: 0;
}
li {
  display: inline-block;
  margin: 0 10px;
}
a {
  color: #42b983;
}
</style>