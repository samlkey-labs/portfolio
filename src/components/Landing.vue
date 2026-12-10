<template>
  <div>
    <div class="content">
      <div class="sections-wrapper" ref="sectionsWrapper">
        <Home></Home>
        <AboutMe></AboutMe>
        <Languages></Languages>
        <Projects></Projects>
        <Contact></Contact>
        <Footer></Footer>
      </div>
    </div>

    <!-- Navigation dots -->
    <nav class="nav-dots" aria-label="Page navigation">
      <button
        v-for="(label, i) in sectionLabels"
        :key="i"
        class="nav-dot"
        :class="{ active: currentPage === i }"
        :aria-label="`Go to ${label}`"
        :title="label"
        @click="navigateTo(i)"
      ></button>
    </nav>

    <ScrollBar ref="scrollBar" @navigate="handleNavigate"></ScrollBar>
  </div>
</template>

<script>
  import Footer from './Footer.vue';
  import Home from './Home.vue'
  import Contact from './Contact.vue';
  import AboutMe from './AboutMe.vue';
  import ScrollBar from './ScrollBar.vue';
  import Languages from './Languages.vue';
  import Projects from './Projects.vue'

  export default {
    name: 'Landing',
    components: {
      Footer,
      Home,
      Contact,
      AboutMe,
      ScrollBar,
      Languages,
      Projects
    },
    data() {
      return {
        currentPage: 0,
        sectionLabels: ['Home', 'About', 'Skills', 'Projects', 'Contact', 'Footer']
      }
    },
    methods: {
      handleNavigate(index) {
        const wrapper = this.$refs.sectionsWrapper;
        if (wrapper) {
          wrapper.style.transform = `translateY(-${index * 100}dvh)`;
          this.currentPage = index;
        }
      },
      navigateTo(index) {
        this.$refs.scrollBar?.goToPage(index);
      }
    },
    mounted() {
      window.scrollTo(0, 0);
      this._navHandler = (e) => this.navigateTo(e.detail.index);
      window.addEventListener('portfolio-navigate', this._navHandler);
    },
    unmounted() {
      window.removeEventListener('portfolio-navigate', this._navHandler);
    }
  }
</script>
<style src="../css/App.scss" lang="scss" />
