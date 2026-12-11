<template>
  <AppCategory :apps="interactiveApps" />
</template>

<script setup lang="ts">
import AppCategory from './AppCategory.vue'
import { interactiveApps } from './appConfig'
</script>
