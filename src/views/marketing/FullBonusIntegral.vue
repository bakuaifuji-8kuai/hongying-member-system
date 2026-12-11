<template>
  <div class="page-container">
    <div class="page-header">
      <h2 class="page-title">满送多倍积分</h2>
      <p class="page-subtitle">统一管理满额送积分活动和多倍积分活动，双模式合并</p>
    </div>

    <!-- 活动类型切换（合并入口） -->
    <el-tabs v-model="topTab" class="top-tabs">
      <el-tab-pane label="满额送积分" name="full">
        <!-- 满额送积分 -->
        <div class="filter-bar">
          <el-form :inline="true" class="filter-form">
            <el-form-item label="活动时间">
              <el-date-picker v-model="fullActivityTime" type="daterange" range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期" style="width: 260px" />
            </el-form-item>
            <el-form-item label="活动名称">
              <el-input v-model="fullFilterName" placeholder="请输入活动名称" style="width: 160px" clearable />
            </el-form-item>
            <el-form-item label="活动编码">
              <el-input v-model="fullFilterCode" placeholder="请输入活动编码" style="width: 160px" clearable />
            </el-form-item>
            <el-form-item label="业态">
              <el-select v-model="fullFilterBusiness" placeholder="全部" style="width: 120px" clearable>
                <el-option label="全部" value="" /><el-option label="购百" value="购百" /><el-option label="超市" value="超市" />
              </el-select>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleFullSearch">筛选</el-button>
              <el-button @click="handleFullReset">重置</el-button>
            </el-form-item>
          </el-form>
        </div>

        <el-tabs v-model="fullTab" class="content-tabs">
          <el-tab-pane label="全部" name="all" />
          <el-tab-pane label="进行中" name="进行中" />
          <el-tab-pane label="未开始" name="未开始" />
          <el-tab-pane label="已结束" name="已结束" />
        </el-tabs>

        <div class="action-bar">
          <el-button type="primary" @click="handleFullCreate">+ 新建满额积分活动</el-button>
          <el-button type="success" @click="handleExport('full')">导出</el-button>
        </div>

        <div class="table-container">
          <el-table :data="fullFilteredData" v-loading="fullLoading" stripe>
            <el-table-column type="index" label="序号" width="60" align="center" />
            <el-table-column prop="name" label="活动名称" min-width="200" show-overflow-tooltip />
            <el-table-column prop="code" label="活动编码" width="140" />
            <el-table-column prop="threshold" label="满额金额" width="120" align="center">
              <template #default="{ row }"><span class="money">¥{{ row.threshold }}</span></template>
            </el-table-column>
            <el-table-column prop="bonusPoints" label="送积分" width="120" align="center">
              <template #default="{ row }"><span class="money">+{{ row.bonusPoints }}</span></template>
            </el-table-column>
            <el-table-column prop="businessType" label="业态" width="100" align="center">
              <template #default="{ row }"><el-tag size="small">{{ row.businessType }}</el-tag></template>
            </el-table-column>
            <el-table-column prop="store" label="活动门店" min-width="160" show-overflow-tooltip />
            <el-table-column prop="activityTime" label="活动时间" width="200" />
            <el-table-column label="状态" width="100" align="center">
              <template #default="{ row }">
                <el-tag :type="statusTagType(row.status)" size="small">{{ row.status }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="180" fixed="right">
              <template #default="{ row }">
                <el-button type="primary" link size="small" @click="handleFullView(row)">查看</el-button>
                <el-button type="warning" link size="small" @click="handleFullEdit(row)">编辑</el-button>
                <el-button v-if="row.status === '进行中'" type="danger" link size="small" @click="handleFullStop(row)">停止</el-button>
                <el-button type="info" link size="small" @click="handleFullCopy(row)">复制</el-button>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </el-tab-pane>

      <el-tab-pane label="多倍积分" name="multiple">
        <!-- 多倍积分 -->
        <div class="filter-bar">
          <el-form :inline="true" :model="multipleFilterForm">
            <el-form-item label="活动名称">
              <el-input v-model="multipleFilterForm.name" placeholder="请输入活动名称" clearable style="width: 180px" />
            </el-form-item>
            <el-form-item label="日期范围">
              <el-date-picker v-model="multipleFilterForm.dateRange" type="daterange" range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期" value-format="YYYY-MM-DD" style="width: 240px" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleMultipleSearch">筛选</el-button>
              <el-button @click="handleMultipleReset">重置</el-button>
            </el-form-item>
          </el-form>
        </div>

        <el-tabs v-model="multipleTab" class="content-tabs" @tab-change="() => {}">
          <el-tab-pane label="进行中" name="running" />
          <el-tab-pane label="未开始" name="unstart" />
          <el-tab-pane label="已结束" name="ended" />
          <el-tab-pane label="全部" name="all" />
        </el-tabs>

        <div class="action-bar">
          <el-button type="primary" @click="handleMultipleAdd">+ 新建多倍积分活动</el-button>
          <el-button type="success" @click="handleExport('multiple')">导出</el-button>
        </div>

        <div class="table-container">
          <el-table :data="multipleFilteredData" border stripe>
            <el-table-column type="index" label="序号" width="60" align="center" />
            <el-table-column prop="name" label="活动名称" min-width="200" />
            <el-table-column label="积分倍数" width="120" align="center">
              <template #default="{ row }"><span class="multiple-tag">{{ row.multiple }}倍</span></template>
            </el-table-column>
            <el-table-column prop="stores" label="适用门店" min-width="180" show-overflow-tooltip />
            <el-table-column prop="categories" label="适用品类" min-width="180" show-overflow-tooltip />
            <el-table-column prop="activityTime" label="活动时间" width="220" />
            <el-table-column label="状态" width="100" align="center">
              <template #default="{ row }">
                <el-tag :type="statusTagType(row.status)" size="small">{{ row.status }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="200" align="center" fixed="right">
              <template #default="{ row }">
                <el-button type="primary" link size="small" @click="handleMultipleView(row)">查看</el-button>
                <el-button type="warning" link size="small" @click="handleMultipleEdit(row)">编辑</el-button>
                <el-button v-if="row.status === '进行中'" type="danger" link size="small" @click="handleMultipleStop(row)">终止</el-button>
                <el-button v-else-if="row.status === '未开始'" type="success" link size="small" @click="handleMultipleStart(row)">启用</el-button>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </el-tab-pane>
    </el-tabs>

    <!-- 满额积分详情弹窗 -->
    <el-dialog v-model="fullDetailVisible" title="满额积分活动详情" width="640px">
      <el-descriptions :column="2" border v-if="currentFull">
        <el-descriptions-item label="活动名称" :span="2">{{ currentFull.name }}</el-descriptions-item>
        <el-descriptions-item label="活动编码">{{ currentFull.code }}</el-descriptions-item>
        <el-descriptions-item label="业态">{{ currentFull.businessType }}</el-descriptions-item>
        <el-descriptions-item label="满额金额">¥{{ currentFull.threshold }}</el-descriptions-item>
        <el-descriptions-item label="赠送积分">{{ currentFull.bonusPoints }}</el-descriptions-item>
        <el-descriptions-item label="活动门店" :span="2">{{ currentFull.store }}</el-descriptions-item>
        <el-descriptions-item label="活动时间" :span="2">{{ currentFull.activityTime }}</el-descriptions-item>
        <el-descriptions-item label="创建人">{{ currentFull.creator }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="statusTagType(currentFull.status)" size="small">{{ currentFull.status }}</el-tag>
        </el-descriptions-item>
      </el-descriptions>
      <template #footer><el-button @click="fullDetailVisible = false">关闭</el-button></template>
    </el-dialog>

    <!-- 多倍积分详情弹窗 -->
    <el-dialog v-model="multipleDetailVisible" title="多倍积分活动详情" width="640px">
      <el-descriptions :column="2" border v-if="currentMultiple">
        <el-descriptions-item label="活动名称" :span="2">{{ currentMultiple.name }}</el-descriptions-item>
        <el-descriptions-item label="积分倍数">{{ currentMultiple.multiple }}倍</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="statusTagType(currentMultiple.status)" size="small">{{ currentMultiple.status }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="适用门店" :span="2">{{ currentMultiple.stores }}</el-descriptions-item>
        <el-descriptions-item label="适用品类" :span="2">{{ currentMultiple.categories }}</el-descriptions-item>
        <el-descriptions-item label="活动时间" :span="2">{{ currentMultiple.activityTime }}</el-descriptions-item>
      </el-descriptions>
      <template #footer><el-button @click="multipleDetailVisible = false">关闭</el-button></template>
    </el-dialog>

    <!-- 多倍积分 新建/编辑弹窗 -->
    <el-dialog v-model="multipleFormVisible" :title="multipleIsEdit ? '编辑多倍积分活动' : '新建多倍积分活动'" width="680px">
      <el-form :model="multipleForm" label-width="120px">
        <el-form-item label="活动名称" required>
          <el-input v-model="multipleForm.name" placeholder="请输入活动名称" maxlength="50" show-word-limit />
        </el-form-item>
        <el-form-item label="积分倍数" required>
          <el-input-number v-model="multipleForm.multiple" :min="1" :max="10" :controls="false" />
          <span style="margin-left: 12px">倍</span>
        </el-form-item>
        <el-form-item label="适用门店" required>
          <el-select v-model="multipleForm.stores" placeholder="请选择适用门店" multiple collapse-tags style="width: 100%">
            <el-option label="全部门店" value="全部门店" />
            <el-option label="洋湖水街" value="洋湖水街" />
            <el-option label="天心阁古玩城" value="天心阁古玩城" />
            <el-option label="洋湖水街-瑞幸咖啡" value="洋湖水街-瑞幸咖啡" />
            <el-option label="洋湖水街-麦当劳" value="洋湖水街-麦当劳" />
            <el-option label="天心阁古玩城-茶颜悦色" value="天心阁古玩城-茶颜悦色" />
          </el-select>
        </el-form-item>
        <el-form-item label="适用品类">
          <el-select v-model="multipleForm.categories" placeholder="请选择适用品类" multiple collapse-tags style="width: 100%">
            <el-option label="全品类" value="全品类" />
            <el-option label="美妆护肤" value="美妆护肤" />
            <el-option label="服装服饰" value="服装服饰" />
            <el-option label="食品饮料" value="食品饮料" />
            <el-option label="童装童鞋" value="童装童鞋" />
            <el-option label="珠宝饰品" value="珠宝饰品" />
          </el-select>
        </el-form-item>
        <el-form-item label="活动时间" required>
          <el-date-picker v-model="multipleForm.activeTime" type="daterange" range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期" value-format="YYYY-MM-DD" style="width: 100%" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="multipleFormVisible = false">取消</el-button>
        <el-button type="primary" @click="handleMultipleSave">保存</el-button>
      </template>
    </el-dialog>

    <!-- 满额积分 新建/编辑弹窗 -->
    <el-dialog v-model="fullFormVisible" :title="fullIsEdit ? '编辑满额积分活动' : '新建满额积分活动'" width="680px">
      <el-form :model="fullForm" label-width="120px">
        <el-form-item label="活动名称" required>
          <el-input v-model="fullForm.name" placeholder="请输入活动名称" maxlength="50" show-word-limit />
        </el-form-item>
        <el-form-item label="活动编码">
          <el-input v-model="fullForm.code" placeholder="系统自动生成" disabled />
        </el-form-item>
        <el-form-item label="商业体" required>
          <el-select v-model="fullForm.business" placeholder="请选择商业体" style="width: 100%">
            <el-option label="洋湖水街" value="洋湖水街" />
            <el-option label="天心阁古玩城" value="天心阁古玩城" />
          </el-select>
        </el-form-item>
        <el-form-item label="业态" required>
          <el-select v-model="fullForm.businessType" placeholder="请选择业态" style="width: 100%">
            <el-option label="购百" value="购百" />
            <el-option label="超市" value="超市" />
          </el-select>
        </el-form-item>
        <el-form-item label="活动门店" required>
          <el-select v-model="fullForm.store" placeholder="请选择活动门店" style="width: 100%">
            <el-option label="全部门店" value="全部门店" />
            <template v-if="fullForm.business === '洋湖水街'">
              <el-option label="洋湖水街-瑞幸咖啡" value="洋湖水街-瑞幸咖啡" />
              <el-option label="洋湖水街-麦当劳" value="洋湖水街-麦当劳" />
              <el-option label="洋湖水街-罗森" value="洋湖水街-罗森" />
            </template>
            <template v-else-if="fullForm.business === '天心阁古玩城'">
              <el-option label="天心阁古玩城-茶颜悦色" value="天心阁古玩城-茶颜悦色" />
              <el-option label="天心阁古玩城-永和大王" value="天心阁古玩城-永和大王" />
            </template>
          </el-select>
        </el-form-item>
        <el-form-item label="满额金额" required>
          <el-input-number v-model="fullForm.threshold" :min="1" :controls="false" />
          <span style="margin-left: 12px">元</span>
        </el-form-item>
        <el-form-item label="赠送积分" required>
          <el-input-number v-model="fullForm.bonusPoints" :min="1" :controls="false" />
          <span style="margin-left: 12px">积分</span>
        </el-form-item>
        <el-form-item label="活动时间" required>
          <el-date-picker v-model="fullForm.activeTime" type="daterange" range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期" value-format="YYYY-MM-DD" style="width: 100%" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="fullFormVisible = false">取消</el-button>
        <el-button type="primary" @click="handleFullSave">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

// ============ 顶级 tab：活动类型切换 ============
const topTab = ref<'full' | 'multiple'>('full')

function statusTagType(status: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' {
  const map: Record<string, 'primary' | 'success' | 'info' | 'warning' | 'danger'> = { '进行中': 'success', '未开始': 'warning', '已结束': 'info', '待发布': 'info', '已驳回': 'danger', '待审核': 'warning', '待生效': 'primary', '待提交': 'info' }
  return map[status] || 'info'
}

// ============ 满额积分 ============
const fullLoading = ref(false)
const fullActivityTime = ref('')
const fullFilterName = ref('')
const fullFilterCode = ref('')
const fullFilterBusiness = ref('')
const fullTab = ref('all')

interface FullPointItem {
  id: number; name: string; code: string; threshold: number; bonusPoints: number
  businessType: string; store: string; creator: string; activityTime: string; status: string
}

const fullData = ref<FullPointItem[]>([
  { id: 1, name: '满100送50积分活动', code: 'MF202607001', threshold: 100, bonusPoints: 50, businessType: '购百', store: '全部门店', creator: 'admin', activityTime: '2026-07-01 ~ 2026-07-31', status: '进行中' },
  { id: 2, name: '超市满200送100积分', code: 'MF202607002', threshold: 200, bonusPoints: 100, businessType: '超市', store: '洋湖水街', creator: '张三', activityTime: '2026-06-15 ~ 2026-08-15', status: '进行中' },
  { id: 3, name: '服装满500送300积分', code: 'MF202607003', threshold: 500, bonusPoints: 300, businessType: '购百', store: '洋湖水街', creator: '李四', activityTime: '2026-08-10 ~ 2026-09-10', status: '未开始' },
  { id: 4, name: '珠宝满1000送800积分', code: 'MF202607004', threshold: 1000, bonusPoints: 800, businessType: '购百', store: '全部门店', creator: 'admin', activityTime: '2026-08-01 ~ 2026-08-31', status: '进行中' },
  { id: 5, name: '店庆满1000送1000积分', code: 'MF202604001', threshold: 1000, bonusPoints: 1000, businessType: '购百', store: '全部门店', creator: 'admin', activityTime: '2026-04-01 ~ 2026-04-30', status: '已结束' },
  { id: 6, name: '生鲜满88送30积分', code: 'MF202607006', threshold: 88, bonusPoints: 30, businessType: '超市', store: '天心阁古玩城', creator: 'admin', activityTime: '2026-07-25 ~ 2026-08-25', status: '进行中' },
])

const fullFilteredData = computed(() => fullData.value.filter(r =>
  (fullTab.value === 'all' || r.status === fullTab.value) &&
  (!fullFilterName.value || r.name.includes(fullFilterName.value)) &&
  (!fullFilterCode.value || r.code.includes(fullFilterCode.value)) &&
  (!fullFilterBusiness.value || r.businessType === fullFilterBusiness.value)
))

const fullDetailVisible = ref(false)
const currentFull = ref<FullPointItem | null>(null)

const fullFormVisible = ref(false)
const fullIsEdit = ref(false)
const fullForm = reactive({
  name: '', code: '', business: '', businessType: '', store: '', threshold: 100, bonusPoints: 50, activeTime: [] as string[]
})

function handleFullSearch() { fullLoading.value = true; setTimeout(() => fullLoading.value = false, 300) }
function handleFullReset() { fullFilterName.value = ''; fullFilterCode.value = ''; fullFilterBusiness.value = ''; fullActivityTime.value = '' }
function handleFullCreate() {
  fullIsEdit.value = false
  Object.assign(fullForm, { name: '', code: `MF${Date.now()}`, business: '', businessType: '', store: '', threshold: 100, bonusPoints: 50, activeTime: [] })
  fullFormVisible.value = true
}
function handleFullView(row: FullPointItem) { currentFull.value = row; fullDetailVisible.value = true }
function handleFullEdit(row: FullPointItem) {
  fullIsEdit.value = true
  currentFull.value = row
  const [s, e] = row.activityTime.split(' ~ ')
  Object.assign(fullForm, {
    name: row.name, code: row.code,
    business: row.store.includes('天心阁古玩城') ? '天心阁古玩城' : '洋湖水街',
    businessType: row.businessType, store: row.store,
    threshold: row.threshold, bonusPoints: row.bonusPoints,
    activeTime: [s, e]
  })
  fullFormVisible.value = true
}
function handleFullSave() {
  if (!fullForm.name || !fullForm.business || !fullForm.businessType || !fullForm.store || !fullForm.activeTime.length) {
    ElMessage.warning('请填写必填项'); return
  }
  const activityTime = `${fullForm.activeTime[0]} ~ ${fullForm.activeTime[1]}`
  if (fullIsEdit.value && currentFull.value) {
    const idx = fullData.value.findIndex(i => i.id === currentFull.value!.id)
    if (idx !== -1) Object.assign(fullData.value[idx], {
      name: fullForm.name, businessType: fullForm.businessType, store: fullForm.store,
      threshold: fullForm.threshold, bonusPoints: fullForm.bonusPoints, activityTime
    })
    ElMessage.success('修改成功')
  } else {
    fullData.value.unshift({
      id: Date.now(), name: fullForm.name, code: `MF${Date.now()}`,
      threshold: fullForm.threshold, bonusPoints: fullForm.bonusPoints,
      businessType: fullForm.businessType, store: fullForm.store,
      creator: 'admin', activityTime, status: '未开始'
    })
    ElMessage.success('创建成功')
  }
  fullFormVisible.value = false
}
function handleFullStop(row: FullPointItem) {
  ElMessageBox.confirm(`确认停止活动【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => { row.status = '已结束'; ElMessage.success('已停止') }).catch(() => {})
}
function handleFullCopy(row: FullPointItem) {
  fullData.value.unshift({ ...row, id: Date.now(), name: `${row.name}_副本`, code: `MF${Date.now()}`, status: '未开始' })
  ElMessage.success('已复制')
}

// ============ 多倍积分 ============
const multipleFilterForm = reactive({ name: '', dateRange: [] as string[] })
const multipleTab = ref('running')

interface MultipleIntegralItem {
  id: number; name: string; multiple: number; stores: string[]; categories: string[]
  activityTime: string; status: string; tab: string
}

const multipleData = ref<MultipleIntegralItem[]>([
  { id: 1, name: '美妆双倍积分活动', multiple: 2, stores: ['洋湖水街'], categories: ['美妆护肤'], activityTime: '2026-07-01 ~ 2026-07-31', status: '进行中', tab: 'running' },
  { id: 2, name: '童装三倍积分', multiple: 3, stores: ['洋湖水街'], categories: ['童装童鞋'], activityTime: '2026-07-15 ~ 2026-08-15', status: '进行中', tab: 'running' },
  { id: 3, name: '会员日5倍积分', multiple: 5, stores: ['全部门店'], categories: ['全品类'], activityTime: '2026-07-01 ~ 2026-12-31', status: '进行中', tab: 'running' },
  { id: 4, name: '七夕情人节双倍积分', multiple: 2, stores: ['全部门店'], categories: ['服装服饰','珠宝饰品'], activityTime: '2026-08-01 ~ 2026-08-07', status: '未开始', tab: 'unstart' },
  { id: 5, name: '中秋节三倍积分', multiple: 3, stores: ['全部门店'], categories: ['食品饮料'], activityTime: '2026-09-10 ~ 2026-09-17', status: '未开始', tab: 'unstart' },
  { id: 6, name: '春节3倍积分', multiple: 3, stores: ['全部门店'], categories: ['全品类'], activityTime: '2026-02-05 ~ 2026-02-15', status: '已结束', tab: 'ended' },
])

const multipleFilteredData = computed(() => {
  let list = multipleData.value
  if (multipleTab.value !== 'all') list = list.filter(i => i.tab === multipleTab.value)
  if (multipleFilterForm.name) list = list.filter(i => i.name.includes(multipleFilterForm.name))
  return list
})

const multipleDetailVisible = ref(false)
const currentMultiple = ref<MultipleIntegralItem | null>(null)
const multipleFormVisible = ref(false)
const multipleIsEdit = ref(false)
const multipleForm = reactive({
  name: '', multiple: 2, stores: [] as string[], categories: [] as string[], activeTime: [] as string[]
})

function handleMultipleSearch() { ElMessage.success('筛选成功') }
function handleMultipleReset() { multipleFilterForm.name = ''; multipleFilterForm.dateRange = [] }
function handleMultipleAdd() {
  multipleIsEdit.value = false
  Object.assign(multipleForm, { name: '', multiple: 2, stores: [], categories: [], activeTime: [] })
  multipleFormVisible.value = true
}
function handleMultipleView(row: MultipleIntegralItem) { currentMultiple.value = row; multipleDetailVisible.value = true }
function handleMultipleEdit(row: MultipleIntegralItem) {
  multipleIsEdit.value = true; currentMultiple.value = row
  Object.assign(multipleForm, {
    name: row.name, multiple: row.multiple, stores: [...row.stores], categories: [...row.categories],
    activeTime: row.activityTime.split(' ~ ')
  })
  multipleFormVisible.value = true
}
function handleMultipleStop(row: MultipleIntegralItem) {
  ElMessageBox.confirm(`确认终止活动【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => { row.status = '已结束'; row.tab = 'ended'; ElMessage.success('活动已终止') }).catch(() => {})
}
function handleMultipleStart(row: MultipleIntegralItem) {
  ElMessageBox.confirm(`确认启用活动【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => { row.status = '进行中'; row.tab = 'running'; ElMessage.success('活动已启用') }).catch(() => {})
}
function handleMultipleSave() {
  if (!multipleForm.name || !multipleForm.stores.length || !multipleForm.activeTime.length) {
    ElMessage.warning('请填写必填项'); return
  }
  const stores = multipleForm.stores.join('、')
  const categories = multipleForm.categories.length ? multipleForm.categories.join('、') : '全品类'
  const activityTime = `${multipleForm.activeTime[0]} ~ ${multipleForm.activeTime[1]}`
  if (multipleIsEdit.value && currentMultiple.value) {
    const idx = multipleData.value.findIndex(i => i.id === currentMultiple.value!.id)
    if (idx !== -1) Object.assign(multipleData.value[idx], { name: multipleForm.name, multiple: multipleForm.multiple, stores: multipleForm.stores, categories: multipleForm.categories, activityTime })
    ElMessage.success('修改成功')
  } else {
    multipleData.value.unshift({
      id: Date.now(), name: multipleForm.name, multiple: multipleForm.multiple,
      stores: multipleForm.stores, categories: multipleForm.categories,
      activityTime, status: '未开始', tab: 'unstart'
    })
    ElMessage.success('创建成功')
  }
  multipleFormVisible.value = false
}

function handleExport(type: string) { ElMessage.success(`正在导出${type === 'full' ? '满额积分' : '多倍积分'}数据`) }
</script>

<style scoped>
.page-container { padding: 20px; background: #f5f7fa; min-height: 100%; }
.page-header { margin-bottom: 16px; }
.page-title { font-size: 20px; font-weight: 600; color: #303133; margin: 0 0 4px; }
.page-subtitle { font-size: 13px; color: #909399; margin: 0; }

.top-tabs {
  background: #fff; padding: 0 20px 20px; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.05);
}
.filter-bar { background: #fafbfc; padding: 16px 16px 4px; border-radius: 8px; margin: 12px 0; border: 1px solid #eef0f3; }
.content-tabs { background: transparent; padding: 0; :deep(.el-tabs__header) { margin-bottom: 0; } }
.action-bar { display: flex; gap: 10px; padding: 12px 0; }
.table-container { padding: 0; }

.money { color: #f59e0b; font-weight: 600; }
.multiple-tag { display: inline-block; padding: 2px 10px; border-radius: 12px; background: linear-gradient(135deg, #6366f1, #8b5cf6); color: #fff; font-weight: 600; font-size: 13px; }
</style>
