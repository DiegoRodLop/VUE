<template>
    <input type="text" @keydown.enter="obtenerUsuario" v-model="user" :disabled="loading">
    <div v-if="fail">
        <p>{{ error }}</p>
    </div>
    <div v-if="userValid">
        <img :src="userData.avatar_url">
        <p>{{ userData.login }}</p>
        <a :href="userData.html_url">Enlace a GitHub</a>
        <br />
        <br/>
        <button @click="obtenerRepositorios">Repositorios</button>
    </div>
    <div v-if="repoValid && userValid">
        <h2>Repositorios</h2>
        <GitHubRepo v-for="repo in repoData" :key="repo.id" :repo="repo">

        </GitHubRepo>
    </div>
  
</template>

<script>
import GitHubRepo from "./GitHubRepo.vue";

export default {
  name: 'GitHub',
  data(){
    return{
        user: "",
        userData: {},
        userValid:false,
        repoData: {},
        repoValid: false,
        fail: false
    } 
  },
  methods: {
        obtenerUsuario: async function (event) {

            event.preventDefault();
            this.error = "";
            this.userValid = false;
            this.repoValid = false;

            const url = "https://api.github.com/users/" + this.user;

            try{
                const response = await fetch(url);

                if(!response.ok){
                    this.error = "El usuario no existe";
                    this.userValid = false;
                    this.fail = true;
                    return;
                }

                const data = await response.json();
                this.userData = data;
                this.userValid = true;
                this.fail = false;
            }
            catch(err){
                this.err = "El sistema ha fallado";
                this.fail = true;
                console.log(err);
            }
        },

        obtenerRepositorios: async function (events) {

            events.preventDefault();
            this.repoValid = false;
            this.fail = false;
            this.error = "";

            const response = await fetch(this.userData.repos_url);

            try{
                if(!response.ok){
                    this.error = "No tiene repositorios"
                    this.fail = true;
                    return;
                }

                const data = await response.json();
                this.repoData = data;
                this.repoValid = true;
                this.fail = false;
            }
            catch(err){
                this.err = "El sistema ha fallado";
                this.fail = true;
                console.log(err);
            }

            
        }
  },

  components: {GitHubRepo},
  props: {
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