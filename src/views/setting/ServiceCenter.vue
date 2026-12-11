<template>
  <div class="page-container">
    <div class="table-container">
      <h3 class="page-title">服务中心</h3>
      <el-row :gutter="20">
        <el-col :span="6" v-for="category in categories" :key="category.key">
          <el-card shadow="hover" class="service-card" :body-style="{ padding: '20px' }">
            <div class="service-header">
              <el-icon :size="28" :color="category.color">
                <component :is="category.icon" />
              </el-icon>
              <span class="service-title">{{ category.title }}</span>
            </div>
            <ul class="service-list">
              <li v-for="item in category.items" :key="item.label" @click="handleClick(item)">
                <span>{{ item.label }}</span>
                <el-icon><component :is="'ArrowRight'" /></el-icon>
              </li>
            </ul>
          </el-card>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { ElMessage } from 'element-plus'

interface ServiceItem {
  label: string
  path: string
}

interface ServiceCategory {
  key: string
  title: string
  icon: string
  color: string
  items: ServiceItem[]
}

const categories = reactive<ServiceCategory[]>([
  {
    key: 'common',
    title: '常用服务',
    icon: 'Star',
    color: '#F7BA2A',
    items: [
      { label: '账号购买', path: '/setting/account-buy' },
      { label: '我的订单', path: '/setting/my-order' },
      { label: '我的服务', path: '/setting/my-service' },
      { label: '角色管理', path: '/setting/role-manage' },
    ],
  },
  {
    key: 'tech',
    title: '技术支持',
    icon: 'Tools',
    color: '#409EFF',
    items: [
      { label: '开发文档', path: '/service/docs' },
      { label: 'API接口', path: '/service/api' },
      { label: '常见问题', path: '/service/faq' },
      { label: '提交工单', path: '/service/ticket' },
    ],
  },
  {
    key: 'help',
    title: '帮助文档',
    icon: 'Document',
    color: '#67C23A',
    items: [
      { label: '新手入门', path: '/service/guide' },
      { label: '操作手册', path: '/service/manual' },
      { label: '视频教程', path: '/service/video' },
      { label: '更新日志', path: '/service/changelog' },
    ],
  },
  {
    key: 'contact',
    title: '联系客服',
    icon: 'Service',
    color: '#E6A23C',
    items: [
      { label: '在线客服', path: '/service/online' },
      { label: '客服电话', path: '/service/phone' },
      { label: '意见反馈', path: '/service/feedback' },
      { label: '商务合作', path: '/service/cooperation' },
    ],
  },
])

function handleClick(item: ServiceItem) {
  ElMessage.success(`进入：${item.label}`)
}
</script>

<style scoped lang="scss">
.service-card {
  margin-bottom: 16px;
}
.service-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
}
.service-title {
  font-size: 16px;
  font-weight: 600;
}
.service-list {
  list-style: none;
}
.service-list li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 0;
  border-bottom: 1px solid #EBEEF5;
  font-size: 14px;
  color: #606266;
  cursor: pointer;
}
.service-list li:last-child {
  border-bottom: none;
}
.service-list li:hover {
  color: #409EFF;
}
</style>
