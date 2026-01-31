<script setup lang="ts">
import { themeProps } from '../logic/theme'
import ThemeProvider from '../components/ThemeProvider.vue' 
import TextoMateria from '../components/TextoMateria.vue'

const props = defineProps(themeProps)
</script>

<template>
  <div class="slidev-layout content-layout p-0"> 
    <ThemeProvider v-bind="props">
      
      <div class="absolute top-0 left-0 w-full h-8" :style="{ background: props.secondaryColor }"></div>
      <div class="absolute top-0 left-0 w-full h-7" :style="{ background: props.primaryColor }"></div>

      <div class="h-full pt-18 pb-14 px-14">
        <slot />
      </div>

      <img src="../img/Unison_Letragrama.png" class="absolute bottom-10 left-1/2 -translate-x-1/2 w-auto h-7 opacity-30">
      
      <div class="absolute bottom-0 left-0 w-full h-6" :style="{ background: props.secondaryColor }"></div>
      <div class="absolute bottom-0 left-0 w-full h-5" :style="{ background: props.primaryColor }"></div>
      <div class="absolute bottom-0 left-1/2 -translate-x-1/2 w-120 h-5" :style="{ background: props.tertiaryColor }"></div>

      <TextoMateria />
      
      <div class="absolute bottom-0 right-12 text-white z-10 h-4.5 flex items-center text-[12px] font-aptos">
        13/01/2025
      </div>
      <div class="absolute bottom-0 left-16 text-white z-10 h-4.5 flex items-center text-[12px] font-aptos">
        {{ $slidev.nav.currentPage - 1}} / {{ $slidev.nav.total - 2 }}
      </div>

    </ThemeProvider>
  </div>
</template>