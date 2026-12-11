<template>
  <div class="page-container">
    <div class="table-container">
      <h3 class="page-title">增值服务</h3>

      <el-alert type="info" show-icon :closable="false" class="section-alert">
        <template #title>
          <span>功能说明：支持商家在【服务中心】订购短信、AI拍小票积分等增值服务套餐，并可在【我的服务】、【我的订单】中查看订单信息和商城订购记录。</span>
        </template>
      </el-alert>

      <el-divider content-position="left">可用增值服务</el-divider>
      <el-row :gutter="16">
        <el-col :span="8" v-for="service in serviceList" :key="service.id">
          <el-card shadow="hover" class="service-card" :body-style="{ padding: '20px' }">
            <div class="service-head">
              <div class="service-head-left">
                <el-icon :size="24" :color="service.color">
                  <component :is="service.icon" />
                </el-icon>
                <span class="service-name">{{ service.name }}</span>
              </div>
              <el-tag :type="statusTagType(service.status)" size="small">{{ service.status }}</el-tag>
            </div>
            <p class="service-desc">{{ service.description }}</p>
            <div class="service-footer">
              <span class="service-price">{{ service.price }}</span>
              <el-button type="primary" size="small" @click="handleSubscribe(service)">立即订购</el-button>
            </div>
          </el-card>
        </el-col>
      </el-row>

      <el-divider content-position="left">订购流程</el-divider>
      <el-card shadow="never" class="section-card">
        <el-steps :active="4" finish-status="success" align-center>
          <el-step title="选择服务" description="在服务中心选择所需的增值服务" />
          <el-step title="选择套餐" description="根据业务需要选择对应的套餐规格" />
          <el-step title="确认订单" description="核对订单信息并提交订单" />
          <el-step title="支付完成" description="完成支付后服务即时生效" />
        </el-steps>
      </el-card>

      <el-divider content-position="left">快捷入口</el-divider>
      <el-card shadow="never" class="section-card">
        <el-button type="primary" @click="goTo('/setting/service-center')">
          <el-icon><component :is="'Goods'" /></el-icon>
          <span>服务中心</span>
        </el-button>
        <el-button type="success" @click="goTo('/setting/my-service')">
          <el-icon><component :is="'Collection'" /></el-icon>
          <span>我的服务</span>
        </el-button>
        <el-button type="warning" @click="goTo('/setting/my-order')">
          <el-icon><component :is="'List'" /></el-icon>
          <span>我的订单</span>
        </el-button>
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'

interface ValueService {
  id: number
  name: string
  description: string
  price: string
  status: string
  icon: string
  color: string
}

const router = useRouter()

const serviceList: ValueService[] = [
  {
    id: 1,
    name: '短信套餐',
    description: '提供营销短信、通知短信发送额度，支持会员关怀、活动推广等场景的高效触达。',
    price: '￥0.045/条起',
    status: '可订购',
    icon: 'Message',
    color: '#409EFF',
  },
  {
    id: 2,
    name: 'AI拍小票积分',
    description: '通过AI识别小票自动计算并发放会员积分，提升积分录入效率，降低人工核对成本。',
    price: '￥0.20/次起',
    status: '可订购',
    icon: 'Camera',
    color: '#67C23A',
  },
  {
    id: 3,
    name: '企微账号接口',
    description: '提供企业微信账号接入能力，打通会员体系与企微生态，支持导购添加好友及社群运营。',
    price: '￥800/年起',
    status: '可订购',
    icon: 'Connection',
    color: '#E6A23C',
  },
]

function statusTagType(status: string) {
  if (status === '可订购') return 'success'
  if (status === '即将上线') return 'warning'
  return 'info'
}

function handleSubscribe(service: ValueService) {
  ElMessage.success(`已为【${service.name}】发起订购，即将跳转服务中心`)
  router.push('/setting/service-center')
}

function goTo(path: string) {
  router.push(path)
}
</script>

<style scoped lang="scss">
.section-alert {
  margin-bottom: 8px;
}
.section-card {
  margin-bottom: 16px;
}
.service-card {
  margin-bottom: 16px;
  height: 100%;
}
.service-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}
.service-head-left {
  display: flex;
  align-items: center;
  gap: 8px;
}
.service-name {
  font-size: 16px;
  font-weight: 600;
}
.service-desc {
  font-size: 13px;
  color: #606266;
  line-height: 1.7;
  margin-bottom: 16px;
  min-height: 66px;
}
.service-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.service-price {
  font-size: 15px;
  font-weight: 600;
  color: #F56C6C;
}
.el-button .el-icon {
  margin-right: 4px;
}
</style>
