<template>
  <div class="page-container">
    <div class="placeholder-card">
      <el-icon class="placeholder-icon"><InfoFilled /></el-icon>
      <h2 class="placeholder-title">{{ title }}</h2>
      <p class="placeholder-desc">该功能模块正在开发中，敬请期待</p>
      <el-tag type="info" effect="plain">路径：{{ path }}</el-tag>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { menuConfig } from '@/config/menu'

const route = useRoute()

const title = computed(() => {
  const path = route.path
  for (const item of menuConfig) {
    if (item.path === path) return item.title
    if (item.children) {
      const child = item.children.find(c => c.path === path)
      if (child) return child.title
    }
  }
  return '页面'
})

const path = computed(() => route.path)
</script>

<style scoped lang="scss">
.placeholder-card {
  background: #fff;
  border-radius: 8px;
  padding: 60px 40px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;

  .placeholder-icon {
    font-size: 64px;
    color: #c0c4cc;
  }

  .placeholder-title {
    font-size: 20px;
    font-weight: 600;
    color: #303133;
    margin: 0;
  }

  .placeholder-desc {
    font-size: 14px;
    color: #909399;
    margin: 0;
  }
}
</style>
