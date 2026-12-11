<template>
  <div class="page-container">
    <div class="table-container">
      <h3 class="page-title">我的服务</h3>
      <el-row :gutter="20">
        <el-col :span="8" v-for="service in serviceList" :key="service.id">
          <el-card shadow="hover" class="my-service-card" :body-style="{ padding: '20px' }">
            <div class="service-info">
              <div class="service-name">{{ service.name }}</div>
              <el-tag :type="statusType(service.status)" size="small">{{ service.status }}</el-tag>
            </div>
            <div class="service-meta">
              <div>到期时间：{{ service.expireTime }}</div>
              <div>剩余天数：{{ service.leftDays }} 天</div>
            </div>
            <div class="service-action">
              <el-button type="primary" @click="handleRenew(service)">
                <el-icon><component :is="'Refresh'" /></el-icon>续费
              </el-button>
              <el-button link type="primary" @click="handleDetail(service)">详情</el-button>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'

interface ServiceItem {
  id: number
  name: string
  expireTime: string
  leftDays: number
  status: string
}

const serviceList = ref<ServiceItem[]>([
  { id: 1, name: '会员营销系统', expireTime: '2027-07-24 23:59:59', leftDays: 365, status: '生效中' },
  { id: 2, name: '门店收银系统', expireTime: '2027-06-30 23:59:59', leftDays: 341, status: '生效中' },
  { id: 3, name: '数据分析大屏', expireTime: '2026-12-31 23:59:59', leftDays: 160, status: '即将到期' },
  { id: 4, name: '智能客服机器人', expireTime: '2027-03-15 23:59:59', leftDays: 234, status: '生效中' },
  { id: 5, name: '供应链协同平台', expireTime: '2026-08-30 23:59:59', leftDays: 37, status: '即将到期' },
  { id: 6, name: '企业微信助手', expireTime: '2026-07-24 23:59:59', leftDays: 0, status: '已到期' },
])

function statusType(status: string) {
  if (status === '生效中') return 'success'
  if (status === '即将到期') return 'warning'
  return 'danger'
}

function handleRenew(service: ServiceItem) { ElMessage.success(`续费服务：${service.name}`) }
function handleDetail(service: ServiceItem) { ElMessage.success(`查看详情：${service.name}`) }
</script>

<style scoped lang="scss">
.my-service-card {
  margin-bottom: 16px;
}
.service-info {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}
.service-name {
  font-size: 16px;
  font-weight: 600;
}
.service-meta {
  font-size: 13px;
  color: #606266;
  line-height: 1.8;
  margin-bottom: 16px;
}
.service-action {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
</style>
