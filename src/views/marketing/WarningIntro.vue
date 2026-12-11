<template>
  <div class="page-container">
    <div class="intro-container">
      <div class="intro-header">
        <h2 class="page-title">预警管理整体介绍（用前必读）</h2>
        <p class="intro-subtitle">
          预警管理功能覆盖积分、优惠券、订单三大核心领域，灵活设置预警规则，快速响应并减少风险事件。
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
          <el-descriptions-item label="功能概述">
            预警管理功能覆盖积分、优惠券、订单三大核心领域，允许企业灵活设置各类预警规则，及预警触发的处理方式与用户限制，从而快速响应并减少风险事件的可能性。
          </el-descriptions-item>
          <el-descriptions-item label="有效期">
            预警规则有效期为 1 个自然日，到期后规则自动失效，需重新配置。
          </el-descriptions-item>
          <el-descriptions-item label="版本要求">
            适用于小程序 2.18.45 以上版本。
          </el-descriptions-item>
        </el-descriptions>
      </el-card>

      <!-- 二、预警规则类型 -->
      <el-card class="section-card" shadow="never">
        <template #header>
          <div class="section-header">
            <span class="section-index">二</span>
            <span class="section-title">预警规则类型</span>
          </div>
        </template>
        <el-row :gutter="16">
          <el-col v-for="rule in ruleTypes" :key="rule.title" :xs="24" :md="8">
            <el-card class="module-card" shadow="hover">
              <div class="module-index">{{ rule.index }}</div>
              <div class="module-title">{{ rule.title }}</div>
              <div class="module-desc">{{ rule.desc }}</div>
            </el-card>
          </el-col>
        </el-row>
      </el-card>

      <!-- 三、功能模块 -->
      <el-card class="section-card" shadow="never">
        <template #header>
          <div class="section-header">
            <span class="section-index">三</span>
            <span class="section-title">功能模块</span>
          </div>
        </template>
        <el-row :gutter="16">
          <el-col v-for="mod in modules" :key="mod.title" :xs="24" :md="8">
            <el-card class="module-card" shadow="hover">
              <div class="module-index">{{ mod.index }}</div>
              <div class="module-title">{{ mod.title }}</div>
              <div class="module-desc">{{ mod.desc }}</div>
            </el-card>
          </el-col>
        </el-row>
      </el-card>

      <!-- 四、处理方式 -->
      <el-card class="section-card" shadow="never">
        <template #header>
          <div class="section-header">
            <span class="section-index">四</span>
            <span class="section-title">处理方式</span>
          </div>
        </template>
        <p class="section-desc">预警触发后，支持以下处理方式与用户限制：</p>
        <div class="tag-list">
          <el-tag size="large" type="danger" effect="plain">自动处理</el-tag>
          <el-tag size="large" type="warning" effect="plain">人工处理</el-tag>
          <el-tag size="large" type="info" effect="plain">用户限制</el-tag>
        </div>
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

const ruleTypes: ModuleItem[] = [
  { index: '1', title: '积分预警规则', desc: '针对用户积分变动情况设定预警条件，监控积分异常变动。' },
  { index: '2', title: '优惠券预警规则', desc: '监控优惠券的领取、使用情况，防范异常领取与套利风险。' },
  { index: '3', title: '订单预警规则', desc: '对消费订单次数、折扣进行实时监控，识别异常交易行为。' },
]

const modules: ModuleItem[] = [
  { index: '1', title: '预警设置', desc: '配置各领域预警规则、触发条件与处理方式。' },
  { index: '2', title: '预警记录', desc: '查询预警事件详情，跟踪预警处理进度与结果。' },
  { index: '3', title: '不积分列表', desc: '查看被判定为不积分的记录，便于复核与处理。' },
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
