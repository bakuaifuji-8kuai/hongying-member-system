<template>
  <div class="page-container">
    <div class="page-header">
      <h2 class="page-title">停车优惠规则</h2>
      <p class="page-subtitle">管理各商业体停车场的会员优惠规则，支持多类型、多等级、多时段组合</p>
    </div>

    <!-- 统计概览 -->
    <div class="stats-row">
      <div class="stat-card stat-primary"><div class="stat-label">优惠规则总数</div><div class="stat-value">{{ stats.total }}</div></div>
      <div class="stat-card stat-success"><div class="stat-label">启用中</div><div class="stat-value">{{ stats.active }}</div></div>
      <div class="stat-card stat-info"><div class="stat-label">本月使用次数</div><div class="stat-value">{{ stats.usedCount.toLocaleString() }}</div></div>
      <div class="stat-card stat-warning"><div class="stat-label">本月减免金额</div><div class="stat-value">¥{{ stats.saveAmount.toLocaleString() }}</div></div>
      <div class="stat-card stat-danger"><div class="stat-label">即将到期</div><div class="stat-value">{{ stats.expiring }}</div></div>
    </div>

    <div class="main-card">
      <div class="filter-bar">
        <el-form :inline="true" :model="filterForm">
          <el-form-item label="商业体">
            <el-select v-model="filterForm.commercial" placeholder="全部" clearable style="width: 140px">
              <el-option label="洋湖水街" value="洋湖水街" />
              <el-option label="天心阁古玩城" value="天心阁古玩城" />
            </el-select>
          </el-form-item>
          <el-form-item label="停车场">
            <el-select v-model="filterForm.parkingName" placeholder="全部" clearable style="width: 200px">
              <el-option v-for="p in parkingOptions" :key="p" :label="p" :value="p" />
            </el-select>
          </el-form-item>
          <el-form-item label="优惠类型">
            <el-select v-model="filterForm.ruleType" placeholder="全部" clearable style="width: 130px">
              <el-option label="全部" value="" />
              <el-option label="时长减免" value="时长减免" />
              <el-option label="全天免费" value="全天免费" />
              <el-option label="消费满减" value="消费满减" />
              <el-option label="积分抵扣" value="积分抵扣" />
              <el-option label="券抵扣" value="券抵扣" />
              <el-option label="时段优惠" value="时段优惠" />
              <el-option label="生日特权" value="生日特权" />
              <el-option label="新会员" value="新会员" />
            </el-select>
          </el-form-item>
          <el-form-item label="规则名称">
            <el-input v-model="filterForm.ruleName" placeholder="规则名称" clearable style="width: 180px" />
          </el-form-item>
          <el-form-item label="状态">
            <el-select v-model="filterForm.status" placeholder="全部" clearable style="width: 120px">
              <el-option label="全部" value="" />
              <el-option label="已启用" value="已启用" />
              <el-option label="已停用" value="已停用" />
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" :icon="Search" @click="handleSearch">筛选</el-button>
            <el-button @click="handleReset">重置</el-button>
          </el-form-item>
        </el-form>
      </div>

      <div class="action-bar">
        <el-button type="primary" :icon="Plus" @click="handleAdd">新建优惠规则</el-button>
        <el-button :icon="Download">导出</el-button>
        <el-button :icon="Setting" plain>批量调整</el-button>
      </div>

      <el-table :data="filteredData" border stripe style="width: 100%">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="ruleName" label="优惠规则名称" min-width="180">
          <template #default="{ row }">
            <div class="rule-name">{{ row.ruleName }}</div>
            <div class="rule-sub">{{ row.commercial }} · {{ row.parkingName }}</div>
          </template>
        </el-table-column>
        <el-table-column label="优惠类型" width="120" align="center">
          <template #default="{ row }">
            <el-tag :type="ruleTypeColor(row.ruleType)" size="small">{{ row.ruleType }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="优惠内容" min-width="180">
          <template #default="{ row }">
            <span v-if="row.ruleType === '时长减免'" class="discount-highlight">{{ row.discountHours }}小时免费</span>
            <span v-else-if="row.ruleType === '全天免费'" class="discount-highlight">全天免费</span>
            <span v-else-if="row.ruleType === '消费满减'">满{{ row.minAmount || 0 }}减{{ row.discountAmount }}元</span>
            <span v-else-if="row.ruleType === '积分抵扣'">{{ row.pointsPerYuan || 100 }}积分抵1元</span>
            <span v-else-if="row.ruleType === '券抵扣'">停车券抵扣</span>
            <span v-else-if="row.ruleType === '时段优惠'">{{ row.timeRange || '指定时段' }}</span>
            <span v-else-if="row.ruleType === '生日特权'">生日当天免费</span>
            <span v-else>{{ row.discountAmount }}元优惠</span>
          </template>
        </el-table-column>
        <el-table-column prop="memberLevel" label="适用等级" width="130" align="center">
          <template #default="{ row }">
            <el-tag size="small" effect="plain">{{ row.memberLevel }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="有效期" width="220">
          <template #default="{ row }">
            <div>{{ row.startDate }} ~ {{ row.endDate }}</div>
            <el-tag v-if="isExpiringSoon(row)" type="warning" size="small">即将到期</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="本月使用" width="110" align="center">
          <template #default="{ row }">
            <span class="usage-count">{{ row.monthUsed }}</span>
            <span class="usage-trend" v-if="row.usageTrend > 0">↑{{ row.usageTrend }}%</span>
          </template>
        </el-table-column>
        <el-table-column label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-switch
              v-model="row.status"
              active-value="已启用"
              inactive-value="已停用"
              @change="handleToggle(row)"
            />
          </template>
        </el-table-column>
        <el-table-column label="操作" width="140" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
            <el-button type="warning" link size="small" @click="handleEdit(row)">编辑</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :page-sizes="[10, 20, 50]"
          :total="filteredData.length"
          layout="total, sizes, prev, pager, next, jumper"
        />
      </div>
    </div>

    <!-- 详情弹窗 -->
    <el-dialog v-model="detailVisible" title="优惠规则详情" width="680px">
      <template v-if="currentItem">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="优惠规则名称" :span="2">{{ currentItem.ruleName }}</el-descriptions-item>
          <el-descriptions-item label="商业体">{{ currentItem.commercial }}</el-descriptions-item>
          <el-descriptions-item label="停车场">{{ currentItem.parkingName }}</el-descriptions-item>
          <el-descriptions-item label="优惠类型">{{ currentItem.ruleType }}</el-descriptions-item>
          <el-descriptions-item label="适用等级">{{ currentItem.memberLevel }}</el-descriptions-item>
          <el-descriptions-item label="优惠时长" v-if="currentItem.ruleType === '时长减免'">{{ currentItem.discountHours }} 小时</el-descriptions-item>
          <el-descriptions-item label="减免金额">{{ currentItem.discountAmount }} 元</el-descriptions-item>
          <el-descriptions-item label="有效期" :span="2">{{ currentItem.startDate }} ~ {{ currentItem.endDate }}</el-descriptions-item>
          <el-descriptions-item label="使用说明" :span="2">{{ currentItem.remark || '-' }}</el-descriptions-item>
        </el-descriptions>
        <el-divider content-position="left">使用统计</el-divider>
        <el-row :gutter="16">
          <el-col :span="6"><el-statistic title="累计使用" :value="currentItem.totalUsed" /></el-col>
          <el-col :span="6"><el-statistic title="本月使用" :value="currentItem.monthUsed" /></el-col>
          <el-col :span="6"><el-statistic title="累计减免" :value="currentItem.totalSave" prefix="¥" /></el-col>
          <el-col :span="6"><el-statistic title="本月减免" :value="currentItem.monthSave" prefix="¥" /></el-col>
        </el-row>
      </template>
      <template #footer><el-button @click="detailVisible = false">关闭</el-button></template>
    </el-dialog>

    <!-- 新建/编辑弹窗 -->
    <el-dialog v-model="formVisible" :title="isEditing ? '编辑优惠规则' : '新建优惠规则'" width="720px" destroy-on-close>
      <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
        <el-form-item label="优惠规则名称" prop="ruleName">
          <el-input v-model="form.ruleName" placeholder="如：金卡会员2小时免费" />
        </el-form-item>
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="商业体" prop="commercial">
              <el-select v-model="form.commercial" placeholder="请选择" style="width: 100%" @change="handleCommercialChange">
                <el-option label="洋湖水街" value="洋湖水街" />
                <el-option label="天心阁古玩城" value="天心阁古玩城" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="停车场" prop="parkingName">
              <el-select v-model="form.parkingName" placeholder="请先选商业体" style="width: 100%">
                <el-option v-for="p in formParkingOptions" :key="p" :label="p" :value="p" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="优惠类型" prop="ruleType">
              <el-select v-model="form.ruleType" placeholder="请选择" style="width: 100%">
                <el-option v-for="t in ruleTypes" :key="t" :label="t" :value="t" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="适用会员等级" prop="memberLevel">
              <el-select v-model="form.memberLevel" placeholder="请选择" style="width: 100%">
                <el-option label="全部会员" value="全部会员" />
                <el-option label="新会员" value="新会员" />
                <el-option label="普通会员" value="普通会员" />
                <el-option label="银卡及以上" value="银卡及以上" />
                <el-option label="金卡及以上" value="金卡及以上" />
                <el-option label="钻石会员" value="钻石会员" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="16">
          <el-col v-if="form.ruleType === '时长减免'" :span="12">
            <el-form-item label="免费时长(小时)" prop="discountHours">
              <el-input-number v-model="form.discountHours" :min="0.5" :step="0.5" :controls="false" style="width: 100%" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="优惠金额(元)" prop="discountAmount">
              <el-input-number v-model="form.discountAmount" :min="0" :max="500" :controls="false" style="width: 100%" />
            </el-form-item>
          </el-col>
          <el-col v-if="form.ruleType === '消费满减'" :span="12">
            <el-form-item label="消费门槛(元)" prop="minAmount">
              <el-input-number v-model="form.minAmount" :min="0" :controls="false" style="width: 100%" />
            </el-form-item>
          </el-col>
          <el-col v-if="form.ruleType === '积分抵扣'" :span="12">
            <el-form-item label="积分/元" prop="pointsPerYuan">
              <el-input-number v-model="form.pointsPerYuan" :min="1" :controls="false" style="width: 100%" />
            </el-form-item>
          </el-col>
          <el-col v-if="form.ruleType === '时段优惠'" :span="12">
            <el-form-item label="时段范围" prop="timeRange">
              <el-select v-model="form.timeRange" placeholder="请选择" style="width: 100%">
                <el-option label="工作日 9:00-18:00" value="工作日 9:00-18:00" />
                <el-option label="每日 18:00-22:00" value="每日 18:00-22:00" />
                <el-option label="周末全天" value="周末全天" />
                <el-option label="节假日" value="节假日" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="有效期" prop="dateRange">
          <el-date-picker
            v-model="form.dateRange"
            type="daterange"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            value-format="YYYY-MM-DD"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item label="每日上限(次)" prop="dailyLimit">
          <el-input-number v-model="form.dailyLimit" :min="0" :max="9999" :controls="false" style="width: 140px" />
          <span class="unit" style="margin-left: 8px; color: #909399; font-size: 12px">单会员每日可享受次数，0=不限</span>
        </el-form-item>
        <el-form-item label="使用说明">
          <el-input v-model="form.remark" type="textarea" :rows="2" placeholder="帮助运营和会员理解规则" maxlength="200" show-word-limit />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="formVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import { Search, Plus, Download, Setting } from '@element-plus/icons-vue'

const ruleTypes = ['时长减免', '全天免费', '消费满减', '积分抵扣', '券抵扣', '时段优惠', '生日特权', '新会员']

const parkingByCommercial: Record<string, string[]> = {
  '洋湖水街': ['洋湖水街A区地下停车场', '洋湖水街B区地下停车场', '洋湖水街屋顶停车场'],
  '天心阁古玩城': ['天心阁古玩城主停车场', '天心阁古玩城东侧停车场', '天心阁古玩城地面临时车位'],
}

const parkingOptions = computed(() => Object.values(parkingByCommercial).flat())

interface ParkingDiscountItem {
  id: string; commercial: string; parkingName: string; ruleName: string; status: string
  ruleType: string; discountAmount: number; discountHours?: number; minAmount?: number
  pointsPerYuan?: number; timeRange?: string; memberLevel: string
  startDate: string; endDate: string; remark: string; dailyLimit: number
  monthUsed: number; totalUsed: number; monthSave: number; totalSave: number; usageTrend: number
}

const tableData = ref<ParkingDiscountItem[]>([
  { id: 'pd-001', commercial: '洋湖水街', parkingName: '洋湖水街A区地下停车场', ruleName: '银卡会员1小时免费', status: '已启用', ruleType: '时长减免', discountAmount: 0, discountHours: 1, memberLevel: '银卡及以上', startDate: '2026-01-01', endDate: '2026-12-31', remark: '银卡及以上会员每日1小时免费', dailyLimit: 1, monthUsed: 1280, totalUsed: 8560, monthSave: 12800, totalSave: 85600, usageTrend: 8 },
  { id: 'pd-002', commercial: '洋湖水街', parkingName: '洋湖水街A区地下停车场', ruleName: '金卡会员2小时免费', status: '已启用', ruleType: '时长减免', discountAmount: 0, discountHours: 2, memberLevel: '金卡及以上', startDate: '2026-01-01', endDate: '2026-12-31', remark: '金卡及以上会员每日2小时免费', dailyLimit: 1, monthUsed: 860, totalUsed: 5200, monthSave: 17200, totalSave: 104000, usageTrend: 12 },
  { id: 'pd-003', commercial: '洋湖水街', parkingName: '洋湖水街B区地下停车场', ruleName: '钻石会员全天免费', status: '已启用', ruleType: '全天免费', discountAmount: 50, memberLevel: '钻石会员', startDate: '2026-01-01', endDate: '2026-12-31', remark: '钻石会员全天免费停车', dailyLimit: 0, monthUsed: 280, totalUsed: 1860, monthSave: 14000, totalSave: 93000, usageTrend: 15 },
  { id: 'pd-004', commercial: '天心阁古玩城', parkingName: '天心阁古玩城主停车场', ruleName: '消费满200减1小时', status: '已启用', ruleType: '消费满减', discountAmount: 10, minAmount: 200, memberLevel: '全部会员', startDate: '2026-06-01', endDate: '2026-12-31', remark: '当日消费满200元减1小时', dailyLimit: 2, monthUsed: 620, totalUsed: 3100, monthSave: 6200, totalSave: 31000, usageTrend: -5 },
  { id: 'pd-005', commercial: '天心阁古玩城', parkingName: '天心阁古玩城东侧停车场', ruleName: '积分抵扣停车费', status: '已停用', ruleType: '积分抵扣', discountAmount: 0, pointsPerYuan: 100, memberLevel: '全部会员', startDate: '2026-03-01', endDate: '2026-09-30', remark: '100积分抵1元', dailyLimit: 0, monthUsed: 0, totalUsed: 450, monthSave: 0, totalSave: 2250, usageTrend: 0 },
  { id: 'pd-006', commercial: '洋湖水街', parkingName: '洋湖水街A区地下停车场', ruleName: '新会员首单免费', status: '已启用', ruleType: '新会员', discountAmount: 30, memberLevel: '新会员', startDate: '2026-05-01', endDate: '2026-12-31', remark: '注册7天内新会员首单免费', dailyLimit: 1, monthUsed: 420, totalUsed: 2100, monthSave: 6300, totalSave: 31500, usageTrend: 22 },
  { id: 'pd-007', commercial: '天心阁古玩城', parkingName: '天心阁古玩城主停车场', ruleName: '生日当天免费', status: '已启用', ruleType: '生日特权', discountAmount: 50, memberLevel: '全部会员', startDate: '2026-01-01', endDate: '2026-12-31', remark: '生日当天免费停车一次', dailyLimit: 1, monthUsed: 95, totalUsed: 680, monthSave: 4750, totalSave: 34000, usageTrend: 3 },
  { id: 'pd-008', commercial: '天心阁古玩城', parkingName: '天心阁古玩城地面临时车位', ruleName: '晚间半价优惠', status: '已停用', ruleType: '时段优惠', discountAmount: 10, timeRange: '每日 18:00-22:00', memberLevel: '全部会员', startDate: '2026-01-01', endDate: '2026-08-31', remark: '晚间18:00后半价', dailyLimit: 0, monthUsed: 0, totalUsed: 1200, monthSave: 0, totalSave: 12000, usageTrend: 0 },
  { id: 'pd-009', commercial: '洋湖水街', parkingName: '洋湖水街B区地下停车场', ruleName: '金卡及以上停车券抵扣', status: '已启用', ruleType: '券抵扣', discountAmount: 20, memberLevel: '金卡及以上', startDate: '2026-07-01', endDate: '2026-12-31', remark: '每月赠送2张停车券', dailyLimit: 2, monthUsed: 520, totalUsed: 1560, monthSave: 10400, totalSave: 31200, usageTrend: 18 },
])

const filterForm = reactive({ commercial: '', parkingName: '', ruleType: '', ruleName: '', status: '' })
const currentPage = ref(1)
const pageSize = ref(10)

const filteredData = computed(() => tableData.value.filter(r =>
  (!filterForm.commercial || r.commercial === filterForm.commercial) &&
  (!filterForm.parkingName || r.parkingName === filterForm.parkingName) &&
  (!filterForm.ruleType || r.ruleType === filterForm.ruleType) &&
  (!filterForm.ruleName || r.ruleName.includes(filterForm.ruleName)) &&
  (!filterForm.status || r.status === filterForm.status)
))

const stats = computed(() => ({
  total: tableData.value.length,
  active: tableData.value.filter(r => r.status === '已启用').length,
  usedCount: tableData.value.reduce((s, r) => s + r.monthUsed, 0),
  saveAmount: tableData.value.reduce((s, r) => s + r.monthSave, 0),
  expiring: tableData.value.filter(r => {
    const end = new Date(r.endDate); const diff = (end.getTime() - Date.now()) / (86400000)
    return diff > 0 && diff < 30 && r.status === '已启用'
  }).length,
}))

function ruleTypeColor(t: string): 'primary'|'success'|'warning'|'danger'|'info' {
  return ({ '时长减免': 'primary', '全天免费': 'success', '消费满减': 'warning', '积分抵扣': 'info', '券抵扣': 'success', '时段优惠': 'warning', '生日特权': 'danger', '新会员': 'primary' } as any)[t] || 'info'
}
function isExpiringSoon(r: ParkingDiscountItem) {
  const end = new Date(r.endDate); return (end.getTime() - Date.now()) / 86400000 < 30 && (end.getTime() - Date.now()) / 86400000 > 0 && r.status === '已启用'
}
function handleSearch() { currentPage.value = 1; ElMessage.success('筛选完成') }
function handleReset() { Object.assign(filterForm, { commercial: '', parkingName: '', ruleType: '', ruleName: '', status: '' }) }
function handleToggle(row: ParkingDiscountItem) { ElMessage.success(`${row.ruleName} 已${row.status === '已启用' ? '启用' : '停用'}`) }

const detailVisible = ref(false)
const currentItem = ref<ParkingDiscountItem | null>(null)
function handleView(row: ParkingDiscountItem) { currentItem.value = row; detailVisible.value = true }

// ---------- 表单 ----------
const formVisible = ref(false)
const isEditing = ref(false)
const formRef = ref<FormInstance>()
const defaultForm = () => ({
  commercial: '', parkingName: '', ruleName: '', ruleType: '', discountAmount: 0,
  discountHours: 1, minAmount: 0, pointsPerYuan: 100, timeRange: '',
  memberLevel: '', dateRange: [] as string[], remark: '', dailyLimit: 1,
})
const form = reactive(defaultForm())
const formParkingOptions = computed(() => form.commercial ? parkingByCommercial[form.commercial] || [] : [])

const rules: FormRules = {
  ruleName: [{ required: true, message: '请输入规则名称', trigger: 'blur' }],
  commercial: [{ required: true, message: '请选择商业体', trigger: 'change' }],
  parkingName: [{ required: true, message: '请选择停车场', trigger: 'change' }],
  ruleType: [{ required: true, message: '请选择优惠类型', trigger: 'change' }],
  memberLevel: [{ required: true, message: '请选择适用等级', trigger: 'change' }],
  dateRange: [{ required: true, message: '请选择有效期', trigger: 'change' }],
}

function handleCommercialChange() { form.parkingName = '' }

function handleAdd() {
  isEditing.value = false
  Object.assign(form, defaultForm())
  formVisible.value = true
}

function handleEdit(row: ParkingDiscountItem) {
  isEditing.value = true
  Object.assign(form, {
    commercial: row.commercial, parkingName: row.parkingName, ruleName: row.ruleName,
    ruleType: row.ruleType, discountAmount: row.discountAmount, discountHours: row.discountHours || 1,
    minAmount: row.minAmount || 0, pointsPerYuan: row.pointsPerYuan || 100, timeRange: row.timeRange || '',
    memberLevel: row.memberLevel, dateRange: [row.startDate, row.endDate],
    remark: row.remark, dailyLimit: row.dailyLimit,
  })
  currentItem.value = row
  formVisible.value = true
}

function handleSubmit() {
  formRef.value?.validate((valid) => {
    if (!valid) return
    const startDate = form.dateRange?.[0] || ''
    const endDate = form.dateRange?.[1] || ''
    if (isEditing.value && currentItem.value) {
      Object.assign(currentItem.value, {
        commercial: form.commercial, parkingName: form.parkingName, ruleName: form.ruleName,
        ruleType: form.ruleType, discountAmount: form.discountAmount, discountHours: form.discountHours,
        minAmount: form.minAmount, pointsPerYuan: form.pointsPerYuan, timeRange: form.timeRange,
        memberLevel: form.memberLevel, startDate, endDate, remark: form.remark, dailyLimit: form.dailyLimit,
      })
      ElMessage.success('编辑成功')
    } else {
      tableData.value.unshift({
        id: 'pd-' + Date.now().toString().slice(-6),
        commercial: form.commercial, parkingName: form.parkingName, ruleName: form.ruleName,
        status: '已停用', ruleType: form.ruleType, discountAmount: form.discountAmount,
        discountHours: form.discountHours, minAmount: form.minAmount,
        pointsPerYuan: form.pointsPerYuan, timeRange: form.timeRange,
        memberLevel: form.memberLevel, startDate, endDate, remark: form.remark, dailyLimit: form.dailyLimit,
        monthUsed: 0, totalUsed: 0, monthSave: 0, totalSave: 0, usageTrend: 0,
      })
      ElMessage.success('创建成功')
    }
    formVisible.value = false
  })
}
</script>

<style scoped>
.page-container { padding: 20px; background: #f5f7fa; min-height: 100%; }
.page-header { margin-bottom: 16px; }
.page-title { font-size: 20px; font-weight: 600; color: #303133; margin: 0 0 4px; }
.page-subtitle { font-size: 13px; color: #909399; margin: 0; }

.stats-row { display: grid; grid-template-columns: repeat(5, 1fr); gap: 12px; margin-bottom: 16px; }
.stat-card { background: #fff; border-radius: 8px; padding: 14px; box-shadow: 0 1px 3px rgba(0,0,0,0.05); }
.stat-primary .stat-value { color: #6366f1; }
.stat-success .stat-value { color: #10b981; }
.stat-info .stat-value { color: #3b82f6; }
.stat-warning .stat-value { color: #f59e0b; }
.stat-danger .stat-value { color: #ef4444; }
.stat-label { font-size: 12px; color: #909399; margin-bottom: 4px; }
.stat-value { font-size: 22px; font-weight: 700; }

.main-card { background: #fff; padding: 16px; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.05); }
.filter-bar { margin-bottom: 8px; }
.action-bar { display: flex; gap: 8px; margin: 12px 0; }
.pagination { margin-top: 20px; display: flex; justify-content: flex-end; }

.rule-name { font-weight: 600; color: #303133; }
.rule-sub { font-size: 12px; color: #909399; margin-top: 2px; }
.discount-highlight { color: #6366f1; font-weight: 600; }
.usage-count { font-weight: 600; color: #303133; }
.usage-trend { font-size: 11px; color: #10b981; margin-left: 4px; }
</style>
