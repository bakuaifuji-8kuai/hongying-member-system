<template>
  <div class="page-container">
    <div class="intro-container">
      <div class="intro-header">
        <h2 class="page-title">停车功能整体介绍（用前必读）</h2>
        <p class="intro-subtitle">
          灵智智慧停车功能，将停车场景与小程序服务深度融合，为顾客提供便捷的停车优惠抵扣体验，为商家提供完整的停车业务管理后台。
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
        <el-descriptions :column="1" border>
          <el-descriptions-item label="顾客端">
            将停车场景功能与小程序服务融合，顾客可在小程序使用会员等级优惠、积分抵扣、停车券等停车优惠抵扣停车费，提升会员到店停车体验与会员权益感知。
          </el-descriptions-item>
          <el-descriptions-item label="商家端">
            提供停车服务商的管理后台，可配置停车场收费规则、停车抵扣券、查询停车订单等，实现停车业务的统一配置、监控与管理。
          </el-descriptions-item>
        </el-descriptions>
      </el-card>

      <!-- 二、启用停车功能须知 -->
      <el-card class="section-card" shadow="never">
        <template #header>
          <div class="section-header">
            <span class="section-index">二</span>
            <span class="section-title">启用停车功能须知</span>
          </div>
        </template>
        <p class="section-desc">目前已接入以下停车服务商，启用前请确认所选服务商已与灵智系统完成对接：</p>
        <div class="tag-list">
          <el-tag size="large" type="success" effect="plain">宜泊 6.0</el-tag>
          <el-tag size="large" type="success" effect="plain">保信 1.0</el-tag>
        </div>
      </el-card>

      <!-- 三、功能模块介绍 -->
      <el-card class="section-card" shadow="never">
        <template #header>
          <div class="section-header">
            <span class="section-index">三</span>
            <span class="section-title">功能模块介绍</span>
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
  { index: '1', title: '停车场管理', desc: '配置停车场基本信息，包括停车场名称、地址、通道、联系人等。' },
  { index: '2', title: '停车设置', desc: '配置停车场收费规则，对接停车服务商进行计费参数设置。' },
  { index: '3', title: '停车订单', desc: '查询停车订单明细，掌握停车场运营及缴费情况。' },
  { index: '4', title: '车牌绑定记录', desc: '查看顾客车牌与会员账户的绑定关系及绑定记录。' },
  { index: '5', title: '停车优惠', desc: '配置会员等级优惠、积分抵扣等停车优惠规则。' },
  { index: '6', title: '停车推广码', desc: '生成停车推广码，便于线下推广与扫码绑定。' },
  { index: '7', title: '停车券', desc: '管理停车抵扣券的创建、发放与核销。' },
]

const steps: StepItem[] = [
  { title: '新建停车场', desc: '在停车场管理中创建停车场并维护基本信息' },
  { title: '配置停车设置', desc: '配置收费规则并对接停车服务商' },
  { title: '配置停车优惠', desc: '设置会员等级优惠、积分抵扣规则' },
  { title: '发放停车券', desc: '创建并发放停车抵扣券' },
  { title: '查询停车订单', desc: '监控停车订单与车牌绑定记录' },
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
