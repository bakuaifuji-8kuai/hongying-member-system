<template>
  <div class="page-container">
    <div class="intro-container">
      <div class="intro-header">
        <h2 class="page-title">抖音小程序x抖音团购整体介绍</h2>
        <p class="intro-subtitle">
          灵智系统集成抖音小程序，支持商家在灵智后台创建抖音团购活动，将抖音公域流量精准转化为私域会员。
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
          <p>灵智系统集成抖音小程序，支持商家在灵智后台创建抖音团购活动。在抖音 APP / 抖音小程序以抖音团购活动的形式进行灵智优惠券售卖，顾客购买后支持灵智微信小程序 / 线下 POS 核销。</p>
          <p>抖音小程序会员与平台会员进行互通，精准将抖音公域流量转化为私域会员，实现会员拉新与流量沉淀，拓展营销渠道。</p>
        </div>
      </el-card>

      <!-- 二、启用须知 -->
      <el-card class="section-card" shadow="never">
        <template #header>
          <div class="section-header">
            <span class="section-index">二</span>
            <span class="section-title">启用须知</span>
          </div>
        </template>
        <el-alert
          title="接入条件"
          type="warning"
          :closable="false"
          show-icon
        >
          <template #default>
            启用抖音团购功能前，需完成抖音小程序接入与灵智系统对接，包括抖音小程序授权、会员互通配置及核销渠道开通，请联系灵智运营人员协助完成接入。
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
          <el-col v-for="mod in modules" :key="mod.title" :xs="24" :sm="12">
            <el-card class="module-card" shadow="hover">
              <div class="module-index">{{ mod.index }}</div>
              <div class="module-title">{{ mod.title }}</div>
              <div class="module-desc">{{ mod.desc }}</div>
            </el-card>
          </el-col>
        </el-row>
      </el-card>

      <!-- 四、核销方式 -->
      <el-card class="section-card" shadow="never">
        <template #header>
          <div class="section-header">
            <span class="section-index">四</span>
            <span class="section-title">核销方式</span>
          </div>
        </template>
        <p class="section-desc">抖音团购优惠券支持以下核销方式：</p>
        <div class="tag-list">
          <el-tag size="large" type="success" effect="plain">程序收银买单</el-tag>
          <el-tag size="large" type="success" effect="plain">线下 POS 核销</el-tag>
        </div>
      </el-card>

      <!-- 五、配置流程 -->
      <el-card class="section-card" shadow="never">
        <template #header>
          <div class="section-header">
            <span class="section-index">五</span>
            <span class="section-title">配置流程</span>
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
  { index: '1', title: '优惠券创建', desc: '支持创建优惠券并投放至抖音渠道，作为团购活动的售卖标的。' },
  { index: '2', title: '抖音团购活动', desc: '创建抖音团购活动，配置活动商品、价格与售卖规则。' },
  { index: '3', title: '抖音团购优惠券核销', desc: '支持通过灵智微信小程序 / 线下 POS 对抖音团购优惠券进行核销。' },
  { index: '4', title: '抖音团购优惠券核销明细', desc: '查看抖音团购优惠券核销数据明细，掌握核销进度与效果。' },
]

const steps: StepItem[] = [
  { title: '接入抖音小程序', desc: '完成抖音小程序授权与会员互通配置' },
  { title: '创建优惠券', desc: '创建优惠券并投放抖音渠道' },
  { title: '创建团购活动', desc: '配置抖音团购活动商品与售卖规则' },
  { title: '核销优惠券', desc: '通过小程序或线下 POS 核销团购券' },
  { title: '查看核销明细', desc: '查看核销数据明细与活动效果' },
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

.section-desc {
  font-size: 14px;
  color: #606266;
  line-height: 1.7;
  margin-bottom: 12px;
}

.tag-list {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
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
