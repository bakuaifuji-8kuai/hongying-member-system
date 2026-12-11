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
      <el-tag :type="row.status === '正常' ? 'success' : 'danger'">{{ row.status }}</el-tag>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
      <el-button type="warning" link size="small" @click="handleEdit(row as any)">编辑</el-button>
      <el-button type="danger" link size="small" @click="handleDelete(row as any)">删除</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="formVisible" :title="isEdit ? '编辑库存' : '新增库存'" width="600px">
    <el-form :model="form" label-width="120px">
      <el-form-item label="* 商品名称" required>
        <el-select v-model="form.goodsName" placeholder="请选择商品" style="width: 100%">
          <el-option label="星巴克咖啡兑换券" value="星巴克咖啡兑换券" />
          <el-option label="瑞幸咖啡25元代金券" value="瑞幸咖啡25元代金券" />
          <el-option label="腾讯视频VIP月卡" value="腾讯视频VIP月卡" />
          <el-option label="爱奇艺黄金会员季卡" value="爱奇艺黄金会员季卡" />
          <el-option label="麦当劳30元早餐券" value="麦当劳30元早餐券" />
        </el-select>
      </el-form-item>
      <el-form-item label="* 库存数量" required>
        <el-input-number v-model="form.stock" :min="0" />
      </el-form-item>
      <el-form-item label="预警阈值">
        <el-input-number v-model="form.warningThreshold" :min="0" />
      </el-form-item>
      <el-form-item label="状态">
        <el-switch v-model="form.status" :active-value="'正常'" :inactive-value="'预警'" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="formVisible = false">取消</el-button>
      <el-button type="primary" @click="handleSubmit">确定</el-button>
    </template>
  </el-dialog>

  <el-dialog v-model="detailVisible" title="库存详情" width="640px">
    <el-descriptions v-if="currentItem" :column="2" border>
      <el-descriptions-item label="商品名称" :span="2">{{ currentItem.goodsName }}</el-descriptions-item>
      <el-descriptions-item label="库存数量">{{ currentItem.stock }}</el-descriptions-item>
      <el-descriptions-item label="预警阈值">{{ currentItem.warningThreshold }}</el-descriptions-item>
      <el-descriptions-item label="已售数量">{{ currentItem.salesCount }}</el-descriptions-item>
      <el-descriptions-item label="状态">
        <el-tag :type="currentItem.status === '正常' ? 'success' : 'danger'" size="small">{{ currentItem.status }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="更新时间" :span="2">{{ currentItem.updateTime }}</el-descriptions-item>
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
  { prop: 'goodsName', label: '商品名称', type: 'input' as const },
  { prop: 'goodsCode', label: '商品编码', type: 'input' as const },
  { prop: 'supplier', label: '供应商', type: 'input' as const },
  { prop: 'status', label: '状态', type: 'select' as const, options: [{ label: '正常', value: '正常' }, { label: '预警', value: '预警' }, { label: '禁用', value: '禁用' }] },
  { prop: 'operator', label: '操作人', type: 'input' as const },
  { prop: 'stockDate', label: '入库时间', type: 'daterange' as const },
  { prop: 'expireDate', label: '失效时间', type: 'daterange' as const },
]

const columns = [
  { prop: 'goodsName', label: '商品名称', minWidth: 180 },
  { prop: 'stock', label: '库存数量', width: 120, align: 'center' as const },
  { prop: 'warningThreshold', label: '预警阈值', width: 120, align: 'center' as const },
  { prop: 'salesCount', label: '已售数量', width: 120, align: 'center' as const },
  { prop: 'status', label: '状态', width: 90, align: 'center' as const, slot: 'status' },
  { prop: 'updateTime', label: '更新时间', width: 170 },
]

const actions = [
  { label: '新增库存', type: 'primary' as const, onClick: handleCreate },
  { label: '导出', type: 'success' as const, onClick: () => ElMessage.success('正在导出库存数据') },
]

interface VirtualStockItem {
  goodsName: string
  stock: number
  warningThreshold: number
  salesCount: number
  status: string
  updateTime: string
}

const tableData = ref<VirtualStockItem[]>([
  { goodsName: '星巴克咖啡兑换券', stock: 500, warningThreshold: 100, salesCount: 234, status: '正常', updateTime: '2026-07-20 14:30:00' },
  { goodsName: '瑞幸咖啡25元代金券', stock: 50, warningThreshold: 50, salesCount: 189, status: '预警', updateTime: '2026-07-19 10:20:00' },
  { goodsName: '腾讯视频VIP月卡', stock: 320, warningThreshold: 50, salesCount: 45, status: '正常', updateTime: '2026-07-18 16:45:00' },
  { goodsName: '爱奇艺黄金会员季卡', stock: 45, warningThreshold: 50, salesCount: 120, status: '预警', updateTime: '2026-07-15 09:30:00' },
  { goodsName: '麦当劳30元早餐券', stock: 600, warningThreshold: 80, salesCount: 78, status: '正常', updateTime: '2026-07-12 11:20:00' },
])

const formVisible = ref(false)
const isEdit = ref(false)
const form = reactive({
  goodsName: '',
  stock: 0,
  warningThreshold: 0,
  status: '正常',
})

function handleCreate() {
  isEdit.value = false
  form.goodsName = ''
  form.stock = 0
  form.warningThreshold = 0
  form.status = '正常'
  formVisible.value = true
}

const detailVisible = ref(false)
const currentItem = ref<VirtualStockItem | null>(null)
function handleView(row: VirtualStockItem) {
  currentItem.value = row
  detailVisible.value = true
}

function handleEdit(row: VirtualStockItem) {
  isEdit.value = true
  form.goodsName = row.goodsName
  form.stock = row.stock
  form.warningThreshold = row.warningThreshold
  form.status = row.status
  formVisible.value = true
}

function handleDelete(row: VirtualStockItem) {
  ElMessageBox.confirm(`确认删除库存【${row.goodsName}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      tableData.value = tableData.value.filter(item => item.goodsName !== row.goodsName)
      ElMessage.success('删除成功')
    })
    .catch(() => {})
}

function handleSubmit() {
  if (!form.goodsName.trim()) {
    ElMessage.warning('请输入商品名称')
    return
  }
  if (isEdit.value) {
    const index = tableData.value.findIndex(item => item.goodsName === form.goodsName)
    if (index !== -1) {
      tableData.value[index].stock = form.stock
      tableData.value[index].warningThreshold = form.warningThreshold
      tableData.value[index].status = form.stock <= form.warningThreshold ? '预警' : '正常'
      tableData.value[index].updateTime = new Date().toLocaleString('zh-CN')
    }
    ElMessage.success('编辑成功')
  } else {
    tableData.value.unshift({
      goodsName: form.goodsName,
      stock: form.stock,
      warningThreshold: form.warningThreshold,
      salesCount: 0,
      status: form.stock <= form.warningThreshold ? '预警' : '正常',
      updateTime: new Date().toLocaleString('zh-CN'),
    })
    ElMessage.success('创建成功')
  }
  formVisible.value = false
}
</script>