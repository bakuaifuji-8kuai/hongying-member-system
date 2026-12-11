<template>
  <div class="page-container">
    <BaseListPage
      ref="listRef"
      :filters="filters"
      :columns="columns"
      :data="tableData"
      show-index
      show-action
      :action-width="240"
    >
      <template #action-bar>
        <el-button type="primary" @click="handleAdd">
          <el-icon><component :is="'Plus'" /></el-icon>新建区域
        </el-button>
        <el-button type="success" @click="handleExport">
          <el-icon><component :is="'Download'" /></el-icon>导出
        </el-button>
      </template>
      <template #action="{ row, index }">
        <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
        <el-button type="warning" link size="small" @click="handleEdit(row)">编辑</el-button>
        <el-button type="danger" link size="small" @click="handleDelete(index)">删除</el-button>
      </template>
      <template #status="{ row }">
        <el-tag :type="row.status === '启用' ? 'success' : 'info'" size="small">{{ row.status }}</el-tag>
      </template>
    </BaseListPage>

    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑区域' : '新建区域'" width="520px">
      <el-form :model="form" label-width="100px">
        <el-form-item label="区域编码">
          <el-input v-model="form.areaCode" placeholder="请输入区域编码" />
        </el-form-item>
        <el-form-item label="区域名称">
          <el-input v-model="form.areaName" placeholder="请输入区域名称" />
        </el-form-item>
        <el-form-item label="门店数量">
          <el-input-number v-model="form.storeCount" :min="0" controls-position="right" style="width: 100%" />
        </el-form-item>
        <el-form-item label="区域状态">
          <el-radio-group v-model="form.status">
            <el-radio label="启用">启用</el-radio>
            <el-radio label="禁用">禁用</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="detailVisible" title="区域详情" width="520px">
      <el-descriptions :column="2" border>
        <el-descriptions-item label="区域编码">{{ currentRow?.areaCode }}</el-descriptions-item>
        <el-descriptions-item label="区域名称">{{ currentRow?.areaName }}</el-descriptions-item>
        <el-descriptions-item label="门店数量">{{ currentRow?.storeCount }}</el-descriptions-item>
        <el-descriptions-item label="区域状态">{{ currentRow?.status }}</el-descriptions-item>
        <el-descriptions-item label="创建时间">{{ currentRow?.createTime }}</el-descriptions-item>
      </el-descriptions>
      <template #footer>
        <el-button @click="detailVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'
import type { FilterOption, TableColumn } from '@/components/BaseListPage.vue'

const listRef = ref()

const filters: FilterOption[] = [
  { prop: 'areaName', label: '区域名称', type: 'input' },
  { prop: 'status', label: '区域状态', type: 'select', options: [
    { label: '启用', value: '启用' },
    { label: '禁用', value: '禁用' },
  ]},
]

const columns: TableColumn[] = [
  { prop: 'areaName', label: '区域名称', minWidth: 140 },
  { prop: 'areaCode', label: '区域编码', width: 120, align: 'center' },
  { prop: 'storeCount', label: '门店数量', width: 120, align: 'center' },
  { prop: 'status', label: '区域状态', width: 100, align: 'center', slot: 'status' },
  { prop: 'createTime', label: '创建时间', width: 170 },
]

interface AreaItem {
  areaCode: string
  areaName: string
  storeCount: number
  status: string
  createTime: string
}

const tableData = ref<AreaItem[]>([
  { areaCode: 'A001', areaName: '深圳南区', storeCount: 12, status: '启用', createTime: '2026-07-20 09:00:00' },
  { areaCode: 'A002', areaName: '深圳北区', storeCount: 8, status: '启用', createTime: '2026-07-19 10:30:00' },
  { areaCode: 'A003', areaName: '广州东区', storeCount: 15, status: '启用', createTime: '2026-07-18 11:15:00' },
  { areaCode: 'A004', areaName: '广州西区', storeCount: 6, status: '禁用', createTime: '2026-07-17 14:00:00' },
  { areaCode: 'A005', areaName: '东莞片区', storeCount: 9, status: '启用', createTime: '2026-07-16 16:45:00' },
  { areaCode: 'A006', areaName: '佛山片区', storeCount: 7, status: '启用', createTime: '2026-07-15 09:30:00' },
])

const dialogVisible = ref(false)
const detailVisible = ref(false)
const isEdit = ref(false)
const editIndex = ref(-1)
const currentRow = ref<AreaItem>()
const form = reactive({ areaCode: '', areaName: '', storeCount: 0, status: '启用' })

function handleAdd() {
  isEdit.value = false
  editIndex.value = -1
  form.areaCode = ''
  form.areaName = ''
  form.storeCount = 0
  form.status = '启用'
  dialogVisible.value = true
}

function handleView(row: AreaItem) {
  currentRow.value = row
  detailVisible.value = true
}

function handleEdit(row: any) {
  isEdit.value = true
  editIndex.value = tableData.value.indexOf(row)
  form.areaCode = row.areaCode
  form.areaName = row.areaName
  form.storeCount = row.storeCount
  form.status = row.status
  dialogVisible.value = true
}

function handleSave() {
  if (!form.areaCode || !form.areaName) {
    ElMessage.warning('请填写完整信息')
    return
  }
  if (isEdit.value && editIndex.value >= 0) {
    const item = tableData.value[editIndex.value]
    item.areaCode = form.areaCode
    item.areaName = form.areaName
    item.storeCount = form.storeCount
    item.status = form.status
    ElMessage.success('编辑成功')
  } else {
    tableData.value.unshift({
      areaCode: form.areaCode,
      areaName: form.areaName,
      storeCount: form.storeCount,
      status: form.status,
      createTime: '2026-07-24 10:00:00',
    })
    ElMessage.success('新建成功')
  }
  dialogVisible.value = false
  listRef.value?.loadData()
}

function handleDelete(index: number) {
  ElMessageBox.confirm('确认删除该区域吗？', '提示', { type: 'warning' })
    .then(() => {
      tableData.value.splice(index, 1)
      ElMessage.success('删除成功')
      listRef.value?.loadData()
    })
    .catch(() => {})
}

function handleExport() {
  const headers = '区域编码,区域名称,门店数量,区域状态,创建时间\n'
  const content = tableData.value.map(row =>
    `${row.areaCode},${row.areaName},${row.storeCount},${row.status},${row.createTime}`
  ).join('\n')
  const blob = new Blob(['\uFEFF' + headers + content], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = `区域列表_${new Date().toISOString().slice(0, 10)}.csv`
  link.click()
  ElMessage.success('导出成功')
}
</script>
