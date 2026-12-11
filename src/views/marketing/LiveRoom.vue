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
      <el-tag :type="row.status === '直播中' ? 'danger' : row.status === '预告' ? 'warning' : 'info'" size="small">{{ row.status }}</el-tag>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
      <el-button type="warning" link size="small" @click="handleEdit(row as any)">编辑</el-button>
      <el-button v-if="row.status === '预告'" type="success" link size="small" @click="handleStart(row as any)">开播</el-button>
      <el-button v-else-if="row.status === '直播中'" type="danger" link size="small" @click="handleEnd(row as any)">结束</el-button>
      <el-button v-if="row.status === '预告'" type="danger" link size="small" @click="handleDelete(row as any)">删除</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="detailVisible" title="直播间详情" width="720px">
    <el-descriptions v-if="currentItem" :column="2" border>
      <el-descriptions-item label="直播间名称" :span="2">{{ currentItem.name }}</el-descriptions-item>
      <el-descriptions-item label="主播">{{ currentItem.anchor }}</el-descriptions-item>
      <el-descriptions-item label="观看人数">{{ currentItem.viewCount }}</el-descriptions-item>
      <el-descriptions-item label="销售额(元)">{{ currentItem.sales }}</el-descriptions-item>
      <el-descriptions-item label="点赞数">{{ currentItem.likeCount }}</el-descriptions-item>
      <el-descriptions-item label="状态">
        <el-tag :type="currentItem.status === '直播中' ? 'danger' : currentItem.status === '预告' ? 'warning' : 'info'" size="small">{{ currentItem.status }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="开播时间">{{ currentItem.startTime }}</el-descriptions-item>
    </el-descriptions>
    <template #footer>
      <el-button @click="detailVisible = false">关闭</el-button>
    </template>
  </el-dialog>

  <el-dialog v-model="formVisible" :title="isEdit ? '编辑直播间' : '新建直播间'" width="560px">
    <el-form :model="form" label-width="100px">
      <el-form-item label="* 直播间名称" required>
        <el-input v-model="form.name" placeholder="请输入直播间名称" />
      </el-form-item>
      <el-form-item label="* 主播" required>
        <el-select v-model="form.anchor" placeholder="请选择主播" style="width: 100%">
          <el-option label="小薇" value="小薇" />
          <el-option label="阿杰" value="阿杰" />
          <el-option label="晓晓" value="晓晓" />
          <el-option label="大伟" value="大伟" />
        </el-select>
      </el-form-item>
      <el-form-item label="直播间封面">
        <el-input v-model="form.cover" placeholder="封面图片地址" />
      </el-form-item>
      <el-form-item label="开播时间">
        <el-date-picker v-model="form.startTime" type="datetime" placeholder="选择开播时间" style="width: 100%" />
      </el-form-item>
      <el-form-item label="状态">
        <el-select v-model="form.status" style="width: 100%">
          <el-option label="预告" value="预告" />
          <el-option label="直播中" value="直播中" />
          <el-option label="已结束" value="已结束" />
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
import { ElMessage, ElMessageBox } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'

const filters = [
  { prop: 'name', label: '直播间名称', type: 'input' as const },
  { prop: 'anchor', label: '主播', type: 'select' as const, options: [{ label: '小薇', value: '小薇' }, { label: '阿杰', value: '阿杰' }, { label: '晓晓', value: '晓晓' }, { label: '大伟', value: '大伟' }] },
  { prop: 'status', label: '状态', type: 'select' as const, options: [{ label: '预告', value: '预告' }, { label: '直播中', value: '直播中' }, { label: '已结束', value: '已结束' }] },
]

const columns = [
  { prop: 'name', label: '直播间名称', minWidth: 180 },
  { prop: 'anchor', label: '主播', width: 100 },
  { prop: 'viewCount', label: '观看人数', width: 120, align: 'center' as const },
  { prop: 'sales', label: '销售额(元)', width: 140, align: 'right' as const },
  { prop: 'likeCount', label: '点赞数', width: 100, align: 'center' as const },
  { prop: 'status', label: '状态', width: 100, align: 'center' as const, slot: 'status' },
  { prop: 'startTime', label: '开播时间', width: 180 },
]

const actions = [
  { label: '新建直播间', type: 'primary' as const, onClick: handleCreate },
  { label: '导出', type: 'success' as const, onClick: () => ElMessage.success('正在导出直播间数据') },
]

interface LiveRoomItem {
  name: string
  anchor: string
  viewCount: number
  sales: number
  likeCount: number
  status: string
  startTime: string
}

const tableData = ref<LiveRoomItem[]>([
  { name: '夏日新品专场', anchor: '小薇', viewCount: 2680, sales: 156800, likeCount: 8560, status: '直播中', startTime: '2026-07-24 19:00:00' },
  { name: '会员日特惠直播', anchor: '阿杰', viewCount: 3890, sales: 234500, likeCount: 12300, status: '已结束', startTime: '2026-07-20 20:00:00' },
  { name: '美妆护肤专场', anchor: '晓晓', viewCount: 0, sales: 0, likeCount: 0, status: '预告', startTime: '2026-07-25 19:30:00' },
  { name: '数码好物推荐', anchor: '大伟', viewCount: 1560, sales: 89600, likeCount: 4200, status: '已结束', startTime: '2026-07-18 14:00:00' },
])

const formVisible = ref(false)
const isEdit = ref(false)
const form = reactive({
  name: '',
  anchor: '',
  cover: '',
  startTime: '',
  status: '预告',
})

function handleCreate() {
  isEdit.value = false
  form.name = ''
  form.anchor = ''
  form.cover = ''
  form.startTime = ''
  form.status = '预告'
  formVisible.value = true
}

const detailVisible = ref(false)
const currentItem = ref<LiveRoomItem | null>(null)
function handleView(row: LiveRoomItem) {
  currentItem.value = row
  detailVisible.value = true
}

function handleEdit(row: LiveRoomItem) {
  isEdit.value = true
  form.name = row.name
  form.anchor = row.anchor
  form.startTime = row.startTime
  form.status = row.status
  formVisible.value = true
}

function handleStart(row: LiveRoomItem) {
  ElMessageBox.confirm(`确认开始直播【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      row.status = '直播中'
      row.startTime = new Date().toLocaleString('zh-CN')
      ElMessage.success('开播成功')
    })
    .catch(() => {})
}

function handleEnd(row: LiveRoomItem) {
  ElMessageBox.confirm(`确认结束直播【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      row.status = '已结束'
      ElMessage.success('直播已结束')
    })
    .catch(() => {})
}

function handleDelete(row: LiveRoomItem) {
  ElMessageBox.confirm(`确认删除直播间【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      tableData.value = tableData.value.filter(item => item.name !== row.name)
      ElMessage.success('删除成功')
    })
    .catch(() => {})
}

function handleSubmit() {
  if (!form.name || !form.anchor) {
    ElMessage.warning('请填写必填项')
    return
  }
  if (isEdit.value) {
    const index = tableData.value.findIndex(item => item.name === form.name)
    if (index !== -1) {
      tableData.value[index] = {
        ...tableData.value[index],
        anchor: form.anchor,
        startTime: form.startTime,
        status: form.status,
      }
    }
    ElMessage.success('编辑成功')
  } else {
    tableData.value.unshift({
      name: form.name,
      anchor: form.anchor,
      viewCount: 0,
      sales: 0,
      likeCount: 0,
      status: form.status,
      startTime: form.startTime || new Date().toLocaleString('zh-CN'),
    })
    ElMessage.success('创建成功')
  }
  formVisible.value = false
}
</script>