<template>
  <AppCategory :apps="couponApps" />
</template>

<script setup lang="ts">
import AppCategory from './AppCategory.vue'
import { couponApps } from './appConfig'
</script>
