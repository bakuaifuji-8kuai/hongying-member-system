<template>
  <div class="page-container">
    <div class="intro-container">
      <div class="intro-header">
        <h2 class="page-title">拍小票积分功能开通配置说明</h2>
        <p class="intro-subtitle">
          配置微信小程序 → 配置积分规则 → 开通拍小票积分 → 完成，按流程完成拍小票积分功能的开通与配置。
        </p>
      </div>

      <!-- 一、整体配置流程 -->
      <el-card class="section-card" shadow="never">
        <template #header>
          <div class="section-header">
            <span class="section-index">一</span>
            <span class="section-title">整体配置流程</span>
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

      <!-- 二、启用功能 -->
      <el-card class="section-card" shadow="never">
        <template #header>
          <div class="section-header">
            <span class="section-index">二</span>
            <span class="section-title">启用功能</span>
          </div>
        </template>
        <div class="section-text">
          <p>完成微信小程序及积分规则配置后，即可使用拍小票积分功能。</p>
          <p>如页面显示 <strong>【商城暂未开通此功能】</strong>，请按照页面提示联系灵智运营人员进行功能开通，开通完成后即可正常使用。</p>
        </div>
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
          <el-col v-for="mod in modules" :key="mod.title" :xs="24" :sm="12" :md="8">
            <el-card class="module-card" shadow="hover">
              <div class="module-index">{{ mod.index }}</div>
              <div class="module-title">{{ mod.title }}</div>
              <div class="module-desc">{{ mod.desc }}</div>
            </el-card>
          </el-col>
        </el-row>
      </el-card>

      <!-- 注意事项 -->
      <el-card class="section-card" shadow="never">
        <template #header>
          <div class="section-header">
            <span class="section-index">四</span>
            <span class="section-title">注意事项</span>
          </div>
        </template>
        <el-alert
          title="使用注意事项"
          type="warning"
          :closable="false"
          show-icon
        >
          <template #default>
            <ul class="notice-list">
              <li>请先完成微信小程序配置与积分规则配置，再开通拍小票积分功能。</li>
              <li>AI 小票识别范围与规则需准确配置，避免影响积分发放准确性。</li>
              <li>对识别异常的小票可通过 AI 小票干预进行人工处理。</li>
              <li>小票审核设置可根据业务需要开启，确保积分发放安全可控。</li>
              <li>如遇功能未开通提示，请及时联系灵智运营人员协助处理。</li>
            </ul>
          </template>
        </el-alert>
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

const steps: StepItem[] = [
  { title: '配置微信小程序', desc: '完成微信小程序基础配置与授权' },
  { title: '配置积分规则', desc: '配置积分发放规则与抵扣比例' },
  { title: '开通拍小票积分', desc: '联系运营开通拍小票积分功能' },
  { title: '完成', desc: '功能开通完成，可正常使用' },
]

const modules: ModuleItem[] = [
  { index: '1', title: 'AI小票范围', desc: '配置 AI 小票识别范围，限定可识别的门店与场景。' },
  { index: '2', title: 'AI小票规则', desc: '配置 AI 小票积分规则，设定识别与积分发放逻辑。' },
  { index: '3', title: 'AI小票干预', desc: '对识别异常的小票进行人工干预与处理。' },
  { index: '4', title: '小票审核设置', desc: '配置小票审核规则，确保积分发放安全可控。' },
  { index: '5', title: '拍小票积分', desc: '查看拍小票积分记录，掌握积分发放明细。' },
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

.notice-list {
  padding-left: 18px;
  margin: 0;

  li {
    line-height: 1.8;
    margin-bottom: 4px;
  }
}
</style>
