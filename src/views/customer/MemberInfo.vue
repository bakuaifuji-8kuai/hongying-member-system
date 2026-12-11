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
    <template #avatar="{ row }">
      <el-avatar :size="32" :src="row.avatar">{{ row.externalName?.charAt(0) }}</el-avatar>
    </template>
    <template #status="{ row }">
      <el-tag :type="row.status === 1 ? 'success' : 'danger'">{{ row.status === 1 ? '启用' : '禁用' }}</el-tag>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
      <el-button type="warning" link size="small" @click="handleEdit(row)">编辑</el-button>
      <el-button type="danger" link size="small" @click="handleDelete(row)">删除</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="detailVisible" title="对外信息详情" width="600px">
    <el-descriptions :column="2" border>
      <el-descriptions-item label="员工姓名">{{ currentRow?.staffName }}</el-descriptions-item>
      <el-descriptions-item label="员工手机号">{{ currentRow?.staffPhone }}</el-descriptions-item>
      <el-descriptions-item label="门店">{{ currentRow?.store }}</el-descriptions-item>
      <el-descriptions-item label="对外名称">{{ currentRow?.externalName }}</el-descriptions-item>
      <el-descriptions-item label="对外头像">
        <el-avatar :size="48" :src="currentRow?.avatar">{{ currentRow?.externalName?.charAt(0) }}</el-avatar>
      </el-descriptions-item>
      <el-descriptions-item label="状态">{{ currentRow?.status === 1 ? '启用' : '禁用' }}</el-descriptions-item>
    </el-descriptions>
    <template #footer>
      <el-button @click="detailVisible = false">关闭</el-button>
    </template>
  </el-dialog>

  <el-dialog v-model="formVisible" :title="isEdit ? '编辑对外信息' : '新建对外信息'" width="600px">
    <el-form :model="form" label-width="120px">
      <el-form-item label="* 员工姓名" required>
        <el-select v-model="form.staffName" placeholder="请选择员工">
          <el-option label="张伟" value="张伟" />
          <el-option label="李娜" value="李娜" />
          <el-option label="王芳" value="王芳" />
          <el-option label="刘强" value="刘强" />
          <el-option label="陈静" value="陈静" />
          <el-option label="赵磊" value="赵磊" />
        </el-select>
      </el-form-item>
      <el-form-item label="* 员工手机号" required>
        <el-input v-model="form.staffPhone" placeholder="请输入员工手机号" disabled />
      </el-form-item>
      <el-form-item label="* 门店" required>
        <el-select v-model="form.store" placeholder="请选择门店">
          <el-option label="洋湖水街-瑞幸咖啡" value="洋湖水街-瑞幸咖啡" />
          <el-option label="洋湖水街-麦当劳" value="洋湖水街-麦当劳" />
          <el-option label="洋湖水街-罗森" value="洋湖水街-罗森" />
          <el-option label="天心阁古玩城-永和大王" value="天心阁古玩城-永和大王" />
        </el-select>
      </el-form-item>
      <el-form-item label="* 对外名称" required>
        <el-input v-model="form.externalName" placeholder="请输入对外名称" maxlength="20" show-word-limit />
      </el-form-item>
      <el-form-item label="对外头像">
        <el-upload action="#" :auto-upload="false" :limit="1" list-type="picture-card">
          <el-icon><component :is="'Plus'" /></el-icon>
        </el-upload>
      </el-form-item>
      <el-form-item label="状态">
        <el-radio-group v-model="form.status">
          <el-radio :label="1">启用</el-radio>
          <el-radio :label="0">禁用</el-radio>
        </el-radio-group>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="formVisible = false">取消</el-button>
      <el-button type="primary" @click="handleSave">保存</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive, watch } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'

const filters = [
  { prop: 'staffName', label: '员工姓名', type: 'input' as const },
  { prop: 'staffPhone', label: '员工手机号', type: 'input' as const },
  { prop: 'store', label: '门店', type: 'select' as const, options: [
    { label: '洋湖水街-瑞幸咖啡', value: '洋湖水街-瑞幸咖啡' },
    { label: '洋湖水街-麦当劳', value: '洋湖水街-麦当劳' },
    { label: '洋湖水街-罗森', value: '洋湖水街-罗森' },
    { label: '天心阁古玩城-永和大王', value: '天心阁古玩城-永和大王' },
  ] },
]

const columns = [
  { prop: 'staffName', label: '员工姓名', width: 110 },
  { prop: 'staffPhone', label: '员工手机号', width: 140 },
  { prop: 'store', label: '门店', minWidth: 180 },
  { prop: 'externalName', label: '对外名称', width: 140 },
  { prop: 'avatar', label: '对外头像', width: 90, align: 'center' as const, slot: 'avatar' },
  { prop: 'status', label: '状态', width: 90, align: 'center' as const, slot: 'status' },
]

const formVisible = ref(false)
const isEdit = ref(false)
const form = reactive({
  staffName: '',
  staffPhone: '',
  store: '',
  externalName: '',
  avatar: '',
  status: 1,
})

const phoneMap: Record<string, string> = {
  '张伟': '13800138001',
  '李娜': '13800138002',
  '王芳': '13800138003',
  '刘强': '13800138004',
  '陈静': '13800138005',
  '赵磊': '13800138006',
}

watch(() => form.staffName, (val) => {
  form.staffPhone = phoneMap[val] || ''
})

const actions = [
  { label: '新建对外信息', type: 'primary' as const, onClick: () => { isEdit.value = false; resetForm(); formVisible.value = true } },
]

interface MemberInfoItem {
  staffName: string
  staffPhone: string
  store: string
  externalName: string
  avatar: string
  status: number
}

const tableData = ref<MemberInfoItem[]>([
  { staffName: '张伟', staffPhone: '13800138001', store: '洋湖水街-瑞幸咖啡', externalName: '泓盈小张-瑞幸咖啡', avatar: '', status: 1 },
  { staffName: '李娜', staffPhone: '13800138002', store: '洋湖水街-麦当劳', externalName: '泓盈小李-购物公园', avatar: '', status: 1 },
  { staffName: '王芳', staffPhone: '13800138003', store: '洋湖水街-罗森', externalName: '泓盈专属顾问王芳', avatar: '', status: 1 },
  { staffName: '刘强', staffPhone: '13800138004', store: '天心阁古玩城-永和大王', externalName: '泓盈小刘-永和大王', avatar: '', status: 0 },
  { staffName: '陈静', staffPhone: '13800138005', store: '洋湖水街-瑞幸咖啡', externalName: '泓盈客服小陈', avatar: '', status: 1 },
  { staffName: '赵磊', staffPhone: '13800138006', store: '洋湖水街-麦当劳', externalName: '泓盈导购赵磊', avatar: '', status: 1 },
])

const detailVisible = ref(false)
const currentRow = ref<MemberInfoItem>()

function resetForm() {
  form.staffName = ''
  form.staffPhone = ''
  form.store = ''
  form.externalName = ''
  form.avatar = ''
  form.status = 1
}

function handleView(row: MemberInfoItem) {
  currentRow.value = row
  detailVisible.value = true
}

function handleEdit(row: MemberInfoItem) {
  isEdit.value = true
  currentRow.value = row
  form.staffName = row.staffName
  form.staffPhone = row.staffPhone
  form.store = row.store
  form.externalName = row.externalName
  form.avatar = row.avatar
  form.status = row.status
  formVisible.value = true
}

function handleDelete(row: MemberInfoItem) {
  ElMessageBox.confirm(`确认删除【${row.staffName}】的对外信息吗?`, '提示', { type: 'warning' })
    .then(() => {
      tableData.value = tableData.value.filter(item => item.staffPhone !== row.staffPhone)
      ElMessage.success('删除成功')
    })
    .catch(() => {})
}

function handleSave() {
  if (!form.staffName || !form.store || !form.externalName) {
    ElMessage.warning('请填写必填项')
    return
  }
  if (isEdit.value && currentRow.value) {
    const item = tableData.value.find(i => i.staffPhone === currentRow.value?.staffPhone)
    if (item) {
      item.store = form.store
      item.externalName = form.externalName
      item.status = form.status
    }
    ElMessage.success('修改成功')
  } else {
    tableData.value.unshift({
      staffName: form.staffName,
      staffPhone: form.staffPhone,
      store: form.store,
      externalName: form.externalName,
      avatar: '',
      status: form.status,
    })
    ElMessage.success('创建成功')
  }
  formVisible.value = false
}
</script>