<template>
  <AppCategory :apps="vipRecordApps" />
</template>

<script setup lang="ts">
import AppCategory from './AppCategory.vue'
import { vipRecordApps } from './appConfig'
</script>
