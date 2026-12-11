<template>
  <AppCategory :apps="talkSendApps" />
</template>

<script setup lang="ts">
import AppCategory from './AppCategory.vue'
import { talkSendApps } from './appConfig'
</script>
