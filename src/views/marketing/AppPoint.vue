<template>
  <AppCategory :apps="pointApps" />
</template>

<script setup lang="ts">
import AppCategory from './AppCategory.vue'
import { pointApps } from './appConfig'
</script>
