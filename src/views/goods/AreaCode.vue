<template>
  <BaseListPage
    :filters="filters"
    :columns="columns"
    :data="tableData"
    show-index
    show-action
    :action-width="220"
  >
    <template #action-bar>
      <el-button type="primary" @click="handleAdd">
        <el-icon><component :is="'Plus'" /></el-icon>
        <span style="margin-left: 4px">新建库区码</span>
      </el-button>
      <el-button @click="handleImport">
        <el-icon><component :is="'Upload'" /></el-icon>
        <span style="margin-left: 4px">批量导入</span>
      </el-button>
      <el-button @click="handleExport">
        <el-icon><component :is="'Download'" /></el-icon>
        <span style="margin-left: 4px">导出库区码</span>
      </el-button>
      <el-button @click="handleExportHistory">
        <el-icon><component :is="'Clock'" /></el-icon>
        <span style="margin-left: 4px">导出历史</span>
      </el-button>
    </template>

    <template #status="{ row }">
      <el-tag :type="row.status === '启用' ? 'success' : 'info'">{{ row.status }}</el-tag>
    </template>

    <template #action="{ row }">
      <el-button link type="primary" size="small" @click="handleView(row)">查看</el-button>
      <el-button link type="primary" size="small" @click="handleEdit(row)">编辑</el-button>
      <el-button link type="danger" size="small" @click="handleDelete(row)">删除</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑库区码' : '新建库区码'" width="500px" destroy-on-close>
    <el-form :model="form" label-width="100px">
      <el-form-item label="库区码">
        <el-input v-model="form.areaCode" placeholder="请输入库区码（保存后不可修改）" :disabled="isEdit" />
      </el-form-item>
      <el-form-item label="库区码名称">
        <el-input v-model="form.areaName" placeholder="请输入库区码名称" />
      </el-form-item>
      <el-form-item label="关联店铺">
        <el-select v-model="form.store" placeholder="请选择关联店铺" style="width: 100%">
          <el-option label="洋湖水街旗舰店" value="洋湖水街旗舰店" />
          <el-option label="洋湖水街-肯德基" value="洋湖水街-肯德基" />
          <el-option label="洋湖水街-喜茶" value="洋湖水街-喜茶" />
        </el-select>
      </el-form-item>
      <el-form-item label="经营分类">
        <el-select v-model="form.businessCategory" placeholder="请选择经营分类（选填）" clearable style="width: 100%">
          <el-option label="食品饮料" value="食品饮料" />
          <el-option label="乳制品" value="乳制品" />
          <el-option label="粮油调味" value="粮油调味" />
          <el-option label="饮料" value="饮料" />
          <el-option label="休闲零食" value="休闲零食" />
          <el-option label="日用百货" value="日用百货" />
          <el-option label="清洁用品" value="清洁用品" />
        </el-select>
      </el-form-item>
      <el-form-item label="品牌">
        <el-select v-model="form.brand" placeholder="请选择品牌（选填）" clearable style="width: 100%">
          <el-option label="伊利" value="伊利" />
          <el-option label="蒙牛" value="蒙牛" />
          <el-option label="金龙鱼" value="金龙鱼" />
          <el-option label="可口可乐" value="可口可乐" />
          <el-option label="乐事" value="乐事" />
        </el-select>
      </el-form-item>
      <el-form-item label="库位数量">
        <el-input-number v-model="form.positionCount" :min="0" style="width: 100%" />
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
  { prop: 'areaName', label: '库区码名称', type: 'input' as const, placeholder: '请输入库区码名称' },
  { prop: 'areaCode', label: '库区码', type: 'input' as const, placeholder: '请输入库区码' },
  {
    prop: 'store',
    label: '关联店铺',
    type: 'select' as const,
    placeholder: '请选择关联店铺',
    options: [
      { label: '洋湖水街旗舰店', value: '洋湖水街旗舰店' },
      { label: '洋湖水街-肯德基', value: '洋湖水街-肯德基' },
      { label: '洋湖水街-喜茶', value: '洋湖水街-喜茶' },
    ],
  },
  {
    prop: 'businessCategory',
    label: '经营分类',
    type: 'select' as const,
    placeholder: '请选择经营分类',
    options: [
      { label: '食品饮料', value: '食品饮料' },
      { label: '乳制品', value: '乳制品' },
      { label: '粮油调味', value: '粮油调味' },
      { label: '饮料', value: '饮料' },
      { label: '休闲零食', value: '休闲零食' },
      { label: '日用百货', value: '日用百货' },
      { label: '清洁用品', value: '清洁用品' },
    ],
  },
  {
    prop: 'brand',
    label: '品牌',
    type: 'select' as const,
    placeholder: '请选择品牌',
    options: [
      { label: '伊利', value: '伊利' },
      { label: '蒙牛', value: '蒙牛' },
      { label: '金龙鱼', value: '金龙鱼' },
      { label: '可口可乐', value: '可口可乐' },
      { label: '乐事', value: '乐事' },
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
])

const columns = reactive([
  { prop: 'areaCode', label: '库区码', minWidth: 140 },
  { prop: 'areaName', label: '库区码名称', minWidth: 160 },
  { prop: 'store', label: '关联店铺', minWidth: 140 },
  { prop: 'businessCategory', label: '经营分类', minWidth: 120 },
  { prop: 'brand', label: '品牌', minWidth: 100 },
  { prop: 'positionCount', label: '库位数量', width: 100, align: 'right' as const },
  { prop: 'status', label: '状态', width: 100, slot: 'status' as const, align: 'center' as const },
  { prop: 'createTime', label: '创建时间', minWidth: 160 },
])

const tableData = ref([
  { id: 1, areaCode: 'A001', areaName: '常温食品区', store: '洋湖水街旗舰店', businessCategory: '食品饮料', brand: '伊利', positionCount: 120, status: '启用', createTime: '2024-01-10 09:30:00' },
  { id: 2, areaCode: 'A002', areaName: '冷藏乳制品区', store: '洋湖水街-肯德基', businessCategory: '乳制品', brand: '蒙牛', positionCount: 40, status: '启用', createTime: '2024-01-12 14:20:00' },
  { id: 3, areaCode: 'A003', areaName: '粮油调味区', store: '洋湖水街-喜茶', businessCategory: '粮油调味', brand: '金龙鱼', positionCount: 60, status: '启用', createTime: '2024-01-15 11:00:00' },
  { id: 4, areaCode: 'A004', areaName: '日用百货区', store: '洋湖水街旗舰店', businessCategory: '日用百货', brand: '', positionCount: 80, status: '停用', createTime: '2024-01-18 16:45:00' },
  { id: 5, areaCode: 'A005', areaName: '饮料酒水区', store: '洋湖水街-肯德基', businessCategory: '饮料', brand: '可口可乐', positionCount: 55, status: '启用', createTime: '2024-01-20 10:10:00' },
  { id: 6, areaCode: 'A006', areaName: '休闲零食区', store: '洋湖水街-喜茶', businessCategory: '休闲零食', brand: '乐事', positionCount: 70, status: '启用', createTime: '2024-01-22 13:30:00' },
])

const dialogVisible = ref(false)
const isEdit = ref(false)
const form = reactive({
  id: null as number | null,
  areaCode: '',
  areaName: '',
  store: '',
  businessCategory: '',
  brand: '',
  positionCount: 0,
  status: '启用',
})

function handleAdd() {
  isEdit.value = false
  Object.assign(form, { id: null, areaCode: '', areaName: '', store: '', businessCategory: '', brand: '', positionCount: 0, status: '启用' })
  dialogVisible.value = true
}
function handleEdit(row: any) {
  isEdit.value = true
  Object.assign(form, row)
  dialogVisible.value = true
}
function handleView(row: any) {
  ElMessage.info(`查看库区码：${row.areaCode} - ${row.areaName}`)
}
function handleImport() {
  ElMessage.info('批量导入：请先下载模板，按模板填写后上传')
}
function handleExport() {
  ElMessage.success('已提交导出库区码任务')
}
function handleExportHistory() {
  ElMessage.info('查看导出历史：可查看近期导出记录并下载')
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
      createTime: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
    })
    ElMessage.success('新增成功')
  }
  dialogVisible.value = false
}
function handleDelete(row: any) {
  ElMessageBox.confirm('确定要删除该库区吗？此操作不可恢复。', '删除确认', {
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
