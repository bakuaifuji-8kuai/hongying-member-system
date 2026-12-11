<template>
  <AppCategory :apps="addBuddyApps" />
</template>

<script setup lang="ts">
import AppCategory from './AppCategory.vue'
import { addBuddyApps } from './appConfig'
</script>
