<template>
  <AppCategory :apps="promoApps" />
</template>

<script setup lang="ts">
import AppCategory from './AppCategory.vue'
import { promoApps } from './appConfig'
</script>
