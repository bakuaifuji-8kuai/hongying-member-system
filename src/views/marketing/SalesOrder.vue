<template>
  <BaseListPage
    :filters="filters"
    :columns="columns"
    :actions="actions"
    :data="tableData"
    show-index
    show-action
    :action-width="200"
  >
    <template #status="{ row }">
      <el-tag :type="getStatusType(row.status)">{{ getStatusText(row.status) }}</el-tag>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
      <el-button type="success" link size="small" @click="handlePrint(row as any)">打印</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="detailVisible" title="销售单详情" width="720px">
    <el-descriptions v-if="currentItem" :column="2" border>
      <el-descriptions-item label="销售单号" :span="2">{{ currentItem.orderNo }}</el-descriptions-item>
      <el-descriptions-item label="会员名称">{{ currentItem.customerName }}</el-descriptions-item>
      <el-descriptions-item label="商品名称">{{ currentItem.goodsName }}</el-descriptions-item>
      <el-descriptions-item label="数量">{{ currentItem.quantity }}</el-descriptions-item>
      <el-descriptions-item label="金额(元)">{{ currentItem.amount }}</el-descriptions-item>
      <el-descriptions-item label="支付方式">{{ currentItem.payMethod }}</el-descriptions-item>
      <el-descriptions-item label="状态">
        <el-tag :type="getStatusType(currentItem.status)">{{ getStatusText(currentItem.status) }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="创建时间" :span="2">{{ currentItem.createTime }}</el-descriptions-item>
    </el-descriptions>
    <template #footer>
      <el-button @click="detailVisible = false">关闭</el-button>
    </template>
  </el-dialog>

  <el-dialog v-model="formVisible" :title="isEdit ? '编辑销售单' : '新增销售单'" width="700px">
    <el-form :model="form" label-width="120px">
      <el-form-item label="* 会员名称" required>
        <el-input v-model="form.customerName" placeholder="请输入会员名称" />
      </el-form-item>
      <el-form-item label="* 商品名称" required>
        <el-select v-model="form.goodsName" placeholder="请选择商品">
          <el-option label="夏季T恤" value="夏季T恤" />
          <el-option label="护肤套装" value="护肤套装" />
          <el-option label="家居用品" value="家居用品" />
        </el-select>
      </el-form-item>
      <el-form-item label="* 数量" required>
        <el-input-number v-model="form.quantity" :min="1" :max="999" />
      </el-form-item>
      <el-form-item label="金额(元)">
        <el-input v-model="form.amount" disabled />
      </el-form-item>
      <el-form-item label="支付方式">
        <el-select v-model="form.payMethod" placeholder="请选择支付方式">
          <el-option label="微信支付" value="微信支付" />
          <el-option label="支付宝" value="支付宝" />
          <el-option label="银行卡" value="银行卡" />
        </el-select>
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
import { ElMessage } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'

const formVisible = ref(false)
const isEdit = ref(false)
const form = reactive({
  customerName: '',
  goodsName: '',
  quantity: 1,
  amount: '',
  payMethod: '',
})

const filters = [
  { prop: 'orderNo', label: '销售单号', type: 'input' as const },
  { prop: 'customerName', label: '会员名称', type: 'input' as const },
  { prop: 'status', label: '状态', type: 'select' as const, options: [{ label: '待支付', value: 'pending' }, { label: '已支付', value: 'paid' }, { label: '已完成', value: 'completed' }] },
]

const columns = [
  { prop: 'orderNo', label: '销售单号', width: 150 },
  { prop: 'customerName', label: '会员名称', minWidth: 180 },
  { prop: 'goodsName', label: '商品名称', minWidth: 150 },
  { prop: 'quantity', label: '数量', width: 80, align: 'center' as const },
  { prop: 'amount', label: '金额(元)', width: 100, align: 'center' as const },
  { prop: 'payMethod', label: '支付方式', width: 120, align: 'center' as const },
  { prop: 'status', label: '状态', width: 100, align: 'center' as const, slot: 'status' },
  { prop: 'createTime', label: '创建时间', width: 170 },
]

const actions = [
  { label: '新增销售单', type: 'primary' as const, onClick: () => handleAdd() },
  { label: '导出', type: 'success' as const, onClick: () => ElMessage.success('正在导出销售单数据') },
]

interface SalesOrderItem {
  orderNo: string
  customerName: string
  goodsName: string
  quantity: number
  amount: number
  payMethod: string
  status: string
  createTime: string
}

const tableData = ref<SalesOrderItem[]>([
  { orderNo: 'XS20260720001', customerName: '张伟', goodsName: '夏季T恤', quantity: 2, amount: 198, payMethod: '微信支付', status: 'completed', createTime: '2026-07-20 10:30:00' },
  { orderNo: 'XS20260719001', customerName: '李娜', goodsName: '护肤套装', quantity: 1, amount: 399, payMethod: '支付宝', status: 'paid', createTime: '2026-07-19 14:20:00' },
  { orderNo: 'XS20260718001', customerName: '王芳', goodsName: '家居用品', quantity: 3, amount: 299, payMethod: '银行卡', status: 'pending', createTime: '2026-07-18 16:45:00' },
])

function getStatusType(status: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' {
  const types: Record<string, 'primary' | 'success' | 'info' | 'warning' | 'danger'> = {
    pending: 'warning',
    paid: 'primary',
    completed: 'success',
  }
  return types[status] || 'info'
}

function getStatusText(status: string) {
  const texts: Record<string, string> = {
    pending: '待支付',
    paid: '已支付',
    completed: '已完成',
  }
  return texts[status] || status
}

function handleAdd() {
  isEdit.value = false
  Object.assign(form, { customerName: '', goodsName: '', quantity: 1, amount: '', payMethod: '' })
  formVisible.value = true
}

const detailVisible = ref(false)
const currentItem = ref<SalesOrderItem | null>(null)
function handleView(row: SalesOrderItem) {
  currentItem.value = row
  detailVisible.value = true
}

function handlePrint(row: SalesOrderItem) {
  ElMessage.success(`正在打印销售单：${row.orderNo}`)
}

function handleSubmit() {
  if (!form.customerName || !form.goodsName) {
    ElMessage.warning('请填写必填项')
    return
  }
  const now = new Date()
  const orderNo = `XS${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}${String(tableData.value.length + 1).padStart(3, '0')}`
  tableData.value.unshift({
    orderNo,
    customerName: form.customerName,
    goodsName: form.goodsName,
    quantity: form.quantity,
    amount: Number(form.amount) || 99 * form.quantity,
    payMethod: form.payMethod || '微信支付',
    status: 'pending',
    createTime: now.toLocaleString('zh-CN'),
  })
  formVisible.value = false
  ElMessage.success('新增销售单成功')
}
</script>