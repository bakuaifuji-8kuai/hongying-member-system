<template>
  <div class="page-container">
    <!-- 筛选区域 -->
    <div v-if="filters.length || $slots['extra-filter']" class="filter-bar">
      <el-form :inline="true" :model="filterForm" class="filter-form">
        <el-form-item v-for="f in filters" :key="f.prop" :label="f.label">
          <el-input
            v-if="f.type === 'input'"
            v-model="filterForm[f.prop]"
            :placeholder="f.placeholder || `请输入${f.label}`"
            clearable
            style="width: 180px"
          />
          <el-select
            v-else-if="f.type === 'select'"
            v-model="filterForm[f.prop]"
            :placeholder="f.placeholder || `请选择${f.label}`"
            clearable
            style="width: 180px"
          >
            <el-option v-for="o in f.options || []" :key="o.value" :label="o.label" :value="o.value" />
          </el-select>
          <el-date-picker
            v-else-if="f.type === 'date'"
            v-model="filterForm[f.prop]"
            type="date"
            :placeholder="f.placeholder || `请选择${f.label}`"
            value-format="YYYY-MM-DD"
            style="width: 180px"
          />
          <el-date-picker
            v-else-if="f.type === 'daterange'"
            v-model="filterForm[f.prop]"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            value-format="YYYY-MM-DD"
            style="width: 240px"
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">筛选</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
      <slot name="extra-filter" />
    </div>

    <!-- 表格区域 -->
    <div class="table-container">
      <!-- 操作按钮 -->
      <div v-if="actions.length || $slots['action-bar']" class="action-bar">
        <el-button
          v-for="a in actions"
          :key="a.label"
          :type="a.type || 'primary'"
          :icon="a.icon"
          @click="a.onClick"
        >
          {{ a.label }}
        </el-button>
        <slot name="action-bar" />
      </div>

      <!-- 标签页 -->
      <el-tabs v-if="tabs.length" v-model="activeTab" @tab-change="onTabChange">
        <el-tab-pane v-for="t in tabs" :key="t.name" :label="t.label" :name="t.name" />
      </el-tabs>

      <!-- 表格 -->
      <el-table :data="tableData" stripe v-loading="loading" style="width: 100%">
        <el-table-column v-if="showIndex" type="index" label="序号" width="60" align="center" />
        <el-table-column
          v-for="col in columns"
          :key="col.prop"
          :prop="col.prop"
          :label="col.label"
          :width="col.width"
          :min-width="col.minWidth || 120"
          :align="col.align || 'left'"
          :formatter="col.formatter"
        >
          <template v-if="col.slot" #default="scope">
            <slot :name="col.slot" :row="(scope.row as any)" :index="scope.$index" />
          </template>
        </el-table-column>
        <el-table-column v-if="showAction" label="操作" :width="actionWidth" align="center" fixed="right">
          <template #default="scope">
            <slot name="action" :row="(scope.row as any)" :index="scope.$index" />
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <div v-if="showPagination" class="pagination-wrap">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :total="total"
          :page-sizes="[10, 20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handlePageChange"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, watch, onMounted } from 'vue'

export interface FilterOption {
  prop: string
  label: string
  type: 'input' | 'select' | 'date' | 'daterange'
  placeholder?: string
  options?: { label: string; value: any }[]
}

export interface TableColumn {
  prop: string
  label: string
  width?: number
  minWidth?: number
  align?: 'left' | 'center' | 'right'
  formatter?: (row: any, col: any, val: any) => string
  slot?: string
}

interface ActionBtn {
  label: string
  type?: 'primary' | 'success' | 'warning' | 'danger' | 'info' | ''
  icon?: any
  onClick?: () => void
}

interface TabItem {
  name: string
  label: string
}

const props = withDefaults(defineProps<{
  filters?: FilterOption[]
  columns?: TableColumn[]
  actions?: ActionBtn[]
  tabs?: TabItem[]
  data?: any[]
  showIndex?: boolean
  showAction?: boolean
  actionWidth?: number
  showPagination?: boolean
  loading?: boolean
  fetchData?: (params: any) => Promise<{ list: any[]; total: number }>
}>(), {
  filters: () => [],
  columns: () => [],
  actions: () => [],
  tabs: () => [],
  data: () => [],
  showIndex: false,
  showAction: false,
  actionWidth: 150,
  showPagination: true,
  loading: false,
  fetchData: undefined,
})

const emit = defineEmits(['search', 'tab-change'])

const filterForm = reactive<Record<string, any>>({})
const activeTab = ref(props.tabs[0]?.name || '')
const currentPage = ref(1)
const pageSize = ref(20)
const total = ref(0)
const tableData = ref<any[]>([])
const loading = ref(false)

// 初始化筛选表单
props.filters.forEach(f => {
  filterForm[f.prop] = f.type === 'daterange' ? [] : ''
})

// 加载数据
async function loadData() {
  if (props.fetchData) {
    loading.value = true
    try {
      const params = {
        ...filterForm,
        page: currentPage.value,
        pageSize: pageSize.value,
        tab: activeTab.value,
      }
      const res = await props.fetchData(params)
      tableData.value = res.list
      total.value = res.total
    } finally {
      loading.value = false
    }
  } else {
    tableData.value = props.data
    total.value = props.data.length
  }
}

// 筛选
function handleSearch() {
  currentPage.value = 1
  emit('search', filterForm)
  loadData()
}

// 重置
function handleReset() {
  props.filters.forEach(f => {
    filterForm[f.prop] = f.type === 'daterange' ? [] : ''
  })
  handleSearch()
}

// 标签页切换
function onTabChange(name: any) {
  emit('tab-change', name)
  currentPage.value = 1
  loadData()
}

// 分页
function handleSizeChange() {
  loadData()
}
function handlePageChange() {
  loadData()
}

// 初始加载
onMounted(() => {
  loadData()
})

// 监听 props.data 变化，同步到表格
watch(() => props.data, (newData) => {
  if (!props.fetchData) {
    tableData.value = newData
    total.value = newData.length
  }
}, { deep: true })

// 暴露方法
defineExpose({ loadData, filterForm })
</script>

<style scoped lang="scss">
/* 筛选表单 - 自适应换行布局 */
.filter-form {
  display: flex;
  flex-wrap: wrap;
  gap: 0;

  :deep(.el-form-item) {
    margin-bottom: 16px;
    margin-right: 16px;
  }

  :deep(.el-form-item__label) {
    font-size: 13px;
    font-weight: 500;
    color: #475569;
  }
}

/* 分页区域 */
.pagination-wrap {
  margin-top: 20px;
  padding-top: 16px;
  display: flex;
  justify-content: flex-end;
  border-top: 1px solid #f1f5f9;
}

/* 表格内操作按钮紧凑排列 */
:deep(.el-table) {
  .el-button.is-link,
  .el-button.is-text {
    padding: 4px 8px;
    font-size: 13px;
  }
}
</style>
