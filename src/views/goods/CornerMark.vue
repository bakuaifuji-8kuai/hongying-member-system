<template>
  <BaseListPage
    :filters="filters"
    :columns="columns"
    :data="tableData"
    show-index
    show-action
    :action-width="180"
  >
    <template #action-bar>
      <el-button type="primary" @click="handleAdd">
        <el-icon><component :is="'Plus'" /></el-icon>
        <span style="margin-left: 4px">新增角标</span>
      </el-button>
    </template>

    <template #markStyle="{ row }">
      <span class="corner-mark" :style="{ background: row.bgColor, color: row.textColor }">{{ row.markText }}</span>
    </template>

    <template #status="{ row }">
      <el-tag :type="row.status === '启用' ? 'success' : 'info'">{{ row.status }}</el-tag>
    </template>

    <template #action="{ row }">
      <el-button link type="primary" size="small" @click="handleEdit(row)">编辑</el-button>
      <el-button link type="danger" size="small" @click="handleDelete(row)">删除</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑角标' : '新增角标'" width="500px" destroy-on-close>
    <el-form :model="form" label-width="100px">
      <el-form-item label="角标名称">
        <el-input v-model="form.markName" placeholder="请输入角标名称" />
      </el-form-item>
      <el-form-item label="角标文字">
        <el-input v-model="form.markText" placeholder="请输入角标文字" />
      </el-form-item>
      <el-form-item label="背景颜色">
        <el-input v-model="form.bgColor" placeholder="如 #f56c6c" />
      </el-form-item>
      <el-form-item label="文字颜色">
        <el-input v-model="form.textColor" placeholder="如 #ffffff" />
      </el-form-item>
      <el-form-item label="排序">
        <el-input-number v-model="form.sort" :min="1" style="width: 100%" />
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
  { prop: 'markName', label: '角标名称', type: 'input' as const, placeholder: '请输入角标名称' },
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
  { prop: 'markName', label: '角标名称', minWidth: 140 },
  { prop: 'markStyle', label: '角标样式', width: 120, slot: 'markStyle' as const, align: 'center' as const },
  { prop: 'markText', label: '角标文字', width: 120, align: 'center' as const },
  { prop: 'applyCount', label: '适用商品数', width: 120, align: 'right' as const },
  { prop: 'sort', label: '排序', width: 80, align: 'center' as const },
  { prop: 'status', label: '状态', width: 100, slot: 'status' as const, align: 'center' as const },
])

const tableData = ref([
  { id: 1, markName: '爆款', markText: '爆款', bgColor: '#f56c6c', textColor: '#fff', applyCount: 28, sort: 1, status: '启用' },
  { id: 2, markName: '新品', markText: '新品', bgColor: '#67c23a', textColor: '#fff', applyCount: 45, sort: 2, status: '启用' },
  { id: 3, markName: '会员专享', markText: '会员', bgColor: '#e6a23c', textColor: '#fff', applyCount: 36, sort: 3, status: '启用' },
  { id: 4, markName: '限时特惠', markText: '特惠', bgColor: '#409eff', textColor: '#fff', applyCount: 18, sort: 4, status: '停用' },
  { id: 5, markName: '满减', markText: '满减', bgColor: '#909399', textColor: '#fff', applyCount: 12, sort: 5, status: '停用' },
  { id: 6, markName: '买赠', markText: '买赠', bgColor: '#9b59b6', textColor: '#fff', applyCount: 8, sort: 6, status: '启用' },
])

const dialogVisible = ref(false)
const isEdit = ref(false)
const form = reactive({
  id: null as number | null,
  markName: '',
  markText: '',
  bgColor: '#f56c6c',
  textColor: '#fff',
  applyCount: 0,
  sort: 1,
  status: '启用',
})

function handleAdd() {
  isEdit.value = false
  Object.assign(form, { id: null, markName: '', markText: '', bgColor: '#f56c6c', textColor: '#fff', applyCount: 0, sort: 1, status: '启用' })
  dialogVisible.value = true
}
function handleEdit(row: any) {
  isEdit.value = true
  Object.assign(form, row)
  dialogVisible.value = true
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
    tableData.value.unshift({ ...form, id: newId })
    ElMessage.success('新增成功')
  }
  dialogVisible.value = false
}
function handleDelete(row: any) {
  ElMessageBox.confirm('确定要删除该角标吗？此操作不可恢复。', '删除确认', {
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

<style scoped lang="scss">
.corner-mark {
  display: inline-block;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
  line-height: 1.4;
}
</style>
