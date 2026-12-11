<template>
  <div class="page-container">
    <div class="page-title">商城色系</div>
    <div class="table-container">
      <el-row :gutter="16">
        <el-col v-for="(theme, index) in themes" :key="index" :span="6" style="margin-bottom: 16px">
          <div class="theme-card" :class="{ active: selectedIndex === index }" @click="selectedIndex = index">
            <div class="theme-name">{{ theme.name }}</div>
            <div class="color-row">
              <div class="color-block" :style="{ background: theme.primary }">主色</div>
              <div class="color-block" :style="{ background: theme.secondary }">辅色</div>
              <div class="color-block" :style="{ background: theme.button }">按钮</div>
            </div>
            <div class="color-values">
              <div>主色：{{ theme.primary }}</div>
              <div>辅色：{{ theme.secondary }}</div>
              <div>按钮：{{ theme.button }}</div>
            </div>
          </div>
        </el-col>
      </el-row>
      <div style="margin-top: 16px">
        <el-button type="primary" @click="handlePublish">保存并发布</el-button>
        <el-button @click="selectedIndex = 0">恢复默认</el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'

interface ThemeItem {
  name: string
  primary: string
  secondary: string
  button: string
}

const themes = ref<ThemeItem[]>([
  { name: '泓盈蓝', primary: '#409EFF', secondary: '#E6F2FF', button: '#409EFF' },
  { name: '活力橙', primary: '#FF8C00', secondary: '#FFF4E6', button: '#FF8C00' },
  { name: '清新绿', primary: '#67C23A', secondary: '#F0F9EB', button: '#67C23A' },
  { name: '优雅紫', primary: '#9B59B6', secondary: '#F5EEF8', button: '#9B59B6' },
  { name: '中国红', primary: '#E74C3C', secondary: '#FDF2F2', button: '#E74C3C' },
  { name: '商务黑', primary: '#303133', secondary: '#F5F7FA', button: '#303133' },
  { name: '少女粉', primary: '#FF69B4', secondary: '#FFF0F6', button: '#FF69B4' },
  { name: '科技青', primary: '#00BFA5', secondary: '#E6FFFA', button: '#00BFA5' },
])

const selectedIndex = ref(0)

function handlePublish() {
  const theme = themes.value[selectedIndex.value]
  ElMessage.success(`已选择并发布色系：${theme.name}`)
}
</script>

<style scoped lang="scss">
.theme-card {
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  padding: 16px;
  cursor: pointer;
  transition: all 0.2s;
  background: #fff;
}
.theme-card:hover {
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}
.theme-card.active {
  border-color: #409eff;
  box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.2);
}
.theme-name {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 12px;
}
.color-row {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
}
.color-block {
  flex: 1;
  height: 40px;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 12px;
}
.color-values {
  font-size: 12px;
  color: #606266;
  line-height: 1.8;
}
</style>
