<template>
  <el-container class="layout-container">
    <!-- 左侧菜单 -->
    <el-aside :width="isCollapse ? '64px' : '220px'" class="layout-aside">
      <div class="logo-container">
        <el-icon class="logo-icon"><Lightning /></el-icon>
        <span v-show="!isCollapse" class="logo-text">泓盈商管运营</span>
      </div>
      <el-scrollbar class="menu-scrollbar">
        <el-menu
          :active-menu="activeMenu"
          :openeds="defaultOpeneds"
          :collapse="isCollapse"
          :collapse-transition="false"
          router
          class="layout-menu"
        >
          <!-- 使用递归组件渲染多级菜单 -->
          <RecursiveMenuItem
            v-for="item in menuConfig"
            :key="item.path"
            :item="item"
          />
        </el-menu>
      </el-scrollbar>
    </el-aside>

    <!-- 右侧内容区 -->
    <el-container class="layout-main">
      <!-- 顶部导航栏 -->
      <el-header class="layout-header">
        <div class="header-left">
          <el-icon class="collapse-icon" @click="toggleCollapse">
            <Fold v-if="!isCollapse" />
            <Expand v-else />
          </el-icon>
          <el-breadcrumb separator="/" class="breadcrumb">
            <el-breadcrumb-item :to="{ path: '/welcome' }">首页</el-breadcrumb-item>
            <el-breadcrumb-item v-for="item in breadcrumbList" :key="item.path">
              {{ item.title }}
            </el-breadcrumb-item>
          </el-breadcrumb>
        </div>
        <div class="header-right">
          <!-- 当前项目切换（多公司独立运营演示）：单选 洋湖水街 / 太平老街 -->
          <el-select
            v-model="currentComplex"
            class="complex-select"
            style="width: 128px; margin-right: 12px"
            @change="handleComplexChange"
          >
            <el-option label="洋湖水街" value="洋湖水街" />
            <el-option label="太平老街" value="太平老街" />
          </el-select>
          <!-- 全局帮助按钮（所有页面通用） -->
          <HelpButton />
          <el-dropdown trigger="click" @command="handleCommand">
            <div class="user-info">
              <el-avatar :size="32" class="avatar">管</el-avatar>
              <span class="user-name">管理员</span>
              <el-icon><ArrowDown /></el-icon>
            </div>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="profile">个人中心</el-dropdown-item>
                <el-dropdown-item command="password">修改密码</el-dropdown-item>
                <el-dropdown-item divided command="logout">退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </el-header>

      <!-- 主内容区 -->
      <el-main class="layout-content">
        <router-view v-slot="{ Component, route: viewRoute }">
          <component :is="Component" :key="viewRoute.fullPath" />
        </router-view>
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { menuConfig, type MenuItem } from '@/config/menu'
import RecursiveMenuItem from './RecursiveMenuItem.vue'
import HelpButton from '@/components/common/HelpButton.vue'
import {
  Lightning,
  Fold,
  Expand,
  ArrowDown,
} from '@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()
const isCollapse = ref(false)

// 多公司独立运营（演示）：当前项目切换，选项 洋湖水街 / 太平老街
// 选择持久化到 localStorage['hw_current_complex']（与会员端 key 一致），并广播事件供页面联动
const currentComplex = ref(localStorage.getItem('hw_current_complex') || '洋湖水街')
function handleComplexChange(name: string) {
  localStorage.setItem('hw_current_complex', name)
  window.dispatchEvent(new CustomEvent('hw_complex_change'))
  ElMessage.success('当前项目已切换：' + name)
}

const activeMenu = computed(() => route.path)

// 递归查找当前路径的父级菜单路径，用于默认展开
function findParentPaths(items: MenuItem[], targetPath: string, parents: string[] = []): string[] | null {
  for (const item of items) {
    if (item.path === targetPath) {
      return parents
    }
    if (item.children) {
      const result = findParentPaths(item.children, targetPath, [...parents, item.path])
      if (result) return result
    }
  }
  return null
}

const defaultOpeneds = computed(() => {
  const parents = findParentPaths(menuConfig, route.path)
  return parents || []
})

// 递归查找面包屑路径
function findMenuPath(items: MenuItem[], targetPath: string, path: MenuItem[] = []): MenuItem[] | null {
  for (const item of items) {
    if (item.path === targetPath) {
      return [...path, item]
    }
    if (item.children) {
      const result = findMenuPath(item.children, targetPath, [...path, item])
      if (result) return result
    }
  }
  return null
}

const breadcrumbList = computed(() => {
  const found = findMenuPath(menuConfig, route.path)
  return found ? found.map((item) => ({ path: item.path, title: item.title })) : []
})

const toggleCollapse = () => {
  isCollapse.value = !isCollapse.value
}

const handleCommand = (cmd: string) => {
  if (cmd === 'logout') {
    router.push('/login')
  }
}
</script>

<style scoped lang="scss">
.layout-container {
  height: 100vh;
  width: 100%;
}

/* ---------- 侧边栏：深色渐变 ---------- */
.layout-aside {
  background: linear-gradient(180deg, #0f172a 0%, #1e293b 100%);
  transition: width 0.3s ease;
  overflow: hidden;
  box-shadow: 4px 0 24px rgba(15, 23, 42, 0.12);
}

/* Element Plus 菜单变量覆盖 */
.layout-aside :deep(.el-menu) {
  --el-menu-bg-color: transparent;
  --el-menu-text-color: rgba(226, 232, 240, 0.85);
  --el-menu-hover-bg-color: rgba(99, 102, 241, 0.15);
  --el-menu-hover-text-color: #ffffff;
  --el-menu-active-color: #ffffff;
  border-right: none;
}

/* 所有菜单项通用样式 */
.layout-aside :deep(.el-menu-item) {
  color: rgba(226, 232, 240, 0.85) !important;
  font-size: 14px;
  font-weight: 500;
  height: 44px;
  line-height: 44px;
  border-radius: 8px;
  margin: 2px 8px;
  transition: all 0.2s ease;
}

.layout-aside :deep(.el-menu-item:hover) {
  background-color: rgba(99, 102, 241, 0.15) !important;
  color: #ffffff !important;
}

.layout-aside :deep(.el-menu-item.is-active) {
  background: linear-gradient(135deg, #6366f1, #8b5cf6) !important;
  color: #ffffff !important;
  box-shadow: 0 4px 14px rgba(99, 102, 241, 0.35);
}

/* 所有子菜单标题通用样式 */
.layout-aside :deep(.el-sub-menu__title) {
  color: rgba(226, 232, 240, 0.85) !important;
  font-size: 14px;
  font-weight: 600;
  height: 44px;
  line-height: 44px;
  border-radius: 8px;
  margin: 2px 8px;
  transition: all 0.2s ease;
}

.layout-aside :deep(.el-sub-menu__title:hover) {
  background-color: rgba(99, 102, 241, 0.12) !important;
  color: #ffffff !important;
}

/* 二级及以上子菜单背景 */
.layout-aside :deep(.el-sub-menu .el-menu) {
  background-color: rgba(15, 23, 42, 0.3) !important;
}

/* 二级菜单项样式 */
.layout-aside :deep(.el-sub-menu .el-menu .el-menu-item) {
  background-color: transparent !important;
  color: rgba(203, 213, 225, 0.8) !important;
  font-size: 13px;
  height: 42px;
  line-height: 42px;
  border-radius: 8px;
  margin: 2px 8px;
}

/* 三级及以上子菜单标题样式 */
.layout-aside :deep(.el-sub-menu .el-menu .el-sub-menu__title) {
  background-color: transparent !important;
  color: rgba(203, 213, 225, 0.7) !important;
  font-size: 13px;
  font-weight: 500;
  height: 40px;
  line-height: 40px;
}

/* 三级及以上菜单项样式 */
.layout-aside :deep(.el-sub-menu .el-menu .el-sub-menu .el-menu-item) {
  background-color: transparent !important;
  color: rgba(148, 163, 184, 0.8) !important;
  font-size: 13px;
  height: 40px;
  line-height: 40px;
}

/* ---------- Logo 区域 ---------- */
.logo-container {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: rgba(15, 23, 42, 0.6);
  border-bottom: 1px solid rgba(99, 102, 241, 0.15);
  backdrop-filter: blur(4px);

  .logo-icon {
    font-size: 24px;
    background: linear-gradient(135deg, #6366f1, #8b5cf6);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .logo-text {
    color: #fff;
    font-size: 16px;
    font-weight: 700;
    white-space: nowrap;
    letter-spacing: -0.02em;
  }
}

.menu-scrollbar {
  height: calc(100vh - 60px);
}

.layout-menu {
  border-right: none;
  background: transparent;
  width: 100%;
}

/* ---------- 主内容区 ---------- */
.layout-main {
  display: flex;
  flex-direction: column;
  background: #f8fafc;
}

/* ---------- 顶部导航栏：毛玻璃 ---------- */
.layout-header {
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(226, 232, 240, 0.6);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  height: 60px;
  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.04);
  z-index: 10;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 20px;
}

.collapse-icon {
  font-size: 20px;
  cursor: pointer;
  color: #475569;
  transition: all 0.2s ease;

  &:hover {
    color: #6366f1;
    transform: scale(1.1);
  }
}

.breadcrumb {
  font-size: 14px;
}

.header-right {
  display: flex;
  align-items: center;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  padding: 6px 12px;
  border-radius: 10px;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(99, 102, 241, 0.06);
  }

  .avatar {
    background: linear-gradient(135deg, #6366f1, #8b5cf6);
    color: #fff;
    font-size: 14px;
    font-weight: 600;
    box-shadow: 0 2px 8px rgba(99, 102, 241, 0.3);
  }

  .user-name {
    font-size: 14px;
    color: #1e293b;
    font-weight: 500;
  }
}

/* ---------- 内容区 ---------- */
.layout-content {
  padding: 20px;
  overflow: auto;
  height: calc(100vh - 60px);
  box-sizing: border-box;
}

/* ---------- 过渡动画 ---------- */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
