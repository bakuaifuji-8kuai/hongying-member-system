<template>
  <AppCategory :apps="welcomeApps" />
</template>

<script setup lang="ts">
import AppCategory from './AppCategory.vue'
import { welcomeApps } from './appConfig'
</script>
