<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" :model="filterForm">
        <el-form-item label="消息标题">
          <el-input v-model="filterForm.name" placeholder="请输入消息标题" clearable style="width: 200px" />
        </el-form-item>
        <el-form-item label="发送状态">
          <el-select v-model="filterForm.status" placeholder="请选择状态" clearable style="width: 140px">
            <el-option label="待审核" value="待审核" />
            <el-option label="待发送" value="待发送" />
            <el-option label="发送中" value="发送中" />
            <el-option label="部分成功" value="部分成功" />
            <el-option label="全部成功" value="全部成功" />
            <el-option label="全部失败" value="全部失败" />
            <el-option label="拒绝" value="拒绝" />
            <el-option label="草稿" value="草稿" />
          </el-select>
        </el-form-item>
        <el-form-item label="日期">
          <el-date-picker v-model="filterForm.date" type="date" placeholder="请选择日期" value-format="YYYY-MM-DD" style="width: 180px" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">筛选</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <div class="table-container">
      <div class="action-bar">
        <el-button type="primary" @click="handleAdd">
          <el-icon><component :is="'Plus'" /></el-icon>新建短信群发
        </el-button>
      </div>
      <el-table :data="filteredData" border stripe style="width: 100%">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="name" label="消息标题" min-width="160" />
        <el-table-column prop="content" label="短信内容" min-width="260" show-overflow-tooltip />
        <el-table-column prop="total" label="发送人数" width="100" align="center" />
        <el-table-column prop="sent" label="已送达" width="100" align="center" />
        <el-table-column prop="status" label="发送状态" width="110" align="center">
          <template #default="{ row }">
            <el-tag :type="statusType(row.status)" size="small">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="170" />
        <el-table-column label="操作" width="240" align="center" fixed="right">
          <template #default="{ row }">
            <el-button v-if="row.status === '待审核'" type="primary" link size="small" @click="handleAudit(row as any)">审核</el-button>
            <el-button v-if="row.status === '待发送' || row.status === '拒绝' || row.status === '草稿'" type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
            <el-button v-if="row.status === '待发送' || row.status === '拒绝' || row.status === '草稿'" type="warning" link size="small" @click="handleEdit(row as any)">编辑</el-button>
            <el-button v-if="row.status === '待发送' || row.status === '拒绝' || row.status === '草稿'" type="danger" link size="small" @click="handleDelete(row as any)">删除</el-button>
            <el-button v-if="row.status === '部分成功' || row.status === '全部失败'" type="success" link size="small" @click="handleResend(row as any)">重新发送</el-button>
            <el-button v-if="row.status === '部分成功' || row.status === '全部成功' || row.status === '全部失败'" type="primary" link size="small" @click="handleDetail(row as any)">详情</el-button>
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

    <el-dialog v-model="addVisible" :title="isEdit ? '编辑短信群发' : '新建短信群发'" width="720px">
      <el-form :model="addForm" label-width="120px">
        <el-divider content-position="left">第一步：基础设置</el-divider>
        <el-form-item label="* 消息标题" required>
          <el-input v-model="addForm.name" placeholder="请输入消息标题，最多20个字" maxlength="20" show-word-limit />
        </el-form-item>
        <el-form-item label="* 发送对象" required>
          <el-radio-group v-model="addForm.targetType">
            <el-radio value="全部会员">全部会员</el-radio>
            <el-radio value="指定会员群组">指定会员群组</el-radio>
            <el-radio value="指定会员等级">指定会员等级</el-radio>
            <el-radio value="指定用户">指定用户</el-radio>
          </el-radio-group>
          <div v-if="addForm.targetType" class="form-tip">
            <span v-if="addForm.targetType === '全部会员'">即全部有手机号的会员</span>
            <span v-if="addForm.targetType === '指定会员群组'">可选择已创建的会员群组</span>
            <span v-if="addForm.targetType === '指定会员等级'">可多选不同等级会员</span>
            <span v-if="addForm.targetType === '指定用户'">通过表格模板导入指定发送对象</span>
          </div>
          <div v-if="addForm.targetType" class="target-count">预计发送会员数：{{ addForm.estimatedCount }} 人</div>
        </el-form-item>
        <el-form-item label="计费门店">
          <el-select v-model="addForm.billingShops" multiple placeholder="请选择计费门店" style="width: 100%">
            <el-option label="洋湖水街总店" value="洋湖水街总店" />
            <el-option label="洋湖水街-瑞幸咖啡" value="洋湖水街-瑞幸咖啡" />
            <el-option label="天心阁古玩城-CoCo都可茶饮" value="天心阁古玩城-CoCo都可茶饮" />
            <el-option label="洋湖水街-福田店" value="洋湖水街-福田店" />
          </el-select>
        </el-form-item>
        <el-form-item label="计费方式">
          <el-radio-group v-model="addForm.billingType">
            <el-radio value="计费门店均分">计费门店均分</el-radio>
            <el-radio value="设置门店比例">设置门店比例</el-radio>
          </el-radio-group>
        </el-form-item>

        <el-divider content-position="left">第二步：群发内容</el-divider>
        <el-form-item label="短信签名">
          <el-input v-model="addForm.signature" disabled placeholder="显示当前正在使用中的短信签名" />
        </el-form-item>
        <el-form-item label="* 短信内容" required>
          <el-input v-model="addForm.content" type="textarea" :rows="5" placeholder="请输入短信群发内容，最多600个字符" maxlength="600" show-word-limit />
          <div class="form-tip">【短信签名】【拒收请回复R】为默认参数，无法删除。70个字符内算1条短信，超过70个字符时按每67个字符算1条短信</div>
          <div class="form-tip">预计占用短信条数：{{ estimatedSmsCount }} 条/人</div>
        </el-form-item>

        <el-divider content-position="left">第三步：发送设置</el-divider>
        <el-form-item label="发送方式">
          <el-radio-group v-model="addForm.sendType">
            <el-radio value="now">立即发送</el-radio>
            <el-radio value="timing">定时发送</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item v-if="addForm.sendType === 'timing'" label="定时发送时间" required>
          <el-date-picker v-model="addForm.sendTime" type="datetime" placeholder="请选择发送时间" value-format="YYYY-MM-DD HH:mm:ss" style="width: 100%" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="addVisible = false">取消</el-button>
        <el-button type="info" @click="handleSaveDraft">保存草稿</el-button>
        <el-button type="primary" @click="handleSubmitAudit">提交审核</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="detailVisible" title="群发详情" width="640px">
      <el-descriptions :column="2" border>
        <el-descriptions-item label="消息标题">{{ currentRow?.name }}</el-descriptions-item>
        <el-descriptions-item label="状态">{{ currentRow?.status }}</el-descriptions-item>
        <el-descriptions-item label="发送人数">{{ currentRow?.total }}</el-descriptions-item>
        <el-descriptions-item label="已送达">{{ currentRow?.sent }}</el-descriptions-item>
        <el-descriptions-item label="创建时间" :span="2">{{ currentRow?.createTime }}</el-descriptions-item>
        <el-descriptions-item label="短信内容" :span="2">{{ currentRow?.content }}</el-descriptions-item>
      </el-descriptions>
      <template #footer>
        <el-button @click="detailVisible = false">关闭</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="auditVisible" title="审核短信群发" width="640px">
      <el-descriptions :column="2" border v-if="auditRow">
        <el-descriptions-item label="消息标题">{{ auditRow.name }}</el-descriptions-item>
        <el-descriptions-item label="发送人数">{{ auditRow.total }}</el-descriptions-item>
        <el-descriptions-item label="短信内容" :span="2">{{ auditRow.content }}</el-descriptions-item>
      </el-descriptions>
      <el-form v-if="auditVisible" style="margin-top: 16px">
        <el-form-item label="审核结果">
          <el-radio-group v-model="auditForm.result">
            <el-radio value="通过">通过</el-radio>
            <el-radio value="拒绝">拒绝</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item v-if="auditForm.result === '拒绝'" label="拒绝理由" required>
          <el-input v-model="auditForm.reason" type="textarea" :rows="3" placeholder="请输入拒绝理由" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="auditVisible = false">取消</el-button>
        <el-button type="primary" @click="handleAuditSubmit">确认</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const filterForm = reactive({ name: '', status: '', date: '' })

const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(10)

interface SmsMassItem {
  name: string
  content: string
  total: number
  sent: number
  status: string
  createTime: string
  rejectReason?: string
}

const tableData = ref<SmsMassItem[]>([
  { name: '夏季促销会员通知', content: '【泓盈】夏季大促即将开始，全场低至5折，会员专享额外9折，敬请期待！【拒收请回复R】', total: 12560, sent: 12560, status: '全部成功', createTime: '2026-07-22 10:25:30' },
  { name: '会员日提醒', content: '【泓盈】本月会员日为7月25日，可享双倍积分及专属折扣，敬请光临！【拒收请回复R】', total: 8560, sent: 8560, status: '全部成功', createTime: '2026-07-21 14:30:45' },
  { name: '新品到货通知', content: '【泓盈】秋季新品已到店，欢迎到店选购，会员专享9折优惠。【拒收请回复R】', total: 15600, sent: 0, status: '待审核', createTime: '2026-07-24 09:15:20' },
  { name: '积分到期提醒', content: '【泓盈】您的500积分将于2026-12-31过期，请尽快兑换。【拒收请回复R】', total: 3260, sent: 0, status: '待发送', createTime: '2026-07-24 08:30:00' },
  { name: '生日祝福群发', content: '【泓盈】祝您生日快乐！泓盈为您准备精美礼品，请到店领取。【拒收请回复R】', total: 256, sent: 230, status: '部分成功', createTime: '2026-07-19 16:45:18' },
  { name: '优惠券到账通知', content: '【泓盈】您获得一张50元优惠券，有效期至2026-08-15，请尽快使用。【拒收请回复R】', total: 5680, sent: 0, status: '全部失败', createTime: '2026-07-18 09:30:12' },
  { name: '节日活动通知', content: '【泓盈】七夕佳节，泓盈为您精选浪漫好礼，凭消息到店可领小礼品。【拒收请回复R】', total: 18600, sent: 0, status: '拒绝', createTime: '2026-07-17 13:20:33', rejectReason: '内容不符合规范' },
  { name: '沉睡会员唤醒', content: '【泓盈】好久不见！泓盈为您准备专属回归礼，到店即送100积分。【拒收请回复R】', total: 4500, sent: 0, status: '草稿', createTime: '2026-07-15 15:45:08' },
  { name: '周年庆通知', content: '【泓盈】泓盈五周年庆典，全场满200减50，更多惊喜等着您！【拒收请回复R】', total: 20000, sent: 19500, status: '发送中', createTime: '2026-07-24 10:00:00' },
  { name: '周末特惠', content: '【泓盈】周末特惠，精选商品低至3折，仅限本周六日，快来选购吧！【拒收请回复R】', total: 8000, sent: 0, status: '草稿', createTime: '2026-07-23 18:00:00' },
])

const filteredData = computed(() => {
  let list = tableData.value
  if (filterForm.name) list = list.filter(i => i.name.includes(filterForm.name))
  if (filterForm.status) list = list.filter(i => i.status === filterForm.status)
  return list
})

function statusType(status: string) {
  if (status === '全部成功') return 'success'
  if (status === '待审核') return 'warning'
  if (status === '发送中' || status === '部分成功') return 'primary'
  if (status === '全部失败' || status === '拒绝') return 'danger'
  return 'info'
}

const addVisible = ref(false)
const isEdit = ref(false)
const addForm = reactive({
  name: '',
  targetType: '',
  estimatedCount: 0,
  billingShops: [] as string[],
  billingType: '计费门店均分',
  signature: '泓盈',
  content: '',
  sendType: 'now',
  sendTime: ''
})

const estimatedSmsCount = computed(() => {
  const len = (addForm.signature + addForm.content + '【拒收请回复R】').length
  if (len <= 70) return 1
  return Math.ceil((len - 70) / 67) + 1
})

const detailVisible = ref(false)
const currentRow = ref<SmsMassItem>()

const auditVisible = ref(false)
const auditRow = ref<SmsMassItem | null>(null)
const auditForm = reactive({ result: '通过', reason: '' })

function handleSearch() { ElMessage.success('筛选成功') }
function handleReset() { filterForm.name = ''; filterForm.status = ''; filterForm.date = '' }
function handleAdd() {
  isEdit.value = false
  addForm.name = ''
  addForm.targetType = ''
  addForm.estimatedCount = 0
  addForm.billingShops = []
  addForm.billingType = '计费门店均分'
  addForm.signature = '泓盈'
  addForm.content = ''
  addForm.sendType = 'now'
  addForm.sendTime = ''
  addVisible.value = true
}
function handleSaveDraft() {
  if (!addForm.name) {
    ElMessage.warning('请填写消息标题')
    return
  }
  tableData.value.unshift({
    name: addForm.name,
    content: '【泓盈】' + addForm.content + '【拒收请回复R】',
    total: addForm.estimatedCount || 1000,
    sent: 0,
    status: '草稿',
    createTime: '2026-07-24 10:00:00'
  })
  total.value = tableData.value.length
  addVisible.value = false
  ElMessage.success('草稿保存成功')
}
function handleSubmitAudit() {
  if (!addForm.name || !addForm.content) {
    ElMessage.warning('请填写完整信息')
    return
  }
  tableData.value.unshift({
    name: addForm.name,
    content: '【泓盈】' + addForm.content + '【拒收请回复R】',
    total: addForm.estimatedCount || 1000,
    sent: 0,
    status: '待审核',
    createTime: '2026-07-24 10:00:00'
  })
  total.value = tableData.value.length
  addVisible.value = false
  ElMessage.success('已提交审核')
}
function handleView(row: SmsMassItem) {
  currentRow.value = row
  detailVisible.value = true
}
function handleEdit(row: SmsMassItem) {
  isEdit.value = true
  addForm.name = row.name
  addForm.targetType = ''
  addForm.estimatedCount = row.total
  addForm.billingShops = []
  addForm.billingType = '计费门店均分'
  addForm.signature = '泓盈'
  addForm.content = row.content.replace('【泓盈】', '').replace('【拒收请回复R】', '')
  addForm.sendType = 'now'
  addForm.sendTime = ''
  addVisible.value = true
}
function handleDelete(row: SmsMassItem) {
  ElMessageBox.confirm('确认删除群发【' + row.name + '】吗?', '提示', { type: 'warning' })
    .then(() => {
      tableData.value = tableData.value.filter(i => i !== row)
      total.value = tableData.value.length
      ElMessage.success('删除成功')
    })
    .catch(() => {})
}
function handleResend(row: SmsMassItem) {
  ElMessageBox.confirm('确认对发送失败的会员重新发送短信吗?', '提示', { type: 'warning' })
    .then(() => { row.status = '发送中'; ElMessage.success('已重新发送') })
    .catch(() => {})
}
function handleDetail(row: SmsMassItem) {
  currentRow.value = row
  detailVisible.value = true
}
function handleAudit(row: SmsMassItem) {
  auditRow.value = row
  auditForm.result = '通过'
  auditForm.reason = ''
  auditVisible.value = true
}
function handleAuditSubmit() {
  if (!auditRow.value) return
  if (auditForm.result === '拒绝' && !auditForm.reason) {
    ElMessage.warning('请填写拒绝理由')
    return
  }
  if (auditForm.result === '通过') {
    auditRow.value.status = '待发送'
    ElMessage.success('审核已通过')
  } else {
    auditRow.value.status = '拒绝'
    auditRow.value.rejectReason = auditForm.reason
    ElMessage.success('已拒绝')
  }
  auditVisible.value = false
}
</script>

<style scoped lang="scss">
.filter-bar {
  background: #fff;
  padding: 16px 20px 0;
  border-radius: 4px;
  margin-bottom: 12px;
}
.table-container {
  background: #fff;
  padding: 0 20px 16px;
  border-radius: 4px;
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
.target-count {
  font-size: 13px;
  color: #409eff;
  margin-top: 6px;
  font-weight: 500;
}
</style>
