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
    <template #reason="{ row }">
      <el-tag type="info" size="small">{{ row.reason }}</el-tag>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
      <el-button type="warning" link size="small" @click="handleEdit(row as any)">编辑</el-button>
      <el-button type="danger" link size="small" @click="handleDelete(row as any)">删除</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="detailVisible" title="不积分商品详情" width="720px">
    <el-descriptions v-if="currentItem" :column="2" border>
      <el-descriptions-item label="商品名称" :span="2">{{ currentItem.name }}</el-descriptions-item>
      <el-descriptions-item label="商品编码">{{ currentItem.code }}</el-descriptions-item>
      <el-descriptions-item label="门店">{{ currentItem.store }}</el-descriptions-item>
      <el-descriptions-item label="不积分原因">
        <el-tag type="info" size="small">{{ currentItem.reason }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="添加时间">{{ currentItem.addTime }}</el-descriptions-item>
      <el-descriptions-item label="备注" :span="2">{{ currentItem.remark || '无' }}</el-descriptions-item>
    </el-descriptions>
    <template #footer>
      <el-button @click="detailVisible = false">关闭</el-button>
    </template>
  </el-dialog>

  <el-dialog v-model="formVisible" :title="isEdit ? '编辑不积分商品' : '新增不积分商品'" width="560px">
    <el-form :model="form" label-width="100px">
      <el-form-item label="* 商品名称" required>
        <el-input v-model="form.name" placeholder="请输入商品名称" />
      </el-form-item>
      <el-form-item label="商品编码">
        <el-input v-model="form.code" placeholder="请输入商品编码" />
      </el-form-item>
      <el-form-item label="门店">
        <el-select v-model="form.store" placeholder="请选择门店" style="width: 100%">
          <el-option label="全部门店" value="全部门店" />
          <el-option label="洋湖水街-瑞幸咖啡" value="洋湖水街-瑞幸咖啡" />
          <el-option label="洋湖水街-麦当劳" value="洋湖水街-麦当劳" />
        </el-select>
      </el-form-item>
      <el-form-item label="* 不积分原因" required>
        <el-select v-model="form.reason" placeholder="请选择不积分原因" style="width: 100%">
          <el-option label="赠品" value="赠品" />
          <el-option label="退货商品" value="退货商品" />
          <el-option label="非会员商品" value="非会员商品" />
          <el-option label="特价商品" value="特价商品" />
          <el-option label="其他" value="其他" />
        </el-select>
      </el-form-item>
      <el-form-item label="备注">
        <el-input v-model="form.remark" type="textarea" :rows="2" placeholder="请输入备注" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="formVisible = false">取消</el-button>
      <el-button type="primary" @click="handleSubmit">确定</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'

const filters = [
  { prop: 'name', label: '商品名称', type: 'input' as const },
  { prop: 'code', label: '商品编码', type: 'input' as const },
  { prop: 'store', label: '门店', type: 'select' as const, options: [{ label: '全部门店', value: '全部门店' }, { label: '洋湖水街-瑞幸咖啡', value: '洋湖水街-瑞幸咖啡' }, { label: '洋湖水街-麦当劳', value: '洋湖水街-麦当劳' }] },
]

const columns = [
  { prop: 'name', label: '商品名称', minWidth: 200 },
  { prop: 'code', label: '商品编码', width: 150 },
  { prop: 'store', label: '门店', minWidth: 160 },
  { prop: 'reason', label: '不积分原因', width: 120, align: 'center' as const, slot: 'reason' },
  { prop: 'remark', label: '备注', minWidth: 160, showOverflowTooltip: true },
  { prop: 'addTime', label: '添加时间', width: 170 },
]

const actions = [
  { label: '新增不积分商品', type: 'primary' as const, onClick: handleCreate },
  { label: '导出', type: 'success' as const, onClick: () => ElMessage.success('正在导出不积分列表数据') },
]

interface NoPointListItem {
  name: string
  code: string
  store: string
  reason: string
  remark: string
  addTime: string
}

const tableData = ref<NoPointListItem[]>([
  { name: '可口可乐500ml(赠品)', code: 'ZP001', store: '全部门店', reason: '赠品', remark: '会员满额赠送', addTime: '2026-07-20 10:25:30' },
  { name: '特价T恤', code: 'TJ001', store: '洋湖水街-瑞幸咖啡', reason: '特价商品', remark: '促销活动特价', addTime: '2026-07-19 14:30:45' },
  { name: '退货处理商品', code: 'TH001', store: '全部门店', reason: '退货商品', remark: '二次销售不积分', addTime: '2026-07-18 11:20:22' },
  { name: '礼品卡', code: 'LP001', store: '全部门店', reason: '非会员商品', remark: '礼品卡不参与积分', addTime: '2026-07-15 16:40:00' },
])

const formVisible = ref(false)
const isEdit = ref(false)
const form = reactive({
  name: '',
  code: '',
  store: '全部门店',
  reason: '',
  remark: '',
})

function handleCreate() {
  isEdit.value = false
  form.name = ''
  form.code = ''
  form.store = '全部门店'
  form.reason = ''
  form.remark = ''
  formVisible.value = true
}

const detailVisible = ref(false)
const currentItem = ref<NoPointListItem | null>(null)
function handleView(row: NoPointListItem) {
  currentItem.value = row
  detailVisible.value = true
}

function handleEdit(row: NoPointListItem) {
  isEdit.value = true
  form.name = row.name
  form.code = row.code
  form.store = row.store
  form.reason = row.reason
  form.remark = row.remark
  formVisible.value = true
}

function handleDelete(row: NoPointListItem) {
  ElMessageBox.confirm(`确认删除不积分商品【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      tableData.value = tableData.value.filter(item => item.name !== row.name)
      ElMessage.success('删除成功')
    })
    .catch(() => {})
}

function handleSubmit() {
  if (!form.name || !form.reason) {
    ElMessage.warning('请填写必填项')
    return
  }
  if (isEdit.value) {
    const index = tableData.value.findIndex(item => item.name === form.name)
    if (index !== -1) {
      tableData.value[index] = { ...tableData.value[index], ...form }
    }
    ElMessage.success('编辑成功')
  } else {
    tableData.value.unshift({
      name: form.name,
      code: form.code,
      store: form.store,
      reason: form.reason,
      remark: form.remark,
      addTime: new Date().toLocaleString('zh-CN'),
    })
    ElMessage.success('创建成功')
  }
  formVisible.value = false
}
</script>