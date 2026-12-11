<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" :model="filterForm">
        <el-form-item label="推广码名称">
          <el-input v-model="filterForm.name" placeholder="请输入推广码名称" clearable style="width: 200px" />
        </el-form-item>
        <el-form-item label="推广类型">
          <el-select v-model="filterForm.type" placeholder="请选择类型" clearable style="width: 140px">
            <el-option label="扫码领券" value="扫码领券" />
            <el-option label="扫码关注" value="扫码关注" />
            <el-option label="扫码注册" value="扫码注册" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="filterForm.status" placeholder="请选择状态" clearable style="width: 140px">
            <el-option label="启用" value="启用" />
            <el-option label="禁用" value="禁用" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">筛选</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    <div class="table-container">
      <div class="action-bar">
        <el-button type="primary" @click="handleAdd">
          <el-icon><component :is="'Plus'" /></el-icon>生成推广码
        </el-button>
      </div>
      <el-table :data="filteredData" border stripe style="width: 100%">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column label="推广码" width="120" align="center">
          <template #default="{ row }"><el-image :src="row.qrcode" style="width: 80px; height: 80px" /></template>
        </el-table-column>
        <el-table-column prop="name" label="推广码名称" min-width="160" />
        <el-table-column prop="type" label="推广类型" width="140" align="center">
          <template #default="{ row }"><el-tag size="small">{{ row.type }}</el-tag></template>
        </el-table-column>
        <el-table-column prop="discount" label="优惠内容" width="160" align="center">
          <template #default="{ row }"><el-tag type="warning" size="small">{{ row.discount }}</el-tag></template>
        </el-table-column>
        <el-table-column prop="scanCount" label="扫码次数" width="120" align="center" />
        <el-table-column prop="createTime" label="生成时间" width="170" />
        <el-table-column prop="status" label="状态" width="110" align="center">
          <template #default="{ row }"><el-tag :type="statusType(row.status)" size="small">{{ row.status }}</el-tag></template>
        </el-table-column>
        <el-table-column label="操作" width="200" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
            <el-button type="success" link size="small" @click="handleExport(row as any)">导出</el-button>
            <el-button v-if="row.status === '启用'" type="danger" link size="small" @click="handleDisable(row as any)">禁用</el-button>
            <el-button v-else type="success" link size="small" @click="handleEnable(row as any)">启用</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination-container">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :page-sizes="[10, 20, 50, 100]"
          :total="total"
          layout="total, sizes, prev, pager, next, jumper"
          background
        />
      </div>
    </div>
  </div>

  <el-dialog v-model="detailVisible" title="推广码详情" width="720px">
    <el-descriptions v-if="currentItem" :column="2" border>
      <el-descriptions-item label="推广码名称" :span="2">{{ currentItem.name }}</el-descriptions-item>
      <el-descriptions-item label="推广类型">{{ currentItem.type }}</el-descriptions-item>
      <el-descriptions-item label="优惠内容">{{ currentItem.discount }}</el-descriptions-item>
      <el-descriptions-item label="扫码次数">{{ currentItem.scanCount }}</el-descriptions-item>
      <el-descriptions-item label="状态">
        <el-tag :type="statusType(currentItem.status)" size="small">{{ currentItem.status }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="生成时间" :span="2">{{ currentItem.createTime }}</el-descriptions-item>
      <el-descriptions-item label="推广码图片" :span="2">
        <el-image :src="currentItem.qrcode" style="width: 120px; height: 120px" />
      </el-descriptions-item>
    </el-descriptions>
    <template #footer>
      <el-button @click="detailVisible = false">关闭</el-button>
    </template>
  </el-dialog>

  <el-dialog v-model="formVisible" title="生成推广码" width="700px">
    <el-form :model="form" label-width="120px">
      <el-form-item label="* 推广码名称" required>
        <el-input v-model="form.name" placeholder="请输入推广码名称" />
      </el-form-item>
      <el-form-item label="* 推广类型" required>
        <el-select v-model="form.type" placeholder="请选择推广类型">
          <el-option label="扫码领券" value="扫码领券" />
          <el-option label="扫码关注" value="扫码关注" />
          <el-option label="扫码注册" value="扫码注册" />
        </el-select>
      </el-form-item>
      <el-form-item label="* 优惠内容" required>
        <el-input v-model="form.discount" placeholder="如：免费2小时" />
      </el-form-item>
      <el-form-item label="有效时间">
        <el-date-picker v-model="form.validTime" type="date" placeholder="选择有效日期" />
      </el-form-item>
      <el-form-item label="备注">
        <el-input v-model="form.remark" placeholder="请输入备注" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="formVisible = false">取消</el-button>
      <el-button type="primary" @click="handleSubmit">生成</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const formVisible = ref(false)
const form = reactive({
  name: '',
  type: '',
  discount: '',
  validTime: '',
  remark: '',
})
const filterForm = reactive({ name: '', type: '', status: '' })
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(2)

interface ParkingPromoItem { name: string; type: string; discount: string; scanCount: number; createTime: string; status: string; qrcode: string }
const tableData = ref<ParkingPromoItem[]>([
  { name: '停车场推广码', type: '扫码领券', discount: '免费2小时', scanCount: 2560, createTime: '2026-07-20 10:25:30', status: '启用', qrcode: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=QR%20code%20black%20white%20simple&image_size=square' },
  { name: '会员专属推广码', type: '扫码领券', discount: '免费4小时', scanCount: 1860, createTime: '2026-07-19 14:30:45', status: '启用', qrcode: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=QR%20code%20black%20white%20simple&image_size=square' },
])

const filteredData = computed(() => {
  let list = tableData.value
  if (filterForm.name) list = list.filter(i => i.name.includes(filterForm.name))
  if (filterForm.type) list = list.filter(i => i.type === filterForm.type)
  if (filterForm.status) list = list.filter(i => i.status === filterForm.status)
  return list
})

function statusType(status: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' { return status === '启用' ? 'success' : 'info' }
function handleSearch() { ElMessage.success('筛选成功') }
function handleReset() { filterForm.name = ''; filterForm.type = ''; filterForm.status = '' }
function handleAdd() {
  Object.assign(form, { name: '', type: '', discount: '', validTime: '', remark: '' })
  formVisible.value = true
}
const detailVisible = ref(false)
const currentItem = ref<ParkingPromoItem | null>(null)
function handleView(row: ParkingPromoItem) { currentItem.value = row; detailVisible.value = true }
function handleExport(row: ParkingPromoItem) { ElMessage.success('正在导出推广码') }
function handleDisable(row: ParkingPromoItem) {
  ElMessageBox.confirm(`确认禁用推广码【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => { row.status = '禁用'; ElMessage.success('已禁用') })
    .catch(() => {})
}
function handleEnable(row: ParkingPromoItem) {
  ElMessageBox.confirm(`确认启用推广码【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => { row.status = '启用'; ElMessage.success('已启用') })
    .catch(() => {})
}
function handleSubmit() {
  if (!form.name || !form.type || !form.discount) {
    ElMessage.warning('请填写必填项')
    return
  }
  tableData.value.unshift({
    name: form.name,
    type: form.type,
    discount: form.discount,
    scanCount: 0,
    createTime: new Date().toLocaleString('zh-CN'),
    status: '启用',
    qrcode: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=QR%20code%20black%20white%20simple&image_size=square',
  })
  total.value = tableData.value.length
  formVisible.value = false
  ElMessage.success('推广码生成成功')
}
</script>

<style scoped lang="scss">
.filter-bar {
  background: #fff;
  padding: 16px 20px 0;
  border-radius: 4px;
  margin-bottom: 12px;
}
.table-container {
  background: #fff;
  padding: 0 20px 16px;
  border-radius: 4px;
}
.action-bar {
  padding: 12px 0;
  display: flex;
  gap: 10px;
}
.pagination-container {
  margin-top: 16px;
  display: flex;
  justify-content: flex-end;
}
</style>