<template>
  <!-- 叶子节点：直接可点击的菜单项 -->
  <el-menu-item v-if="!item.children || item.children.length === 0" :index="item.path">
    <el-icon><component :is="item.icon || Minus" /></el-icon>
    <template #title>{{ item.title }}</template>
  </el-menu-item>
  
  <!-- 有子菜单的项：递归渲染 -->
  <el-sub-menu v-else :index="item.path">
    <template #title>
      <el-icon><component :is="item.icon || FolderOpened" /></el-icon>
      <span>{{ item.title }}</span>
    </template>
    <!-- 递归渲染子菜单 -->
    <RecursiveMenuItem
      v-for="child in item.children"
      :key="child.path"
      :item="child"
    />
  </el-sub-menu>
</template>

<script setup lang="ts">
import type { MenuItem } from '@/config/menu'

defineProps<{
  item: MenuItem
}>()
</script>
