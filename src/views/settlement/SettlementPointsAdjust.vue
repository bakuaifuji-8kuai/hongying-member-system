<template>
  <div class="page-container">
    <BaseListPage
      ref="listRef"
      :filters="filters"
      :columns="columns"
      :fetch-data="fetchData"
      show-index
      show-action
      :action-width="180"
    >
      <template #action-bar>
        <el-button type="primary" @click="openCreateDialog">发起调账</el-button>
        <el-button type="success" @click="handleExport">导出</el-button>
      </template>
      <template #adjustType="{ row }">
        <el-tag :type="adjustTypeTagType(row.adjustType)" size="small">
          {{ adjustTypeText(row.adjustType) }}
        </el-tag>
      </template>
      <template #adjustPoints="{ row }">
        <span
          :style="{
            color: row.adjustPoints > 0 ? '#67C23A' : row.adjustPoints < 0 ? '#F56C6C' : '#606266',
            fontWeight: 600,
          }"
        >
          {{ row.adjustPoints > 0 ? '+' : '' }}{{ row.adjustPoints }}
        </span>
      </template>
      <template #approvalStatus="{ row }">
        <el-tag :type="row.approvalStatus === 'PENDING' ? 'warning' : 'success'" size="small">
          {{ row.approvalStatus === 'PENDING' ? '待审批' : '已审批' }}
        </el-tag>
      </template>
      <template #action="{ row }">
        <el-button
          v-if="row.approvalStatus === 'PENDING'"
          type="warning"
          link
          size="small"
          @click="handleApprove(row as PointsAdjustItem)"
        >
          审批
        </el-button>
        <el-button type="primary" link size="small" @click="handleViewDetail(row as PointsAdjustItem)">
          详情
        </el-button>
      </template>
    </BaseListPage>

    <el-dialog v-model="createVisible" title="发起积分调账" width="640px" :close-on-click-modal="false">
      <el-form :model="createForm" :rules="createRules" ref="createFormRef" label-width="120px">
        <el-form-item label="主体编码" prop="entityCode">
          <el-select v-model="createForm.entityCode" placeholder="请选择主体" style="width: 100%" @change="onEntityChange">
            <el-option v-for="e in entityOptions" :key="e.value" :label="e.label" :value="e.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="主体名称" prop="entityName">
          <el-input v-model="createForm.entityName" placeholder="自动带出" disabled />
        </el-form-item>
        <el-form-item label="会员姓名" prop="memberName">
          <el-input v-model="createForm.memberName" placeholder="请输入会员姓名" />
        </el-form-item>
        <el-form-item label="会员手机号" prop="memberPhone">
          <el-input v-model="createForm.memberPhone" placeholder="请输入会员手机号" />
        </el-form-item>
        <el-form-item label="调账类型" prop="adjustType">
          <el-select v-model="createForm.adjustType" placeholder="请选择调账类型" style="width: 100%">
            <el-option label="补记（增加积分）" value="ADD" />
            <el-option label="扣减（减少积分）" value="DEDUCT" />
            <el-option label="转移（跨批次转移）" value="TRANSFER" />
          </el-select>
        </el-form-item>
        <el-form-item label="调账积分" prop="adjustPoints">
          <el-input-number
            v-model="createForm.adjustPoints"
            :min="1"
            :max="999999"
            style="width: 200px"
          />
          <span style="margin-left: 8px">积分</span>
        </el-form-item>
        <el-form-item label="原批次号" prop="originalBatchNo">
          <el-input v-model="createForm.originalBatchNo" placeholder="扣减/转移时必填" />
        </el-form-item>
        <el-form-item label="调账原因" prop="reason">
          <el-input
            v-model="createForm.reason"
            type="textarea"
            :rows="3"
            placeholder="请详细说明调账原因"
            maxlength="500"
            show-word-limit
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="createVisible = false">取消</el-button>
        <el-button type="primary" @click="handleCreateSubmit">提交申请</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="detailVisible" title="调账详情" width="640px">
      <el-descriptions v-if="currentItem" :column="2" border>
        <el-descriptions-item label="调账单号" :span="2">{{ currentItem.adjustNo }}</el-descriptions-item>
        <el-descriptions-item label="主体">{{ currentItem.entityName }}</el-descriptions-item>
        <el-descriptions-item label="操作人">{{ currentItem.operator }}</el-descriptions-item>
        <el-descriptions-item label="会员姓名">{{ currentItem.memberName }}</el-descriptions-item>
        <el-descriptions-item label="会员手机号">{{ currentItem.memberPhone }}</el-descriptions-item>
        <el-descriptions-item label="调账类型">
          <el-tag :type="adjustTypeTagType(currentItem.adjustType)" size="small">
            {{ adjustTypeText(currentItem.adjustType) }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="调账积分">
          <span
            :style="{
              color: currentItem.adjustPoints > 0 ? '#67C23A' : currentItem.adjustPoints < 0 ? '#F56C6C' : '#606266',
              fontWeight: 600,
            }"
          >
            {{ currentItem.adjustPoints > 0 ? '+' : '' }}{{ currentItem.adjustPoints }}
          </span>
        </el-descriptions-item>
        <el-descriptions-item label="原批次号" :span="2">{{ currentItem.originalBatchNo || '-' }}</el-descriptions-item>
        <el-descriptions-item label="调账原因" :span="2">{{ currentItem.reason }}</el-descriptions-item>
        <el-descriptions-item label="审批状态">
          <el-tag :type="currentItem.approvalStatus === 'PENDING' ? 'warning' : 'success'" size="small">
            {{ currentItem.approvalStatus === 'PENDING' ? '待审批' : '已审批' }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="操作时间">{{ currentItem.createdAt }}</el-descriptions-item>
        <el-descriptions-item label="审批人">{{ currentItem.approver || '-' }}</el-descriptions-item>
        <el-descriptions-item label="审批时间">{{ currentItem.approvalTime || '-' }}</el-descriptions-item>
      </el-descriptions>
      <template #footer>
        <el-button @click="detailVisible = false">关闭</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="approveVisible" title="调账审批" width="480px" :close-on-click-modal="false">
      <el-alert
        v-if="currentItem"
        :title="`调账单号：${currentItem.adjustNo} | 调账积分：${currentItem.adjustPoints > 0 ? '+' : ''}${currentItem.adjustPoints}`"
        type="warning"
        :closable="false"
        show-icon
      />
      <el-form :model="approveForm" label-width="100px" style="margin-top: 16px">
        <el-form-item label="审批意见">
          <el-input
            v-model="approveForm.comment"
            type="textarea"
            :rows="3"
            placeholder="请输入审批意见（通过时可选，驳回时必填）"
            maxlength="200"
            show-word-limit
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="approveVisible = false">取消</el-button>
        <el-button type="danger" @click="handleApproveSubmit(false)">驳回</el-button>
        <el-button type="success" @click="handleApproveSubmit(true)">通过</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'
import type { FilterOption, TableColumn } from '@/components/BaseListPage.vue'
import { api } from '@/utils/api'

const listRef = ref()

const entityOptions = [
  { label: '泓盈集团总部', value: 'TH_GROUP' },
  { label: '泓盈华南区公司', value: 'TH_SOUTH_CHINA' },
  { label: '泓盈华东区公司', value: 'TH_EAST_CHINA' },
  { label: '泓盈华北区公司', value: 'TH_NORTH_CHINA' },
  { label: '泓盈西南区公司', value: 'TH_SOUTHWEST' },
]

const filters = [
  { prop: 'adjustNo', label: '调账单号', type: 'input' as const },
  { prop: 'entityName', label: '主体', type: 'input' as const },
  { prop: 'memberKeyword', label: '会员(姓名/手机号)', type: 'input' as const },
  {
    prop: 'adjustType',
    label: '调账类型',
    type: 'select' as const,
    options: [
      { label: '补记', value: 'ADD' },
      { label: '扣减', value: 'DEDUCT' },
      { label: '转移', value: 'TRANSFER' },
    ],
  },
  {
    prop: 'approvalStatus',
    label: '审批状态',
    type: 'select' as const,
    options: [
      { label: '待审批', value: 'PENDING' },
      { label: '已审批', value: 'APPROVED' },
    ],
  },
  { prop: 'createdAt', label: '操作时间', type: 'daterange' as const },
]

const columns = [
  { prop: 'adjustNo', label: '调账单号', width: 180 },
  { prop: 'entityName', label: '主体', minWidth: 160 },
  { prop: 'memberName', label: '会员姓名', width: 110 },
  { prop: 'memberPhone', label: '会员手机号', width: 130 },
  { prop: 'adjustType', label: '调账类型', width: 110, align: 'center' as const, slot: 'adjustType' },
  { prop: 'adjustPoints', label: '调账积分', width: 120, align: 'right' as const, slot: 'adjustPoints' },
  { prop: 'originalBatchNo', label: '原批次', width: 160 },
  { prop: 'reason', label: '原因', minWidth: 180 },
  { prop: 'approvalStatus', label: '审批状态', width: 100, align: 'center' as const, slot: 'approvalStatus' },
  { prop: 'approver', label: '审批人', width: 100 },
  { prop: 'approvalTime', label: '审批时间', width: 170 },
  { prop: 'operator', label: '操作人', width: 100 },
]

function handleExport() {
  ElMessage.success('正在导出积分调账记录')
}

interface PointsAdjustItem {
  adjustNo: string
  entityName: string
  memberName: string
  memberPhone: string
  adjustType: string
  adjustPoints: number
  originalBatchNo: string
  reason: string
  approvalStatus: string
  approver: string
  approvalTime: string
  operator: string
  createdAt: string
}

function adjustTypeText(type: string) {
  const map: Record<string, string> = {
    ADD: '补记',
    DEDUCT: '扣减',
    TRANSFER: '转移',
  }
  return map[type] || type
}

function adjustTypeTagType(type: string) {
  const map: Record<string, string> = {
    ADD: 'success',
    DEDUCT: 'danger',
    TRANSFER: 'warning',
  }
  return map[type] as any || 'info'
}

interface ListResponse {
  list: PointsAdjustItem[]
  total: number
}

async function fetchData(params: any): Promise<ListResponse> {
  const { createdAt, memberKeyword, ...rest } = params
  const query: Record<string, any> = { ...rest }
  if (memberKeyword) {
    query.memberName = memberKeyword
    query.memberPhone = memberKeyword
  }
  if (createdAt && createdAt.length === 2) {
    query.createdStartTime = createdAt[0]
    query.createdEndTime = createdAt[1]
  }
  const qs = new URLSearchParams(query).toString()
  return api.get<ListResponse>(`/v1/settlement/points-adjust?${qs}`)
}

const createVisible = ref(false)
const createFormRef = ref<FormInstance>()
const createForm = reactive({
  entityCode: '',
  entityName: '',
  memberName: '',
  memberPhone: '',
  adjustType: '',
  adjustPoints: 100,
  originalBatchNo: '',
  reason: '',
})

const createRules: FormRules = {
  entityCode: [{ required: true, message: '请选择主体', trigger: 'change' }],
  memberName: [{ required: true, message: '请输入会员姓名', trigger: 'blur' }],
  memberPhone: [{ required: true, message: '请输入会员手机号', trigger: 'blur' }],
  adjustType: [{ required: true, message: '请选择调账类型', trigger: 'change' }],
  adjustPoints: [{ required: true, message: '请输入调账积分', trigger: 'blur' }],
  reason: [{ required: true, message: '请输入调账原因', trigger: 'blur' }],
}

function openCreateDialog() {
  Object.assign(createForm, {
    entityCode: '',
    entityName: '',
    memberName: '',
    memberPhone: '',
    adjustType: '',
    adjustPoints: 100,
    originalBatchNo: '',
    reason: '',
  })
  createVisible.value = true
}

function onEntityChange(val: string) {
  const found = entityOptions.find(e => e.value === val)
  createForm.entityName = found?.label || ''
}

async function handleCreateSubmit() {
  if (!createFormRef.value) return
  await createFormRef.value.validate(async (valid) => {
    if (!valid) return
    if ((createForm.adjustType === 'DEDUCT' || createForm.adjustType === 'TRANSFER') && !createForm.originalBatchNo) {
      ElMessage.warning('扣减/转移类型请填写原批次号')
      return
    }
    try {
      await api.post('/v1/settlement/points-adjust', {
        ...createForm,
      })
      ElMessage.success('调账申请已提交，等待审批')
      createVisible.value = false
      listRef.value?.loadData?.()
    } catch (e: any) {
      ElMessage.error(e?.message || '提交失败')
    }
  })
}

const detailVisible = ref(false)
const currentItem = ref<PointsAdjustItem | null>(null)

function handleViewDetail(row: PointsAdjustItem) {
  currentItem.value = row
  detailVisible.value = true
}

const approveVisible = ref(false)
const approveForm = reactive({
  comment: '',
})

function handleApprove(row: PointsAdjustItem) {
  currentItem.value = row
  approveForm.comment = ''
  approveVisible.value = true
}

async function handleApproveSubmit(pass: boolean) {
  if (!currentItem.value) return
  if (!pass && !approveForm.comment.trim()) {
    ElMessage.warning('驳回时请填写审批意见')
    return
  }
  try {
    await api.post(`/v1/settlement/points-adjust/${currentItem.value.adjustNo}/approve`, {
      pass,
      comment: approveForm.comment,
    })
    ElMessage.success(pass ? '审批通过' : '已驳回')
    approveVisible.value = false
    listRef.value?.loadData?.()
  } catch (e: any) {
    ElMessage.error(e?.message || '操作失败')
  }
}
</script>

<style scoped lang="scss">
</style>
