<template>
  <AppCategory :apps="vipSalesApps" />
</template>

<script setup lang="ts">
import AppCategory from './AppCategory.vue'
import { vipSalesApps } from './appConfig'
</script>
