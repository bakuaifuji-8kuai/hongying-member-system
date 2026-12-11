<template>
  <BaseListPage
    :filters="filters"
    :columns="columns"
    :data="tableData"
    show-index
    show-action
    :action-width="240"
  >
    <template #action-bar>
      <el-button type="primary" @click="handleAdd">
        <el-icon><component :is="'Plus'" /></el-icon>新增批量充值
      </el-button>
    </template>
    <template #status="{ row }">
      <el-tag :type="batchStatusColor(row.status)" size="small">{{ row.status }}</el-tag>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
      <el-button v-if="row.status === '待提交'" type="success" link size="small" @click="handleSubmitAudit(row)">提交审核</el-button>
      <el-button v-if="row.status === '待提交'" type="warning" link size="small" @click="handleEdit(row)">编辑</el-button>
      <el-button type="success" link size="small" @click="handleDownload(row)">下载</el-button>
      <el-button type="info" link size="small" @click="handleViewLog(row)">操作记录</el-button>
      <el-button v-if="row.status === '待提交'" type="danger" link size="small" @click="handleDelete(row)">删除</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="dialogVisible" title="新增批量充值" width="560px">
    <el-form ref="formRef" :model="form" :rules="formRules" label-width="100px">
      <el-form-item label="批次名称" prop="batchName">
        <el-input v-model="form.batchName" placeholder="请输入批次名称" />
      </el-form-item>
      <el-form-item label="充值类型" prop="rechargeType">
        <el-select v-model="form.rechargeType" placeholder="请选择充值类型" style="width: 100%">
          <el-option label="余额" value="余额" />
          <el-option label="积分" value="积分" />
        </el-select>
      </el-form-item>
      <el-form-item label="导入文件" prop="file">
        <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap">
          <el-upload
            action="#"
            :auto-upload="false"
            :on-change="handleFileChange"
            :show-file-list="false"
            accept=".xlsx,.xls,.csv"
          >
            <el-button type="primary">选择文件</el-button>
          </el-upload>
          <el-button type="success" link @click="downloadTemplate">下载模板</el-button>
          <span v-if="form.file" style="color: #67c23a">{{ form.file }}</span>
        </div>
      </el-form-item>
      <el-form-item label="充值门店" prop="stores">
        <el-select v-model="form.stores" multiple placeholder="请选择充值门店" style="width: 100%">
          <el-option label="洋湖水街总店" value="洋湖水街总店" />
          <el-option label="龙城超市" value="龙城超市" />
          <el-option label="城东分店" value="城东分店" />
          <el-option label="城西分店" value="城西分店" />
        </el-select>
      </el-form-item>
      <el-form-item label="备注" prop="remark">
        <el-input v-model="form.remark" type="textarea" :rows="3" placeholder="请输入备注" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="dialogVisible = false">取消</el-button>
      <el-button type="primary" @click="handleSubmit">确定</el-button>
    </template>
  </el-dialog>

  <el-dialog v-model="detailVisible" title="批次详情" width="640px">
    <el-descriptions v-if="currentItem" :column="2" border>
      <el-descriptions-item label="批次号">{{ currentItem.batchNo }}</el-descriptions-item>
      <el-descriptions-item label="状态">{{ currentItem.status }}</el-descriptions-item>
      <el-descriptions-item label="充值金额">{{ currentItem.rechargeAmount }}</el-descriptions-item>
      <el-descriptions-item label="卡数量">{{ currentItem.cardCount }}</el-descriptions-item>
      <el-descriptions-item label="成功数">{{ currentItem.successCount }}</el-descriptions-item>
      <el-descriptions-item label="失败数">{{ currentItem.failCount }}</el-descriptions-item>
      <el-descriptions-item label="创建时间" :span="2">{{ currentItem.createTime }}</el-descriptions-item>
    </el-descriptions>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'

const filters = [
  { prop: 'batchNo', label: '充值批次号', type: 'input' as const },
  { prop: 'memberPhone', label: '充值会员手机号', type: 'input' as const },
  { prop: 'creator', label: '创建人', type: 'input' as const },
  { prop: 'salesStore', label: '售卡门店', type: 'input' as const },
  { prop: 'rechargeSource', label: '充值来源', type: 'select' as const, options: [
    { label: '企业购卡', value: '企业购卡' },
    { label: '个人购卡', value: '个人购卡' },
    { label: '实体卡换电子卡', value: '实体卡换电子卡' },
    { label: '其他', value: '其他' },
  ] },
  { prop: 'status', label: '状态', type: 'select' as const, options: [
    { label: '待提交', value: '待提交' },
    { label: '待审核', value: '待审核' },
    { label: '已审核', value: '已审核' },
    { label: '已驳回', value: '已驳回' },
    { label: '导入失败', value: '导入失败' },
    { label: '处理中', value: '处理中' },
    { label: '已完成', value: '已完成' },
    { label: '失败', value: '失败' },
  ] },
  { prop: 'date', label: '购卡时间', type: 'daterange' as const },
]

const columns = [
  { prop: 'batchNo', label: '批次号', width: 170 },
  { prop: 'rechargeAmount', label: '充值金额', width: 140, align: 'right' as const },
  { prop: 'cardCount', label: '卡数量', width: 100, align: 'center' as const },
  { prop: 'successCount', label: '成功数', width: 100, align: 'center' as const },
  { prop: 'failCount', label: '失败数', width: 100, align: 'center' as const },
  { prop: 'status', label: '状态', width: 100, align: 'center' as const, slot: 'status' },
  { prop: 'createTime', label: '创建时间', width: 170 },
]

interface BatchItem {
  batchNo: string
  rechargeAmount: string
  cardCount: number
  successCount: number
  failCount: number
  status: string
  createTime: string
}

const tableData = ref<BatchItem[]>([
  { batchNo: 'BR202607230001', rechargeAmount: '¥50,000.00', cardCount: 100, successCount: 100, failCount: 0, status: '已完成', createTime: '2026-07-23 10:25:30' },
  { batchNo: 'BR202607220002', rechargeAmount: '¥120,000.00', cardCount: 240, successCount: 238, failCount: 2, status: '已完成', createTime: '2026-07-22 15:18:45' },
  { batchNo: 'BR202607210003', rechargeAmount: '¥8,000.00', cardCount: 16, successCount: 0, failCount: 0, status: '处理中', createTime: '2026-07-21 11:30:22' },
  { batchNo: 'BR202607200004', rechargeAmount: '¥200,000.00', cardCount: 400, successCount: 0, failCount: 400, status: '失败', createTime: '2026-07-20 14:25:18' },
  { batchNo: 'BR202607190005', rechargeAmount: '¥36,000.00', cardCount: 72, successCount: 72, failCount: 0, status: '已完成', createTime: '2026-07-19 16:45:18' },
  { batchNo: 'BR202607180006', rechargeAmount: '¥15,000.00', cardCount: 30, successCount: 30, failCount: 0, status: '已完成', createTime: '2026-07-18 09:30:12' },
])

interface BatchRechargeForm {
  batchName: string
  rechargeType: string
  file: string
  stores: string[]
  remark: string
}

const dialogVisible = ref(false)
const formRef = ref<FormInstance>()
const form = reactive<BatchRechargeForm>({
  batchName: '',
  rechargeType: '',
  file: '',
  stores: [],
  remark: '',
})

const formRules: FormRules = {
  batchName: [{ required: true, message: '请输入批次名称', trigger: 'blur' }],
  rechargeType: [{ required: true, message: '请选择充值类型', trigger: 'change' }],
}

function batchStatusColor(status: string) {
  if (status === '已完成') return 'success'
  if (status === '处理中') return 'primary'
  return 'danger'
}

function handleFileChange(file: any) {
  if (file && file.name) {
    form.file = file.name
  }
}

function downloadTemplate() {
  ElMessage.success('模板下载成功')
}

function resetForm() {
  form.batchName = ''
  form.rechargeType = ''
  form.file = ''
  form.stores = []
  form.remark = ''
}

function handleAdd() {
  resetForm()
  dialogVisible.value = true
}

function handleSubmit() {
  formRef.value?.validate((valid) => {
    if (valid) {
      ElMessage.success('新增批量充值成功')
      dialogVisible.value = false
    }
  })
}

const detailVisible = ref(false)
const currentItem = ref<BatchItem | null>(null)

function handleView(row: BatchItem) {
  currentItem.value = row
  detailVisible.value = true
}

function handleSubmitAudit(row: BatchItem) {
  ElMessageBox.confirm(`确认提交批次【${row.batchNo}】的审核吗？`, '提示', { type: 'warning' })
    .then(() => {
      row.status = '待审核'
      ElMessage.success('已提交审核')
    })
    .catch(() => {})
}

function handleEdit(row: BatchItem) {
  ElMessage.info(`编辑批次【${row.batchNo}】`)
}

function handleViewLog(row: BatchItem) {
  ElMessage.info(`查看批次【${row.batchNo}】的操作记录`)
}

function handleDownload(row: BatchItem) {
  ElMessage.success(`开始下载批次 ${row.batchNo} 结果文件`)
}

function handleDelete(row: BatchItem) {
  ElMessageBox.confirm(`确认删除批次【${row.batchNo}】吗？删除后不可恢复。`, '删除确认', { type: 'warning' })
    .then(() => {
      const idx = tableData.value.findIndex((item: any) => item === row)
      if (idx > -1) {
        tableData.value.splice(idx, 1)
      }
      ElMessage.success('删除成功')
    })
    .catch(() => {})
}
</script>