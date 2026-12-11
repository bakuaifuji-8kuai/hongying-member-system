<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" :model="filterForm">
        <el-form-item label="签名内容">
          <el-input v-model="filterForm.signature" placeholder="请输入签名内容" clearable style="width: 200px" />
        </el-form-item>
        <el-form-item label="签名类型">
          <el-select v-model="filterForm.type" placeholder="请选择类型" clearable style="width: 140px">
            <el-option label="营销短信" value="营销短信" />
            <el-option label="验证码短信" value="验证码短信" />
            <el-option label="通知短信" value="通知短信" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="filterForm.status" placeholder="请选择状态" clearable style="width: 140px">
            <el-option label="已审核" value="已审核" />
            <el-option label="审核中" value="审核中" />
            <el-option label="已拒绝" value="已拒绝" />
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
          <el-icon><component :is="'Plus'" /></el-icon>新增签名
        </el-button>
      </div>
      <el-table :data="filteredData" border stripe style="width: 100%">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="signature" label="签名内容" min-width="160" />
        <el-table-column prop="type" label="签名类型" width="120" align="center">
          <template #default="{ row }"><el-tag size="small">{{ row.type }}</el-tag></template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100" align="center">
          <template #default="{ row }"><el-tag :type="row.status === '已审核' ? 'success' : 'warning'" size="small">{{ row.status }}</el-tag></template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="170" />
        <el-table-column label="操作" width="180" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="warning" link size="small" @click="handleEdit(row as any)">编辑</el-button>
            <el-button type="danger" link size="small" @click="handleDelete(row as any)">删除</el-button>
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

  <el-dialog v-model="formVisible" title="新增签名" width="600px">
    <el-form :model="form" label-width="120px">
      <el-form-item label="* 签名内容" required>
        <el-input v-model="form.signature" placeholder="请输入签名内容（如：【洋湖水街】）" />
      </el-form-item>
      <el-form-item label="签名类型">
        <el-select v-model="form.type" placeholder="请选择类型">
          <el-option label="营销短信" value="营销短信" />
          <el-option label="验证码短信" value="验证码短信" />
          <el-option label="通知短信" value="通知短信" />
        </el-select>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="formVisible = false">取消</el-button>
      <el-button type="primary" @click="handleSubmit">提交审核</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const formVisible = ref(false)
const form = reactive({ signature: '', type: '' })
const filterForm = reactive({ signature: '', type: '', status: '' })
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(2)

interface SmsSignatureItem { signature: string; type: string; status: string; createTime: string }
const tableData = ref<SmsSignatureItem[]>([
  { signature: '【洋湖水街】', type: '营销短信', status: '已审核', createTime: '2026-07-20 10:25:30' },
  { signature: '【泓盈会员】', type: '通知短信', status: '已审核', createTime: '2026-07-19 14:30:45' },
])

const filteredData = computed(() => {
  let list = tableData.value
  if (filterForm.signature) list = list.filter(i => i.signature.includes(filterForm.signature))
  if (filterForm.type) list = list.filter(i => i.type === filterForm.type)
  if (filterForm.status) list = list.filter(i => i.status === filterForm.status)
  return list
})

function handleSearch() { ElMessage.success('筛选成功') }
function handleReset() { filterForm.signature = ''; filterForm.type = ''; filterForm.status = '' }
function handleAdd() { Object.assign(form, { signature: '', type: '' }); formVisible.value = true }
function handleEdit(row: SmsSignatureItem) { Object.assign(form, row); formVisible.value = true }
function handleDelete(row: SmsSignatureItem) {
  ElMessageBox.confirm(`确认删除签名【${row.signature}】吗?`, '提示', { type: 'warning' })
    .then(() => { tableData.value = tableData.value.filter(i => i.signature !== row.signature); total.value = tableData.value.length; ElMessage.success('删除成功') })
    .catch(() => {})
}
function handleSubmit() {
  if (!form.signature) { ElMessage.warning('请填写签名内容'); return }
  tableData.value.unshift({ signature: form.signature, type: form.type || '营销短信', status: '审核中', createTime: new Date().toLocaleString('zh-CN') })
  total.value = tableData.value.length
  formVisible.value = false
  ElMessage.success('签名提交成功，等待审核')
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