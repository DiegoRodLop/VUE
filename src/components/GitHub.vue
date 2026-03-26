<template>
    <input type="text" @keydown.enter="obtenerUsuario" v-model="user" :disabled="loading">
    <div v-if="fail">
        {{ error }}
    </div>
    <div v-if="userValid">
        <img :src="userData.avatar_url">
        <br />
        <p>{{ userData.login }}</p>
        <br />
        <a :href="userData.html_url">Enlace a GitHub</a>
        <br />
        <button @click="obtenerRepositorios">Repositorios</button>
    </div>
    <div v-if="repoValid && userValid">
        <h3>Repositorios</h3>
        <GitHubRepo v-for="repo in repos" :key="repo.id" :repo="repo">

        </GitHubRepo>
    </div>
  
</template>

<script>
import GitHubRepo from './GitHubRepo.vue';

export default {
  name: 'GitHub',
  components: {GitHubRepo},
  props: {
  },
  data: function(){
    return {
        user: "",
        userData: [],
        userValid: false,
        repos: [],
        repoValid: false,
        fail: false,
        error: ""
    }
  },
  methods: {

    obtenerUsuario: async function(event){
        event.preventDefault();

        const url = "https://api.github.com/users/" + this.user;

        const response = await fetch(url);

        if(!response.ok){
            this.fail = true;
            this.error = "El usuario no se encuentra";
            this.userValid = false
        }

        this.userValid = true;

        const data = await response.json();

        this.userData = data;
        this.fail = false;
    },

    obtenerRepositorios: async function(event){

        event.preventDefault();
        const url = this.userData.repos_url;

        const response = await fetch(url);

        if(!response.ok){
            this.fail = true;
            this.error = "No tiene repositorios";
            this.repoValid = false;
        }

        this.repoValid = true;

        const data = await response.json();

        this.repos = data;
        this.fail = false;

    }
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