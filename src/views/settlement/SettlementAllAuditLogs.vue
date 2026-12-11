<template>
  <div class="settlement-all-audit-logs">
    <el-alert type="info" :closable="false" class="top-alert">
      <template #title>
        记录积分调账、清算单据变更、资金台账变动、账户操作、线上结算、打款、开票全量操作记录，支持审计溯源，不可删除。
      </template>
    </el-alert>

    <BaseListPage
      ref="listRef"
      :filters="filters"
      :columns="columns"
      :fetch-data="fetchData"
      show-index
    >
      <template #action-bar>
        <el-button type="success" @click="handleExport">
          <el-icon><component :is="'Download'" /></el-icon>导出
        </el-button>
      </template>
    </BaseListPage>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'
import api from '@/utils/api'

const listRef = ref()

const filters = [
  { prop: 'moduleName', label: '模块', type: 'select' as const, options: [
    { label: '经营主体档案管理', value: '经营主体档案管理' },
    { label: '积分结算中心', value: '积分结算中心' },
    { label: '现金结算中心', value: '现金结算中心' },
  ] },
  { prop: 'subModule', label: '子模块', type: 'input' as const },
  { prop: 'action', label: '动作', type: 'input' as const },
  { prop: 'bizNo', label: '业务号', type: 'input' as const },
  { prop: 'operator', label: '操作人', type: 'input' as const },
  { prop: 'operatorRole', label: '角色', type: 'select' as const, options: [] },
  { prop: 'ip', label: 'IP', type: 'input' as const },
  { prop: 'opTime', label: '时间', type: 'daterange' as const },
]

const columns = [
  { prop: 'moduleName', label: '模块', width: 150 },
  { prop: 'subModule', label: '子模块', width: 130 },
  { prop: 'action', label: '动作', width: 100 },
  { prop: 'bizNo', label: '业务号', width: 200 },
  { prop: 'operator', label: '操作人', width: 100 },
  { prop: 'operatorRole', label: '角色', width: 120 },
  { prop: 'ip', label: 'IP', width: 140 },
  { prop: 'opTime', label: '操作时间', width: 170 },
  { prop: 'detail', label: '详情', minWidth: 300 },
]

async function fetchData(params: any): Promise<{ list: any[]; total: number }> {
  const query: Record<string, string> = {
    page: String(params.page || 1),
    pageSize: String(params.pageSize || 20),
  }
  if (params.moduleName) query.moduleName = params.moduleName
  if (params.subModule) query.subModule = params.subModule
  if (params.action) query.action = params.action
  if (params.bizNo) query.bizNo = params.bizNo
  if (params.operator) query.operator = params.operator
  if (params.operatorRole) query.operatorRole = params.operatorRole
  if (params.ip) query.ip = params.ip
  if (params.opTime && params.opTime.length === 2) {
    query.startTime = params.opTime[0]
    query.endTime = params.opTime[1]
  }
  const qs = new URLSearchParams(query).toString()
  const data = await api.get<{ list: any[]; total: number }>(`/v1/settlement/all-audit-logs?${qs}`)
  return {
    list: (data.list || []).map((item: any) => ({
      moduleName: item.moduleName || '',
      subModule: item.subModule || '',
      action: item.action || '',
      bizNo: item.bizNo || '',
      operator: item.operator || '',
      operatorRole: item.operatorRole || '',
      ip: item.ip || '',
      opTime: item.opTime || item.createdAt || '',
      detail: item.detail || '',
    })),
    total: data.total || 0,
  }
}

function handleExport() {
  ElMessage.success('导出成功')
}
</script>

<style scoped lang="scss">
.top-alert {
  margin-bottom: 16px;
}
</style>
