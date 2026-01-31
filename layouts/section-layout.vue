<script setup lang="ts">
// Definimos las props
const props = defineProps({
  background: {
    type: String,
    default: '#00529e', // Azul original
  },
  h1Color: {
    type: String,
    default: 'white',   // Blanco original
  },
  h4Color: {
    type: String,
    default: '#fbc624', // Amarillo original
  }
});
</script>

<template>
  <div 
    class="slidev-layout my-section text-center"
    :style="{ 
      backgroundColor: props.background,
      '--my-h1-color': props.h1Color,
      '--my-h4-color': props.h4Color 
    }"
  >
    <div class="pt-45"></div>

    <slot />
  </div>
</template>

<style>

@import url('https://fonts.googleapis.com/css2?family=Roboto+Condensed:ital,wght@0,300..700;1,300..700&family=Roboto:ital,wght@0,100..900;1,100..900&display=swap');

/* Estilos globales para este layout */

.slidev-layout.my-section h1 {
  /* Usamos la variable --my-h1-color */
  color: var(--my-h1-color, white) !important;
  font-weight: 700 !important;
  margin-bottom: 0.5rem !important;
  font-size: 55px !important;
  font-family: 'Roboto Condensed', sans-serif;
}

.slidev-layout.my-section h4 {
  /* Usamos la variable --my-h4-color */
  color: var(--my-h4-color, #fbc624) !important;
  font-weight: 700 !important;
  font-family: 'Roboto Condensed', sans-serif;
  font-size: 30px !important;
}
</style>