<template>
  <AppCategory :apps="channelApps" />
</template>

<script setup lang="ts">
import AppCategory from './AppCategory.vue'
import { channelApps } from './appConfig'
</script>
