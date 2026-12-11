<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" :model="filterForm">
        <el-form-item label="消息标题">
          <el-input v-model="filterForm.title" placeholder="请输入消息标题" clearable style="width: 200px" />
        </el-form-item>
        <el-form-item label="消息类型">
          <el-select v-model="filterForm.type" placeholder="请选择类型" clearable style="width: 140px">
            <el-option label="订单通知" value="订单通知" />
            <el-option label="活动提醒" value="活动提醒" />
            <el-option label="会员通知" value="会员通知" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="filterForm.status" placeholder="请选择状态" clearable style="width: 140px">
            <el-option label="已启用" value="已启用" />
            <el-option label="已禁用" value="已禁用" />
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
          <el-icon><component :is="'Plus'" /></el-icon>新建订阅消息
        </el-button>
      </div>
      <el-table :data="filteredData" border stripe style="width: 100%">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="title" label="消息标题" min-width="160" />
        <el-table-column prop="templateId" label="模板ID" width="180" />
        <el-table-column prop="type" label="消息类型" width="120" align="center">
          <template #default="{ row }"><el-tag size="small">{{ row.type }}</el-tag></template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100" align="center">
          <template #default="{ row }"><el-tag :type="row.status === '已启用' ? 'success' : 'info'" size="small">{{ row.status }}</el-tag></template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="170" />
        <el-table-column label="操作" width="200" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="warning" link size="small" @click="handleEdit(row as any)">编辑</el-button>
            <el-button v-if="row.status === '已启用'" type="danger" link size="small" @click="handleDisable(row as any)">禁用</el-button>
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

  <el-dialog v-model="formVisible" title="新建订阅消息" width="700px">
    <el-form :model="form" label-width="120px">
      <el-form-item label="* 消息标题" required>
        <el-input v-model="form.title" placeholder="请输入消息标题" />
      </el-form-item>
      <el-form-item label="* 模板ID" required>
        <el-input v-model="form.templateId" placeholder="请输入微信模板ID" />
      </el-form-item>
      <el-form-item label="消息类型">
        <el-select v-model="form.type" placeholder="请选择类型">
          <el-option label="订单通知" value="订单通知" />
          <el-option label="活动提醒" value="活动提醒" />
          <el-option label="会员通知" value="会员通知" />
        </el-select>
      </el-form-item>
      <el-form-item label="备注">
        <el-input v-model="form.remark" type="textarea" :rows="3" placeholder="请输入备注信息" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="formVisible = false">取消</el-button>
      <el-button type="primary" @click="handleSubmit">确定</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const formVisible = ref(false)
const form = reactive({ title: '', templateId: '', type: '', remark: '' })
const filterForm = reactive({ title: '', type: '', status: '' })
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(2)

interface SubscribeMsgItem { title: string; templateId: string; type: string; status: string; createTime: string }
const tableData = ref<SubscribeMsgItem[]>([
  { title: '订单发货通知', templateId: 'OPENTM2012345678', type: '订单通知', status: '已启用', createTime: '2026-07-20 10:25:30' },
  { title: '活动开始提醒', templateId: 'OPENTM2087654321', type: '活动提醒', status: '已启用', createTime: '2026-07-19 14:30:45' },
])

const filteredData = computed(() => {
  let list = tableData.value
  if (filterForm.title) list = list.filter(i => i.title.includes(filterForm.title))
  if (filterForm.type) list = list.filter(i => i.type === filterForm.type)
  if (filterForm.status) list = list.filter(i => i.status === filterForm.status)
  return list
})

function handleSearch() { ElMessage.success('筛选成功') }
function handleReset() { filterForm.title = ''; filterForm.type = ''; filterForm.status = '' }
function handleAdd() { Object.assign(form, { title: '', templateId: '', type: '', remark: '' }); formVisible.value = true }
function handleEdit(row: SubscribeMsgItem) { Object.assign(form, row); formVisible.value = true }
function handleDisable(row: SubscribeMsgItem) {
  ElMessageBox.confirm(`确认禁用消息【${row.title}】吗?`, '提示', { type: 'warning' })
    .then(() => { row.status = '已禁用'; ElMessage.success('已禁用') })
    .catch(() => {})
}
function handleEnable(row: SubscribeMsgItem) {
  ElMessageBox.confirm(`确认启用消息【${row.title}】吗?`, '提示', { type: 'warning' })
    .then(() => { row.status = '已启用'; ElMessage.success('已启用') })
    .catch(() => {})
}
function handleSubmit() {
  if (!form.title || !form.templateId) { ElMessage.warning('请填写必填项'); return }
  tableData.value.unshift({ title: form.title, templateId: form.templateId, type: form.type || '订单通知', status: '已启用', createTime: new Date().toLocaleString('zh-CN') })
  total.value = tableData.value.length
  formVisible.value = false
  ElMessage.success('新建订阅消息成功')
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