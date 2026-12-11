<template>
  <AppCategory :apps="vipManageApps" />
</template>

<script setup lang="ts">
import AppCategory from './AppCategory.vue'
import { vipManageApps } from './appConfig'
</script>
