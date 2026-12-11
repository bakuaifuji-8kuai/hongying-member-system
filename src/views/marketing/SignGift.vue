<template>
  <div class="page-container">
    <!-- 签到奖励规则配置（小程序签到页实时读取） -->
    <el-card shadow="never" class="rule-card">
      <template #header>
        <div class="rule-head">
          <span class="rule-title">📅 签到奖励规则配置</span>
          <el-tag size="small" type="info">小程序签到页实时生效</el-tag>
        </div>
      </template>
      <el-form :inline="true" label-width="120px" class="rule-form">
        <el-form-item label="每日基础积分"><el-input-number v-model="checkinRules.basePoints" :min="1" :controls="false" style="width: 90px" /></el-form-item>
        <el-form-item label="连续3天奖励"><el-input-number v-model="checkinRules.day3Bonus" :min="0" :controls="false" style="width: 90px" /></el-form-item>
        <el-form-item label="连续7天奖励"><el-input-number v-model="checkinRules.day7Bonus" :min="0" :controls="false" style="width: 90px" /></el-form-item>
        <el-form-item label="连续15天奖励"><el-input-number v-model="checkinRules.day15Bonus" :min="0" :controls="false" style="width: 90px" /></el-form-item>
        <el-form-item label="月满勤奖励"><el-input-number v-model="checkinRules.monthFullBonus" :min="0" :controls="false" style="width: 90px" /></el-form-item>
        <el-form-item label="补签卡价格"><el-input-number v-model="checkinRules.makeupCost" :min="0" :controls="false" style="width: 90px" /></el-form-item>
        <el-form-item label="每月补签上限"><el-input-number v-model="checkinRules.makeupLimit" :min="0" :max="10" :controls="false" style="width: 90px" /></el-form-item>
        <el-form-item>
          <el-button type="primary" @click="saveCheckinRules">保存规则</el-button>
          <el-button @click="resetCheckinRules">恢复默认</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <div class="filter-bar">
      <el-form :inline="true" class="filter-form">
        <el-form-item label="活动时间">
          <el-date-picker
            v-model="filterTime"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            style="width: 260px"
          />
        </el-form-item>
        <el-form-item label="活动名称">
          <el-input v-model="filterName" placeholder="请输入活动名称" style="width: 160px" clearable />
        </el-form-item>
        <el-form-item label="活动编码">
          <el-input v-model="filterCode" placeholder="请输入活动编码" style="width: 160px" clearable />
        </el-form-item>
        <el-form-item label="活动业态">
          <el-select v-model="filterBusiness" placeholder="全部" style="width: 120px" clearable>
            <el-option label="全部" value="" />
            <el-option label="购百" value="购百" />
            <el-option label="超市" value="超市" />
          </el-select>
        </el-form-item>
        <el-form-item label="活动门店">
          <el-select v-model="filterStore" placeholder="全部" style="width: 130px" clearable>
            <el-option label="全部" value="" />
            <el-option label="洋湖水街-瑞幸咖啡" value="洋湖水街-瑞幸咖啡" />
            <el-option label="洋湖水街-麦当劳" value="洋湖水街-麦当劳" />
            <el-option label="洋湖水街-罗森" value="洋湖水街-罗森" />
          </el-select>
        </el-form-item>
        <el-form-item label="活动店铺">
          <el-select v-model="filterShop" placeholder="全部" style="width: 120px" clearable>
            <el-option label="全部" value="" />
            <el-option label="超市" value="超市" />
            <el-option label="服装" value="服装" />
            <el-option label="珠宝" value="珠宝" />
          </el-select>
        </el-form-item>
        <el-form-item label="来源">
          <el-select v-model="filterSource" placeholder="全部" style="width: 120px" clearable>
            <el-option label="全部" value="" />
            <el-option label="后台创建" value="后台创建" />
            <el-option label="抖音" value="抖音" />
          </el-select>
        </el-form-item>
        <el-form-item label="创建人">
          <el-select v-model="filterCreator" placeholder="全部" style="width: 120px" clearable>
            <el-option label="全部" value="" />
            <el-option label="admin" value="admin" />
            <el-option label="张三" value="张三" />
            <el-option label="李四" value="李四" />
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
      <el-tab-pane label="待提交" name="待提交" />
      <el-tab-pane label="待审核" name="待审核" />
      <el-tab-pane label="待生效" name="待生效" />
      <el-tab-pane label="进行中" name="进行中" />
      <el-tab-pane label="已结束" name="已结束" />
      <el-tab-pane label="已驳回" name="已驳回" />
    </el-tabs>

    <div class="action-bar">
      <el-button type="primary" @click="handleCreate">新建活动</el-button>
      <el-button type="success" @click="handleExport">导出</el-button>
    </div>

    <div class="table-container">
      <el-table :data="tableData" v-loading="loading" stripe>
        <el-table-column prop="activityTime" label="活动时间" width="220" />
        <el-table-column prop="name" label="活动名称" min-width="180" show-overflow-tooltip />
        <el-table-column prop="code" label="活动编码" width="140" />
        <el-table-column prop="businessType" label="活动业态" width="100" align="center">
          <template #default="{ row }">
            <el-tag size="small">{{ row.businessType }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="store" label="活动门店" width="160" show-overflow-tooltip />
        <el-table-column prop="shop" label="活动店铺" width="120" show-overflow-tooltip />
        <el-table-column prop="source" label="来源" width="100" align="center" />
        <el-table-column prop="creator" label="创建人" width="100" />
        <el-table-column label="操作" width="220" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
            <el-button type="warning" link size="small" @click="handleEdit(row as any)">编辑</el-button>
            <el-button v-if="row.status === '进行中'" type="danger" link size="small" @click="handleStop(row as any)">停止</el-button>
            <el-button type="info" link size="small" @click="handleCopy(row as any)">复制</el-button>
            <el-button v-if="row.status === '待发布'" type="danger" link size="small" @click="handleDelete(row as any)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <div class="pagination-container">
      <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :page-sizes="[10, 20, 50, 100]"
        :total="total"
        layout="total, sizes, prev, pager, next, jumper"
        background
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { setupAuditListener } from '@/utils/auditHelper'
import { ElMessage, ElMessageBox } from 'element-plus'

/* ============ 签到奖励规则配置（小程序 Checkin 页实时读取同 key） ============ */
const RULES_KEY = 'checkin_rules'
const defaultCheckinRules = () => ({
  basePoints: 20,      // 每日基础积分
  day3Bonus: 30,       // 连续3天额外奖励
  day7Bonus: 100,      // 连续7天额外奖励
  day15Bonus: 300,     // 连续15天额外奖励
  monthFullBonus: 500, // 月满勤奖励
  makeupCost: 50,      // 补签卡价格（积分/张）
  makeupLimit: 3,      // 每月补签上限
})
const checkinRules = reactive(defaultCheckinRules())
onMounted(() => {
  try {
    const saved = localStorage.getItem(RULES_KEY)
    if (saved) Object.assign(checkinRules, JSON.parse(saved))
  } catch { /* 默认值 */ }
})
function saveCheckinRules() {
  localStorage.setItem(RULES_KEY, JSON.stringify({ ...checkinRules }))
  ElMessage.success('签到规则已保存，小程序签到页刷新即生效')
}
function resetCheckinRules() {
  ElMessageBox.confirm('恢复默认签到规则，确定？', '提示', { type: 'warning' })
    .then(() => {
      Object.assign(checkinRules, defaultCheckinRules())
      localStorage.removeItem(RULES_KEY)
      ElMessage.success('已恢复默认')
    }).catch(() => {})
}

const router = useRouter()

const loading = ref(false)
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(128)

const filterTime = ref('')
const filterName = ref('')
const filterCode = ref('')
const filterBusiness = ref('')
const filterStore = ref('')
const filterShop = ref('')
const filterSource = ref('')
const filterCreator = ref('')

const activeTab = ref('all')

interface SignGiftItem {
  id: number
  name: string
  code: string
  businessType: string
  store: string
  shop: string
  source: string
  creator: string
  activityTime: string
  status: string
}

const tableData = ref<SignGiftItem[]>([
  { id: 1, name: '每日签到送积分', code: 'QD202607001', businessType: '购百', store: '全部门店', shop: '全部店铺', source: '后台创建', creator: 'admin', activityTime: '2026-07-01 至 2026-12-31', status: '进行中' },
  { id: 2, name: '夏季签到有礼', code: 'QD202607002', businessType: '购百', store: '洋湖水街-瑞幸咖啡', shop: '超市', source: '后台创建', creator: '张三', activityTime: '2026-06-15 至 2026-08-31', status: '进行中' },
  { id: 3, name: '会员日签到', code: 'QD202607003', businessType: '超市', store: '洋湖水街-麦当劳', shop: '超市', source: '后台创建', creator: '李四', activityTime: '2026-07-22 至 2026-07-26', status: '进行中' },
  { id: 4, name: '中秋签到活动', code: 'QD202608001', businessType: '购百', store: '全部门店', shop: '全部店铺', source: '后台创建', creator: 'admin', activityTime: '2026-09-08 至 2026-09-18', status: '未开始' },
  { id: 5, name: '国庆签到抽奖', code: 'QD202609001', businessType: '购百', store: '洋湖水街-罗森', shop: '全部店铺', source: '抖音', creator: '王五', activityTime: '2026-10-01 至 2026-10-07', status: '未开始' },
  { id: 6, name: '春节签到活动', code: 'QD202602001', businessType: '购百', store: '全部门店', shop: '全部店铺', source: '后台创建', creator: 'admin', activityTime: '2026-02-05 至 2026-02-20', status: '已结束' },
  { id: 7, name: '618签到红包雨', code: 'QD202606001', businessType: '超市', store: '洋湖水街-瑞幸咖啡', shop: '超市', source: '后台创建', creator: '赵六', activityTime: '2026-06-01 至 2026-06-20', status: '已结束' },
  { id: 8, name: '春季签到活动', code: 'QD202603001', businessType: '购百', store: '全部门店', shop: '全部店铺', source: '后台创建', creator: 'admin', activityTime: '2026-03-15 至 2026-04-15', status: '已结束' },
  { id: 9, name: '生日月签到翻倍', code: 'QD202608002', businessType: '购百', store: '洋湖水街-麦当劳', shop: '服装', source: '后台创建', creator: 'ces', activityTime: '2026-08-01 至 2026-08-31', status: '待发布' },
  { id: 10, name: '新人专属签到', code: 'QD202608003', businessType: '超市', store: '全部门店', shop: '超市', source: '后台创建', creator: 'admin', activityTime: '2026-08-01 至 2026-08-15', status: '待发布' },
])

function handleSearch() { loading.value = true; setTimeout(() => loading.value = false, 500) }
function handleReset() {
  filterTime.value = ''; filterName.value = ''; filterCode.value = ''; filterBusiness.value = ''
  filterStore.value = ''; filterShop.value = ''; filterSource.value = ''; filterCreator.value = ''
}
function handleCreate() { router.push('/marketing/sign-gift-create') }
function handleExport() { ElMessage.success('正在导出签到活动数据') }
function handleView(row: SignGiftItem) { ElMessage.info(`查看活动：${row.name}`) }
function handleEdit(row: SignGiftItem) { router.push('/marketing/sign-gift-create') }
function handleStop(row: SignGiftItem) {
  ElMessageBox.confirm(`确认停止活动【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => { row.status = '已结束'; ElMessage.success('已停止') }).catch(() => {})
}
function handleCopy(row: SignGiftItem) {
  tableData.value.unshift({ ...row, id: Date.now(), name: `${row.name}_副本`, code: `QD${Date.now()}` })
  ElMessage.success('已复制')
}
function handleDelete(row: SignGiftItem) {
  ElMessageBox.confirm(`确认删除活动【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => { tableData.value = tableData.value.filter(i => i.id !== row.id); ElMessage.success('删除成功') })
    .catch(() => {})
}
// 审核事件监听 —— 审核通过/驳回后自动更新本地mock数据
setupAuditListener(tableData, { moduleName: 'SignGift' })
</script>

<style scoped lang="scss">
.rule-card {
  border-radius: 4px;
  margin-bottom: 12px;
}
.rule-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.rule-title {
  font-weight: 600;
  color: #303133;
  font-size: 15px;
}
.rule-form {
  padding-top: 6px;
}
.filter-bar {
  background: #fff;
  padding: 16px 20px 0;
  border-radius: 4px;
  margin-bottom: 12px;
}
.content-tabs {
  background: #fff;
  padding: 0 20px;
  border-radius: 4px 4px 0 0;
  :deep(.el-tabs__header) { margin-bottom: 0; }
}
.action-bar {
  background: #fff;
  padding: 12px 20px;
  display: flex;
  gap: 10px;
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
