<template>
  <div class="main" id="top" :class="mode" >
    <Header :mode="mode" @toggle="toggle"></Header>
    <div class="content" :class="{ 'no-overflow': $route.meta.hideOverflow }">
      <RouterView></RouterView>
    </div>
  </div>
</template>

<script> 
  import { useRouter } from 'vue-router'
  import { onMounted } from 'vue'
  import Header from './components/Header.vue'
  import { BANNER_CONTENT, CAT_ASCII } from './static/constants'

  export default {
    name: 'App',
    data() {
      return {
        mode: localStorage.getItem('theme') || 'dark'
      }
    },
    components: {
      Header
    },
    methods: {
      toggle () {
        this.mode = this.mode === 'dark' ? 'light' : 'dark'
        localStorage.setItem('theme', this.mode)
      }
    },
    mounted(){ 
      console.log(CAT_ASCII + BANNER_CONTENT);
      window.scrollTo(0, 0);
    },
    setup(){
      const router = useRouter()

      onMounted(() => {
        router.afterEach((to) => {
          document.body.style.overflow = to.meta.hideOverflow ? 'hidden' : 'auto'

          window.scrollTo({
            top: 0,
            left: 0,
            behavior: 'smooth', // Optional: smooth scroll
          });
        })
      })
    }
  }
</script>
<style src="./css/App.scss" lang="scss" />
