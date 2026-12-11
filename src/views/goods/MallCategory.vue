<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" :model="filterForm" class="filter-form">
        <el-form-item label="分类名称">
          <el-input v-model="filterForm.name" placeholder="请输入分类名称" clearable style="width: 180px" />
        </el-form-item>
        <el-form-item label="是否显示">
          <el-select v-model="filterForm.showStatus" placeholder="请选择" clearable style="width: 180px">
            <el-option label="显示" value="显示" />
            <el-option label="隐藏" value="隐藏" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">
            <el-icon><component :is="'Search'" /></el-icon>
            <span style="margin-left: 4px">筛选</span>
          </el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <div class="table-container">
      <div class="action-bar">
        <el-button type="primary" @click="handleAddTop">
          <el-icon><component :is="'Plus'" /></el-icon>
          <span style="margin-left: 4px">添加一级分类</span>
        </el-button>
      </div>

      <el-table :data="tableData" row-key="id" default-expand-all border stripe style="width: 100%">
        <el-table-column prop="name" label="分类名称" min-width="180" />
        <el-table-column prop="categoryCode" label="商城分类编码" min-width="140" />
        <el-table-column label="分类图标" width="120" align="center">
          <template #default="{ row }">
            <div class="img-placeholder">{{ row.image ? '图标' : '暂无' }}</div>
          </template>
        </el-table-column>
        <el-table-column prop="level" label="分类层级" width="100" align="center">
          <template #default="{ row }">
            <el-tag size="small" :type="row.level === '一级' ? 'primary' : row.level === '二级' ? 'success' : 'warning'">{{ row.level }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="goodsCount" label="关联商品数" width="110" align="right" />
        <el-table-column prop="sort" label="排序" width="80" align="center" />
        <el-table-column prop="showStatus" label="是否显示" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="row.showStatus === '显示' ? 'success' : 'info'">{{ row.showStatus }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="280" align="center" fixed="right">
          <template #default="{ row }">
            <el-button v-if="row.level === '一级'" link type="primary" size="small" @click="handleAddChild(row, '二级')">添加二级分类</el-button>
            <el-button v-if="row.level === '二级'" link type="primary" size="small" @click="handleAddChild(row, '三级')">添加三级分类</el-button>
            <el-button link type="success" size="small" @click="handleBindGoods(row)">绑定商品</el-button>
            <el-button link type="primary" size="small" @click="handleEdit(row)">编辑</el-button>
            <el-button link type="danger" size="small" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>

  <el-dialog v-model="dialogVisible" :title="dialogTitle" width="500px" destroy-on-close>
    <el-form :model="form" label-width="100px">
      <el-form-item label="分类名称">
        <el-input v-model="form.name" :placeholder="form.level === '一级' ? '请输入分类名称（至多4个字）' : '请输入分类名称'" :maxlength="form.level === '一级' ? 4 : 20" show-word-limit />
      </el-form-item>
      <el-form-item label="商城分类编码">
        <el-input v-model="form.categoryCode" placeholder="用于接口对接企业内部系统的编码" />
      </el-form-item>
      <el-form-item label="分类层级">
        <el-input v-model="form.level" disabled />
      </el-form-item>
      <el-form-item label="分类图标" v-if="form.level === '三级'">
        <div class="icon-upload" @click="handleUploadIcon">
          <div class="img-placeholder">{{ form.image ? '图标' : '暂无' }}</div>
        </div>
        <span style="margin-left: 8px; color: #909399; font-size: 12px;">三级分类必须设置图标</span>
      </el-form-item>
      <el-form-item label="排序">
        <el-input-number v-model="form.sort" :min="1" style="width: 100%" />
      </el-form-item>
      <el-form-item label="是否显示">
        <el-select v-model="form.showStatus" placeholder="请选择" style="width: 100%">
          <el-option label="显示" value="显示" />
          <el-option label="隐藏" value="隐藏" />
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
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const filterForm = reactive({
  name: '',
  showStatus: '',
})

const tableData = ref([
  {
    id: 1,
    name: '首页推荐',
    categoryCode: 'MC001',
    image: '',
    level: '一级',
    goodsCount: 0,
    sort: 1,
    showStatus: '显示',
    children: [
      {
        id: 11,
        name: '今日爆款',
        categoryCode: 'MC00101',
        image: '',
        level: '二级',
        goodsCount: 35,
        sort: 1,
        showStatus: '显示',
        children: [
          { id: 111, name: '限时特价', categoryCode: 'MC0010101', image: '', level: '三级', goodsCount: 12, sort: 1, showStatus: '显示' },
          { id: 112, name: '销量排行', categoryCode: 'MC0010102', image: '', level: '三级', goodsCount: 23, sort: 2, showStatus: '显示' },
        ],
      },
      { id: 12, name: '新品首发', categoryCode: 'MC00102', image: '', level: '二级', goodsCount: 28, sort: 2, showStatus: '显示', children: [] },
      { id: 13, name: '会员专享', categoryCode: 'MC00103', image: '', level: '二级', goodsCount: 15, sort: 3, showStatus: '显示', children: [] },
    ],
  },
  {
    id: 2,
    name: '食品生鲜',
    categoryCode: 'MC002',
    image: '',
    level: '一级',
    goodsCount: 0,
    sort: 2,
    showStatus: '显示',
    children: [
      { id: 21, name: '新鲜水果', categoryCode: 'MC00201', image: '', level: '二级', goodsCount: 42, sort: 1, showStatus: '显示', children: [] },
      { id: 22, name: '肉禽蛋品', categoryCode: 'MC00202', image: '', level: '二级', goodsCount: 18, sort: 2, showStatus: '隐藏', children: [] },
      { id: 23, name: '海鲜水产', categoryCode: 'MC00203', image: '', level: '二级', goodsCount: 25, sort: 3, showStatus: '显示', children: [] },
    ],
  },
])

function handleSearch() {
  console.log('筛选', filterForm)
}
function handleReset() {
  filterForm.name = ''
  filterForm.showStatus = ''
  handleSearch()
}
const dialogVisible = ref(false)
const isEdit = ref(false)
const parentRow = ref<any>(null)
const form = reactive({
  id: null as number | null,
  name: '',
  categoryCode: '',
  image: '',
  level: '一级',
  goodsCount: 0,
  sort: 1,
  showStatus: '显示',
})

const dialogTitle = computed(() => {
  if (isEdit.value) return '编辑分类'
  return `添加${form.level}分类`
})

function handleAddTop() {
  isEdit.value = false
  parentRow.value = null
  Object.assign(form, { id: null, name: '', categoryCode: '', image: '', level: '一级', goodsCount: 0, sort: 1, showStatus: '显示' })
  dialogVisible.value = true
}
function handleAddChild(row: any, level: string) {
  isEdit.value = false
  parentRow.value = row
  Object.assign(form, { id: null, name: '', categoryCode: '', image: '', level, goodsCount: 0, sort: 1, showStatus: '显示' })
  dialogVisible.value = true
}
function handleBindGoods(row: any) {
  ElMessage.info(`绑定商品：可勾选对应商品或导入商品（仅需提供商品编码）至【${row.name}】`)
}
function handleUploadIcon() {
  ElMessage.info('请选择分类图标上传，三级分类必须设置图标')
}
function handleEdit(row: any) {
  isEdit.value = true
  parentRow.value = null
  Object.assign(form, row)
  dialogVisible.value = true
}
function getAllIds(data: any[]): number[] {
  const ids: number[] = []
  const traverse = (list: any[]) => {
    list.forEach((item) => {
      ids.push(item.id)
      if (item.children?.length) traverse(item.children)
    })
  }
  traverse(data)
  return ids
}
function handleSave() {
  if (isEdit.value && form.id) {
    const updateInTree = (list: any[]): boolean => {
      for (let i = 0; i < list.length; i++) {
        if (list[i].id === form.id) {
          list[i] = { ...list[i], ...form, id: form.id! }
          return true
        }
        if (list[i].children?.length && updateInTree(list[i].children)) return true
      }
      return false
    }
    updateInTree(tableData.value)
    ElMessage.success('编辑成功')
  } else {
    const allIds = getAllIds(tableData.value)
    const newId = (allIds.length ? Math.max(...allIds) : 0) + 1
    const newItem = { ...form, id: newId, children: [] as any[] }
    if (parentRow.value) {
      if (!parentRow.value.children) parentRow.value.children = []
      parentRow.value.children.push(newItem)
    } else {
      tableData.value.unshift(newItem)
    }
    ElMessage.success('新增成功')
  }
  dialogVisible.value = false
}
function handleDelete(row: any) {
  ElMessageBox.confirm('确定要删除该分类吗？如有子分类或绑定商品将同时删除并解绑，此操作不可恢复。', '删除确认', {
    type: 'warning',
    confirmButtonText: '删除',
    cancelButtonText: '取消',
  })
    .then(() => {
      const deleteInTree = (list: any[]): boolean => {
        const idx = list.findIndex((item) => item.id === row.id)
        if (idx > -1) {
          list.splice(idx, 1)
          return true
        }
        for (const item of list) {
          if (item.children?.length && deleteInTree(item.children)) return true
        }
        return false
      }
      deleteInTree(tableData.value)
      ElMessage.success('删除成功')
    })
    .catch(() => {})
}
</script>

<style scoped lang="scss">
.filter-form {
  display: flex;
  flex-wrap: wrap;
  gap: 0;
}
.action-bar {
  margin-bottom: 16px;
}
.img-placeholder {
  width: 50px;
  height: 50px;
  line-height: 50px;
  text-align: center;
  background: #f2f3f5;
  color: #909399;
  font-size: 12px;
  margin: 0 auto;
  border-radius: 4px;
}
.icon-upload {
  cursor: pointer;
  display: inline-block;
}
</style>
