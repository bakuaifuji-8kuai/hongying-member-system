<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" :model="filterForm">
        <el-form-item label="消息标题">
          <el-input v-model="filterForm.title" placeholder="请输入消息标题" clearable style="width: 200px" />
        </el-form-item>
        <el-form-item label="消息类型">
          <el-select v-model="filterForm.type" placeholder="请选择类型" clearable style="width: 140px">
            <el-option label="活动通知" value="活动通知" />
            <el-option label="新品推荐" value="新品推荐" />
            <el-option label="会员关怀" value="会员关怀" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="filterForm.status" placeholder="请选择状态" clearable style="width: 140px">
            <el-option label="已发送" value="已发送" />
            <el-option label="草稿" value="草稿" />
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
          <el-icon><component :is="'Plus'" /></el-icon>新建导购消息
        </el-button>
      </div>
      <el-table :data="filteredData" border stripe style="width: 100%">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="title" label="消息标题" min-width="160" />
        <el-table-column prop="type" label="消息类型" width="120" align="center">
          <template #default="{ row }"><el-tag size="small">{{ row.type }}</el-tag></template>
        </el-table-column>
        <el-table-column prop="guide" label="导购员" width="120" />
        <el-table-column prop="count" label="发送数量" width="100" align="center" />
        <el-table-column prop="status" label="状态" width="100" align="center">
          <template #default="{ row }"><el-tag :type="row.status === '已发送' ? 'success' : 'warning'" size="small">{{ row.status }}</el-tag></template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="170" />
        <el-table-column label="操作" width="200" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
            <el-button v-if="row.status === '草稿'" type="success" link size="small" @click="handleSend(row as any)">发送</el-button>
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

  <el-dialog v-model="detailVisible" title="导购消息详情" width="720px">
    <el-descriptions v-if="currentItem" :column="2" border>
      <el-descriptions-item label="消息标题" :span="2">{{ currentItem.title }}</el-descriptions-item>
      <el-descriptions-item label="消息类型">{{ currentItem.type }}</el-descriptions-item>
      <el-descriptions-item label="导购员">{{ currentItem.guide }}</el-descriptions-item>
      <el-descriptions-item label="发送数量">{{ currentItem.count }}</el-descriptions-item>
      <el-descriptions-item label="状态">
        <el-tag :type="currentItem.status === '已发送' ? 'success' : 'warning'" size="small">{{ currentItem.status }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="创建时间" :span="2">{{ currentItem.createTime }}</el-descriptions-item>
    </el-descriptions>
    <template #footer>
      <el-button @click="detailVisible = false">关闭</el-button>
    </template>
  </el-dialog>

  <el-dialog v-model="formVisible" title="新建导购消息" width="700px">
    <el-form :model="form" label-width="120px">
      <el-form-item label="* 消息标题" required>
        <el-input v-model="form.title" placeholder="请输入消息标题" />
      </el-form-item>
      <el-form-item label="消息类型">
        <el-select v-model="form.type" placeholder="请选择类型">
          <el-option label="活动通知" value="活动通知" />
          <el-option label="新品推荐" value="新品推荐" />
          <el-option label="会员关怀" value="会员关怀" />
        </el-select>
      </el-form-item>
      <el-form-item label="导购员">
        <el-select v-model="form.guide" placeholder="请选择导购员">
          <el-option label="张导购" value="张导购" />
          <el-option label="李导购" value="李导购" />
        </el-select>
      </el-form-item>
      <el-form-item label="* 消息内容" required>
        <el-input v-model="form.content" type="textarea" :rows="6" placeholder="请输入消息内容" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="formVisible = false">取消</el-button>
      <el-button type="primary" @click="handleSubmit">保存草稿</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const formVisible = ref(false)
const form = reactive({ title: '', type: '', guide: '', content: '' })
const filterForm = reactive({ title: '', type: '', status: '' })
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(2)

interface GuideMsgItem { title: string; type: string; guide: string; count: number; status: string; createTime: string }
const tableData = ref<GuideMsgItem[]>([
  { title: '夏季促销活动通知', type: '活动通知', guide: '张导购', count: 150, status: '已发送', createTime: '2026-07-24 10:25:30' },
  { title: '新品推荐', type: '新品推荐', guide: '李导购', count: 0, status: '草稿', createTime: '2026-07-23 14:30:45' },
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
function handleAdd() { Object.assign(form, { title: '', type: '', guide: '', content: '' }); formVisible.value = true }
const detailVisible = ref(false)
const currentItem = ref<GuideMsgItem | null>(null)
function handleView(row: GuideMsgItem) { currentItem.value = row; detailVisible.value = true }
function handleSend(row: GuideMsgItem) {
  ElMessageBox.confirm(`确认发送消息【${row.title}】吗?`, '提示', { type: 'warning' })
    .then(() => { row.status = '已发送'; row.count = 100; ElMessage.success('发送成功') })
    .catch(() => {})
}
function handleDelete(row: GuideMsgItem) {
  ElMessageBox.confirm(`确认删除消息【${row.title}】吗?`, '提示', { type: 'warning' })
    .then(() => { tableData.value = tableData.value.filter(i => i.title !== row.title); total.value = tableData.value.length; ElMessage.success('删除成功') })
    .catch(() => {})
}
function handleSubmit() {
  if (!form.title || !form.content) { ElMessage.warning('请填写必填项'); return }
  tableData.value.unshift({ title: form.title, type: form.type || '活动通知', guide: form.guide || '未分配', count: 0, status: '草稿', createTime: new Date().toLocaleString('zh-CN') })
  total.value = tableData.value.length
  formVisible.value = false
  ElMessage.success('草稿保存成功')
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