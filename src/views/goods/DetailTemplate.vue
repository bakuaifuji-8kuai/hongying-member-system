<template>
  <BaseListPage
    :filters="filters"
    :columns="columns"
    :data="tableData"
    show-index
    show-action
    :action-width="260"
  >
    <template #action-bar>
      <el-button type="primary" @click="handleAdd">
        <el-icon><component :is="'Plus'" /></el-icon>
        <span style="margin-left: 4px">新建商详模版</span>
      </el-button>
      <el-button @click="handleSort">
        <el-icon><component :is="'Sort'" /></el-icon>
        <span style="margin-left: 4px">排序设置</span>
      </el-button>
    </template>

    <template #status="{ row }">
      <el-tag :type="row.status === '启用' ? 'success' : 'info'" size="small">{{ row.status }}</el-tag>
    </template>

    <template #action="{ row }">
      <el-button link type="primary" size="small" @click="handleEdit(row)">编辑</el-button>
      <el-button link type="success" size="small" @click="handlePublish(row)">立即发布</el-button>
      <el-button link type="primary" size="small" @click="handleCopy(row)">复制</el-button>
      <el-button link type="danger" size="small" @click="handleDelete(row)">删除</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑商详模板' : '新建商详模板'" width="500px" destroy-on-close>
    <el-form :model="form" label-width="100px">
      <el-form-item label="模板名称">
        <el-input v-model="form.name" placeholder="请输入模板名称（最多20个字）" maxlength="20" show-word-limit />
      </el-form-item>
      <el-form-item label="适用店铺">
        <el-select v-model="form.applyStore" placeholder="请选择适用店铺" style="width: 100%">
          <el-option label="洋湖水街旗舰店" value="洋湖水街旗舰店" />
          <el-option label="洋湖水街-肯德基" value="洋湖水街-肯德基" />
          <el-option label="洋湖水街-喜茶" value="洋湖水街-喜茶" />
        </el-select>
      </el-form-item>
      <el-form-item label="模板类型">
        <el-select v-model="form.type" placeholder="请选择模板类型" style="width: 100%">
          <el-option label="图文详情" value="图文详情" />
          <el-option label="参数详情" value="参数详情" />
          <el-option label="尺码详情" value="尺码详情" />
          <el-option label="视频详情" value="视频详情" />
        </el-select>
      </el-form-item>
      <el-form-item label="适用分类">
        <el-select v-model="form.category" placeholder="请选择适用分类" style="width: 100%">
          <el-option label="食品饮料" value="食品饮料" />
          <el-option label="日用百货" value="日用百货" />
          <el-option label="生鲜果蔬" value="生鲜果蔬" />
          <el-option label="服装鞋帽" value="服装鞋帽" />
          <el-option label="美妆个护" value="美妆个护" />
        </el-select>
      </el-form-item>
      <el-form-item label="状态">
        <el-select v-model="form.status" placeholder="请选择状态" style="width: 100%">
          <el-option label="启用" value="启用" />
          <el-option label="停用" value="停用" />
        </el-select>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="dialogVisible = false">取消</el-button>
      <el-button type="primary" @click="handleSave">确定</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'

const filters = reactive([
  { prop: 'name', label: '模板名称', type: 'input' as const, placeholder: '请输入模板名称' },
  {
    prop: 'applyStore',
    label: '适用店铺',
    type: 'select' as const,
    placeholder: '请选择适用店铺',
    options: [
      { label: '洋湖水街旗舰店', value: '洋湖水街旗舰店' },
      { label: '洋湖水街-肯德基', value: '洋湖水街-肯德基' },
      { label: '洋湖水街-喜茶', value: '洋湖水街-喜茶' },
    ],
  },
  {
    prop: 'type',
    label: '模板类型',
    type: 'select' as const,
    placeholder: '请选择模板类型',
    options: [
      { label: '图文详情', value: '图文详情' },
      { label: '参数详情', value: '参数详情' },
      { label: '尺码详情', value: '尺码详情' },
      { label: '视频详情', value: '视频详情' },
    ],
  },
  {
    prop: 'category',
    label: '适用分类',
    type: 'select' as const,
    placeholder: '请选择适用分类',
    options: [
      { label: '食品饮料', value: '食品饮料' },
      { label: '日用百货', value: '日用百货' },
      { label: '生鲜果蔬', value: '生鲜果蔬' },
      { label: '服装鞋帽', value: '服装鞋帽' },
      { label: '美妆个护', value: '美妆个护' },
    ],
  },
  {
    prop: 'status',
    label: '状态',
    type: 'select' as const,
    placeholder: '请选择状态',
    options: [
      { label: '启用', value: '启用' },
      { label: '停用', value: '停用' },
    ],
  },
  { prop: 'createTime', label: '创建时间', type: 'daterange' as const, placeholder: '请选择创建时间' },
])

const columns = reactive([
  { prop: 'name', label: '模板名称', minWidth: 180 },
  { prop: 'applyStore', label: '适用店铺', minWidth: 140 },
  { prop: 'type', label: '模板类型', width: 120, align: 'center' as const },
  { prop: 'category', label: '适用分类', minWidth: 120 },
  { prop: 'moduleCount', label: '模块数量', width: 100, align: 'right' as const },
  { prop: 'applyCount', label: '适用商品数', width: 120, align: 'right' as const },
  { prop: 'createTime', label: '创建时间', minWidth: 160 },
  { prop: 'status', label: '状态', width: 90, slot: 'status' as const, align: 'center' as const },
])

const tableData = ref([
  { id: 1, name: '食品类商详模板', applyStore: '洋湖水街旗舰店', type: '图文详情', category: '食品饮料', moduleCount: 5, applyCount: 120, createTime: '2024-01-10 09:30:00', status: '启用' },
  { id: 2, name: '日用品类商详模板', applyStore: '洋湖水街-肯德基', type: '图文详情', category: '日用百货', moduleCount: 3, applyCount: 86, createTime: '2024-01-15 14:20:00', status: '启用' },
  { id: 3, name: '家电类商详模板', applyStore: '洋湖水街-喜茶', type: '参数详情', category: '日用百货', moduleCount: 2, applyCount: 32, createTime: '2024-01-20 11:00:00', status: '启用' },
  { id: 4, name: '服装类商详模板', applyStore: '洋湖水街旗舰店', type: '尺码详情', category: '服装鞋帽', moduleCount: 4, applyCount: 54, createTime: '2024-02-01 16:45:00', status: '停用' },
  { id: 5, name: '美妆类商详模板', applyStore: '洋湖水街-肯德基', type: '图文详情', category: '美妆个护', moduleCount: 6, applyCount: 28, createTime: '2024-02-10 10:10:00', status: '启用' },
  { id: 6, name: '母婴类商详模板', applyStore: '洋湖水街-喜茶', type: '参数详情', category: '食品饮料', moduleCount: 1, applyCount: 19, createTime: '2024-02-18 13:30:00', status: '停用' },
  { id: 7, name: '生鲜类商详模板', applyStore: '洋湖水街旗舰店', type: '视频详情', category: '生鲜果蔬', moduleCount: 8, applyCount: 45, createTime: '2024-02-25 15:20:00', status: '启用' },
])

const dialogVisible = ref(false)
const isEdit = ref(false)
const form = reactive({
  id: null as number | null,
  name: '',
  applyStore: '',
  type: '图文详情',
  category: '',
  moduleCount: 0,
  applyCount: 0,
  createTime: '',
  status: '启用',
})

function handleAdd() {
  isEdit.value = false
  Object.assign(form, { id: null, name: '', applyStore: '', type: '图文详情', category: '', moduleCount: 0, applyCount: 0, createTime: '', status: '启用' })
  dialogVisible.value = true
}
function handleSort() {
  ElMessage.info('排序设置功能开发中...')
}
function handlePublish(row: any) {
  ElMessageBox.confirm(`确定要立即发布【${row.name}】商详模板吗？发布后将用于适用店铺【${row.applyStore}】的所有商品。`, '发布确认', {
    type: 'warning',
    confirmButtonText: '发布',
    cancelButtonText: '取消',
  })
    .then(() => {
      ElMessage.success('商详模板已发布成功')
    })
    .catch(() => {})
}
function handleEdit(row: any) {
  isEdit.value = true
  Object.assign(form, row)
  dialogVisible.value = true
}
function handleCopy(row: any) {
  const newId = Math.max(...tableData.value.map((r) => r.id)) + 1
  tableData.value.unshift({
    ...JSON.parse(JSON.stringify(row)),
    id: newId,
    name: row.name + ' - 副本',
    createTime: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
  })
  ElMessage.success('复制成功')
}
function handleSave() {
  if (isEdit.value && form.id) {
    const idx = tableData.value.findIndex((item) => item.id === form.id)
    if (idx > -1) {
      tableData.value[idx] = { ...tableData.value[idx], ...form, id: form.id! }
    }
    ElMessage.success('编辑成功')
  } else {
    const newId = Math.max(...tableData.value.map((r) => r.id)) + 1
    tableData.value.unshift({
      ...form,
      id: newId,
      applyCount: 0,
      moduleCount: 0,
      createTime: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
    })
    ElMessage.success('新建成功')
  }
  dialogVisible.value = false
}
function handleDelete(row: any) {
  ElMessageBox.confirm('确定要删除该商详模板吗？此操作不可恢复。', '删除确认', {
    type: 'warning',
    confirmButtonText: '删除',
    cancelButtonText: '取消',
  })
    .then(() => {
      tableData.value = tableData.value.filter((item) => item.id !== row.id)
      ElMessage.success('删除成功')
    })
    .catch(() => {})
}
</script>