<template>
  <div class="page-container">
    <div class="app-category-page">
      <el-row :gutter="16">
        <el-col v-for="app in apps" :key="app.name" :xs="24" :sm="12" :md="8" :lg="6">
          <el-card class="app-card" shadow="hover" @click="handleEnter(app)">
            <div class="app-card-inner">
              <div class="app-left">
                <div class="app-icon" :style="{ background: app.color }">
                  <el-icon :size="24"><component :is="app.icon" /></el-icon>
                </div>
                <div class="app-info">
                  <div class="app-name">{{ app.name }}</div>
                  <div class="app-desc">{{ app.desc }}</div>
                </div>
              </div>
              <el-icon class="app-arrow"><ArrowRight /></el-icon>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { ArrowRight } from '@element-plus/icons-vue'

const props = defineProps<{
  apps: {
    name: string
    desc: string
    icon: any
    color: string
    route: string
  }[]
}>()

const router = useRouter()

function handleEnter(app: { route: string }) {
  if (app.route) {
    router.push(app.route)
  }
}
</script>

<style scoped lang="scss">
.app-category-page {
  padding: 0 8px;
}

.app-card {
  margin-bottom: 16px;
  cursor: pointer;
  transition: all 0.2s;
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }
  :deep(.el-card__body) {
    padding: 16px;
  }
}

.app-card-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.app-left {
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
  min-width: 0;
}

.app-icon {
  width: 48px;
  height: 48px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  flex-shrink: 0;
}

.app-info {
  flex: 1;
  min-width: 0;
}

.app-name {
  font-size: 15px;
  font-weight: 600;
  color: #303133;
  line-height: 1.4;
}

.app-desc {
  font-size: 12px;
  color: #909399;
  margin-top: 4px;
  line-height: 1.4;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.app-arrow {
  color: #c0c4cc;
  font-size: 16px;
  flex-shrink: 0;
  margin-left: 8px;
}
</style>
