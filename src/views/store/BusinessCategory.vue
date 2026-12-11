<template>
  <div class="business-category-container">
    <div class="page-header">
      <h2 class="page-title">业态分类管理</h2>
      <p class="page-desc">管理商业体内的业态分类，支持三级分类结构（如：餐饮美食 → 中餐 → 湘菜）</p>
    </div>

    <div class="page-content">
      <div class="toolbar">
        <el-input
          v-model="searchKeyword"
          placeholder="搜索业态名称"
          :prefix-icon="Search"
          style="width: 240px"
          clearable
        />
        <el-button type="primary" :icon="Plus" @click="handleAdd(null)">
          新增一级分类
        </el-button>
      </div>

      <div class="table-container">
        <el-table
          :data="filteredTreeData"
          row-key="id"
          :tree-props="{ children: 'children' }"
          border
          style="width: 100%"
          default-expand-all
        >
          <el-table-column prop="name" label="业态名称" min-width="250">
            <template #default="{ row }">
              <span class="category-name">{{ row.name }}</span>
              <el-tag v-if="row.level === 1" type="primary" size="small" class="ml-2">一级</el-tag>
              <el-tag v-else-if="row.level === 2" type="success" size="small" class="ml-2">二级</el-tag>
              <el-tag v-else type="warning" size="small" class="ml-2">三级</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="sort" label="排序" width="120" align="center" />
          <el-table-column prop="remark" label="备注" min-width="200" />
          <el-table-column prop="createTime" label="创建时间" width="180" />
          <el-table-column label="操作" width="280" fixed="right" align="center">
            <template #default="{ row }">
              <el-button
                v-if="row.level <= 2"
                type="primary"
                link
                size="small"
                @click="handleAdd(row)"
              >
                添加子分类
              </el-button>
              <el-button type="success" link size="small" @click="handleEdit(row)">
                编辑
              </el-button>
              <el-button type="danger" link size="small" @click="handleDelete(row)">
                删除
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>

    <el-dialog
      v-model="dialogVisible"
      :title="dialogTitle"
      width="500px"
      :close-on-click-modal="false"
    >
      <el-form :model="formData" :rules="formRules" ref="formRef" label-width="100px">
        <el-form-item label="分类名称" prop="name">
          <el-input v-model="formData.name" placeholder="请输入业态分类名称" maxlength="20" show-word-limit />
        </el-form-item>
        <el-form-item label="上级分类" v-if="formData.level >= 2">
          <el-input :value="formData.parentName" disabled />
        </el-form-item>
        <el-form-item label="排序" prop="sort">
          <el-input-number v-model="formData.sort" :min="0" :max="999" controls-position="right" />
        </el-form-item>
        <el-form-item label="备注">
          <el-input v-model="formData.remark" type="textarea" :rows="3" placeholder="请输入备注信息" maxlength="200" show-word-limit />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, reactive } from 'vue'
import { Search, Plus } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'

interface CategoryNode {
  id: number
  name: string
  level: number
  parentId: number | null
  sort: number
  remark: string
  createTime: string
  children?: CategoryNode[]
}

let idCounter = 200
const generateId = () => ++idCounter

const searchKeyword = ref('')
const dialogVisible = ref(false)
const isEdit = ref(false)
const formRef = ref<FormInstance>()

const formData = reactive<Partial<CategoryNode>>({
  id: 0,
  name: '',
  level: 1,
  parentId: null,
  parentName: '',
  sort: 0,
  remark: '',
})

const formRules: FormRules = {
  name: [{ required: true, message: '请输入业态分类名称', trigger: 'blur' }],
  sort: [{ required: true, message: '请输入排序值', trigger: 'blur' }],
}

const initialData: CategoryNode[] = [
  {
    id: 1, name: '餐饮美食', level: 1, parentId: null, sort: 1, remark: '餐饮类业态', createTime: '2026-01-01 00:00:00',
    children: [
      { id: 2, name: '中餐', level: 2, parentId: 1, sort: 1, remark: '中式餐饮（湘菜、粤菜、川菜等）', createTime: '2026-01-01 00:00:00',
        children: [
          { id: 201, name: '湘菜', level: 3, parentId: 2, sort: 1, remark: '湖南菜，以辣、酸、腊为特色', createTime: '2026-01-01 00:00:00' },
          { id: 202, name: '粤菜', level: 3, parentId: 2, sort: 2, remark: '广东菜，以清淡、鲜美著称', createTime: '2026-01-01 00:00:00' },
          { id: 203, name: '川菜', level: 3, parentId: 2, sort: 3, remark: '四川菜，以麻辣鲜香为特色', createTime: '2026-01-01 00:00:00' },
          { id: 204, name: '鲁菜', level: 3, parentId: 2, sort: 4, remark: '山东菜，八大菜系之首', createTime: '2026-01-01 00:00:00' },
        ]
      },
      { id: 9, name: '西餐', level: 2, parentId: 1, sort: 2, remark: '西式餐饮（意大利菜、法国菜等）', createTime: '2026-01-01 00:00:00' },
      { id: 14, name: '日韩料理', level: 2, parentId: 1, sort: 3, remark: '日韩餐饮（日本料理、韩国料理等）', createTime: '2026-01-01 00:00:00' },
      { id: 17, name: '东南亚菜', level: 2, parentId: 1, sort: 4, remark: '', createTime: '2026-01-01 00:00:00' },
      { id: 21, name: '快餐简餐', level: 2, parentId: 1, sort: 5, remark: '奶茶饮品、中式快餐、西式快餐等', createTime: '2026-01-01 00:00:00' },
      { id: 25, name: '烘焙甜品', level: 2, parentId: 1, sort: 6, remark: '面包蛋糕、冰淇淋等', createTime: '2026-01-01 00:00:00' },
    ],
  },
  {
    id: 30, name: '零售百货', level: 1, parentId: null, sort: 2, remark: '零售类业态', createTime: '2026-01-01 00:00:00',
    children: [
      { id: 31, name: '综合百货', level: 2, parentId: 30, sort: 1, remark: '传统百货、购物中心', createTime: '2026-01-01 00:00:00' },
      { id: 34, name: '专业零售', level: 2, parentId: 30, sort: 2, remark: '服装鞋帽、化妆品、珠宝配饰、数码家电等', createTime: '2026-01-01 00:00:00' },
      { id: 41, name: '超市卖场', level: 2, parentId: 30, sort: 3, remark: '大型超市、便利店、生鲜超市', createTime: '2026-01-01 00:00:00' },
    ],
  },
  {
    id: 50, name: '休闲娱乐', level: 1, parentId: null, sort: 3, remark: '娱乐类业态', createTime: '2026-01-01 00:00:00',
    children: [
      { id: 51, name: '电影院线', level: 2, parentId: 50, sort: 1, remark: '', createTime: '2026-01-01 00:00:00' },
      { id: 52, name: '亲子乐园', level: 2, parentId: 50, sort: 2, remark: '', createTime: '2026-01-01 00:00:00' },
      { id: 53, name: 'KTV娱乐', level: 2, parentId: 50, sort: 3, remark: '', createTime: '2026-01-01 00:00:00' },
      { id: 54, name: '健身运动', level: 2, parentId: 50, sort: 4, remark: '健身房、游泳馆、球类场馆', createTime: '2026-01-01 00:00:00' },
      { id: 58, name: '网吧电竞', level: 2, parentId: 50, sort: 5, remark: '', createTime: '2026-01-01 00:00:00' },
    ],
  },
  {
    id: 60, name: '生活服务', level: 1, parentId: null, sort: 4, remark: '生活服务类业态', createTime: '2026-01-01 00:00:00',
    children: [
      { id: 61, name: '美容美发', level: 2, parentId: 60, sort: 1, remark: '', createTime: '2026-01-01 00:00:00' },
      { id: 62, name: '医疗健康', level: 2, parentId: 60, sort: 2, remark: '', createTime: '2026-01-01 00:00:00' },
      { id: 63, name: '教育培训', level: 2, parentId: 60, sort: 3, remark: '', createTime: '2026-01-01 00:00:00' },
      { id: 64, name: '宠物服务', level: 2, parentId: 60, sort: 4, remark: '', createTime: '2026-01-01 00:00:00' },
      { id: 65, name: '图文快印', level: 2, parentId: 60, sort: 5, remark: '', createTime: '2026-01-01 00:00:00' },
      { id: 66, name: '生活缴费', level: 2, parentId: 60, sort: 6, remark: '', createTime: '2026-01-01 00:00:00' },
    ],
  },
  {
    id: 70, name: '酒店住宿', level: 1, parentId: null, sort: 5, remark: '酒店住宿类业态', createTime: '2026-01-01 00:00:00',
    children: [
      { id: 71, name: '商务酒店', level: 2, parentId: 70, sort: 1, remark: '', createTime: '2026-01-01 00:00:00' },
      { id: 72, name: '度假酒店', level: 2, parentId: 70, sort: 2, remark: '', createTime: '2026-01-01 00:00:00' },
      { id: 73, name: '快捷酒店', level: 2, parentId: 70, sort: 3, remark: '', createTime: '2026-01-01 00:00:00' },
      { id: 74, name: '民宿公寓', level: 2, parentId: 70, sort: 4, remark: '', createTime: '2026-01-01 00:00:00' },
    ],
  },
  {
    id: 80, name: '亲子教育', level: 1, parentId: null, sort: 6, remark: '亲子教育类业态', createTime: '2026-01-01 00:00:00',
    children: [
      { id: 81, name: '早教中心', level: 2, parentId: 80, sort: 1, remark: '', createTime: '2026-01-01 00:00:00' },
      { id: 82, name: '培训中心', level: 2, parentId: 80, sort: 2, remark: '', createTime: '2026-01-01 00:00:00' },
      { id: 83, name: '儿童乐园', level: 2, parentId: 80, sort: 3, remark: '', createTime: '2026-01-01 00:00:00' },
      { id: 84, name: '亲子餐厅', level: 2, parentId: 80, sort: 4, remark: '', createTime: '2026-01-01 00:00:00' },
    ],
  },
]

const treeData = ref<CategoryNode[]>(JSON.parse(JSON.stringify(initialData)))

const dialogTitle = computed(() => {
  if (isEdit.value) return '编辑业态分类'
  if (formData.level === 1) return '新增一级分类'
  if (formData.level === 2) return '新增二级分类'
  return '新增三级分类'
})

const filterTree = (nodes: CategoryNode[], keyword: string): CategoryNode[] => {
  if (!keyword) return nodes
  return nodes
    .map((node) => {
      const filteredChildren = node.children ? filterTree(node.children, keyword) : []
      if (node.name.includes(keyword) || filteredChildren.length > 0) {
        return { ...node, children: filteredChildren.length > 0 ? filteredChildren : undefined }
      }
      return null
    })
    .filter((n): n is CategoryNode => n !== null)
}

const filteredTreeData = computed(() => filterTree(treeData.value, searchKeyword.value))

const handleAdd = (parent: CategoryNode | null) => {
  isEdit.value = false
  if (parent) {
    Object.assign(formData, {
      id: 0,
      name: '',
      level: parent.level + 1,
      parentId: parent.id,
      parentName: parent.name,
      sort: 0,
      remark: '',
    })
  } else {
    Object.assign(formData, {
      id: 0,
      name: '',
      level: 1,
      parentId: null,
      parentName: '',
      sort: 0,
      remark: '',
    })
  }
  dialogVisible.value = true
}

const handleEdit = (row: CategoryNode) => {
  isEdit.value = true
  Object.assign(formData, {
    id: row.id,
    name: row.name,
    level: row.level,
    parentId: row.parentId,
    parentName: row.parentId ? '已有上级分类' : '',
    sort: row.sort,
    remark: row.remark,
  })
  dialogVisible.value = true
}

const handleDelete = async (row: CategoryNode) => {
  const hasChildren = row.children && row.children.length > 0
  if (hasChildren) {
    ElMessage.warning('该分类下存在子分类，请先删除子分类')
    return
  }
  try {
    await ElMessageBox.confirm(`确定删除分类"${row.name}"吗？`, '提示', {
      type: 'warning',
    })
    const deleteNode = (nodes: CategoryNode[]): boolean => {
      const idx = nodes.findIndex((n) => n.id === row.id)
      if (idx > -1) {
        nodes.splice(idx, 1)
        return true
      }
      for (const node of nodes) {
        if (node.children && deleteNode(node.children)) return true
      }
      return false
    }
    deleteNode(treeData.value)
    ElMessage.success('删除成功')
  } catch {}
}

const handleSubmit = async () => {
  if (!formRef.value) return
  await formRef.value.validate((valid) => {
    if (!valid) return
    if (isEdit.value) {
      const updateNode = (nodes: CategoryNode[]): boolean => {
        for (const node of nodes) {
          if (node.id === formData.id) {
            node.name = formData.name!
            node.sort = formData.sort!
            node.remark = formData.remark!
            return true
          }
          if (node.children && updateNode(node.children)) return true
        }
        return false
      }
      updateNode(treeData.value)
      ElMessage.success('编辑成功')
    } else {
      const newNode: CategoryNode = {
        id: generateId(),
        name: formData.name!,
        level: formData.level!,
        parentId: formData.parentId,
        sort: formData.sort!,
        remark: formData.remark!,
        createTime: new Date().toISOString().slice(0, 19).replace('T', ' '),
      }
      if (formData.parentId === null) {
        treeData.value.push(newNode)
      } else {
        const addNode = (nodes: CategoryNode[]): boolean => {
          for (const node of nodes) {
            if (node.id === formData.parentId) {
              if (!node.children) node.children = []
              node.children.push(newNode)
              return true
            }
            if (node.children && addNode(node.children)) return true
          }
          return false
        }
        addNode(treeData.value)
      }
      ElMessage.success('新增成功')
    }
    dialogVisible.value = false
    formRef.value?.resetFields()
  })
}
</script>

<style scoped lang="scss">
.business-category-container {
  min-height: 100%;
  background: #f8fafc;
}

.page-header {
  padding: 0 0 20px;

  .page-title {
    font-size: 20px;
    font-weight: 600;
    color: #1e293b;
    margin: 0 0 6px;
  }

  .page-desc {
    font-size: 13px;
    color: #94a3b8;
    margin: 0;
  }
}

.page-content {
  padding: 0;
}

.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  background: #fff;
  border-radius: 12px 12px 0 0;
  border-bottom: 1px solid #f1f5f9;

  .ml-2 {
    margin-left: 8px;
  }
}

.table-container {
  background: #fff;
  border-radius: 0 0 12px 12px;
  padding: 0 20px 20px;

  .category-name {
    font-weight: 500;
    color: #1e293b;
  }
}

:deep(.el-table) {
  --el-table-border-color: #f1f5f9;
  --el-table-header-bg-color: #f8fafc;
  --el-table-header-text-color: #475569;
  border-radius: 8px;
  overflow: hidden;

  th.el-table__cell {
    background-color: #f8fafc !important;
    font-weight: 600;
  }

  td.el-table__cell {
    padding: 12px 0;
  }
}

:deep(.el-tag) {
  font-weight: 500;
}

:deep(.el-form-item__label) {
  font-weight: 500;
}
</style>
