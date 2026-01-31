<script setup lang="ts">
import { themeProps } from '../logic/theme'

// defineProps es una macro del compilador, no necesita importarse.
const props = defineProps(themeProps)
</script>

<template>
  <div 
    class="w-full h-full theme-provider"
    :style="{
      '--theme-primary':  props.primaryColor,
      '--theme-secondary':props.secondaryColor,
      '--theme-tertiary': props.tertiaryColor,
      '--theme-title':    props.titleColor,
      '--theme-subtitle': props.subtitleColor,
      '--theme-txt':      props.txtColor,
      '--theme-bold':     props.boldColor,
      '--theme-italic':   props.italicColor,
    }"
  >
    <slot />
  </div>
</template>