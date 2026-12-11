<template>
  <div class="audit-page">
    <!-- 顶部返回栏 -->
    <div class="audit-topbar">
      <el-button type="primary" plain @click="goBack"><el-icon><ArrowLeft /></el-icon>返回列表</el-button>
      <div class="topbar-title">拍小票积分审核</div>
      <el-button type="primary" @click="handleApprove">审核通过</el-button>
      <el-button type="danger" @click="handleReject">审核不通过</el-button>
    </div>

    <div class="audit-body">
      <!-- 左侧：小票信息 -->
      <div class="audit-left">
        <el-card shadow="never" class="audit-card">
          <template #header>
            <div class="card-header">
              <span><el-icon><Picture /></el-icon> 小票信息</span>
              <el-tag v-if="item" :type="getStatusType(item.status)" size="small" effect="dark">{{ item.status }}</el-tag>
            </div>
          </template>

          <div v-if="item" class="receipt-info">
            <div class="receipt-image">
              <el-image :src="item.imageUrl" fit="cover" style="width: 100%; height: 220px; border-radius: 6px" />
            </div>
            <el-descriptions :column="1" border class="info-desc">
              <el-descriptions-item label="小票单号">{{ item.orderNo || '-' }}</el-descriptions-item>
              <el-descriptions-item label="会员手机号">{{ item.memberPhone }}</el-descriptions-item>
              <el-descriptions-item label="会员卡号">{{ item.memberCardNo }}</el-descriptions-item>
              <!-- 门店名称：只读 -->
              <el-descriptions-item label="门店名称">
                <span class="readonly-value">{{ item.store }}</span>
              </el-descriptions-item>
              <!-- 消费时间：只读 -->
              <el-descriptions-item label="消费时间">
                <span class="readonly-value">{{ item.consumeTime || '-' }}</span>
              </el-descriptions-item>
              <!-- 支付方式：仅非AI识别时可编辑 -->
              <el-descriptions-item label="支付方式">
                <el-select v-if="!item.aiResult || !item.aiResult.includes('成功')" v-model="payType" placeholder="请选择支付方式" size="small" style="width: 180px">
                  <el-option label="微信" value="微信" />
                  <el-option label="支付宝" value="支付宝" />
                  <el-option label="银联" value="银联" />
                  <el-option label="数字人民币" value="数字人民币" />
                  <el-option label="其他" value="其他" />
                </el-select>
                <span v-else class="readonly-value">{{ item.payType || '-' }}</span>
              </el-descriptions-item>
              <el-descriptions-item label="消费金额">{{ item.amount }}元</el-descriptions-item>
              <el-descriptions-item label="赠送积分">{{ item.pointsAmount }}积分</el-descriptions-item>
              <el-descriptions-item label="积分倍数">{{ item.pointMultiple }}倍</el-descriptions-item>
              <el-descriptions-item label="AI识别结果">
                <el-tag v-if="item.aiResult" :type="item.aiResult.includes('成功') ? 'success' : 'warning'" size="small">{{ item.aiResult }}</el-tag>
                <span v-else>-</span>
              </el-descriptions-item>
              <el-descriptions-item label="上传时间">{{ item.createTime }}</el-descriptions-item>
            </el-descriptions>
          </div>
          <el-empty v-else description="未获取到小票信息" />
        </el-card>
      </div>

      <!-- 右侧：积分记录查询 -->
      <div class="audit-right">
        <el-card shadow="never" class="audit-card">
          <template #header>
            <div class="card-header">
              <span><el-icon><Search /></el-icon> 积分记录查询</span>
              <span class="query-tip">查询该门店 {{ rangeDays }} 天内的积分记录</span>
            </div>
          </template>

          <!-- 时间范围配置 -->
          <div class="range-config">
            <el-form inline>
              <el-form-item label="查询时间范围">
                <el-date-picker v-model="range" type="datetimerange" range-separator="至" start-placeholder="开始时间" end-placeholder="结束时间" value-format="YYYY-MM-DD HH:mm:ss" :clearable="false" @change="handleRangeChange" />
              </el-form-item>
              <el-form-item label="范围调整">
                <el-input-number v-model="rangeDays" :min="1" :max="30" @change="applyRangeDays" />
                <span class="range-unit">天</span>
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="handleQuery"><el-icon><Search /></el-icon>查询</el-button>
              </el-form-item>
            </el-form>
          </div>

          <!-- 查询结果统计 -->
          <div class="result-stats">
            <el-alert v-if="!queryDone" type="info" :closable="false" show-icon title="请配置时间范围后点击「查询」，查看该门店在此时间段内的积分记录" />
            <el-alert v-else-if="queryResults.length === 0" type="warning" :closable="false" show-icon :title="`该时间范围内未查询到【${item?.store}】的积分记录，请核实小票信息`" />
            <template v-else>
              <div class="stat-line">
                <span class="stat-item">共 <b>{{ queryResults.length }}</b> 条积分记录</span>
                <span class="stat-item">累计积分 <b class="num-primary">{{ sumPoints }}</b></span>
                <el-tag v-if="hasAnomaly" type="danger" size="small" effect="dark"><el-icon><Warning /></el-icon> 存在异常记录</el-tag>
                <el-tag v-else type="success" size="small" effect="dark">无异常</el-tag>
              </div>
            </template>
          </div>

          <!-- 积分记录表格 -->
          <el-table v-if="queryDone && queryResults.length > 0" :data="queryResults" stripe border v-loading="loading" max-height="420">
            <el-table-column type="index" label="#" width="50" align="center" />
            <el-table-column prop="orderNo" label="记录单号" min-width="160" show-overflow-tooltip />
            <el-table-column prop="consumeTime" label="消费时间" width="160" show-overflow-tooltip />
            <el-table-column prop="amount" label="消费金额" width="100" align="right">
              <template #default="{ row }">¥{{ row.amount }}</template>
            </el-table-column>
            <el-table-column prop="pointsAmount" label="积分" width="90" align="center" />
            <el-table-column label="状态" width="100" align="center">
              <template #default="{ row }">
                <el-tag :type="row.status === '审核通过' ? 'success' : row.status === '待审核' ? 'warning' : 'danger'" size="small">{{ row.status }}</el-tag>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </div>
    </div>

    <!-- 驳回原因对话框 -->
    <el-dialog v-model="rejectVisible" title="审核不通过" width="500px">
      <div class="reject-tip">请选择不通过原因：</div>
      <el-checkbox-group v-model="rejectReasons" class="reject-checkbox-group">
        <el-checkbox v-for="r in rejectReasonList" :key="r" :label="r" :value="r" class="reject-checkbox">{{ r }}</el-checkbox>
      </el-checkbox-group>
      <template #footer>
        <el-button @click="rejectVisible = false">取消</el-button>
        <el-button type="danger" @click="confirmReject">确认驳回</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'

const route = useRoute()
const router = useRouter()

interface ReceiptPointItem {
  orderNo: string
  tradeNo: string
  payType: string
  memberPhone: string
  memberCardNo: string
  store: string
  shop: string
  shopReceiptName: string
  imageUrl: string
  consumeTime: string
  amount: number
  pointsAmount: number
  pointMultiple: number
  giftStatus: string
  status: string
  rejectReason: string
  auditTime: string
  createTime: string
  aiResult: string
}

// 接收路由参数中的小票数据（orderNo），从本地数据源读取
const item = ref<ReceiptPointItem | null>(null)
const payType = ref('')
const rangeDays = ref(3)
const range = ref<[string, string]>([dateStr(-3), dateStr(1)])
const loading = ref(false)
const queryDone = ref(false)
const queryResults = ref<any[]>([])
const rejectVisible = ref(false)
const rejectReasons = ref<string[]>([])

const rejectReasonList = [
  '该店铺不参与积分',
  '该小票无效',
  '小票信息不完整',
  '该图片无效（非小票照片）',
  '该小票需到服务台补积分',
  '上传小票商户与选择积分商户不符',
  '该小票已积分',
  '该小票已过期（7天内有效）',
  '客服已手动为您补积分',
  '无消费商铺名称，请重新上传小票！',
  '抱歉，重打小票无法积分！',
  '抱歉，该消费门店无法积分！',
  '抱歉，充值卡后期消费不积分！',
  '其他',
]

// 本地小票数据源（与列表页保持一致）
const receiptRecords = ref<ReceiptPointItem[]>([
  { orderNo: 'RP20260724001', tradeNo: 'WX240724001', payType: '微信', memberPhone: '138****8888', memberCardNo: 'LW20260001', store: '洋湖水街-瑞幸咖啡', shop: '超市', shopReceiptName: '常兴超市', imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=receipt%20shopping%20ticket%20receipt%20paper%20document&image_size=square', consumeTime: '2026-07-24 10:20:00', amount: 156.50, pointsAmount: 78, pointMultiple: 1, giftStatus: '成功', status: '审核通过', rejectReason: '', auditTime: '2026-07-24 10:30:00', createTime: '2026-07-24 10:25:30', aiResult: '识别成功-已自动积分' },
  { orderNo: 'RP20260724002', tradeNo: '', payType: '', memberPhone: '139****6666', memberCardNo: 'LW20260002', store: '洋湖水街-瑞幸咖啡', shop: '餐饮', shopReceiptName: '常兴美食广场', imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=shopping%20receipt%20paper%20invoice&image_size=square', consumeTime: '2026-07-24 09:25:00', amount: 88.00, pointsAmount: 0, pointMultiple: 1, giftStatus: '失败', status: '待审核', rejectReason: '', auditTime: '', createTime: '2026-07-24 09:30:15', aiResult: '识别成功-未自动积分' },
  { orderNo: 'RP20260723001', tradeNo: 'ZFB230724001', payType: '支付宝', memberPhone: '137****5555', memberCardNo: 'LW20260003', store: '洋湖水街-麦当劳', shop: '服装', shopReceiptName: '购物公园服装', imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=retail%20store%20receipt%20paper&image_size=square', consumeTime: '2026-07-23 18:40:00', amount: 599.00, pointsAmount: 299, pointMultiple: 1, giftStatus: '成功', status: '审核通过', rejectReason: '', auditTime: '2026-07-23 19:00:00', createTime: '2026-07-23 18:45:22', aiResult: '识别成功-已自动积分' },
  { orderNo: 'RP20260723002', tradeNo: '', payType: '', memberPhone: '135****3333', memberCardNo: 'LW20260004', store: '洋湖水街-罗森', shop: '珠宝', shopReceiptName: '中心珠宝专柜', imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mall%20shopping%20receipt&image_size=square', consumeTime: '2026-07-23 14:25:00', amount: 3200.00, pointsAmount: 0, pointMultiple: 1, giftStatus: '失败', status: '审核不通过', rejectReason: '该小票无效', auditTime: '2026-07-23 15:00:00', createTime: '2026-07-23 14:30:18', aiResult: '识别不成功' },
  { orderNo: 'RP20260722001', tradeNo: 'YL220724001', payType: '银联', memberPhone: '136****2222', memberCardNo: 'LW20260005', store: '洋湖水街-瑞幸咖啡', shop: '数码', shopReceiptName: '常兴数码', imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=supermarket%20receipt%20paper&image_size=square', consumeTime: '2026-07-22 16:15:00', amount: 268.00, pointsAmount: 134, pointMultiple: 1, giftStatus: '成功', status: '审核通过', rejectReason: '', auditTime: '2026-07-22 16:30:00', createTime: '2026-07-22 16:20:08', aiResult: '识别成功-已自动积分' },
  { orderNo: 'RP20260721001', tradeNo: '', payType: '', memberPhone: '138****1111', memberCardNo: 'LW20260006', store: '洋湖水街-麦当劳', shop: '超市', shopReceiptName: '购物公园超市', imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=department%20store%20receipt&image_size=square', consumeTime: '2026-07-21 09:25:00', amount: 45.50, pointsAmount: 0, pointMultiple: 1, giftStatus: '失败', status: '待审核', rejectReason: '', auditTime: '', createTime: '2026-07-21 09:30:42', aiResult: '识别成功-未自动积分' },
  { orderNo: 'RP20260720001', tradeNo: '', payType: '', memberPhone: '139****7777', memberCardNo: 'LW20260007', store: '洋湖水街-罗森', shop: '服装', shopReceiptName: '中心服装', imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=clothing%20store%20receipt&image_size=square', consumeTime: '2026-07-20 13:10:00', amount: 0, pointsAmount: 0, pointMultiple: 1, giftStatus: '失败', status: '已取消', rejectReason: '', auditTime: '', createTime: '2026-07-20 13:15:30', aiResult: '' },
])

// 该门店同时间段的积分记录（模拟数据，含正常与异常）
const pointRecords = ref<any[]>([
  { orderNo: 'PT20260723001', consumeTime: '2026-07-23 09:20:00', amount: 88.00, pointsAmount: 44, status: '审核通过' },
  { orderNo: 'PT20260723002', consumeTime: '2026-07-23 10:05:00', amount: 3200.00, pointsAmount: 0, status: '审核不通过' },
  { orderNo: 'PT20260723003', consumeTime: '2026-07-23 12:40:00', amount: 156.50, pointsAmount: 78, status: '审核通过' },
  { orderNo: 'PT20260723004', consumeTime: '2026-07-23 14:25:00', amount: 268.00, pointsAmount: 134, status: '审核通过' },
  { orderNo: 'PT20260723005', consumeTime: '2026-07-23 18:40:00', amount: 45.50, pointsAmount: 0, status: '待审核' },
])

const sumPoints = computed(() => queryResults.value.reduce((s: number, r: any) => s + (r.pointsAmount || 0), 0))
const hasAnomaly = computed(() => queryResults.value.some((r: any) => r.status === '审核不通过' || r.status === '待审核'))

function dateStr(days: number): string {
  const d = new Date()
  d.setDate(d.getDate() + days)
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} 00:00:00`
}

function applyRangeDays() {
  const end = new Date()
  const start = new Date()
  start.setDate(end.getDate() - rangeDays.value)
  range.value = [formatDt(start), formatDt(end)]
}

function formatDt(d: Date): string {
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`
}

function handleRangeChange() {
  // 根据选中范围换算天数（取整）
  if (range.value && range.value[0] && range.value[1]) {
    const diff = (new Date(range.value[1]).getTime() - new Date(range.value[0]).getTime()) / 86400000
    rangeDays.value = Math.max(1, Math.round(diff))
  }
}

function handleQuery() {
  if (!item.value) { ElMessage.warning('未获取到小票信息'); return }
  if (!range.value || !range.value[0] || !range.value[1]) { ElMessage.warning('请选择查询时间范围'); return }
  loading.value = true
  queryDone.value = false
  setTimeout(() => {
    // 模拟按门店+时间范围过滤
    queryResults.value = pointRecords.value.filter((r: any) => {
      const t = new Date(r.consumeTime.replace(/-/g, '/')).getTime()
      return t >= new Date(range.value![0].replace(/-/g, '/')).getTime() && t <= new Date(range.value![1].replace(/-/g, '/')).getTime()
    })
    loading.value = false
    queryDone.value = true
  }, 400)
}

function goBack() {
  router.push('/marketing/receipt-point')
}

function getStatusType(status: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' {
  if (status === '审核通过') return 'success'
  if (status === '待审核') return 'warning'
  if (status === '已取消') return 'info'
  return 'danger'
}

function handleApprove() {
  if (!item.value) return
  ElMessageBox.confirm(`确认审核通过吗？审核通过后将赠送${item.value.pointsAmount}积分。`, '提示', { type: 'warning' })
    .then(() => {
      item.value!.status = '审核通过'
      item.value!.auditTime = new Date().toLocaleString('zh-CN')
      item.value!.giftStatus = '成功'
      ElMessage.success('审核通过，积分赠送成功')
    }).catch(() => {})
}

function handleReject() {
  rejectReasons.value = []
  rejectVisible.value = true
}

function confirmReject() {
  if (rejectReasons.value.length === 0) { ElMessage.warning('请选择不通过原因'); return }
  if (item.value) {
    item.value.status = '审核不通过'
    item.value.auditTime = new Date().toLocaleString('zh-CN')
    item.value.giftStatus = '失败'
    item.value.rejectReason = rejectReasons.value.join('；')
    ElMessage.success('已驳回')
  }
  rejectVisible.value = false
}

onMounted(() => {
  const orderNo = route.query.orderNo as string
  if (orderNo) {
    item.value = receiptRecords.value.find((r) => r.orderNo === orderNo) || null
  } else {
    // 兜底：默认取一条待审核记录
    item.value = receiptRecords.value.find((r) => r.status === '待审核') || receiptRecords.value[0] || null
  }
  if (item.value) {
    payType.value = item.value.payType || ''
    range.value = [dateStr(-3), dateStr(1)]
  }
})
</script>

<style scoped lang="scss">
.audit-page {
  padding: 16px;
  background: #f5f7fa;
  min-height: 100%;
}
.audit-topbar {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
  .topbar-title {
    flex: 1;
    font-size: 18px;
    font-weight: 600;
    color: #303133;
  }
}
.audit-body {
  display: flex;
  gap: 16px;
  align-items: flex-start;
}
.audit-left {
  width: 380px;
  flex-shrink: 0;
}
.audit-right {
  flex: 1;
  min-width: 0;
}
.audit-card {
  border-radius: 8px;
}
.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 14px;
  font-weight: 600;
  color: #303133;
}
.query-tip {
  font-size: 12px;
  color: #909399;
  font-weight: 400;
}
.receipt-info {
  .receipt-image {
    margin-bottom: 12px;
  }
}
.readonly-value {
  color: #303133;
  font-weight: 500;
}
.range-config {
  padding: 4px 0 8px;
  .range-unit {
    margin-left: 8px;
    color: #909399;
    font-size: 13px;
  }
}
.result-stats {
  margin-bottom: 12px;
  .stat-line {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 10px 12px;
    background: #fafbfc;
    border: 1px solid #eef0f3;
    border-radius: 6px;
    font-size: 13px;
    color: #606266;
  }
  .stat-item {
    .num-primary {
      color: #f59e0b;
    }
  }
}
.reject-tip {
  font-size: 14px;
  color: #303133;
  margin-bottom: 12px;
}
.reject-checkbox-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.reject-checkbox {
  margin-right: 0;
}
</style>
