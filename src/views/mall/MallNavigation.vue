<template>
  <div class="page-container">
    <div class="page-title">商城导航</div>
    <div class="table-container">
      <div class="action-bar">
        <el-button type="primary" @click="handleAdd">
          <el-icon><component :is="'Plus'" /></el-icon>新增导航
        </el-button>
        <el-button type="success" @click="handlePublish">保存并发布</el-button>
      </div>
      <el-table :data="tableData" border stripe row-key="id" style="width: 100%">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="icon" label="图标" width="100" align="center">
          <template #default="{ row }">
            <el-image :src="row.icon" style="width: 36px; height: 36px" fit="cover" />
          </template>
        </el-table-column>
        <el-table-column prop="name" label="名称" min-width="120" />
        <el-table-column prop="link" label="链接" min-width="180" />
        <el-table-column prop="sort" label="排序" width="80" align="center" />
        <el-table-column prop="status" label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-switch v-model="row.status" active-value="启用" inactive-value="禁用" />
          </template>
        </el-table-column>
        <el-table-column label="操作" width="180" align="center" fixed="right">
          <template #default="{ row, $index }">
            <el-button type="primary" link size="small" @click="handleEdit(row as any)">编辑</el-button>
            <el-button link size="small" :disabled="$index === 0" @click="handleMoveUp($index)">上移</el-button>
            <el-button link size="small" :disabled="$index === tableData.length - 1" @click="handleMoveDown($index)">下移</el-button>
            <el-button type="danger" link size="small" disabled :tooltip="{ content: '系统内置导航不可删除', placement: 'top' }">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑导航' : '新增导航'" width="520px">
      <el-form :model="form" label-width="100px">
        <el-form-item label="图标">
          <el-input v-model="form.icon" placeholder="请输入图标地址" />
        </el-form-item>
        <el-form-item label="名称">
          <el-input v-model="form.name" placeholder="请输入导航名称" />
        </el-form-item>
        <el-form-item label="链接">
          <el-input v-model="form.link" placeholder="请输入跳转链接" />
        </el-form-item>
        <el-form-item label="排序">
          <el-input-number v-model="form.sort" :min="0" style="width: 160px" />
        </el-form-item>
        <el-form-item label="状态">
          <el-radio-group v-model="form.status">
            <el-radio label="启用">启用</el-radio>
            <el-radio label="禁用">禁用</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSaveItem">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

interface NavItem {
  id: number
  icon: string
  name: string
  link: string
  sort: number
  status: string
}

const placeholderIcon = 'https://via.placeholder.com/36x36/409EFF/FFFFFF?text=N'

const tableData = ref<NavItem[]>([
  { id: 1, icon: placeholderIcon, name: '首页',     link: '/pages/index/index',   sort: 1, status: '启用' },
  { id: 2, icon: placeholderIcon, name: '分类',     link: '/pages/category/index', sort: 2, status: '启用' },
  { id: 3, icon: placeholderIcon, name: '购物车',   link: '/pages/cart/index',    sort: 3, status: '启用' },
  { id: 4, icon: placeholderIcon, name: '会员',     link: '/pages/member/index',  sort: 4, status: '启用' },
  { id: 5, icon: placeholderIcon, name: '我的',     link: '/pages/user/index',    sort: 5, status: '启用' },
  { id: 6, icon: placeholderIcon, name: '推广链接', link: '/referral',            sort: 6, status: '启用' },
])

const dialogVisible = ref(false)
const isEdit = ref(false)
const editId = ref<number | null>(null)
const form = reactive({ icon: '', name: '', link: '', sort: 0, status: '启用' })

function handleAdd() {
  isEdit.value = false
  editId.value = null
  form.icon = placeholderIcon
  form.name = ''
  form.link = ''
  form.sort = tableData.value.length + 1
  form.status = '启用'
  dialogVisible.value = true
}

function handleEdit(row: any) {
  const item = row as NavItem
  isEdit.value = true
  editId.value = item.id
  form.icon = item.icon
  form.name = item.name
  form.link = item.link
  form.sort = item.sort
  form.status = item.status
  dialogVisible.value = true
}

function handleSaveItem() {
  if (!form.name || !form.link) {
    ElMessage.warning('请填写完整信息')
    return
  }
  if (isEdit.value && editId.value !== null) {
    const item = tableData.value.find(i => i.id === editId.value)
    if (item) {
      item.icon = form.icon
      item.name = form.name
      item.link = form.link
      item.sort = form.sort
      item.status = form.status
    }
    ElMessage.success('编辑成功')
  } else {
    const newId = Math.max(...tableData.value.map(i => i.id), 0) + 1
    tableData.value.push({ id: newId, icon: form.icon, name: form.name, link: form.link, sort: form.sort, status: form.status })
    ElMessage.success('新增成功')
  }
  dialogVisible.value = false
}

function handleMoveUp(index: number) {
  if (index === 0) return
  const temp = tableData.value[index]
  tableData.value[index] = tableData.value[index - 1]
  tableData.value[index - 1] = temp
  updateSort()
}

function handleMoveDown(index: number) {
  if (index === tableData.value.length - 1) return
  const temp = tableData.value[index]
  tableData.value[index] = tableData.value[index + 1]
  tableData.value[index + 1] = temp
  updateSort()
}

function updateSort() {
  tableData.value.forEach((item, idx) => {
    item.sort = idx + 1
  })
}

function handleDelete(index: number) {
  ElMessageBox.confirm('确认删除该导航吗？', '提示', { type: 'warning' })
    .then(() => {
      tableData.value.splice(index, 1)
      updateSort()
      ElMessage.success('删除成功')
    })
    .catch(() => {})
}

function handlePublish() {
  ElMessage.success('导航配置保存并发布成功')
}
</script>
