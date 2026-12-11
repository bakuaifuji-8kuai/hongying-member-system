<template>
  <BaseListPage
    :filters="filters"
    :columns="columns"
    :actions="actions"
    :data="tableData"
    show-index
    show-action
    :action-width="180"
  >
    <template #status="{ row }">
      <el-tag :type="row.status === '启用' ? 'success' : 'danger'">{{ row.status }}</el-tag>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
      <el-button type="warning" link size="small" @click="handleEdit(row as any)">编辑</el-button>
      <el-button type="danger" link size="small" @click="handleDelete(row as any)">删除</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="formVisible" :title="isEdit ? '编辑供应商' : '新增供应商'" width="600px">
    <el-form :model="form" label-width="120px">
      <el-form-item label="* 供应商名称" required>
        <el-input v-model="form.supplierName" placeholder="请输入供应商名称" />
      </el-form-item>
      <el-form-item label="供应商编码">
        <el-input v-model="form.supplierCode" placeholder="不填系统自动生成" />
      </el-form-item>
      <el-form-item label="联系人">
        <el-input v-model="form.contact" placeholder="请输入联系人" />
      </el-form-item>
      <el-form-item label="电话">
        <el-input v-model="form.phone" placeholder="请输入电话" />
      </el-form-item>
      <el-form-item label="地址">
        <el-input v-model="form.address" type="textarea" :rows="2" placeholder="请输入地址" />
      </el-form-item>
      <el-form-item label="状态">
        <el-switch v-model="form.status" :active-value="'启用'" :inactive-value="'禁用'" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="formVisible = false">取消</el-button>
      <el-button type="primary" @click="handleSubmit">确定</el-button>
    </template>
  </el-dialog>

  <el-dialog v-model="detailVisible" title="供应商详情" width="640px">
    <el-descriptions v-if="currentItem" :column="2" border>
      <el-descriptions-item label="供应商名称" :span="2">{{ currentItem.supplierName }}</el-descriptions-item>
      <el-descriptions-item label="联系人">{{ currentItem.contact }}</el-descriptions-item>
      <el-descriptions-item label="电话">{{ currentItem.phone }}</el-descriptions-item>
      <el-descriptions-item label="地址" :span="2">{{ currentItem.address }}</el-descriptions-item>
      <el-descriptions-item label="状态">
        <el-tag :type="currentItem.status === '启用' ? 'success' : 'danger'" size="small">{{ currentItem.status }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="创建时间" :span="2">{{ currentItem.createTime }}</el-descriptions-item>
    </el-descriptions>
    <template #footer>
      <el-button @click="detailVisible = false">关闭</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'

const filters = [
  { prop: 'supplierName', label: '供应商名称', type: 'input' as const },
  { prop: 'supplierCode', label: '供应商编码', type: 'input' as const },
  { prop: 'contact', label: '联系人', type: 'input' as const },
  { prop: 'status', label: '状态', type: 'select' as const, options: [{ label: '启用', value: '启用' }, { label: '禁用', value: '禁用' }] },
]

const columns = [
  { prop: 'supplierName', label: '供应商名称', minWidth: 200 },
  { prop: 'contact', label: '联系人', width: 100 },
  { prop: 'phone', label: '电话', width: 140 },
  { prop: 'address', label: '地址', minWidth: 200 },
  { prop: 'status', label: '状态', width: 90, align: 'center' as const, slot: 'status' },
  { prop: 'createTime', label: '创建时间', width: 170 },
]

const actions = [
  { label: '新增供应商', type: 'primary' as const, onClick: handleCreate },
  { label: '导出', type: 'success' as const, onClick: () => ElMessage.success('正在导出供应商数据') },
]

interface VirtualSupplierItem {
  supplierName: string
  contact: string
  phone: string
  address: string
  status: string
  createTime: string
}

const tableData = ref<VirtualSupplierItem[]>([
  { supplierName: '泓盈电子券供应商', contact: '王经理', phone: '13800138001', address: '长沙市岳麓区科技园路88号', status: '启用', createTime: '2026-06-01 09:00:00' },
  { supplierName: '停车服务供应商', contact: '李主任', phone: '13800138002', address: '长沙市岳麓区车公庙路66号', status: '启用', createTime: '2026-06-10 10:30:00' },
  { supplierName: '优惠券供应商', contact: '张主管', phone: '13800138003', address: '长沙市岳麓区新安路99号', status: '禁用', createTime: '2026-05-15 14:00:00' },
  { supplierName: '视频会员供应商', contact: '赵经理', phone: '13800138004', address: '长沙市岳麓区龙华大道168号', status: '启用', createTime: '2026-06-15 11:20:00' },
])

const formVisible = ref(false)
const isEdit = ref(false)
const form = reactive({
  supplierName: '',
  supplierCode: '',
  contact: '',
  phone: '',
  address: '',
  status: '启用',
})

function handleCreate() {
  isEdit.value = false
  form.supplierName = ''
  form.supplierCode = ''
  form.contact = ''
  form.phone = ''
  form.address = ''
  form.status = '启用'
  formVisible.value = true
}

const detailVisible = ref(false)
const currentItem = ref<VirtualSupplierItem | null>(null)
function handleView(row: VirtualSupplierItem) {
  currentItem.value = row
  detailVisible.value = true
}

function handleEdit(row: VirtualSupplierItem) {
  isEdit.value = true
  form.supplierName = row.supplierName
  form.contact = row.contact
  form.phone = row.phone
  form.address = row.address
  form.status = row.status
  formVisible.value = true
}

function handleDelete(row: VirtualSupplierItem) {
  ElMessageBox.confirm(`确认删除供应商【${row.supplierName}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      tableData.value = tableData.value.filter(item => item.supplierName !== row.supplierName)
      ElMessage.success('删除成功')
    })
    .catch(() => {})
}

function handleSubmit() {
  if (!form.supplierName.trim()) {
    ElMessage.warning('请输入供应商名称')
    return
  }
  if (isEdit.value) {
    const index = tableData.value.findIndex(item => item.supplierName === form.supplierName)
    if (index !== -1) {
      tableData.value[index] = {
        ...tableData.value[index],
        contact: form.contact,
        phone: form.phone,
        address: form.address,
        status: form.status,
      }
    }
    ElMessage.success('编辑成功')
  } else {
    tableData.value.unshift({
      supplierName: form.supplierName,
      contact: form.contact,
      phone: form.phone,
      address: form.address,
      status: form.status,
      createTime: new Date().toLocaleString('zh-CN'),
    })
    ElMessage.success('创建成功')
  }
  formVisible.value = false
}
</script>