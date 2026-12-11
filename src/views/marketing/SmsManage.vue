<template>
  <div class="page-container">
    <div class="table-container">
      <el-tabs v-model="activeTab">
        <!-- 短信套餐 -->
        <el-tab-pane label="短信套餐" name="package">
          <!-- 我的短信记录 -->
          <div class="sms-stats">
            <div class="stat-card">
              <div class="stat-title">剩余短信数</div>
              <div class="stat-value primary">{{ mySmsStats.remaining }}</div>
              <div class="stat-desc">剩余可用的短信数量</div>
            </div>
            <div class="stat-card">
              <div class="stat-title">累计发送条数</div>
              <div class="stat-value warning">{{ mySmsStats.totalSent }}</div>
              <div class="stat-desc">当前企业累积发送的短信数量</div>
            </div>
            <div class="stat-card">
              <div class="stat-title">累计充值条数</div>
              <div class="stat-value success">{{ mySmsStats.totalRecharge }}</div>
              <div class="stat-desc">累积充值成功的短信数量</div>
            </div>
            <div class="stat-card">
              <div class="stat-title">累计赠送条数</div>
              <div class="stat-value info">{{ mySmsStats.totalGift }}</div>
              <div class="stat-desc">累积赠送的短信数量</div>
            </div>
          </div>
          <div class="action-bar">
            <el-button type="primary" @click="handleAddTemplate">
              <el-icon><component :is="'Plus'" /></el-icon>购买套餐
            </el-button>
          </div>
          <el-table :data="templateData" border stripe style="width: 100%">
            <el-table-column type="index" label="序号" width="60" align="center" />
            <el-table-column prop="name" label="套餐名称" min-width="160" />
            <el-table-column prop="content" label="套餐描述" min-width="280" show-overflow-tooltip />
            <el-table-column prop="type" label="套餐类型" width="120" align="center">
              <template #default="{ row }">
                <el-tag size="small">{{ row.type }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="status" label="状态" width="110" align="center">
              <template #default="{ row }">
                <el-tag :type="auditType(row.status)" size="small">{{ row.status }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="createTime" label="创建时间" width="170" />
            <el-table-column label="操作" width="180" align="center" fixed="right">
              <template #default="{ row }">
                <el-button type="primary" link size="small" @click="handleViewTemplate(row as any)">查看</el-button>
                <el-button type="warning" link size="small" @click="handleEditTemplate(row as any)">编辑</el-button>
                <el-button type="danger" link size="small" @click="handleDeleteTemplate(row as any)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
          <div class="pagination-container">
            <el-pagination
              v-model:current-page="templateCurrentPage"
              v-model:page-size="templatePageSize"
              :page-sizes="[10, 20, 50, 100]"
              :total="templateTotal"
              layout="total, sizes, prev, pager, next, jumper"
              background
            />
          </div>
        </el-tab-pane>

        <!-- 充值记录 -->
        <el-tab-pane label="充值记录" name="recharge">
          <div class="filter-bar">
            <el-form :inline="true" :model="rechargeFilter">
              <el-form-item label="提交时间">
                <el-date-picker v-model="rechargeFilter.dateRange" type="daterange" range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期" value-format="YYYY-MM-DD" style="width: 240px" />
              </el-form-item>
              <el-form-item label="套餐名称">
                <el-input v-model="rechargeFilter.packageName" placeholder="请输入套餐名称" clearable style="width: 180px" />
              </el-form-item>
              <el-form-item label="订单编号">
                <el-input v-model="rechargeFilter.orderNo" placeholder="请输入订单编号" clearable style="width: 180px" />
              </el-form-item>
              <el-form-item label="支付号">
                <el-input v-model="rechargeFilter.payNo" placeholder="请输入支付号" clearable style="width: 180px" />
              </el-form-item>
              <el-form-item label="状态">
                <el-select v-model="rechargeFilter.status" placeholder="请选择状态" clearable style="width: 140px">
                  <el-option label="待支付" value="待支付" />
                  <el-option label="已支付" value="已支付" />
                  <el-option label="已退款" value="已退款" />
                  <el-option label="已取消" value="已取消" />
                </el-select>
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="handleRechargeSearch">筛选</el-button>
                <el-button @click="handleRechargeReset">重置</el-button>
              </el-form-item>
            </el-form>
          </div>
          <el-table :data="rechargeFilteredData" border stripe style="width: 100%">
            <el-table-column type="index" label="序号" width="60" align="center" />
            <el-table-column prop="orderNo" label="订单编号" width="180" />
            <el-table-column prop="packageName" label="套餐名称" min-width="160" />
            <el-table-column prop="quantity" label="数量" width="100" align="center" />
            <el-table-column prop="payType" label="支付方式" width="120" align="center">
              <template #default="{ row }">
                <el-tag size="small" type="info">{{ row.payType }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="smsCount" label="短信数量" width="120" align="center" />
            <el-table-column prop="amount" label="实付金额" width="120" align="right" />
            <el-table-column prop="status" label="状态" width="120" align="center">
              <template #default="{ row }">
                <el-tag :type="rechargeStatusType(row.status)" size="small">{{ row.status }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="submitTime" label="提交时间" width="170" />
            <el-table-column prop="payVoucher" label="付款凭证" width="120" align="center">
              <template #default="{ row }">
                <el-button v-if="row.payVoucher" type="primary" link size="small" @click="handleViewVoucher(row as any)">查看</el-button>
                <span v-else>-</span>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="120" align="center" fixed="right">
              <template #default="{ row }">
                <el-button v-if="row.status === '待支付'" type="primary" link size="small" @click="handlePayNow(row as any)">继续支付</el-button>
                <el-button v-else type="primary" link size="small" @click="handleViewRecharge(row as any)">查看</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>

        <!-- 提醒设置 -->
        <el-tab-pane label="提醒设置" name="reminder">
          <div class="reminder-form">
            <el-form :model="reminderForm" label-width="140px" style="max-width: 600px">
              <el-form-item label="是否提醒">
                <el-radio-group v-model="reminderForm.enable">
                  <el-radio value="是">是</el-radio>
                  <el-radio value="否">否</el-radio>
                </el-radio-group>
                <div class="form-tip">为防止剩余短信已发送完毕影响正常运营，可开启提醒，系统将通过短信通知指定人员</div>
              </el-form-item>
              <el-form-item v-if="reminderForm.enable === '是'" label="剩余短信条数" required>
                <el-input-number v-model="reminderForm.threshold" :min="1" :max="999999" controls-position="right" style="width: 200px" />
                <span class="form-tip-inline">当剩余短信数量少于该值时触发提醒</span>
              </el-form-item>
              <el-form-item v-if="reminderForm.enable === '是'" label="接受手机号" required>
                <el-input v-model="reminderForm.phone" placeholder="请输入接收提醒的手机号" style="width: 240px" />
                <div class="form-tip">设置接收提醒的手机号，多个手机号用英文逗号分隔</div>
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="handleSaveReminder">保存设置</el-button>
              </el-form-item>
            </el-form>
          </div>
        </el-tab-pane>
      </el-tabs>
    </div>

    <el-dialog v-model="templateVisible" :title="templateTitle" width="640px">
      <el-form :model="templateForm" label-width="100px">
        <el-form-item label="模板名称">
          <el-input v-model="templateForm.name" placeholder="请输入模板名称" />
        </el-form-item>
        <el-form-item label="模板类型">
          <el-select v-model="templateForm.type" placeholder="请选择模板类型" style="width: 100%">
            <el-option label="验证码" value="验证码" />
            <el-option label="通知" value="通知" />
            <el-option label="营销" value="营销" />
            <el-option label="会员" value="会员" />
          </el-select>
        </el-form-item>
        <el-form-item label="模板内容">
          <el-input v-model="templateForm.content" type="textarea" :rows="4" placeholder="请输入模板内容，变量用${name}表示" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="templateVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSaveTemplate">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const activeTab = ref('template')

// 我的短信记录统计
const mySmsStats = reactive({
  remaining: 86520,
  totalSent: 13480,
  totalRecharge: 100000,
  totalGift: 2000
})

interface TemplateItem {
  name: string
  content: string
  type: string
  status: string
  createTime: string
}

const templateData = ref<TemplateItem[]>([
  { name: '会员注册成功通知', content: '【泓盈】尊敬的${name}，您已成功注册泓盈会员，会员卡号${cardNo}，欢迎光临！', type: '会员', status: '已通过', createTime: '2026-07-20 10:25:30' },
  { name: '验证码短信', content: '【泓盈】您的验证码为${code}，5分钟内有效，请勿泄露给他人。', type: '验证码', status: '已通过', createTime: '2026-07-19 14:30:45' },
  { name: '会员日提醒', content: '【泓盈】尊敬的${name}，本月会员日为${date}，可享双倍积分及专属折扣，敬请光临！', type: '营销', status: '已通过', createTime: '2026-07-18 11:20:22' },
  { name: '积分到期提醒', content: '【泓盈】尊敬的${name}，您的${points}积分将于${date}过期，请尽快兑换。', type: '通知', status: '审核中', createTime: '2026-07-17 16:45:18' },
  { name: '优惠券到账通知', content: '【泓盈】您获得一张${amount}元优惠券，有效期至${date}，请尽快使用。', type: '通知', status: '已通过', createTime: '2026-07-16 09:30:12' },
  { name: '生日祝福短信', content: '【泓盈】尊敬的${name}，祝您生日快乐！泓盈为您准备${gift}，请到店领取。', type: '营销', status: '已驳回', createTime: '2026-07-15 13:20:33' },
])

const templateCurrentPage = ref(1)
const templatePageSize = ref(10)
const templateTotal = ref(templateData.value.length)

// 充值记录
interface RechargeItem {
  orderNo: string
  packageName: string
  quantity: number
  payType: string
  smsCount: number
  amount: string
  status: string
  submitTime: string
  payVoucher: string
}

const rechargeData = ref<RechargeItem[]>([
  { orderNo: 'RC20260724001', packageName: '标准短信包5000条', quantity: 1, payType: '微信支付', smsCount: 5000, amount: '1,500.00', status: '已支付', submitTime: '2026-07-24 10:25:30', payVoucher: '已上传' },
  { orderNo: 'RC20260723002', packageName: '经济短信包10000条', quantity: 1, payType: '对公转账', smsCount: 10000, amount: '2,800.00', status: '已支付', submitTime: '2026-07-23 14:30:45', payVoucher: '已上传' },
  { orderNo: 'RC20260722003', packageName: '标准短信包5000条', quantity: 1, payType: '微信支付', smsCount: 5000, amount: '1,500.00', status: '待支付', submitTime: '2026-07-22 11:20:22', payVoucher: '' },
  { orderNo: 'RC20260721004', packageName: '赠送短信包1000条', quantity: 1, payType: '系统赠送', smsCount: 1000, amount: '0.00', status: '已支付', submitTime: '2026-07-21 16:45:18', payVoucher: '' },
  { orderNo: 'RC20260720005', packageName: '经济短信包10000条', quantity: 1, payType: '对公转账', smsCount: 10000, amount: '2,800.00', status: '已退款', submitTime: '2026-07-20 09:30:12', payVoucher: '已上传' },
  { orderNo: 'RC20260719006', packageName: '标准短信包5000条', quantity: 1, payType: '微信支付', smsCount: 5000, amount: '1,500.00', status: '已取消', submitTime: '2026-07-19 13:20:33', payVoucher: '' },
])

const rechargeFilter = reactive({
  dateRange: [] as string[],
  packageName: '',
  orderNo: '',
  payNo: '',
  status: ''
})

const rechargeFilteredData = computed(() => {
  let list = rechargeData.value
  if (rechargeFilter.packageName) list = list.filter(i => i.packageName.includes(rechargeFilter.packageName))
  if (rechargeFilter.orderNo) list = list.filter(i => i.orderNo.includes(rechargeFilter.orderNo))
  if (rechargeFilter.status) list = list.filter(i => i.status === rechargeFilter.status)
  return list
})

function rechargeStatusType(status: string) {
  if (status === '已支付') return 'success'
  if (status === '待支付') return 'warning'
  if (status === '已退款') return 'info'
  return 'danger'
}

function handleRechargeSearch() { ElMessage.success('筛选成功') }
function handleRechargeReset() {
  rechargeFilter.dateRange = []
  rechargeFilter.packageName = ''
  rechargeFilter.orderNo = ''
  rechargeFilter.payNo = ''
  rechargeFilter.status = ''
}
function handleViewVoucher(row: RechargeItem) {
  ElMessageBox.alert(`付款凭证：${row.payVoucher}`, `订单：${row.orderNo}`)
}
function handlePayNow(row: RechargeItem) {
  ElMessageBox.confirm(`确认继续支付订单【${row.orderNo}】吗?`, '提示', { type: 'warning' })
    .then(() => { row.status = '已支付'; ElMessage.success('支付成功') })
    .catch(() => {})
}
function handleViewRecharge(row: RechargeItem) {
  ElMessageBox.alert(`订单编号：${row.orderNo}\n套餐名称：${row.packageName}\n短信数量：${row.smsCount}\n实付金额：${row.amount}\n状态：${row.status}`, '充值记录详情')
}

// 提醒设置
const reminderForm = reactive({
  enable: '否',
  threshold: 1000,
  phone: ''
})

function handleSaveReminder() {
  if (reminderForm.enable === '是') {
    if (!reminderForm.phone) {
      ElMessage.warning('请填写接受手机号')
      return
    }
  }
  ElMessage.success('提醒设置保存成功')
}

function auditType(status: string) {
  if (status === '已通过') return 'success'
  if (status === '审核中') return 'warning'
  return 'danger'
}

// 模板弹窗
const templateVisible = ref(false)
const templateIsEdit = ref(false)
const templateTitle = computed(() => templateIsEdit.value ? '编辑模板' : '新建模板')
const templateForm = reactive<TemplateItem>({ name: '', content: '', type: '', status: '审核中', createTime: '' })

function handleAddTemplate() {
  templateIsEdit.value = false
  templateForm.name = ''
  templateForm.content = ''
  templateForm.type = ''
  templateForm.status = '审核中'
  templateForm.createTime = ''
  templateVisible.value = true
}
function handleViewTemplate(row: TemplateItem) {
  ElMessageBox.alert(row.content, `模板：${row.name}`)
}
function handleEditTemplate(row: TemplateItem) {
  templateIsEdit.value = true
  Object.assign(templateForm, row)
  templateVisible.value = true
}
function handleDeleteTemplate(row: TemplateItem) {
  ElMessageBox.confirm(`确认删除模板【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      templateData.value = templateData.value.filter(i => i.name !== row.name)
      ElMessage.success('删除成功')
    })
    .catch(() => {})
}
function handleSaveTemplate() {
  if (!templateForm.name || !templateForm.content || !templateForm.type) {
    ElMessage.warning('请填写完整信息')
    return
  }
  if (templateIsEdit.value) {
    const idx = templateData.value.findIndex(i => i.name === templateForm.name)
    if (idx > -1) Object.assign(templateData.value[idx], templateForm)
    ElMessage.success('修改成功')
  } else {
    templateForm.createTime = '2026-07-24 10:00:00'
    templateData.value.unshift({ ...templateForm })
    ElMessage.success('新建成功')
  }
  templateVisible.value = false
}
</script>

<style scoped lang="scss">
.table-container {
  background: #fff;
  padding: 16px 20px;
  border-radius: 4px;
}
.action-bar {
  padding: 0 0 12px;
  display: flex;
  gap: 10px;
}
.pagination-container {
  margin-top: 16px;
  display: flex;
  justify-content: flex-end;
}
.sms-stats {
  display: flex;
  gap: 16px;
  margin-bottom: 20px;
  flex-wrap: wrap;
}
.stat-card {
  flex: 1;
  min-width: 180px;
  background: #f5f7fa;
  border-radius: 6px;
  padding: 16px;
  text-align: center;
}
.stat-title {
  font-size: 14px;
  color: #909399;
  margin-bottom: 8px;
}
.stat-value {
  font-size: 28px;
  font-weight: 600;
  margin-bottom: 6px;
}
.stat-value.primary { color: #409eff; }
.stat-value.success { color: #67c23a; }
.stat-value.warning { color: #e6a23c; }
.stat-value.info { color: #909399; }
.stat-desc {
  font-size: 12px;
  color: #c0c4cc;
}
.filter-bar {
  padding: 0 0 12px;
}
.reminder-form {
  padding: 20px 0;
}
.form-tip {
  font-size: 12px;
  color: #909399;
  line-height: 1.5;
  margin-top: 4px;
}
.form-tip-inline {
  font-size: 12px;
  color: #909399;
  margin-left: 10px;
}
</style>
