<template>
  <main class="home">
    <WaveBackground />
    <div class="not-found">
      <h1>404</h1>
      <p>That page doesn’t exist</p>
      <RouterLink to="/" class="not-found-link">Back to portfolio</RouterLink>
    </div>
  </main>
</template>

<script>
import WaveBackground from '../components/WaveBackground.vue'

export default {
  name: 'NotFound',
  components: { WaveBackground }
}
</script>

<style scoped>
/* .home (Home.scss) supplies the hero background and contour colour */
.not-found {
  position: relative; /* above the contour lines */
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  text-align: center;
  color: var(--text-colour);
}
.not-found h1 {
  font-family: var(--font-display);
  font-weight: 500;
  letter-spacing: -0.02em;
  font-size: clamp(64px, 15vw, 144px);
  text-wrap: balance;
  margin: 0;
}
.not-found p {
  color: var(--textfade-colour);
  font-size: 18px;
}
.not-found-link {
  padding: 12px 20px;
  border: 1px solid var(--secondary-colour);
  border-radius: 10px;
  color: var(--text-colour);
  text-decoration: none;
}
</style>
