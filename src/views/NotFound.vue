<template>
  <main class="home">
    <WaveBackground />
    <div class="not-found">
      <h1>404</h1>
      <p>That page doesn't exist.</p>
      <a href="/" class="not-found-link">Back to portfolio</a>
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
/* .home (Home.scss) supplies the hero background, wave colour and glow */
.not-found {
  position: relative; /* above the .home::before glow */
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  text-align: center;
  color: var(--text-colour);
}
.not-found h1 {
  font-family: 'ClashDisplay-Bold', 'ClashDisplay-Variable', sans-serif;
  font-size: clamp(4rem, 15vw, 9rem);
  margin: 0;
}
.not-found p {
  color: var(--textfade-colour);
  font-size: 1.1rem;
}
.not-found-link {
  padding: 0.75rem 1.4rem;
  border: 1px solid var(--textaccent-colour);
  border-radius: 9px;
  color: var(--text-colour);
  text-decoration: none;
}
</style>
