<template>
  <div class="page-container">
    <div class="table-container">
      <h3 class="page-title">电子发票功能介绍</h3>

      <el-alert type="warning" show-icon :closable="false" class="section-alert">
        <template #title>
          <span>电子发票是企业在经营活动中开具或收取的数据电文形式的收付款凭证，支持顾客在线上支付的商城订单、停车订单与钱包充值订单快速开具电子发票。</span>
        </template>
      </el-alert>

      <el-divider content-position="left">一、什么是电子发票</el-divider>
      <el-alert type="info" show-icon :closable="false">
        <template #title>
          <span>电子发票是指在购销商品、提供或者接受服务以及从事其他经营活动中，开具、收取的以电子方式存储的收付款凭证。</span>
        </template>
        <template #default>
          <div class="alert-body">
            <p>电子发票的法律效力、基本用途、基本使用规定等与税务机关监制的增值税普通发票相同。消费者可用于维权或报销，企业可用于入账归档，具备同等的法律效力。</p>
          </div>
        </template>
      </el-alert>

      <el-divider content-position="left">二、功能价值</el-divider>
      <el-descriptions :column="2" border>
        <el-descriptions-item label="顾客价值">
          支持线上订单自助申请开票，无需到店排队；电子发票可通过邮件或短信推送，便于保存与报销。
        </el-descriptions-item>
        <el-descriptions-item label="商家价值">
          降低纸质发票开具成本，统一管理开票规则与税号信息，自动归集订单开票记录，提升财务对账效率。
        </el-descriptions-item>
        <el-descriptions-item label="合规价值">
          符合国家税务总局电子发票相关规范，开票数据可追溯、可审计，降低税务合规风险。
        </el-descriptions-item>
        <el-descriptions-item label="效率价值">
          支持自动开票与批量开票，缩短开票周期，提升顾客体验与运营效率。
        </el-descriptions-item>
      </el-descriptions>

      <el-divider content-position="left">三、适用场景</el-divider>
      <div class="scene-tags">
        <el-tag type="primary" size="large" effect="plain">
          <el-icon><component :is="'ShoppingCart'" /></el-icon>
          <span class="tag-text">商城订单</span>
        </el-tag>
        <el-tag type="success" size="large" effect="plain">
          <el-icon><component :is="'Van'" /></el-icon>
          <span class="tag-text">停车订单</span>
        </el-tag>
        <el-tag type="warning" size="large" effect="plain">
          <el-icon><component :is="'Wallet'" /></el-icon>
          <span class="tag-text">钱包充值订单</span>
        </el-tag>
      </div>

      <el-divider content-position="left">四、功能模块</el-divider>
      <el-row :gutter="16">
        <el-col :span="6" v-for="module in modules" :key="module.title">
          <el-card shadow="hover" class="module-card" :body-style="{ padding: '18px' }">
            <div class="module-head">
              <el-icon :size="22" :color="module.color">
                <component :is="module.icon" />
              </el-icon>
              <span class="module-title">{{ module.title }}</span>
            </div>
            <p class="module-desc">{{ module.desc }}</p>
          </el-card>
        </el-col>
      </el-row>

      <el-divider content-position="left">五、操作流程</el-divider>
      <el-card shadow="never">
        <el-steps :active="5" finish-status="success" align-center>
          <el-step title="配置开票规则" description="设置开票类型、税率与开票门槛" />
          <el-step title="维护税号信息" description="录入企业税号等开票抬头信息" />
          <el-step title="门店开票设置" description="为各门店配置开票主体与规则" />
          <el-step title="顾客申请开票" description="顾客在线上订单中发起开票请求" />
          <el-step title="开具电子发票" description="系统校验通过后生成并推送电子发票" />
        </el-steps>
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

interface InvoiceModule {
  title: string
  desc: string
  icon: string
  color: string
}

const router = useRouter()

const modules: InvoiceModule[] = [
  {
    title: '配置开票规则',
    desc: '设置开票类型、税率、开票门槛及发票内容等通用规则。',
    icon: 'Setting',
    color: '#409EFF',
  },
  {
    title: '税号管理',
    desc: '维护企业税号、开票抬头及银行账号等开票信息。',
    icon: 'Document',
    color: '#67C23A',
  },
  {
    title: '门店开票设置',
    desc: '为各门店配置开票主体，支持按门店区分开票规则。',
    icon: 'OfficeBuilding',
    color: '#E6A23C',
  },
  {
    title: '税收分类',
    desc: '维护商品税收分类编码，确保开票商品编码合规。',
    icon: 'Files',
    color: '#F56C6C',
  },
]

function goTo(path: string) {
  router.push(path)
}
</script>

<style scoped lang="scss">
.section-alert {
  margin-bottom: 8px;
}
.alert-body {
  margin-top: 6px;
  font-size: 13px;
  line-height: 1.7;
  color: #606266;
}
.scene-tags {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}
.scene-tags .el-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 10px 18px;
}
.tag-text {
  font-size: 14px;
}
.module-card {
  margin-bottom: 16px;
  height: 100%;
}
.module-head {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
}
.module-title {
  font-size: 15px;
  font-weight: 600;
}
.module-desc {
  font-size: 13px;
  color: #606266;
  line-height: 1.7;
  min-height: 66px;
}
</style>
