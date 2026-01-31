<script setup lang="ts">
import { themeProps } from '../logic/theme'
import ThemeProvider from '../components/ThemeProvider.vue'
import TextoMateria from '../components/TextoMateria.vue'

const props = defineProps(themeProps)
</script>

<template>
  <div class="slidev-layout cover-layout p-0">
    <ThemeProvider v-bind="props">

      <div class="absolute top-0 left-0 w-full h-21" :style="{ background: props.secondaryColor }"></div>
      <div class="absolute top-0 left-0 w-full h-20" :style="{ background: props.primaryColor }"></div>

      <div class="absolute top-21 left-0 w-full h-25 z-10" style="background: white"></div>

      <div 
        class="absolute top-6 left-1/2 -translate-x-1/2 w-38 h-38 rounded-full z-5" 
        :style="{ background: props.secondaryColor }"
      ></div>


      <div class="absolute top-7 left-1/2 -translate-x-1/2 w-36 h-36 rounded-full bg-white z-10"></div>
      <img 
        src="../img/Logo_Unison.png" 
        class="absolute top-10 left-1/2 -translate-x-1/2 w-auto h-30 z-20"
      >

      <div class="h-full pt-48 px-20 flex flex-col items-center text-center">
        <slot />
      </div>

      <img 
        src="../img/Unison_Letragrama.png" 
        class="absolute bottom-11 left-1/2 -translate-x-1/2 w-auto h-7 opacity-30"
      >

      <div class="absolute bottom-0 left-0 w-full h-6" :style="{ background: props.secondaryColor }"></div>
      <div class="absolute bottom-0 left-0 w-full h-5" :style="{ background: props.primaryColor }"></div>
      <div class="absolute bottom-0 left-1/2 -translate-x-1/2 w-120 h-5" :style="{ background: props.tertiaryColor }"></div>

      <TextoMateria />

      <div class="absolute bottom-0 right-11 text-white z-10 h-4 flex items-center text-[11px] font-aptos">
        13/01/2025
      </div>

      <div class="absolute bottom-0 left-11 text-white z-10 h-4 flex items-center text-[11px] font-aptos">
        José Luis A. L.
      </div>

    </ThemeProvider>
  </div>
</template>

<style>
/* OPTIMIZACIÓN: Usamos las variables CSS nativas en lugar de v-bind de Vue */

.slidev-layout.cover-layout h1 {
  font-family: 'Roboto Condensed', sans-serif;
  color: var(--theme-primary) !important; /* Antes era v-bind */
  font-size: 55px !important;
  font-weight: 600 !important;
  margin-top: 4rem !important;
  margin-bottom: 0.5rem !important;
  line-height: 1.2;
}

.slidev-layout.cover-layout p {
  color: var(--theme-primary) !important;
  font-weight: 500;
}

.slidev-layout.cover-layout h4 {
  color: #d99e30; /* Si quieres que este también sea dinámico, usa var(--theme-secondary) */
  font-weight: 600 !important;
  font-family: 'Roboto Condensed', sans-serif;
  font-size: 30px !important;
}
</style>