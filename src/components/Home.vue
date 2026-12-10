<template>
  <div class="home" id="homeScroll" name="scroll">
    <WaveBackground />
    <div class="hero">
      <h1 class="hero-name">Sam Key</h1>

      <p class="hero-role">Software engineer, full stack and cyber security</p>

      <p class="hero-desc">
        I build and maintain business-critical systems in .NET, Blazor and
        React, most recently for one of the UK’s largest water utilities
      </p>

      <div class="hero-ctas">
        <button class="cta-primary" @click="openResume">
          View resume
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fill-rule="evenodd"
              d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
              clip-rule="evenodd"
            />
          </svg>
        </button>
        <button class="cta-secondary" @click="scrollToContact">
          Get in touch
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import WaveBackground from "./WaveBackground.vue";

export default {
  name: "Home",
  components: { WaveBackground },
  methods: {
    openResume() {
      this.$router.push("/resume");
    },
    scrollToContact() {
      window.dispatchEvent(
        new CustomEvent("portfolio-navigate", { detail: { index: 4 } }),
      );
    },
  },
};
</script>

<style src="../css/Home.scss" lang="scss" />
