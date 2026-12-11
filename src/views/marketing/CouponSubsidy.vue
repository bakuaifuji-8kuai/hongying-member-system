<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" class="filter-form">
        <el-form-item label="生效时间">
          <el-date-picker
            v-model="filterEffectTime"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            style="width: 260px"
          />
        </el-form-item>
        <el-form-item label="规则名称">
          <el-input v-model="filterRuleName" placeholder="请输入规则名称" style="width: 160px" clearable />
        </el-form-item>
        <el-form-item label="适用门店">
          <el-select v-model="filterStore" placeholder="全部" style="width: 130px" clearable>
            <el-option label="全部" value="" />
            <el-option label="全部门店" value="全部门店" />
            <el-option label="洋湖水街-瑞幸咖啡" value="洋湖水街-瑞幸咖啡" />
            <el-option label="洋湖水街-麦当劳" value="洋湖水街-麦当劳" />
            <el-option label="洋湖水街-罗森" value="洋湖水街-罗森" />
          </el-select>
        </el-form-item>
        <el-form-item label="创建人">
          <el-select v-model="filterCreator" placeholder="全部" style="width: 120px" clearable>
            <el-option label="全部" value="" />
            <el-option label="admin" value="admin" />
            <el-option label="张三" value="张三" />
            <el-option label="李四" value="李四" />
            <el-option label="王五" value="王五" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">筛选</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <el-tabs v-model="activeTab" class="content-tabs">
      <el-tab-pane label="全部" name="all" />
      <el-tab-pane label="待审核" name="待审核" />
      <el-tab-pane label="已审核" name="已审核" />
      <el-tab-pane label="已驳回" name="已驳回" />
      <el-tab-pane label="已过期" name="已过期" />
    </el-tabs>

    <div class="action-bar">
      <el-button type="primary" @click="handleCreate">新建规则</el-button>
      <el-button type="success" @click="handleExport">导出</el-button>
    </div>

    <div class="table-container">
      <el-table :data="pagedData" v-loading="loading" stripe>
        <el-table-column prop="ruleName" label="规则名称" min-width="180" show-overflow-tooltip />
        <el-table-column prop="subsidyType" label="补贴方式" width="120" align="center" />
        <el-table-column prop="subsidyValue" label="补贴比例/金额" width="140" align="center" />
        <el-table-column prop="store" label="适用门店" width="160" show-overflow-tooltip />
        <el-table-column prop="shop" label="适用店铺" width="120" show-overflow-tooltip />
        <el-table-column prop="effectTime" label="生效时间" width="200" />
        <el-table-column prop="creator" label="创建人" width="100" />
        <el-table-column prop="status" label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="row.status === '启用' ? 'success' : 'info'" size="small">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="220" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
            <el-button type="warning" link size="small" @click="handleEdit(row)">编辑</el-button>
            <el-button v-if="row.status === '启用'" type="danger" link size="small" @click="handleToggle(row)">停用</el-button>
            <el-button v-else type="success" link size="small" @click="handleToggle(row)">启用</el-button>
            <el-button type="info" link size="small" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <div class="pagination-container">
      <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :page-sizes="[10, 20, 50, 100]"
        :total="filteredData.length"
        layout="total, sizes, prev, pager, next, jumper"
        background
      />
    </div>

    <el-dialog v-model="formVisible" :title="isEdit ? '编辑补贴规则' : '新建补贴规则'" width="680px" :close-on-click-modal="false">
      <el-form :model="form" label-width="120px">
        <el-form-item label="* 规则名称" required>
          <el-input v-model="form.ruleName" placeholder="请输入规则名称" maxlength="50" show-word-limit />
        </el-form-item>
        <el-divider content-position="left">补贴设置</el-divider>
        <el-form-item label="* 补贴方式" required>
          <el-radio-group v-model="form.subsidyType">
            <el-radio value="按比例补贴">按比例补贴</el-radio>
            <el-radio value="按金额补贴">按金额补贴</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="* 补贴值" required>
          <el-input-number
            v-model="form.subsidyValue"
            :min="form.subsidyType === '按比例补贴' ? 1 : 1"
            :max="form.subsidyType === '按比例补贴' ? 100 : 9999"
            :precision="form.subsidyType === '按比例补贴' ? 0 : 2"
            :step="form.subsidyType === '按比例补贴' ? 5 : 10"
          />
          <span style="margin-left: 8px; color: #909399">{{ form.subsidyType === '按比例补贴' ? '%' : '元' }}</span>
        </el-form-item>
        <el-divider content-position="left">适用范围</el-divider>
        <el-form-item label="* 适用门店" required>
          <el-select v-model="form.store" placeholder="请选择" style="width: 100%">
            <el-option label="全部门店" value="全部门店" />
            <el-option label="洋湖水街-瑞幸咖啡" value="洋湖水街-瑞幸咖啡" />
            <el-option label="洋湖水街-麦当劳" value="洋湖水街-麦当劳" />
            <el-option label="洋湖水街-罗森" value="洋湖水街-罗森" />
            <el-option label="洋湖水街(永和大王)" value="洋湖水街(永和大王)" />
          </el-select>
        </el-form-item>
        <el-form-item label="* 适用店铺" required>
          <el-select v-model="form.shop" placeholder="请选择" style="width: 100%">
            <el-option label="全部店铺" value="全部店铺" />
            <el-option label="超市" value="超市" />
            <el-option label="服装" value="服装" />
            <el-option label="珠宝" value="珠宝" />
            <el-option label="餐饮" value="餐饮" />
            <el-option label="数码" value="数码" />
          </el-select>
        </el-form-item>
        <el-divider content-position="left">生效时间</el-divider>
        <el-form-item label="* 生效时间" required>
          <el-date-picker
            v-model="form.effectTime"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            value-format="YYYY-MM-DD"
            style="width: 360px"
          />
        </el-form-item>
        <el-form-item label="关联优惠券">
          <el-select v-model="form.coupons" multiple collapse-tags collapse-tags-tooltip placeholder="请选择适用的优惠券" style="width: 100%">
            <el-option label="10元无门槛优惠券" value="10元无门槛优惠券" />
            <el-option label="20元满减券" value="20元满减券" />
            <el-option label="50元满减券" value="50元满减券" />
            <el-option label="超市满30减5元" value="超市满30减5元" />
            <el-option label="服装满500减100" value="服装满500减100" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="formVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="detailVisible" title="补贴规则详情" width="560px">
      <el-descriptions v-if="currentRow" :column="2" border>
        <el-descriptions-item label="规则名称">{{ currentRow.ruleName }}</el-descriptions-item>
        <el-descriptions-item label="状态">{{ currentRow.status }}</el-descriptions-item>
        <el-descriptions-item label="补贴方式">{{ currentRow.subsidyType }}</el-descriptions-item>
        <el-descriptions-item label="补贴值">{{ currentRow.subsidyValue }}</el-descriptions-item>
        <el-descriptions-item label="适用门店">{{ currentRow.store }}</el-descriptions-item>
        <el-descriptions-item label="适用店铺">{{ currentRow.shop }}</el-descriptions-item>
        <el-descriptions-item label="生效时间" :span="2">{{ currentRow.effectTime }}</el-descriptions-item>
        <el-descriptions-item label="创建人">{{ currentRow.creator }}</el-descriptions-item>
      </el-descriptions>
      <template #footer>
        <el-button @click="detailVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const loading = ref(false)
const activeTab = ref('all')
const currentPage = ref(1)
const pageSize = ref(10)

const filterEffectTime = ref('')
const filterRuleName = ref('')
const filterStore = ref('')
const filterCreator = ref('')

interface SubsidyItem {
  id: number
  ruleName: string
  subsidyType: string
  subsidyValue: number | string
  store: string
  shop: string
  effectTime: string
  creator: string
  status: string
  coupons?: string[]
}

const tableData = ref<SubsidyItem[]>([
  { id: 1, ruleName: '新人专享券补贴', subsidyType: '按比例补贴', subsidyValue: 50, store: '全部门店', shop: '全部店铺', effectTime: '2026-07-01 至 2026-07-31', creator: 'admin', status: '启用', coupons: ['新人专享券'] },
  { id: 2, ruleName: '会员日优惠券补贴', subsidyType: '按金额补贴', subsidyValue: 10, store: '洋湖水街-瑞幸咖啡', shop: '全部店铺', effectTime: '2026-06-15 至 2026-08-15', creator: '张三', status: '启用', coupons: ['20元满减券'] },
  { id: 3, ruleName: '超市满减券补贴', subsidyType: '按比例补贴', subsidyValue: 30, store: '洋湖水街-麦当劳', shop: '超市', effectTime: '2026-07-10 至 2026-09-10', creator: '李四', status: '停用', coupons: ['超市满30减5元'] },
  { id: 4, ruleName: '服装品类券补贴', subsidyType: '按金额补贴', subsidyValue: 20, store: '全部门店', shop: '服装', effectTime: '2026-08-01 至 2026-08-31', creator: 'admin', status: '启用', coupons: ['服装满500减100'] },
  { id: 5, ruleName: '珠宝节专享补贴', subsidyType: '按比例补贴', subsidyValue: 20, store: '洋湖水街-罗森', shop: '珠宝', effectTime: '2026-06-01 至 2026-06-30', creator: '王五', status: '停用', coupons: [] },
  { id: 6, ruleName: '餐饮券补贴规则', subsidyType: '按金额补贴', subsidyValue: 5, store: '全部门店', shop: '餐饮', effectTime: '2026-05-01 至 2026-05-31', creator: 'admin', status: '停用', coupons: [] },
  { id: 7, ruleName: '端午优惠券补贴', subsidyType: '按比例补贴', subsidyValue: 40, store: '洋湖水街-瑞幸咖啡', shop: '超市', effectTime: '2026-05-10 至 2026-06-10', creator: '赵六', status: '停用', coupons: ['超市满30减5元'] },
  { id: 8, ruleName: '618大促券补贴', subsidyType: '按金额补贴', subsidyValue: 15, store: '全部门店', shop: '全部店铺', effectTime: '2026-06-01 至 2026-06-20', creator: 'admin', status: '停用', coupons: ['50元满减券'] },
  { id: 9, ruleName: '数码产品券补贴', subsidyType: '按比例补贴', subsidyValue: 10, store: '洋湖水街-麦当劳', shop: '数码', effectTime: '2026-07-20 至 2026-08-20', creator: 'ces', status: '启用', coupons: ['100元满减券'] },
  { id: 10, ruleName: '生鲜品类补贴', subsidyType: '按金额补贴', subsidyValue: 8, store: '全部门店', shop: '超市', effectTime: '2026-07-25 至 2026-07-31', creator: 'admin', status: '启用', coupons: ['10元无门槛优惠券'] },
])

const filteredData = computed(() => {
  return tableData.value.filter(item => {
    if (activeTab.value !== 'all' && item.status !== activeTab.value) return false
    if (filterRuleName.value && !item.ruleName.includes(filterRuleName.value)) return false
    if (filterStore.value && !item.store.includes(filterStore.value)) return false
    if (filterCreator.value && item.creator !== filterCreator.value) return false
    return true
  })
})

const pagedData = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  return filteredData.value.slice(start, start + pageSize.value)
})

function handleSearch() { loading.value = true; setTimeout(() => { loading.value = false }, 300) }
function handleReset() {
  filterEffectTime.value = ''
  filterRuleName.value = ''
  filterStore.value = ''
  filterCreator.value = ''
  currentPage.value = 1
}
function handleExport() { ElMessage.success('正在导出数据') }

const formVisible = ref(false)
const isEdit = ref(false)
const currentRow = ref<SubsidyItem | null>(null)

const form = reactive({
  ruleName: '',
  subsidyType: '按比例补贴',
  subsidyValue: 50,
  store: '',
  shop: '',
  effectTime: [] as string[],
  coupons: [] as string[],
})

function handleCreate() {
  isEdit.value = false
  form.ruleName = ''
  form.subsidyType = '按比例补贴'
  form.subsidyValue = 50
  form.store = ''
  form.shop = ''
  form.effectTime = []
  form.coupons = []
  formVisible.value = true
}

function handleEdit(row: SubsidyItem) {
  isEdit.value = true
  currentRow.value = row
  form.ruleName = row.ruleName
  form.subsidyType = row.subsidyType
  form.subsidyValue = row.subsidyValue as number
  form.store = row.store
  form.shop = row.shop
  form.effectTime = row.effectTime.split(' 至 ')
  form.coupons = row.coupons ? [...row.coupons] : []
  formVisible.value = true
}

const detailVisible = ref(false)
function handleView(row: SubsidyItem) {
  currentRow.value = row
  detailVisible.value = true
}

function handleToggle(row: SubsidyItem) {
  const action = row.status === '启用' ? '停用' : '启用'
  ElMessageBox.confirm(`确认${action}补贴规则【${row.ruleName}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      row.status = row.status === '启用' ? '停用' : '启用'
      ElMessage.success(`${action}成功`)
    })
    .catch(() => {})
}

function handleDelete(row: SubsidyItem) {
  ElMessageBox.confirm(`确认删除补贴规则【${row.ruleName}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      tableData.value = tableData.value.filter((i) => i.id !== row.id)
      ElMessage.success('删除成功')
    })
    .catch(() => {})
}

function handleSubmit() {
  if (!form.ruleName.trim()) { ElMessage.warning('请输入规则名称'); return }
  if (!form.subsidyValue || form.subsidyValue <= 0) { ElMessage.warning('请输入有效的补贴值'); return }
  if (!form.store) { ElMessage.warning('请选择适用门店'); return }
  if (!form.shop) { ElMessage.warning('请选择适用店铺'); return }
  if (!form.effectTime || form.effectTime.length < 2) { ElMessage.warning('请选择生效时间'); return }

  const subsidyValue = form.subsidyType === '按比例补贴'
    ? `${form.subsidyValue}%`
    : `${form.subsidyValue}元`

  if (isEdit.value && currentRow.value) {
    currentRow.value.ruleName = form.ruleName
    currentRow.value.subsidyType = form.subsidyType
    currentRow.value.subsidyValue = form.subsidyValue
    currentRow.value.store = form.store
    currentRow.value.shop = form.shop
    currentRow.value.effectTime = form.effectTime.join(' 至 ')
    currentRow.value.coupons = [...form.coupons]
    ElMessage.success('编辑成功')
  } else {
    const newItem: SubsidyItem = {
      id: Date.now(),
      ruleName: form.ruleName,
      subsidyType: form.subsidyType,
      subsidyValue: form.subsidyValue,
      store: form.store,
      shop: form.shop,
      effectTime: form.effectTime.join(' 至 '),
      creator: '当前用户',
      status: '启用',
      coupons: [...form.coupons],
    }
    tableData.value.unshift(newItem)
    ElMessage.success('创建成功')
  }
  formVisible.value = false
}
</script>

<style scoped lang="scss">
.filter-bar {
  background: #fff;
  padding: 16px 20px 0;
  border-radius: 4px;
  margin-bottom: 12px;
}
.action-bar {
  background: #fff;
  padding: 12px 20px;
  display: flex;
  gap: 10px;
  border-radius: 4px 4px 0 0;
}
.table-container {
  background: #fff;
  padding: 0 20px 16px;
  border-radius: 0 0 4px 4px;
}
.pagination-container {
  background: #fff;
  padding: 16px 20px;
  margin-top: 12px;
  border-radius: 4px;
  display: flex;
  justify-content: flex-end;
}
</style>
