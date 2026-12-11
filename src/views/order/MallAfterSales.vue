<template>
  <BaseListPage
    :filters="filters"
    :columns="columns"
    :data="filteredData"
    :tabs="tabs"
    show-index
    show-action
    :action-width="160"
    @tab-change="handleTabChange"
  >
    <template #extra-filter>
      <div class="quick-date-bar">
        <span class="quick-date-label">快捷日期：</span>
        <el-button
          v-for="btn in quickDateButtons"
          :key="btn.value"
          :type="activeQuickDate === btn.value ? 'primary' : ''"
          size="small"
          @click="handleQuickDate(btn.value)"
        >{{ btn.label }}</el-button>
      </div>
    </template>
    <template #action-bar>
      <el-button @click="handleExportCoupon">
        <el-icon><component :is="'Download'" /></el-icon>
        <span>导出券码级</span>
      </el-button>
      <el-button @click="handleExportOrder">
        <el-icon><component :is="'Download'" /></el-icon>
        <span>导出订单级</span>
      </el-button>
    </template>
    <template #type="{ row }">
      <el-tag size="small">{{ row.type }}</el-tag>
    </template>
    <template #status="{ row }">
      <el-tag :type="statusType(row.status)" size="small">{{ row.status }}</el-tag>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
      <el-button v-if="row.status === '待审核'" type="success" link size="small" @click="handleAudit(row)">审核</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="detailVisible" width="880px" :close-on-click-modal="false" class="after-sales-detail">
    <template #header>
      <div class="detail-header">
        <div class="header-left">
          <el-tag :type="detailStatusType(currentItem?.status)" size="large" effect="dark" class="status-tag">
            {{ currentItem?.status }}
          </el-tag>
          <div class="header-meta">
            <div class="meta-row">
              <span class="meta-label">售后单号：</span>
              <span class="meta-value">{{ currentItem?.afterNo }}</span>
              <el-button link type="primary" size="small" class="copy-btn" @click="copyAfterNo">
                <el-icon><component :is="'CopyDocument'" /></el-icon>
                <span>复制</span>
              </el-button>
            </div>
            <div class="meta-row">
              <span class="meta-label">原订单号：</span>
              <span class="meta-value link-text" @click="goOrderDetail">{{ currentItem?.orderNo }}</span>
            </div>
            <div class="meta-row">
              <span class="meta-label">申请时间：</span>
              <span class="meta-value">{{ currentItem?.applyTime }}</span>
            </div>
          </div>
        </div>
        <div class="header-right">
          <template v-if="currentItem?.status === '待审核'">
            <el-button type="success" @click="handleApprove">
              <el-icon><component :is="'Check'" /></el-icon>
              <span>同意售后</span>
            </el-button>
            <el-button type="danger" @click="handleReject">
              <el-icon><component :is="'Close'" /></el-icon>
              <span>拒绝售后</span>
            </el-button>
            <el-button @click="handleContactBuyer">
              <el-icon><component :is="'Message'" /></el-icon>
              <span>联系买家</span>
            </el-button>
          </template>
          <template v-else-if="currentItem?.status === '协商中'">
            <el-button type="success" @click="handleConfirmReceive">
              <el-icon><component :is="'Box'" /></el-icon>
              <span>确认收货</span>
            </el-button>
            <el-button type="danger" @click="handleRejectReceive">
              <el-icon><component :is="'Close'" /></el-icon>
              <span>拒绝收货</span>
            </el-button>
          </template>
          <template v-else-if="currentItem?.status === '已通过'">
            <el-button type="success" @click="handleConfirmRefund">
              <el-icon><component :is="'Wallet'" /></el-icon>
              <span>确认退款</span>
            </el-button>
          </template>
          <template v-else>
            <el-button type="info" @click="handleClose">
              <el-icon><component :is="'SwitchButton'" /></el-icon>
              <span>关闭售后</span>
            </el-button>
          </template>
        </div>
      </div>
    </template>

    <div class="detail-body">
      <el-card class="info-card" shadow="never">
        <template #header>
          <div class="card-title">
            <el-icon class="title-icon"><component :is="'Document'" /></el-icon>
            <span>基础信息</span>
          </div>
        </template>
        <el-descriptions :column="2" border size="default">
          <el-descriptions-item label="售后类型">
            <el-tag :type="currentItem?.type === '退货退款' ? 'danger' : 'warning'" effect="light">
              {{ currentItem?.type }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="期望处理方式">
            <span>{{ detailInfo.expectHandle }}</span>
          </el-descriptions-item>
          <el-descriptions-item label="退款原因" :span="2">
            <div class="reason-wrap">
              <el-tag type="info" effect="plain" class="reason-tag">{{ currentItem?.reason }}</el-tag>
              <span class="reason-desc">{{ detailInfo.reasonDetail }}</span>
            </div>
          </el-descriptions-item>
          <el-descriptions-item label="申请人">
            <div class="applicant">
              <el-avatar :size="28" class="applicant-avatar">{{ detailInfo.applicantName?.charAt(0) }}</el-avatar>
              <span class="applicant-name">{{ detailInfo.applicantName }}</span>
            </div>
          </el-descriptions-item>
          <el-descriptions-item label="联系电话">
            <span>{{ detailInfo.applicantPhone }}</span>
          </el-descriptions-item>
          <el-descriptions-item label="会员等级">
            <el-tag type="primary" effect="plain">{{ detailInfo.memberLevel }}</el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="提交时间">
            <span>{{ currentItem?.applyTime }}</span>
          </el-descriptions-item>
        </el-descriptions>
      </el-card>

      <el-card class="info-card" shadow="never">
        <template #header>
          <div class="card-title">
            <el-icon class="title-icon"><component :is="'Goods'" /></el-icon>
            <span>退款商品清单</span>
          </div>
        </template>
        <el-table :data="goodsList" border stripe size="default" class="goods-table">
          <el-table-column label="商品信息" min-width="260">
            <template #default="{ row }">
              <div class="goods-cell">
                <el-image :src="row.image" :preview-src-list="[row.image]" fit="cover" class="goods-image" lazy />
                <div class="goods-info">
                  <div class="goods-name">{{ row.name }}</div>
                  <div class="goods-spec">{{ row.spec }}</div>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="单价" width="100" align="right">
            <template #default="{ row }">¥{{ row.price.toFixed(2) }}</template>
          </el-table-column>
          <el-table-column label="购买数量" width="90" align="center">
            <template #default="{ row }">{{ row.qty }}</template>
          </el-table-column>
          <el-table-column label="可退数量" width="90" align="center">
            <template #default="{ row }">
              <span class="refundable-qty">{{ row.refundableQty }}</span>
            </template>
          </el-table-column>
          <el-table-column label="退货数量" width="110" align="center">
            <template #default="{ row, $index }">
              <el-input-number
                v-model="row.returnQty"
                :min="0"
                :max="row.refundableQty"
                size="small"
                :controls="true"
                @change="calcGoodsTotal($index)"
              />
            </template>
          </el-table-column>
          <el-table-column label="小计" width="110" align="right">
            <template #default="{ row }">
              <span class="goods-subtotal">¥{{ (row.price * row.returnQty).toFixed(2) }}</span>
            </template>
          </el-table-column>
        </el-table>
        <div class="goods-footer">
          <div class="goods-total">
            <span class="label">商品小计：</span>
            <span class="value">¥{{ goodsTotalAmount.toFixed(2) }}</span>
          </div>
        </div>
      </el-card>

      <el-card class="info-card" shadow="never">
        <template #header>
          <div class="card-title">
            <el-icon class="title-icon"><component :is="'Money'" /></el-icon>
            <span>退款金额</span>
          </div>
        </template>
        <div class="amount-list">
          <div class="amount-row">
            <span class="amount-label">商品小计</span>
            <span class="amount-value">¥{{ goodsTotalAmount.toFixed(2) }}</span>
          </div>
          <div class="amount-row">
            <span class="amount-label">退运费</span>
            <span class="amount-value">¥{{ detailInfo.shippingFee.toFixed(2) }}</span>
          </div>
          <div class="amount-row">
            <span class="amount-label">优惠补偿</span>
            <span class="amount-value">¥{{ detailInfo.compensation.toFixed(2) }}</span>
          </div>
          <el-divider class="amount-divider" />
          <div class="amount-row total-row">
            <span class="amount-label">本次退款总金额</span>
            <span class="amount-value total-value">¥{{ refundTotalAmount.toFixed(2) }}</span>
          </div>
        </div>
        <div class="refund-meta">
          <div class="meta-item">
            <span class="meta-label">退款方式：</span>
            <el-tag type="primary" effect="plain" size="small">{{ detailInfo.refundMethod }}</el-tag>
          </div>
          <div class="meta-item">
            <span class="meta-label">退款账户：</span>
            <span class="meta-value">{{ detailInfo.refundAccount }}</span>
          </div>
          <div class="meta-item">
            <span class="meta-label">预计到账：</span>
            <span class="meta-value eta">{{ detailInfo.eta }}</span>
          </div>
        </div>
      </el-card>

      <el-card class="info-card" shadow="never">
        <template #header>
          <div class="card-title">
            <el-icon class="title-icon"><component :is="'Picture'" /></el-icon>
            <span>用户上传凭证</span>
          </div>
        </template>
        <div class="voucher-grid">
          <el-image
            v-for="(img, idx) in voucherImages"
            :key="idx"
            :src="img"
            :preview-src-list="voucherImages"
            :initial-index="idx"
            fit="cover"
            class="voucher-image"
            lazy
          />
        </div>
        <div v-if="detailInfo.videoUrl" class="video-wrap">
          <div class="video-label">
            <el-icon><component :is="'VideoCamera'" /></el-icon>
            <span>用户上传视频</span>
          </div>
          <div class="video-placeholder">
            <el-icon class="video-icon"><component :is="'VideoPlay'" /></el-icon>
            <span>视频凭证（点击播放）</span>
          </div>
        </div>
        <el-empty v-if="voucherImages.length === 0 && !detailInfo.videoUrl" description="用户暂未上传凭证" :image-size="80" />
      </el-card>

      <el-card class="info-card" shadow="never">
        <template #header>
          <div class="card-title">
            <el-icon class="title-icon"><component :is="'Clock'" /></el-icon>
            <span>处理记录</span>
          </div>
        </template>
        <el-timeline class="process-timeline">
          <el-timeline-item
            v-for="(item, idx) in processList"
            :key="idx"
            :timestamp="item.time"
            :type="item.type"
            :hollow="item.hollow"
            placement="top"
          >
            <div class="timeline-content">
              <div class="timeline-title">{{ item.title }}</div>
              <div v-if="item.operator" class="timeline-operator">操作人：{{ item.operator }}</div>
              <div v-if="item.remark" class="timeline-remark">备注：{{ item.remark }}</div>
              <div v-if="item.countdown" class="timeline-countdown">
                <el-icon><component :is="'Timer'" /></el-icon>
                <span>处理截止倒计时：{{ item.countdown }}</span>
              </div>
            </div>
          </el-timeline-item>
        </el-timeline>
        <div class="merchant-remark">
          <div class="remark-label">
            <el-icon><component :is="'EditPen'" /></el-icon>
            <span>商家处理备注</span>
          </div>
          <div class="remark-history">
            <div v-for="(r, idx) in remarkList" :key="idx" class="remark-item">
              <span class="remark-time">{{ r.time }}</span>
              <span class="remark-op">{{ r.operator }}：</span>
              <span class="remark-text">{{ r.content }}</span>
            </div>
          </div>
          <el-input
            v-model="newRemark"
            type="textarea"
            :rows="3"
            maxlength="200"
            show-word-limit
            placeholder="请输入处理备注（选填），用于记录本次操作的说明"
            class="remark-input"
          />
        </div>
      </el-card>
    </div>

    <template #footer>
      <div class="detail-footer">
        <div class="footer-left">
          <el-button @click="handlePrint">
            <el-icon><component :is="'Printer'" /></el-icon>
            <span>打印售后单</span>
          </el-button>
        </div>
        <div class="footer-right">
          <el-button @click="detailVisible = false">关闭</el-button>
          <template v-if="currentItem?.status === '待审核'">
            <el-button type="danger" @click="handleReject">拒绝售后</el-button>
            <el-button type="success" @click="handleApprove">同意售后</el-button>
          </template>
          <template v-else-if="currentItem?.status === '协商中'">
            <el-button type="danger" @click="handleRejectReceive">拒绝收货</el-button>
            <el-button type="success" @click="handleConfirmReceive">确认收货</el-button>
          </template>
          <template v-else-if="currentItem?.status === '已通过'">
            <el-button type="success" @click="handleConfirmRefund">确认退款</el-button>
          </template>
          <template v-else-if="currentItem?.status === '已退款' || currentItem?.status === '已拒绝'">
            <el-button type="info" @click="handleClose">关闭售后</el-button>
          </template>
        </div>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive, computed, watch } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'

interface MallAfterSalesItem {
  afterNo: string
  orderNo: string
  member: string
  type: string
  refundAmount: number
  reason: string
  status: string
  applyTime: string
  finishTime: string
  saleOrderNo: string
  couponPackageName: string
  couponPackageCode: string
  couponCode: string
}

interface GoodsItem {
  id: string
  name: string
  spec: string
  image: string
  price: number
  qty: number
  refundableQty: number
  returnQty: number
}

interface ProcessItem {
  title: string
  time: string
  type?: 'primary' | 'success' | 'warning' | 'danger' | 'info'
  hollow?: boolean
  operator?: string
  remark?: string
  countdown?: string
}

interface RemarkItem {
  time: string
  operator: string
  content: string
}

const tabs = [
  { name: 'all', label: '全部' },
  { name: '退款中', label: '退款中' },
  { name: '退款完成', label: '退款完成' },
]

const activeTab = ref('all')

const quickDateButtons = [
  { label: '今天', value: 'today' },
  { label: '昨天', value: 'yesterday' },
  { label: '近7天', value: '7days' },
  { label: '近30天', value: '30days' },
]

const activeQuickDate = ref('')

function getDateRange(type: string): [string, string] {
  const now = new Date()
  const fmt = (d: Date) => d.toISOString().slice(0, 10)
  const start = new Date(now)
  const end = new Date(now)
  if (type === 'today') return [fmt(start), fmt(end)]
  if (type === 'yesterday') {
    start.setDate(start.getDate() - 1)
    end.setDate(end.getDate() - 1)
    return [fmt(start), fmt(end)]
  }
  if (type === '7days') { start.setDate(start.getDate() - 6); return [fmt(start), fmt(end)] }
  if (type === '30days') { start.setDate(start.getDate() - 29); return [fmt(start), fmt(end)] }
  return ['', '']
}

const filterForm = reactive<Record<string, any>>({
  applyTime: [],
  finishTime: [],
  saleOrderNo: '',
  afterNo: '',
  memberPhone: '',
  couponPackageName: '',
  couponPackageCode: '',
  couponCode: '',
})

const filters = [
  { prop: 'applyTime', label: '申请时间', type: 'daterange' as const },
  { prop: 'finishTime', label: '完成时间', type: 'daterange' as const },
  { prop: 'saleOrderNo', label: '销售单号', type: 'input' as const },
  { prop: 'afterNo', label: '售后单号', type: 'input' as const },
  { prop: 'memberPhone', label: '会员手机号', type: 'input' as const },
  { prop: 'couponPackageName', label: '券包名称', type: 'input' as const },
  { prop: 'couponPackageCode', label: '券包编码', type: 'input' as const },
  { prop: 'couponCode', label: '券码', type: 'input' as const },
]

const columns = [
  { prop: 'afterNo', label: '售后单号', width: 170 },
  { prop: 'orderNo', label: '原订单号', width: 170 },
  { prop: 'member', label: '会员', minWidth: 120 },
  { prop: 'type', label: '售后类型', width: 110, align: 'center' as const, slot: 'type' },
  { prop: 'refundAmount', label: '退款金额', width: 120, align: 'right' as const, formatter: (_r: any, _c: any, val: number) => `¥${val.toFixed(2)}` },
  { prop: 'reason', label: '申请原因', minWidth: 160 },
  { prop: 'status', label: '状态', width: 100, align: 'center' as const, slot: 'status' },
  { prop: 'applyTime', label: '申请时间', width: 170 },
]

const allTableData = ref<MallAfterSalesItem[]>([
  { afterNo: 'MA20260724001', orderNo: 'MS20260723001', member: '赵敏', type: '退货退款', refundAmount: 699.00, reason: '商品尺寸不合适', status: '退款中', applyTime: '2026-07-24 09:10:25', finishTime: '', saleOrderNo: 'MS20260723001', couponPackageName: '夏日特惠券包', couponPackageCode: 'CPKG001', couponCode: 'CPN001' },
  { afterNo: 'MA20260724002', orderNo: 'MS20260722001', member: '吴美玲', type: '仅退款', refundAmount: 129.00, reason: '未按约定时间发货', status: '退款中', applyTime: '2026-07-24 08:45:12', finishTime: '', saleOrderNo: 'MS20260722001', couponPackageName: '满减券包', couponPackageCode: 'CPKG002', couponCode: 'CPN002' },
  { afterNo: 'MA20260723001', orderNo: 'MS20260720001', member: '冯刚', type: '换货', refundAmount: 0.00, reason: '商品颜色发错', status: '退款完成', applyTime: '2026-07-23 16:20:33', finishTime: '2026-07-25 10:30:00', saleOrderNo: 'MS20260720001', couponPackageName: '新人礼包', couponPackageCode: 'CPKG003', couponCode: 'CPN003' },
  { afterNo: 'MA20260723002', orderNo: 'MS20260719001', member: '朱伟', type: '退货退款', refundAmount: 399.00, reason: '质量问题', status: '退款完成', applyTime: '2026-07-23 14:15:08', finishTime: '2026-07-24 15:00:00', saleOrderNo: 'MS20260719001', couponPackageName: '', couponPackageCode: '', couponCode: '' },
  { afterNo: 'MA20260722001', orderNo: 'MS20260720002', member: '杨静', type: '仅退款', refundAmount: 89.00, reason: '不想要了', status: '退款中', applyTime: '2026-07-22 11:30:55', finishTime: '', saleOrderNo: 'MS20260720002', couponPackageName: '夏日特惠券包', couponPackageCode: 'CPKG001', couponCode: 'CPN004' },
  { afterNo: 'MA20260722002', orderNo: 'MS20260724003', member: '黄丽萍', type: '换货', refundAmount: 0.00, reason: '尺码偏小', status: '退款中', applyTime: '2026-07-22 10:05:42', finishTime: '', saleOrderNo: 'MS20260724003', couponPackageName: '品质券包', couponPackageCode: 'CPKG004', couponCode: 'CPN005' },
  { afterNo: 'MA20260721001', orderNo: 'MS20260721001', member: '孙丽', type: '退货退款', refundAmount: 599.00, reason: '与描述不符', status: '退款完成', applyTime: '2026-07-21 15:25:18', finishTime: '2026-07-23 09:00:00', saleOrderNo: 'MS20260721001', couponPackageName: '满减券包', couponPackageCode: 'CPKG002', couponCode: 'CPN006' },
  { afterNo: 'MA20260720001', orderNo: 'MS20260724002', member: '陈志强', type: '仅退款', refundAmount: 49.00, reason: '重复下单', status: '退款中', applyTime: '2026-07-20 17:40:30', finishTime: '', saleOrderNo: 'MS20260724002', couponPackageName: '', couponPackageCode: '', couponCode: '' },
  { afterNo: 'MA20260720002', orderNo: 'MS20260724001', member: '林小红', type: '换货', refundAmount: 0.00, reason: '商品破损', status: '退款完成', applyTime: '2026-07-20 13:20:22', finishTime: '2026-07-22 14:00:00', saleOrderNo: 'MS20260724001', couponPackageName: '新人礼包', couponPackageCode: 'CPKG003', couponCode: 'CPN007' },
  { afterNo: 'MA20260719001', orderNo: 'MS20260722002', member: '郑文斌', type: '退货退款', refundAmount: 499.00, reason: '七天无理由', status: '退款完成', applyTime: '2026-07-19 09:55:48', finishTime: '2026-07-21 16:30:00', saleOrderNo: 'MS20260722002', couponPackageName: '品质券包', couponPackageCode: 'CPKG004', couponCode: 'CPN008' },
])

const filteredData = computed(() => {
  let data = [...allTableData.value]
  if (activeTab.value !== 'all') {
    data = data.filter(item => {
      if (activeTab.value === '退款中') return ['待审核', '协商中', '已通过'].includes(item.status)
      if (activeTab.value === '退款完成') return ['已退款', '已拒绝', '已关闭'].includes(item.status)
      return true
    })
  }
  if (filterForm.afterNo) data = data.filter(i => i.afterNo.includes(filterForm.afterNo))
  if (filterForm.saleOrderNo) data = data.filter(i => i.orderNo.includes(filterForm.saleOrderNo))
  if (filterForm.memberPhone) data = data.filter(i => i.member.includes(filterForm.memberPhone))
  if (filterForm.couponPackageName) data = data.filter(i => i.couponPackageName.includes(filterForm.couponPackageName))
  if (filterForm.couponPackageCode) data = data.filter(i => i.couponPackageCode.includes(filterForm.couponPackageCode))
  if (filterForm.couponCode) data = data.filter(i => i.couponCode.includes(filterForm.couponCode))
  if (filterForm.applyTime && filterForm.applyTime.length === 2) {
    const [start, end] = filterForm.applyTime
    data = data.filter(i => { const t = i.applyTime.substring(0, 10); return t >= start && t <= end })
  }
  return data
})

function handleTabChange(name: string) { activeTab.value = name }

function handleQuickDate(type: string) {
  activeQuickDate.value = type
  if (type === '') { filterForm.applyTime = []; return }
  const [start, end] = getDateRange(type)
  filterForm.applyTime = [start, end]
}

function statusType(status: string) {
  if (status === '已退款') return 'success'
  if (status === '已通过') return 'primary'
  if (status === '协商中') return undefined
  if (status === '待审核') return 'warning'
  if (status === '已关闭') return 'info'
  return 'danger'
}

function detailStatusType(status?: string) {
  if (status === '已退款') return 'success'
  if (status === '已通过') return 'primary'
  if (status === '协商中') return undefined
  if (status === '待审核') return 'warning'
  if (status === '已关闭') return 'info'
  return 'danger'
}

const detailVisible = ref(false)
const currentItem = ref<MallAfterSalesItem>()

const detailInfo = reactive({
  reasonDetail: '',
  expectHandle: '原路退回',
  applicantName: '',
  applicantPhone: '',
  memberLevel: '普通会员',
  shippingFee: 0,
  compensation: 0,
  refundMethod: '原路退回',
  refundAccount: '',
  eta: '1-3个工作日',
  videoUrl: '',
})

const goodsList = ref<GoodsItem[]>([])
const voucherImages = ref<string[]>([])
const processList = ref<ProcessItem[]>([])
const remarkList = ref<RemarkItem[]>([])
const newRemark = ref('')

const goodsTotalAmount = computed(() => goodsList.value.reduce((sum, item) => sum + item.price * item.returnQty, 0))
const refundTotalAmount = computed(() => goodsTotalAmount.value + detailInfo.shippingFee + detailInfo.compensation)

function calcGoodsTotal(_index: number) {}

function copyAfterNo() {
  if (!currentItem.value) return
  const textarea = document.createElement('textarea')
  textarea.value = currentItem.value.afterNo
  document.body.appendChild(textarea)
  textarea.select()
  document.execCommand('copy')
  document.body.removeChild(textarea)
  ElMessage.success('售后单号已复制')
}

function goOrderDetail() {
  ElMessage.info(`跳转到订单详情：${currentItem.value?.orderNo}`)
}

function loadDetailData(row: MallAfterSalesItem) {
  detailInfo.reasonDetail = '收到商品试穿后发现尺码偏大，与客服沟通后申请退货退款，希望尽快处理，谢谢。'
  detailInfo.expectHandle = row.type === '换货' ? '换货' : '原路退回'
  detailInfo.applicantName = row.member
  detailInfo.applicantPhone = '138****' + Math.floor(1000 + Math.random() * 9000)
  detailInfo.memberLevel = ['普通会员', '银卡会员', '金卡会员'][Math.floor(Math.random() * 3)]
  detailInfo.shippingFee = row.type === '退货退款' ? 10 : 0
  detailInfo.compensation = 0
  detailInfo.refundMethod = row.type === '换货' ? '换货（无需退款）' : '原路退回（微信支付）'
  detailInfo.refundAccount = row.type === '换货' ? '—' : '微信支付（尾号8888）'
  detailInfo.eta = row.type === '换货' ? '换货发出后3-5天送达' : '1-3个工作日'
  detailInfo.videoUrl = row.reason === '质量问题' ? 'has_video' : ''

  goodsList.value = [
    { id: 'G001', name: '泓盈精选 女士修身羊毛混纺大衣 秋冬新款', spec: '颜色：驼色 / 尺码：L', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=product%20photo%20of%20elegant%20camel%20color%20women%20wool%20coat%20on%20white%20background%20studio%20shot&image_size=square', price: 599.00, qty: 1, refundableQty: 1, returnQty: 1 },
    { id: 'G002', name: '泓盈优选 真丝围巾 桑蚕丝披肩', spec: '颜色：酒红印花', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=product%20photo%20of%20luxury%20silk%20scarf%20burgundy%20color%20floral%20pattern%20on%20white%20background&image_size=square', price: 100.00, qty: 1, refundableQty: 1, returnQty: 1 },
  ]

  const baseImages = [
    'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=clothing%20return%20package%20parcel%20on%20wooden%20table%20realistic%20photo&image_size=square',
    'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=close%20up%20of%20clothing%20fabric%20defect%20quality%20issue%20photo&image_size=square',
    'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=clothes%20hanger%20with%20coat%20showing%20size%20label%20tag%20photo&image_size=square',
    'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=shipping%20box%20opened%20with%20clothes%20inside%20unboxing%20photo&image_size=square',
  ]
  voucherImages.value = row.reason === '质量问题' || row.reason === '商品破损' ? baseImages : baseImages.slice(0, Math.min(3, Math.floor(Math.random() * 4) + 1))

  processList.value = [
    { title: '用户提交售后申请', time: row.applyTime, type: 'primary', remark: `申请原因：${row.reason}` },
    { title: '商家接收申请', time: '2026-07-24 09:15:00', type: 'warning', hollow: true, countdown: '23小时55分钟' },
  ]
  if (row.status === '已通过' || row.status === '已退款' || row.status === '协商中') {
    processList.value.push({ title: row.type === '换货' ? '商家同意换货申请' : '商家同意售后申请', time: '2026-07-24 10:30:00', type: 'success', operator: '客服小虹（工号：A10086）', remark: newRemark.value || '审核通过，请注意查收退货地址短信' })
  }
  if (row.status === '协商中') {
    processList.value.push({ title: '买家已寄出退货商品', time: '2026-07-25 14:20:00', type: 'primary', remark: '物流公司：顺丰速运，运单号：SF1234567890' })
  }
  if (row.status === '已通过') {
    processList.value.push({ title: '商家确认收货', time: '2026-07-26 09:00:00', type: 'success', operator: '仓储组-张主管', remark: '商品完好，确认入库，待退款' })
  }
  if (row.status === '已退款') {
    processList.value.push({ title: '商家确认收货', time: '2026-07-26 09:00:00', type: 'success', operator: '仓储组-张主管', remark: '商品完好，确认入库' })
    processList.value.push({ title: '退款完成', time: '2026-07-26 15:30:00', type: 'success', hollow: true, operator: '系统自动', remark: `退款金额 ¥${row.refundAmount.toFixed(2)} 已原路退回` })
  }
  if (row.status === '已拒绝') {
    processList.value.push({ title: '商家拒绝售后申请', time: '2026-07-23 18:00:00', type: 'danger', operator: '客服小虹（工号：A10086）', remark: '经核实，商品已超过7天无理由退换期限，且非质量问题，故拒绝申请。如有疑问请联系客服。' })
  }

  remarkList.value = [{ time: '2026-07-24 09:12:00', operator: '系统', content: '售后单自动创建，进入待审核队列' }]
  if (row.status === '已通过' || row.status === '已退款') {
    remarkList.value.push({ time: '2026-07-24 10:30:00', operator: '客服小虹', content: '用户态度诚恳，信誉良好，审核通过。已发送退货地址短信至用户手机。' })
  }
  if (row.status === '已拒绝') {
    remarkList.value.push({ time: '2026-07-23 18:00:00', operator: '客服小虹', content: '核对签收时间为7月15日，至今已超8天，超出7天无理由期限。驳回申请，已电话告知用户。' })
  }
  newRemark.value = ''
}

function handleView(row: any) {
  currentItem.value = row
  loadDetailData(row)
  detailVisible.value = true
}

function handleAudit(row: any) { handleView(row) }

function handleExportCoupon() { ElMessage.success('正在导出券码级数据') }
function handleExportOrder() { ElMessage.success('正在导出订单级数据') }

async function handleApprove() {
  try {
    await ElMessageBox.confirm(`确认同意售后单【${currentItem.value?.afterNo}】吗？同意后将进入后续流程。`, '同意售后确认', { confirmButtonText: '确认同意', cancelButtonText: '取消', type: 'success' })
    if (currentItem.value) {
      const target = allTableData.value.find(i => i.afterNo === currentItem.value!.afterNo)
      if (target) { target.status = currentItem.value.type === '退货退款' ? '协商中' : '已通过'; currentItem.value.status = target.status }
      if (newRemark.value) { remarkList.value.push({ time: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'), operator: '当前操作员', content: newRemark.value }) }
      ElMessage.success(`售后单【${currentItem.value.afterNo}】审核通过`)
      loadDetailData(currentItem.value)
    }
  } catch {}
}

async function handleReject() {
  try {
    const { value } = await ElMessageBox.prompt(`请输入拒绝售后单【${currentItem.value?.afterNo}】的原因：`, '拒绝售后确认', { confirmButtonText: '确认拒绝', cancelButtonText: '取消', type: 'warning', inputPlaceholder: '请详细说明拒绝原因（用户可见）', inputValidator: (v: string) => !!v?.trim() || '拒绝原因不能为空' })
    if (currentItem.value) {
      const target = allTableData.value.find(i => i.afterNo === currentItem.value!.afterNo)
      if (target) { target.status = '已拒绝'; currentItem.value.status = '已拒绝' }
      remarkList.value.push({ time: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'), operator: '当前操作员', content: `拒绝原因：${value}${newRemark.value ? '；' + newRemark.value : ''}` })
      ElMessage.success(`售后单【${currentItem.value.afterNo}】已拒绝`)
      loadDetailData(currentItem.value)
    }
  } catch {}
}

function handleContactBuyer() { ElMessage.info(`正在联系买家：${detailInfo.applicantPhone}`) }

async function handleConfirmReceive() {
  try {
    await ElMessageBox.confirm(`确认已收到售后单【${currentItem.value?.afterNo}】退回的商品吗？确认后将进入退款流程。`, '确认收货', { confirmButtonText: '确认收货', cancelButtonText: '取消', type: 'success' })
    if (currentItem.value) {
      const target = allTableData.value.find(i => i.afterNo === currentItem.value!.afterNo)
      if (target) { target.status = '已通过'; currentItem.value.status = '已通过' }
      if (newRemark.value) { remarkList.value.push({ time: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'), operator: '当前操作员', content: newRemark.value }) }
      ElMessage.success('已确认收货')
      loadDetailData(currentItem.value)
    }
  } catch {}
}

async function handleRejectReceive() {
  try {
    const { value } = await ElMessageBox.prompt('请输入拒绝收货的原因：', '拒绝收货确认', { confirmButtonText: '确认拒绝', cancelButtonText: '取消', type: 'warning', inputPlaceholder: '例如：商品损坏/商品不符等', inputValidator: (v: string) => !!v?.trim() || '拒绝原因不能为空' })
    ElMessage.info(`已拒绝收货，原因：${value}`)
  } catch {}
}

async function handleConfirmRefund() {
  try {
    await ElMessageBox.confirm(`确认对售后单【${currentItem.value?.afterNo}】执行退款操作？退款金额 ¥${refundTotalAmount.value.toFixed(2)}。`, '确认退款', { confirmButtonText: '确认退款', cancelButtonText: '取消', type: 'warning' })
    if (currentItem.value) {
      const target = allTableData.value.find(i => i.afterNo === currentItem.value!.afterNo)
      if (target) { target.status = '已退款'; currentItem.value.status = '已退款' }
      if (newRemark.value) { remarkList.value.push({ time: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'), operator: '当前操作员', content: newRemark.value }) }
      ElMessage.success(`退款 ¥${refundTotalAmount.value.toFixed(2)} 已提交`)
      loadDetailData(currentItem.value)
    }
  } catch {}
}

async function handleClose() {
  try {
    await ElMessageBox.confirm(`确认关闭售后单【${currentItem.value?.afterNo}】吗？关闭后无法恢复。`, '关闭售后确认', { confirmButtonText: '确认关闭', cancelButtonText: '取消', type: 'warning' })
    if (currentItem.value) {
      const target = allTableData.value.find(i => i.afterNo === currentItem.value!.afterNo)
      if (target) { target.status = '已关闭'; currentItem.value.status = '已关闭' }
      ElMessage.success(`售后单【${currentItem.value.afterNo}】已关闭`)
      detailVisible.value = false
    }
  } catch {}
}

function handlePrint() { ElMessage.success('正在调起打印...'); window.print() }
</script>

<style lang="scss" scoped>
.quick-date-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-left: 16px;
  padding-left: 16px;
  border-left: 1px solid #dcdfe6;
  .quick-date-label { color: #606266; font-size: 14px; }
}

.after-sales-detail {
  :deep(.el-dialog__header) { padding: 0; margin: 0; border-bottom: 1px solid #ebeef5; }
  :deep(.el-dialog__body) { padding: 16px 20px; max-height: 68vh; overflow-y: auto; }
  :deep(.el-dialog__footer) { padding: 12px 20px; border-top: 1px solid #ebeef5; }
}

.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 18px 20px 14px;
  gap: 16px;

  .header-left {
    display: flex;
    align-items: flex-start;
    gap: 16px;
    flex: 1;
    min-width: 0;

    .status-tag { font-size: 15px; padding: 6px 16px; font-weight: 600; border-radius: 6px; flex-shrink: 0; }
    .header-meta { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
    .meta-row { display: flex; align-items: center; gap: 4px; font-size: 13px; color: #606266; line-height: 1.6; }
    .meta-label { color: #909399; flex-shrink: 0; }
    .meta-value { color: #303133; font-weight: 500; }
    .link-text { color: #409eff; cursor: pointer; text-decoration: underline; &:hover { opacity: 0.8; } }
    .copy-btn { margin-left: 4px; padding: 2px 0; font-size: 12px; }
  }

  .header-right { display: flex; gap: 8px; flex-wrap: wrap; justify-content: flex-end; flex-shrink: 0; }
}

.detail-body { display: flex; flex-direction: column; gap: 14px; }

.info-card {
  border-radius: 8px;
  :deep(.el-card__header) { padding: 10px 16px; border-bottom: 1px solid #f0f2f5; background: #fafbfc; border-radius: 8px 8px 0 0; }
  :deep(.el-card__body) { padding: 16px; }
}

.card-title {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 600;
  color: #303133;
  .title-icon { color: #409eff; font-size: 16px; }
}

.reason-wrap { display: flex; flex-direction: column; gap: 6px; }
.reason-tag { align-self: flex-start; }
.reason-desc { font-size: 13px; color: #606266; line-height: 1.6; }

.applicant { display: flex; align-items: center; gap: 8px; }
.applicant-avatar { background: linear-gradient(135deg, #667eea, #764ba2); color: #fff; font-size: 12px; font-weight: 600; }
.applicant-name { font-weight: 500; color: #303133; }

.goods-table {
  :deep(.el-table__cell) { padding: 10px 8px; }
  .goods-cell { display: flex; gap: 10px; align-items: center; }
  .goods-image { width: 60px; height: 60px; border-radius: 6px; border: 1px solid #ebeef5; flex-shrink: 0; background: #f5f7fa; }
  .goods-info { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px; }
  .goods-name { font-size: 13px; color: #303133; line-height: 1.4; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .goods-spec { font-size: 12px; color: #909399; }
  .refundable-qty { color: #67c23a; font-weight: 500; }
  .goods-subtotal { color: #f56c6c; font-weight: 600; }
}

.goods-footer { display: flex; justify-content: flex-end; padding: 12px 4px 0; }
.goods-total { display: flex; align-items: center; gap: 6px; font-size: 14px; }
.goods-total .label { color: #606266; }
.goods-total .value { color: #f56c6c; font-weight: 600; font-size: 16px; }

.amount-detail {
  .amount-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px 40px; }
  .amount-row { display: flex; justify-content: space-between; align-items: center; padding: 8px 0; font-size: 14px; }
  .amount-label { color: #606266; }
  .amount-value { color: #303133; font-weight: 500; }
}

.amount-list { padding: 4px 0; }
.amount-list .amount-row { display: flex; justify-content: space-between; align-items: center; padding: 8px 0; font-size: 14px; }
.amount-list .amount-label { color: #606266; }
.amount-list .amount-value { color: #303133; font-weight: 500; }
.amount-list .total-row { padding: 10px 0 0; }
.amount-list .total-row .amount-label { font-size: 15px; font-weight: 600; color: #303133; }
.amount-list .total-value { font-size: 22px; font-weight: 700; color: #f56c6c; }
.amount-divider { margin: 4px 0; }

.refund-meta { margin-top: 14px; padding: 12px 14px; background: #f5f7fa; border-radius: 6px; display: flex; flex-direction: column; gap: 6px; }
.refund-meta .meta-item { display: flex; align-items: center; font-size: 13px; line-height: 1.8; }
.refund-meta .meta-label { color: #909399; width: 80px; flex-shrink: 0; }
.refund-meta .meta-value { color: #303133; }
.refund-meta .eta { color: #e6a23c; font-weight: 500; }

.voucher-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
.voucher-image { width: 100%; aspect-ratio: 1 / 1; border-radius: 6px; border: 1px solid #ebeef5; cursor: pointer; background: #f5f7fa; transition: transform 0.2s, box-shadow 0.2s; }
.voucher-image:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(0,0,0,0.1); }

.video-wrap { margin-top: 14px; padding-top: 14px; border-top: 1px dashed #ebeef5; }
.video-label { display: flex; align-items: center; gap: 4px; font-size: 13px; color: #606266; margin-bottom: 8px; }
.video-placeholder { width: 100%; max-width: 320px; aspect-ratio: 16 / 9; background: linear-gradient(135deg, #2c3e50, #4a6580); border-radius: 8px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; color: #fff; cursor: pointer; transition: opacity 0.2s; }
.video-placeholder:hover { opacity: 0.9; }
.video-icon { font-size: 42px; }
.video-placeholder span { font-size: 13px; opacity: 0.85; }

.process-timeline { padding: 4px 0 8px 8px; }
.process-timeline :deep(.el-timeline-item__tail) { border-left: 2px solid #e4e7ed; }
.process-timeline :deep(.el-timeline-item__node) { width: 14px; height: 14px; left: -1px; }
.process-timeline :deep(.el-timeline-item__timestamp) { color: #909399; font-size: 12px; padding-bottom: 4px; }
.timeline-content { background: #fafbfc; border-radius: 6px; padding: 10px 12px; font-size: 13px; border: 1px solid #f0f2f5; }
.timeline-title { font-weight: 600; color: #303133; margin-bottom: 4px; }
.timeline-operator { color: #606266; font-size: 12px; margin-bottom: 2px; }
.timeline-remark { color: #606266; font-size: 12px; line-height: 1.6; margin-bottom: 2px; }
.timeline-countdown { display: inline-flex; align-items: center; gap: 4px; margin-top: 4px; padding: 4px 8px; background: #fdf6ec; color: #e6a23c; border-radius: 4px; font-size: 12px; font-weight: 500; }

.merchant-remark { margin-top: 14px; padding: 14px; background: #f5f7fa; border-radius: 8px; }
.remark-label { display: flex; align-items: center; gap: 4px; font-size: 13px; font-weight: 600; color: #303133; margin-bottom: 10px; }
.remark-history { display: flex; flex-direction: column; gap: 6px; margin-bottom: 10px; max-height: 120px; overflow-y: auto; padding-right: 4px; }
.remark-item { font-size: 12px; line-height: 1.7; padding: 6px 10px; background: #fff; border-radius: 4px; border-left: 3px solid #409eff; }
.remark-time { color: #909399; margin-right: 6px; }
.remark-op { color: #409eff; font-weight: 500; }
.remark-text { color: #606266; }
.remark-input :deep(.el-textarea__inner) { font-size: 13px; resize: none; }

.detail-footer { display: flex; justify-content: space-between; align-items: center; }
.detail-footer .footer-left, .detail-footer .footer-right { display: flex; gap: 8px; }
.detail-footer .footer-right { justify-content: flex-end; flex-wrap: wrap; }
</style>