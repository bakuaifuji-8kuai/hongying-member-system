<template>
  <div class="page-container">
    <div class="intro-container">
      <div class="intro-header">
        <h2 class="page-title">虚拟商品功能整体介绍</h2>
        <p class="intro-subtitle">
          虚拟商品支持商家将外部优惠券/外部权益导入灵智后台，营销玩法升级，助力商家提升会员活跃及用户粘性。
        </p>
      </div>

      <!-- 一、功能说明 -->
      <el-card class="section-card" shadow="never">
        <template #header>
          <div class="section-header">
            <span class="section-index">一</span>
            <span class="section-title">功能说明</span>
          </div>
        </template>
        <div class="section-text">
          <p>虚拟商品功能支持商家将外部优惠券、外部权益等虚拟资源导入灵智后台，统一进行商品化管理。</p>
          <p>通过虚拟商品能力，商家可拓展营销玩法，将第三方权益包装为可领取、可兑换的虚拟商品，丰富会员权益体系，提升会员活跃度与用户粘性，助力私域运营与会员留存。</p>
        </div>
      </el-card>

      <!-- 二、启用功能前须知 -->
      <el-card class="section-card" shadow="never">
        <template #header>
          <div class="section-header">
            <span class="section-index">二</span>
            <span class="section-title">启用功能前须知</span>
          </div>
        </template>
        <el-alert
          title="版本要求"
          type="warning"
          :closable="false"
          show-icon
        >
          <template #default>
            虚拟商品功能适用于小程序 <strong>2.18.15</strong> 以上版本，请确认小程序版本已升级至要求版本后再启用相关功能。
          </template>
        </el-alert>
      </el-card>

      <!-- 三、功能介绍 -->
      <el-card class="section-card" shadow="never">
        <template #header>
          <div class="section-header">
            <span class="section-index">三</span>
            <span class="section-title">功能介绍</span>
          </div>
        </template>
        <el-row :gutter="16">
          <el-col v-for="mod in modules" :key="mod.title" :xs="24" :sm="12" :md="8">
            <el-card class="module-card" shadow="hover">
              <div class="module-index">{{ mod.index }}</div>
              <div class="module-title">{{ mod.title }}</div>
              <div class="module-desc">{{ mod.desc }}</div>
            </el-card>
          </el-col>
        </el-row>
      </el-card>

      <!-- 四、操作流程 -->
      <el-card class="section-card" shadow="never">
        <template #header>
          <div class="section-header">
            <span class="section-index">四</span>
            <span class="section-title">操作流程</span>
          </div>
        </template>
        <el-steps :active="steps.length" align-center finish-status="success">
          <el-step
            v-for="(step, idx) in steps"
            :key="idx"
            :title="step.title"
            :description="step.desc"
          />
        </el-steps>
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
interface ModuleItem {
  index: string
  title: string
  desc: string
}

interface StepItem {
  title: string
  desc: string
}

const modules: ModuleItem[] = [
  { index: '1', title: '虚拟商品', desc: '新建、维护和查看虚拟商品数据，配置商品基本信息与权益内容。' },
  { index: '2', title: '虚拟商品库存', desc: '管理虚拟商品库存，支持库存导入、调整与查询。' },
  { index: '3', title: '虚拟商品订单', desc: '查看和导出虚拟商品订单，掌握商品领取与兑换情况。' },
  { index: '4', title: '虚拟供应商', desc: '管理虚拟商品供应商，维护供应商信息与对接配置。' },
  { index: '5', title: '物品管理', desc: '管理虚拟物品，统一维护可投放的虚拟权益资源。' },
  { index: '6', title: '租借单管理', desc: '管理租借订单，跟踪租借物品的借出与归还。' },
]

const steps: StepItem[] = [
  { title: '新建虚拟供应商', desc: '创建虚拟商品供应商并维护对接信息' },
  { title: '新建虚拟商品', desc: '创建虚拟商品并配置权益内容' },
  { title: '库存管理', desc: '导入并管理虚拟商品库存' },
  { title: '查看订单', desc: '查看与导出虚拟商品订单数据' },
]
</script>

<style scoped lang="scss">
.intro-container {
  background: #fff;
  padding: 24px;
  border-radius: 4px;
}

.intro-header {
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid #ebeef5;
}

.page-title {
  font-size: 20px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 8px;
}

.intro-subtitle {
  font-size: 14px;
  color: #909399;
  line-height: 1.7;
}

.section-card {
  margin-bottom: 20px;
  border-radius: 4px;

  :deep(.el-card__header) {
    padding: 14px 20px;
    background: #fafbfc;
  }
}

.section-header {
  display: flex;
  align-items: center;
}

.section-index {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #409eff;
  color: #fff;
  font-size: 13px;
  font-weight: 600;
  margin-right: 10px;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: #303133;
}

.section-text {
  font-size: 14px;
  color: #606266;
  line-height: 1.8;

  p {
    margin-bottom: 10px;
  }
}

.module-card {
  margin-bottom: 16px;
  border-radius: 4px;

  :deep(.el-card__body) {
    padding: 18px;
  }
}

.module-index {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 4px;
  background: #ecf5ff;
  color: #409eff;
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 10px;
}

.module-title {
  font-size: 15px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 6px;
}

.module-desc {
  font-size: 13px;
  color: #909399;
  line-height: 1.6;
}
</style>
