<template>
  <div class="page-container">
    <!-- 短信统计面板 -->
    <div class="stats-panel">
      <div class="stat-item">
        <div class="stat-label">可用短信</div>
        <div class="stat-num primary">{{ availableSms }}</div>
        <el-button type="primary" size="small" @click="handleRecharge">立即充值</el-button>
      </div>
      <div class="stat-item">
        <div class="stat-label">已发送短信</div>
        <div class="stat-num warning">{{ sentSms }}</div>
        <el-button type="primary" size="small" @click="handleViewRecord">查看发送记录</el-button>
      </div>
    </div>

    <!-- 会员消息场景设置 -->
    <div class="table-container">
      <div class="action-bar">
        <el-button type="success" @click="handleEnableAll">全部开启</el-button>
        <el-button type="warning" @click="handleDisableAll">全部关闭</el-button>
      </div>
      <el-table :data="scenarioData" border stripe style="width: 100%">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="category" label="消息类型" width="140" align="center">
          <template #default="{ row }">
            <el-tag size="small" :type="categoryType(row.category)">{{ row.category }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="title" label="消息标题" min-width="180" />
        <el-table-column prop="content" label="短信内容" min-width="300" show-overflow-tooltip />
        <el-table-column prop="costCount" label="占用条数" width="100" align="center" />
        <el-table-column prop="status" label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="row.status === '已开启' ? 'success' : 'info'" size="small">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="warning" link size="small" @click="handleEditScenario(row as any)">编辑</el-button>
            <el-button type="primary" link size="small" @click="handlePreviewScenario(row as any)">预览</el-button>
            <el-button v-if="row.status === '已开启'" type="danger" link size="small" @click="handleToggleScenario(row as any)">关闭</el-button>
            <el-button v-else type="success" link size="small" @click="handleToggleScenario(row as any)">开启</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <!-- 会员短信发送记录 -->
    <div class="table-container">
      <div class="section-title">会员短信发送记录</div>
      <div class="filter-bar">
        <el-form :inline="true" :model="filterForm">
          <el-form-item label="会员姓名">
            <el-input v-model="filterForm.name" placeholder="请输入会员姓名" clearable style="width: 180px" />
          </el-form-item>
          <el-form-item label="手机号">
            <el-input v-model="filterForm.phone" placeholder="请输入手机号" clearable style="width: 180px" />
          </el-form-item>
          <el-form-item label="发送状态">
            <el-select v-model="filterForm.status" placeholder="请选择状态" clearable style="width: 140px">
              <el-option label="成功" value="成功" />
              <el-option label="失败" value="失败" />
              <el-option label="发送中" value="发送中" />
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleSearch">筛选</el-button>
            <el-button @click="handleReset">重置</el-button>
          </el-form-item>
        </el-form>
      </div>
      <div class="action-bar">
        <el-button type="success" @click="handleExport">
          <el-icon><component :is="'Download'" /></el-icon>导出
        </el-button>
        <el-button type="warning" @click="handleBatchResend" :disabled="!selectedRows.length">
          <el-icon><component :is="'Refresh'" /></el-icon>批量重发
        </el-button>
      </div>
      <el-table :data="filteredData" border stripe style="width: 100%" @selection-change="handleSelectionChange">
        <el-table-column type="selection" width="50" align="center" />
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="customerName" label="会员姓名" width="120" />
        <el-table-column prop="phone" label="手机号" width="140" />
        <el-table-column prop="templateName" label="模板名称" min-width="160" />
        <el-table-column prop="content" label="短信内容" min-width="300" show-overflow-tooltip />
        <el-table-column prop="sendTime" label="发送时间" width="170" />
        <el-table-column prop="status" label="状态" width="110" align="center">
          <template #default="{ row }"><el-tag :type="statusType(row.status)" size="small">{{ row.status }}</el-tag></template>
        </el-table-column>
        <el-table-column prop="remark" label="备注" min-width="160" />
        <el-table-column label="操作" width="160" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
            <el-button v-if="row.status === '失败'" type="warning" link size="small" @click="handleResend(row as any)">重发</el-button>
          </template>
        </el-table-column>
      </el-table>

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

    <!-- 编辑消息场景弹窗 -->
    <el-dialog v-model="editVisible" title="编辑会员消息" width="640px">
      <el-form :model="editForm" label-width="120px">
        <el-form-item label="消息类型">
          <el-input :value="editForm.category" disabled />
        </el-form-item>
        <el-form-item label="消息标题">
          <el-input :value="editForm.title" disabled />
        </el-form-item>
        <el-form-item label="* 短信内容" required>
          <el-input v-model="editForm.content" type="textarea" :rows="5" placeholder="请输入短信内容" maxlength="600" show-word-limit />
          <div class="form-tip">带有「」的内容为变量参数，不支持编辑和删除。70个字符内算1条短信，超过70个字符时按每67个字符算1条短信</div>
          <div class="form-tip">当前占用短信条数：{{ editCostCount }} 条</div>
        </el-form-item>
        <el-form-item v-if="editForm.category === '订单消息' && editForm.title === '待付款提醒'" label="推送规则">
          <span>订单超时未支付，距订单自动关闭时间</span>
          <el-input-number v-model="editForm.ruleMinutes" :min="1" :max="120" controls-position="right" style="width: 120px; margin: 0 8px" />
          <span>分钟时发送</span>
        </el-form-item>
        <el-form-item v-if="editForm.category === '优惠券消息' && editForm.title === '优惠券即将过期提醒'" label="推送规则">
          <span>买家账户内的优惠券距离</span>
          <el-input-number v-model="editForm.ruleDays" :min="1" :max="30" controls-position="right" style="width: 120px; margin: 0 8px" />
          <span>天过期时提醒（优惠券过期小于该天数则不提醒）</span>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="editVisible = false">取消</el-button>
        <el-button type="primary" @click="handlePreview">预览</el-button>
        <el-button type="primary" @click="handleSaveScenario">保存</el-button>
      </template>
    </el-dialog>

    <!-- 预览弹窗 -->
    <el-dialog v-model="previewVisible" title="消息预览" width="480px">
      <div class="preview-content" v-if="previewText">
        <div class="preview-phone">
          <div class="preview-header">短信预览</div>
          <div class="preview-body">{{ previewText }}</div>
        </div>
      </div>
      <template #footer>
        <el-button @click="previewVisible = false">关闭</el-button>
      </template>
    </el-dialog>

    <!-- 短信发送记录详情 -->
    <el-dialog v-model="detailVisible" title="短信详情" width="640px">
      <el-descriptions v-if="currentItem" :column="2" border>
        <el-descriptions-item label="会员姓名">{{ currentItem.customerName }}</el-descriptions-item>
        <el-descriptions-item label="手机号">{{ currentItem.phone }}</el-descriptions-item>
        <el-descriptions-item label="模板名称" :span="2">{{ currentItem.templateName }}</el-descriptions-item>
        <el-descriptions-item label="短信内容" :span="2">{{ currentItem.content }}</el-descriptions-item>
        <el-descriptions-item label="发送时间">{{ currentItem.sendTime }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="statusType(currentItem.status)" size="small">{{ currentItem.status }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="备注" :span="2">{{ currentItem.remark || '-' }}</el-descriptions-item>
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

// 短信统计
const availableSms = ref(86520)
const sentSms = ref(13480)

function handleRecharge() { ElMessage.success('跳转到短信管理页面') }
function handleViewRecord() { ElMessage.success('跳转到短信发送记录页面') }

// 会员消息场景
interface ScenarioItem {
  category: string
  title: string
  content: string
  costCount: number
  status: string
  ruleMinutes?: number
  ruleDays?: number
}

const scenarioData = ref<ScenarioItem[]>([
  { category: '订单消息', title: '待付款提醒', content: '【泓盈】尊敬的「会员名称」，您的订单「订单编号」还未支付，请尽快完成支付，订单将在「关闭时间」自动关闭。', costCount: 1, status: '已开启', ruleMinutes: 30 },
  { category: '订单消息', title: '订单支付成功', content: '【泓盈】尊敬的「会员名称」，您的订单「订单编号」已支付成功，金额「支付金额」元，我们将尽快为您发货。', costCount: 1, status: '已开启' },
  { category: '订单消息', title: '订单发货通知', content: '【泓盈】尊敬的「会员名称」，您的订单「订单编号」已发货，物流公司「物流公司」，物流单号「物流单号」，请留意查收。', costCount: 1, status: '已开启' },
  { category: '订单消息', title: '订单完成通知', content: '【泓盈】尊敬的「会员名称」，您的订单「订单编号」已完成，感谢您的惠顾。', costCount: 1, status: '已开启' },
  { category: '订单消息', title: '预约活动退款通知', content: '【泓盈】您预约的「活动名称」已退款，金额「退款金额」元将在3个工作日内原路退回。', costCount: 1, status: '已开启' },
  { category: '优惠券消息', title: '优惠券到账通知', content: '【泓盈】您获得一张「券面值」元优惠券，有效期至「到期时间」，请尽快使用。', costCount: 1, status: '已开启' },
  { category: '优惠券消息', title: '优惠券即将过期提醒', content: '【泓盈】您的「券面值」元优惠券即将于「到期时间」过期，请尽快使用。', costCount: 1, status: '已开启', ruleDays: 1 },
  { category: '积分消息', title: '积分到期提醒', content: '【泓盈】尊敬的「会员名称」，您的「积分数量」积分将于「到期时间」过期，请尽快兑换。', costCount: 1, status: '已开启' },
  { category: '积分消息', title: '积分到账通知', content: '【泓盈】尊敬的「会员名称」，您获得「积分数量」积分，当前可用积分「可用积分」。', costCount: 1, status: '已关闭' },
  { category: '会员消息', title: '会员注册成功', content: '【泓盈】尊敬的「会员名称」，您已成功注册泓盈会员，会员卡号「卡号」，欢迎光临！', costCount: 1, status: '已开启' },
  { category: '会员消息', title: '会员生日祝福', content: '【泓盈】尊敬的「会员名称」，祝您生日快乐！泓盈为您准备「生日礼品」，请到店领取。', costCount: 1, status: '已开启' },
  { category: '会员消息', title: '会员等级变更', content: '【泓盈】尊敬的「会员名称」，您的会员等级已升级为「新等级」，享受更多专属权益。', costCount: 1, status: '已关闭' },
])

function categoryType(category: string) {
  if (category === '订单消息') return 'primary'
  if (category === '优惠券消息') return 'success'
  if (category === '积分消息') return 'warning'
  return 'info'
}

function handleEnableAll() {
  ElMessageBox.confirm('确认全部开启会员消息吗?', '提示', { type: 'warning' })
    .then(() => {
      scenarioData.value.forEach(i => i.status = '已开启')
      ElMessage.success('已全部开启')
    })
    .catch(() => {})
}
function handleDisableAll() {
  ElMessageBox.confirm('确认全部关闭会员消息吗?', '提示', { type: 'warning' })
    .then(() => {
      scenarioData.value.forEach(i => i.status = '已关闭')
      ElMessage.success('已全部关闭')
    })
    .catch(() => {})
}
function handleToggleScenario(row: ScenarioItem) {
  row.status = row.status === '已开启' ? '已关闭' : '已开启'
  ElMessage.success(row.status === '已开启' ? '已开启' : '已关闭')
}

// 编辑弹窗
const editVisible = ref(false)
const editForm = reactive<ScenarioItem>({ category: '', title: '', content: '', costCount: 1, status: '' })
const editCostCount = computed(() => {
  const len = editForm.content.length
  if (len <= 70) return 1
  return Math.ceil((len - 70) / 67) + 1
})

function handleEditScenario(row: ScenarioItem) {
  Object.assign(editForm, row)
  editVisible.value = true
}
function handleSaveScenario() {
  if (!editForm.content) {
    ElMessage.warning('请填写短信内容')
    return
  }
  const idx = scenarioData.value.findIndex(i => i.title === editForm.title && i.category === editForm.category)
  if (idx > -1) {
    scenarioData.value[idx].content = editForm.content
    scenarioData.value[idx].costCount = editCostCount.value
    if (editForm.ruleMinutes !== undefined) scenarioData.value[idx].ruleMinutes = editForm.ruleMinutes
    if (editForm.ruleDays !== undefined) scenarioData.value[idx].ruleDays = editForm.ruleDays
  }
  editVisible.value = false
  ElMessage.success('保存成功')
}

// 预览
const previewVisible = ref(false)
const previewText = ref('')

function handlePreviewScenario(row: ScenarioItem) {
  previewText.value = row.content.replace(/「[^」]*」/g, '示例')
  previewVisible.value = true
}
function handlePreview() {
  previewText.value = editForm.content.replace(/「[^」]*」/g, '示例')
  previewVisible.value = true
}

// 会员短信发送记录
const filterForm = reactive({ name: '', phone: '', status: '' })
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(4)
const selectedRows = ref<CustomerSmsItem[]>([])

interface CustomerSmsItem { customerName: string; phone: string; templateName: string; content: string; sendTime: string; status: string; remark: string }
const tableData = ref<CustomerSmsItem[]>([
  { customerName: '林小红', phone: '13900139001', templateName: '会员注册成功通知', content: '【泓盈】尊敬的林小红，您已成功注册泓盈会员，会员卡号TH00001，欢迎光临！', sendTime: '2026-07-24 10:30:15', status: '成功', remark: '' },
  { customerName: '陈志强', phone: '13900139002', templateName: '会员日提醒', content: '【泓盈】尊敬的陈志强，本月会员日为2026-07-25，可享双倍积分及专属折扣，敬请光临！', sendTime: '2026-07-24 09:25:30', status: '成功', remark: '' },
  { customerName: '黄丽萍', phone: '13900139003', templateName: '优惠券到账通知', content: '【泓盈】您获得一张100元优惠券，有效期至2026-08-24，请尽快使用。', sendTime: '2026-07-23 14:45:22', status: '成功', remark: '' },
  { customerName: '王晓明', phone: '13900139004', templateName: '积分到期提醒', content: '【泓盈】尊敬的王晓明，您的500积分将于2026-08-01过期，请尽快兑换。', sendTime: '2026-07-23 11:20:18', status: '失败', remark: '号码无效' },
])

const filteredData = computed(() => {
  let list = tableData.value
  if (filterForm.name) list = list.filter(i => i.customerName.includes(filterForm.name))
  if (filterForm.phone) list = list.filter(i => i.phone.includes(filterForm.phone))
  if (filterForm.status) list = list.filter(i => i.status === filterForm.status)
  return list
})

const detailVisible = ref(false)
const currentItem = ref<CustomerSmsItem | null>(null)

function statusType(status: string) {
  if (status === '成功') return 'success'
  if (status === '失败') return 'danger'
  return 'warning'
}
function handleSearch() { ElMessage.success('筛选成功') }
function handleReset() { filterForm.name = ''; filterForm.phone = ''; filterForm.status = '' }
function handleSelectionChange(rows: CustomerSmsItem[]) { selectedRows.value = rows }
function handleExport() { ElMessage.success('正在导出会员短信发送记录') }
function handleBatchResend() {
  ElMessageBox.confirm('确认对选中的' + selectedRows.value.length + '条短信进行重发吗?', '提示', { type: 'warning' })
    .then(() => { ElMessage.success('批量重发成功') })
    .catch(() => {})
}
function handleView(row: CustomerSmsItem) { currentItem.value = row; detailVisible.value = true }
function handleResend(row: CustomerSmsItem) {
  ElMessageBox.confirm('确认对【' + row.phone + '】重发短信吗?', '提示', { type: 'warning' })
    .then(() => { row.status = '成功'; row.sendTime = new Date().toLocaleString('zh-CN'); row.remark = '重发成功'; ElMessage.success('重发成功') })
    .catch(() => {})
}
</script>

<style scoped lang="scss">
.stats-panel {
  background: #fff;
  padding: 20px;
  border-radius: 4px;
  margin-bottom: 12px;
  display: flex;
  gap: 40px;
}
.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}
.stat-label {
  font-size: 14px;
  color: #909399;
}
.stat-num {
  font-size: 32px;
  font-weight: 600;
}
.stat-num.primary { color: #409eff; }
.stat-num.warning { color: #e6a23c; }
.table-container {
  background: #fff;
  padding: 0 20px 16px;
  border-radius: 4px;
  margin-bottom: 12px;
}
.section-title {
  font-size: 16px;
  font-weight: 600;
  padding: 16px 0 12px;
  color: #303133;
}
.filter-bar {
  padding: 12px 0;
}
.action-bar {
  padding: 12px 0;
  display: flex;
  gap: 10px;
}
.pagination-container {
  margin-top: 16px;
  display: flex;
  justify-content: flex-end;
}
.form-tip {
  font-size: 12px;
  color: #909399;
  line-height: 1.5;
  margin-top: 4px;
}
.preview-content {
  display: flex;
  justify-content: center;
}
.preview-phone {
  width: 320px;
  background: #f5f7fa;
  border-radius: 12px;
  overflow: hidden;
}
.preview-header {
  background: #409eff;
  color: #fff;
  padding: 10px;
  text-align: center;
  font-size: 14px;
}
.preview-body {
  padding: 16px;
  font-size: 14px;
  color: #303133;
  line-height: 1.6;
  min-height: 80px;
}
</style>
