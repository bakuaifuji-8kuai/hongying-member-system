<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" :model="filterForm">
        <el-form-item label="车牌号码">
          <el-input v-model="filterForm.plateNo" placeholder="请输入车牌号码" clearable style="width: 180px" />
        </el-form-item>
        <el-form-item label="会员姓名">
          <el-input v-model="filterForm.name" placeholder="请输入会员姓名" clearable style="width: 180px" />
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
          <el-icon><component :is="'Plus'" /></el-icon>绑定车牌
        </el-button>
      </div>
      <el-table :data="tableData" border stripe style="width: 100%">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="plateNo" label="车牌号码" width="140">
          <template #default="{ row }"><el-tag type="info" size="small">{{ row.plateNo }}</el-tag></template>
        </el-table-column>
        <el-table-column prop="customerName" label="会员姓名" width="120" />
        <el-table-column prop="phone" label="手机号" width="140" />
        <el-table-column prop="bindTime" label="绑定时间" width="170" />
        <el-table-column prop="status" label="状态" width="110" align="center">
          <template #default="{ row }"><el-tag :type="statusType(row.status)" size="small">{{ row.status }}</el-tag></template>
        </el-table-column>
        <el-table-column label="操作" width="180" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
            <el-button type="danger" link size="small" @click="handleUnbind(row as any)">解绑</el-button>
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

  <el-dialog v-model="detailVisible" title="车牌详情" width="640px">
    <el-descriptions v-if="currentItem" :column="2" border>
      <el-descriptions-item label="车牌号码">{{ currentItem.plateNo }}</el-descriptions-item>
      <el-descriptions-item label="会员姓名">{{ currentItem.customerName }}</el-descriptions-item>
      <el-descriptions-item label="手机号">{{ currentItem.phone }}</el-descriptions-item>
      <el-descriptions-item label="绑定时间">{{ currentItem.bindTime }}</el-descriptions-item>
      <el-descriptions-item label="状态" :span="2">
        <el-tag :type="statusType(currentItem.status)" size="small">{{ currentItem.status }}</el-tag>
      </el-descriptions-item>
    </el-descriptions>
    <template #footer>
      <el-button @click="detailVisible = false">关闭</el-button>
    </template>
  </el-dialog>

  <el-dialog v-model="formVisible" title="绑定车牌" width="600px">
    <el-form :model="form" label-width="100px">
      <el-form-item label="* 车牌号码" required>
        <el-input v-model="form.plateNo" placeholder="请输入车牌号码" />
      </el-form-item>
      <el-form-item label="* 会员姓名" required>
        <el-input v-model="form.customerName" placeholder="请输入会员姓名" />
      </el-form-item>
      <el-form-item label="* 手机号" required>
        <el-input v-model="form.phone" placeholder="请输入手机号" />
      </el-form-item>
      <el-form-item label="备注">
        <el-input v-model="form.remark" placeholder="请输入备注" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="formVisible = false">取消</el-button>
      <el-button type="primary" @click="handleSubmit">绑定</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const formVisible = ref(false)
const form = reactive({
  plateNo: '',
  customerName: '',
  phone: '',
  remark: '',
})

const filterForm = reactive({ plateNo: '', name: '' })

const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(3)

interface ParkingPlateItem { plateNo: string; customerName: string; phone: string; bindTime: string; status: string }
const tableData = ref<ParkingPlateItem[]>([
  { plateNo: '粤B12345', customerName: '林小红', phone: '13900139001', bindTime: '2026-07-20 10:25:30', status: '已绑定' },
  { plateNo: '粤B12346', customerName: '陈志强', phone: '13900139002', bindTime: '2026-07-19 14:30:45', status: '已绑定' },
  { plateNo: '粤B12347', customerName: '黄丽萍', phone: '13900139003', bindTime: '2026-07-18 11:20:22', status: '已解绑' },
])

function statusType(status: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' { return status === '已绑定' ? 'success' : 'info' }
function handleSearch() { ElMessage.success('筛选成功') }
function handleReset() { filterForm.plateNo = ''; filterForm.name = '' }
function handleAdd() {
  Object.assign(form, { plateNo: '', customerName: '', phone: '', remark: '' })
  formVisible.value = true
}
const detailVisible = ref(false)
const currentItem = ref<ParkingPlateItem | null>(null)
function handleView(row: ParkingPlateItem) { currentItem.value = row; detailVisible.value = true }
function handleUnbind(row: ParkingPlateItem) {
  ElMessageBox.confirm(`确认解绑车牌【${row.plateNo}】吗?`, '提示', { type: 'warning' })
    .then(() => { row.status = '已解绑'; ElMessage.success('已解绑') })
    .catch(() => {})
}
function handleSubmit() {
  if (!form.plateNo || !form.customerName || !form.phone) {
    ElMessage.warning('请填写必填项')
    return
  }
  tableData.value.unshift({
    plateNo: form.plateNo,
    customerName: form.customerName,
    phone: form.phone,
    bindTime: new Date().toLocaleString('zh-CN'),
    status: '已绑定',
  })
  total.value = tableData.value.length
  formVisible.value = false
  ElMessage.success('绑定成功')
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