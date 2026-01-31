<script setup lang="ts">
import { themeProps } from '../logic/theme'
import ThemeProvider from '../components/ThemeProvider.vue'
import TextoMateria from '../components/TextoMateria.vue'

const props = defineProps(themeProps)
</script>

<template>
  <div class="slidev-layout end-layout p-0">
    <ThemeProvider v-bind="props">

        <div class="absolute top-0 left-0 w-full h-8" :style="{ background: props.secondaryColor }"></div>
        <div class="absolute top-0 left-0 w-full h-7" :style="{ background: props.primaryColor }"></div>
        
        <br><br><br><br><br><br>
        
        <slot />
        
        <div class="absolute bottom-0 left-0 w-full h-6" :style="{ background: props.secondaryColor }"></div>
        <div class="absolute bottom-0 left-0 w-full h-5 bg-[#00529e]"></div>
        
    </ThemeProvider>
</div>
</template>

<style>
.slidev-layout.end-layout h1 {
  font-family: 'Roboto Condensed', sans-serif;
  color: var(--theme-primary) !important; /* Optimizado */
  font-size: 55px !important;
  font-weight: 600 !important;
  margin-top: 3.5rem !important;
  margin-bottom: 0.5rem !important;
  line-height: 1.2;
}

.slidev-layout.end-layout p {
  color: var(--theme-primary) !important; /* Optimizado */
  font-weight: 500;
}

.slidev-layout.end-layout h4 {
  color: #d99e30;
  font-weight: 600 !important;
  font-family: 'Roboto Condensed', sans-serif;
  font-size: 25px !important;
}
</style>