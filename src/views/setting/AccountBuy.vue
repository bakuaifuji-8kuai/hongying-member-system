<template>
  <div class="page-container">
    <div class="table-container">
      <h3 class="page-title">账号套餐购买</h3>
      <el-row :gutter="20">
        <el-col :span="8" v-for="plan in plans" :key="plan.key">
          <el-card shadow="hover" class="plan-card" :body-style="{ padding: '24px' }">
            <div class="plan-header">
              <h4 class="plan-name">{{ plan.name }}</h4>
              <el-tag v-if="plan.recommend" type="danger" size="small">推荐</el-tag>
            </div>
            <div class="plan-price">
              <span class="price-symbol">¥</span>
              <span class="price-value">{{ plan.price }}</span>
              <span class="price-unit">/年</span>
            </div>
            <ul class="plan-features">
              <li v-for="feature in plan.features" :key="feature">
                <el-icon color="#67C23A"><component :is="'Check'" /></el-icon>
                <span>{{ feature }}</span>
              </li>
            </ul>
            <el-form-item label="购买数量" class="plan-quantity">
              <el-input-number v-model="plan.quantity" :min="1" :max="99" />
            </el-form-item>
            <el-button type="primary" size="large" style="width: 100%" @click="handleBuy(plan)">立即购买</el-button>
          </el-card>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { ElMessage } from 'element-plus'

interface PlanItem {
  key: string
  name: string
  price: number
  recommend: boolean
  features: string[]
  quantity: number
}

const plans = reactive<PlanItem[]>([
  {
    key: 'basic',
    name: '基础版',
    price: 2999,
    recommend: false,
    features: ['最多5个员工账号', '基础会员管理', '标准报表统计', '1个门店权限', '邮件技术支持'],
    quantity: 1,
  },
  {
    key: 'pro',
    name: '专业版',
    price: 6999,
    recommend: true,
    features: ['最多30个员工账号', '高级会员营销', '多维度数据分析', '10个门店权限', '7x12小时在线客服', 'API接口对接'],
    quantity: 1,
  },
  {
    key: 'enterprise',
    name: '企业版',
    price: 19999,
    recommend: false,
    features: ['无限员工账号', '全功能模块开放', '自定义数据大屏', '不限门店数量', '专属会员经理', '私有化部署支持'],
    quantity: 1,
  },
])

function handleBuy(plan: PlanItem) {
  ElMessage.success(`已选择购买 ${plan.name} x${plan.quantity}`)
}
</script>

<style scoped lang="scss">
.plan-card {
  margin-bottom: 16px;
}
.plan-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}
.plan-name {
  font-size: 18px;
  font-weight: 600;
}
.plan-price {
  margin-bottom: 16px;
  color: #303133;
}
.price-symbol {
  font-size: 18px;
}
.price-value {
  font-size: 36px;
  font-weight: 600;
}
.price-unit {
  font-size: 14px;
  color: #909399;
}
.plan-features {
  list-style: none;
  margin-bottom: 20px;
}
.plan-features li {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
  font-size: 14px;
  color: #606266;
}
.plan-quantity {
  margin-bottom: 16px;
}
</style>
