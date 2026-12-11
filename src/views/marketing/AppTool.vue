<template>
  <AppCategory :apps="toolApps" />
</template>

<script setup lang="ts">
import AppCategory from './AppCategory.vue'
import { toolApps } from './appConfig'
</script>
