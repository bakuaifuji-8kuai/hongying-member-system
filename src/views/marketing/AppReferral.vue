<template>
  <AppCategory :apps="referralApps" />
</template>

<script setup lang="ts">
import AppCategory from './AppCategory.vue'
import { referralApps } from './appConfig'
</script>
