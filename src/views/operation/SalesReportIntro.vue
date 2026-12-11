<template>
  <div class="page-container">
    <div class="table-container">
      <h3 class="page-title">销售上报功能整体介绍（用前必读）</h3>

      <el-divider content-position="left">一、功能说明</el-divider>
      <el-descriptions :column="1" border>
        <el-descriptions-item label="功能用途">
          支持商场管理人员、商户员工及财务人员完成销售数据上报、审核与查询，实现数据收集、异常监控和流程化管理。
        </el-descriptions-item>
        <el-descriptions-item label="适用对象">
          商场管理人员、商户员工、财务人员。
        </el-descriptions-item>
        <el-descriptions-item label="核心价值">
          统一销售数据上报口径，规范上报审核流程，实时监控上报异常，为商场经营决策提供准确的数据支撑。
        </el-descriptions-item>
      </el-descriptions>

      <el-divider content-position="left">二、功能介绍</el-divider>
      <el-row :gutter="16">
        <el-col :span="8" v-for="module in modules" :key="module.id">
          <el-card shadow="hover" class="module-card" :body-style="{ padding: '18px' }">
            <div class="module-head">
              <el-icon :size="24" :color="module.color">
                <component :is="module.icon" />
              </el-icon>
              <div class="module-head-text">
                <span class="module-index">{{ module.id }}</span>
                <span class="module-title">{{ module.title }}</span>
              </div>
            </div>
            <p class="module-desc">{{ module.desc }}</p>
            <el-button type="primary" link @click="goTo(module.path)">
              <span>进入模块</span>
              <el-icon><component :is="'ArrowRight'" /></el-icon>
            </el-button>
          </el-card>
        </el-col>
      </el-row>

      <el-divider content-position="left">三、店铺员工端操作</el-divider>
      <el-card shadow="never">
        <el-steps :active="4" finish-status="success" align-center>
          <el-step title="进入销售上报" description="员工在小程序进入销售上报模块" />
          <el-step title="填写基础信息" description="选择门店、业务日期，录入销售金额等数据" />
          <el-step title="提交上报" description="核对信息无误后提交销售上报单据" />
          <el-step title="审核查询" description="在销售上报查询中查看审核进度与结果" />
        </el-steps>
      </el-card>

      <el-alert type="success" show-icon :closable="false" class="version-alert">
        <template #title>
          <span>适用版本：小程序 2.19.01 及其以上版本支持销售上报功能，低版本请先升级后再使用。</span>
        </template>
      </el-alert>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

interface ReportModule {
  id: number
  title: string
  desc: string
  icon: string
  color: string
  path: string
}

const router = useRouter()

const modules: ReportModule[] = [
  {
    id: 1,
    title: '销售上报设置',
    desc: '按业态/门店配置销售上报规则，包括上报周期、上报内容、上报门槛等参数。',
    icon: 'Setting',
    color: '#409EFF',
    path: '/operation/sales-reporting/settings',
  },
  {
    id: 2,
    title: '商户设置',
    desc: '配置商户基础信息、门店信息及商户员工账号，便于上报数据归属管理。',
    icon: 'User',
    color: '#67C23A',
    path: '/operation/merchant-settings',
  },
  {
    id: 3,
    title: '销售上报查询',
    desc: '查询销售上报记录，支持按门店、日期、状态等条件筛选与导出。',
    icon: 'Search',
    color: '#E6A23C',
    path: '/operation/sales-reporting/query',
  },
  {
    id: 4,
    title: '销售上报审核',
    desc: '对员工提交的销售上报数据进行审核，支持通过、驳回及异常标记。',
    icon: 'Checked',
    color: '#F56C6C',
    path: '/operation/sales-reporting/audit',
  },
  {
    id: 5,
    title: '业务组管理',
    desc: '管理业务组的负责人、门店与店铺关联关系，便于按业务组汇总与统计。',
    icon: 'Connection',
    color: '#909399',
    path: '/operation/business-group',
  },
]

function goTo(path: string) {
  router.push(path)
}
</script>

<style scoped lang="scss">
.module-card {
  margin-bottom: 16px;
  height: 100%;
}
.module-head {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}
.module-head-text {
  display: flex;
  align-items: baseline;
  gap: 6px;
}
.module-index {
  font-size: 13px;
  font-weight: 600;
  color: #909399;
}
.module-title {
  font-size: 15px;
  font-weight: 600;
  color: #303133;
}
.module-desc {
  font-size: 13px;
  color: #606266;
  line-height: 1.7;
  min-height: 66px;
  margin-bottom: 8px;
}
.version-alert {
  margin-top: 16px;
}
</style>
