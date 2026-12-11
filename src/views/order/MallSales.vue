<template>
  <BaseListPage
    :filters="filters"
    :columns="columns"
    :data="filteredData"
    :tabs="tabs"
    show-index
    show-action
    :action-width="220"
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
      <el-button type="primary" @click="handleBatchShip">
        <el-icon><component :is="'Box'" /></el-icon>
        <span>批量发货</span>
      </el-button>
      <el-button @click="handleInvoiceMark">
        <el-icon><component :is="'Ticket'" /></el-icon>
        <span>开票标记</span>
      </el-button>
      <el-button @click="handleExportGoods">
        <el-icon><component :is="'Download'" /></el-icon>
        <span>导出商品级</span>
      </el-button>
      <el-button @click="handleExportOrder">
        <el-icon><component :is="'Download'" /></el-icon>
        <span>导出订单级</span>
      </el-button>
    </template>
    <template #payType="{ row }">
      <el-tag size="small">{{ row.payType }}</el-tag>
    </template>
    <template #status="{ row }">
      <el-tag :type="statusType(row.status)" size="small">{{ row.status }}</el-tag>
    </template>
    <template #goodsInfo="{ row }">
      <div class="goods-info-cell">
        <div class="goods-main">{{ row.goodsName }}</div>
        <div class="goods-sub">×{{ row.goodsCount }}件</div>
      </div>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
      <el-button v-if="row.status === '待发货'" type="success" link size="small" @click="handleShip(row)">发货</el-button>
      <el-button v-if="row.status === '待付款'" type="warning" link size="small" @click="handleRemind(row)">催付</el-button>
      <el-button v-if="row.status === '待付款' || row.status === '待发货'" type="danger" link size="small" @click="handleCancel(row)">取消</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="detailVisible" width="850px" class="order-detail-dialog" destroy-on-close>
    <template #header>
      <div class="detail-header">
        <div class="header-left">
          <el-tag :type="statusType(currentItem?.status || '')" size="large" effect="dark" round class="status-tag">
            {{ currentItem?.status }}
          </el-tag>
          <div class="order-info">
            <span class="order-no-label">订单号：</span>
            <span class="order-no">{{ currentItem?.orderNo }}</span>
            <el-button link type="primary" size="small" @click="copyOrderNo">
              <el-icon><CopyDocument /></el-icon>
            </el-button>
          </div>
          <div class="order-time">
            <el-icon><Clock /></el-icon>
            <span>下单时间：{{ currentItem?.orderTime }}</span>
          </div>
        </div>
        <div class="header-right">
          <template v-if="currentItem?.status === '待付款'">
            <el-button type="warning" size="small" @click="handleDetailRemind">催付</el-button>
            <el-button type="primary" size="small" @click="handleChangePrice">改价</el-button>
            <el-button type="danger" size="small" @click="handleDetailCancel">取消订单</el-button>
          </template>
          <template v-else-if="currentItem?.status === '待发货'">
            <el-button size="small" @click="handleChangeAddress">改地址</el-button>
            <el-button type="danger" size="small" @click="handleDetailCancel">取消订单</el-button>
            <el-button type="success" size="small" @click="handleDetailShip">发货</el-button>
            <el-button size="small" @click="handlePrint">
              <el-icon><Printer /></el-icon>打印
            </el-button>
          </template>
          <template v-else-if="currentItem?.status === '已发货'">
            <el-button size="small" @click="handleViewLogistics">查看物流</el-button>
            <el-button type="success" size="small" @click="handleConfirmReceive">确认收货</el-button>
            <el-button size="small" @click="handlePrint">
              <el-icon><Printer /></el-icon>打印
            </el-button>
          </template>
          <template v-else-if="currentItem?.status === '已完成'">
            <el-button type="warning" size="small" @click="handleApplyRefund">申请售后</el-button>
            <el-button size="small" @click="handlePrint">
              <el-icon><Printer /></el-icon>打印
            </el-button>
          </template>
          <template v-else-if="currentItem?.status === '已取消'">
            <el-button size="small" @click="handleViewCancelReason">查看原因</el-button>
            <el-button size="small" @click="handlePrint">
              <el-icon><Printer /></el-icon>打印
            </el-button>
          </template>
        </div>
      </div>
    </template>

    <div class="detail-body">
      <el-card class="section-card" shadow="never">
        <template #header>
          <div class="card-header">
            <el-icon class="card-icon"><Location /></el-icon>
            <span class="card-title">收货信息</span>
          </div>
        </template>
        <div class="receiver-info">
          <div class="info-row">
            <div class="info-item">
              <span class="info-label">收货人：</span>
              <span class="info-value">
                <el-icon><User /></el-icon>
                {{ detailData.receiver.name }}
              </span>
              <span class="info-divider"></span>
              <el-icon><Phone /></el-icon>
              <span class="info-value">{{ detailData.receiver.phone }}</span>
            </div>
          </div>
          <div class="info-row">
            <div class="info-item full">
              <span class="info-label">收货地址：</span>
              <span class="info-value">
                <el-icon><LocationFilled /></el-icon>
                {{ detailData.receiver.province }}{{ detailData.receiver.city }}{{ detailData.receiver.district }} {{ detailData.receiver.address }}
              </span>
            </div>
          </div>
          <div class="info-row">
            <div class="info-item">
              <span class="info-label">配送方式：</span>
              <el-tag size="small" type="info">{{ detailData.receiver.deliveryType }}</el-tag>
            </div>
          </div>
          <el-divider />
          <div class="info-row">
            <div class="info-item full">
              <span class="info-label">下单备注：</span>
              <span class="info-value remark">{{ detailData.receiver.remark || '无' }}</span>
            </div>
          </div>
          <div class="info-row merchant-remark">
            <div class="info-item full">
              <span class="info-label">商家内部备注：</span>
              <div class="remark-edit">
                <el-input
                  v-model="detailData.merchantRemark"
                  type="textarea"
                  :rows="2"
                  placeholder="请输入内部备注（仅商家可见）"
                  maxlength="200"
                  show-word-limit
                />
                <el-button type="primary" size="small" @click="saveMerchantRemark" style="margin-top: 8px;">
                  <el-icon><Check /></el-icon>保存备注
                </el-button>
              </div>
            </div>
          </div>
        </div>
      </el-card>

      <el-card class="section-card" shadow="never">
        <template #header>
          <div class="card-header">
            <el-icon class="card-icon"><Goods /></el-icon>
            <span class="card-title">商品清单</span>
            <span class="card-count">共 {{ detailData.goodsList.length }} 件商品</span>
          </div>
        </template>
        <el-table :data="detailData.goodsList" border stripe style="width: 100%">
          <el-table-column label="商品图" width="90" align="center">
            <template #default="{ row }">
              <el-image :src="row.image" :preview-src-list="[row.image]" fit="cover" class="goods-image" style="width: 60px; height: 60px; border-radius: 4px;" />
            </template>
          </el-table-column>
          <el-table-column label="商品名称" min-width="200">
            <template #default="{ row }">
              <div class="goods-name">{{ row.name }}</div>
            </template>
          </el-table-column>
          <el-table-column label="规格" width="120">
            <template #default="{ row }">
              <span class="goods-spec">{{ row.spec }}</span>
            </template>
          </el-table-column>
          <el-table-column label="单价" width="100" align="right">
            <template #default="{ row }">
              <span class="goods-price">¥{{ row.price.toFixed(2) }}</span>
            </template>
          </el-table-column>
          <el-table-column label="数量" width="70" align="center">
            <template #default="{ row }">
              <span>×{{ row.quantity }}</span>
            </template>
          </el-table-column>
          <el-table-column label="小计" width="110" align="right">
            <template #default="{ row }">
              <span class="goods-subtotal">¥{{ (row.price * row.quantity).toFixed(2) }}</span>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="100" align="center" fixed="right">
            <template #default="{ row }">
              <el-button
                v-if="currentItem?.status === '已完成' || currentItem?.status === '已发货'"
                type="warning"
                link
                size="small"
                @click="handleGoodsRefund(row)"
              >申请售后</el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-card>

      <el-card class="section-card" shadow="never">
        <template #header>
          <div class="card-header">
            <el-icon class="card-icon"><Money /></el-icon>
            <span class="card-title">金额明细</span>
          </div>
        </template>
        <div class="amount-detail">
          <div class="amount-grid">
            <div class="amount-row">
              <span class="amount-label">商品总额</span>
              <span class="amount-value">¥{{ detailData.amount.goodsTotal.toFixed(2) }}</span>
            </div>
            <div class="amount-row">
              <span class="amount-label">运费</span>
              <span class="amount-value">{{ detailData.amount.shippingFee > 0 ? '¥' + detailData.amount.shippingFee.toFixed(2) : '免运费' }}</span>
            </div>
            <div class="amount-row">
              <span class="amount-label">优惠券抵扣</span>
              <span class="amount-value discount">-¥{{ detailData.amount.couponDiscount.toFixed(2) }}</span>
            </div>
            <div class="amount-row">
              <span class="amount-label">会员折扣</span>
              <span class="amount-value discount">-¥{{ detailData.amount.memberDiscount.toFixed(2) }}</span>
            </div>
            <div class="amount-row">
              <span class="amount-label">积分抵扣</span>
              <span class="amount-value discount">-¥{{ detailData.amount.pointsDiscount.toFixed(2) }}</span>
            </div>
            <div class="amount-row">
              <span class="amount-label">其他优惠</span>
              <span class="amount-value discount">-¥{{ detailData.amount.otherDiscount.toFixed(2) }}</span>
            </div>
          </div>
          <el-divider />
          <div class="amount-total-row">
            <span class="total-label">合计（实付金额）</span>
            <span class="total-value">¥{{ detailData.amount.payTotal.toFixed(2) }}</span>
          </div>
          <div class="pay-info">
            <div class="pay-info-row">
              <span class="pay-label">支付方式：</span>
              <el-tag size="small" type="success">{{ currentItem?.payType }}</el-tag>
            </div>
            <div class="pay-info-row">
              <span class="pay-label">支付时间：</span>
              <span>{{ detailData.payTime || '—' }}</span>
            </div>
          </div>
          <el-divider />
          <div class="invoice-info">
            <div class="invoice-title">
              <el-icon><Ticket /></el-icon>
              <span>发票信息</span>
            </div>
            <div v-if="detailData.invoice.title" class="invoice-content">
              <div class="invoice-row">
                <span class="invoice-label">发票抬头：</span>
                <span>{{ detailData.invoice.title }}</span>
              </div>
              <div class="invoice-row">
                <span class="invoice-label">税号：</span>
                <span>{{ detailData.invoice.taxNo }}</span>
              </div>
            </div>
            <div v-else class="invoice-empty">未开具发票</div>
          </div>
        </div>
      </el-card>

      <el-card class="section-card" shadow="never">
        <template #header>
          <div class="card-header">
            <el-icon class="card-icon"><List /></el-icon>
            <span class="card-title">操作记录</span>
          </div>
        </template>
        <el-timeline class="operation-timeline">
          <el-timeline-item
            v-for="(log, index) in detailData.operationLogs"
            :key="index"
            :timestamp="log.time"
            :type="log.type"
            :hollow="index === detailData.operationLogs.length - 1"
            placement="top"
          >
            <div class="log-content">
              <span class="log-action">{{ log.action }}</span>
              <el-tag size="small" :type="log.type" effect="plain" style="margin-left: 8px;">{{ log.operator }}</el-tag>
            </div>
            <div v-if="log.remark" class="log-remark">{{ log.remark }}</div>
          </el-timeline-item>
        </el-timeline>
      </el-card>
    </div>

    <template #footer>
      <div class="dialog-footer">
        <el-button @click="handlePrint">
          <el-icon><Printer /></el-icon>打印订单
        </el-button>
        <div class="footer-right">
          <el-button @click="detailVisible = false">关闭</el-button>
          <template v-if="currentItem?.status === '待发货'">
            <el-button type="success" @click="handleDetailShip">
              <el-icon><Box /></el-icon>立即发货
            </el-button>
          </template>
          <template v-else-if="currentItem?.status === '已发货'">
            <el-button type="success" @click="handleConfirmReceive">
              <el-icon><CircleCheck /></el-icon>确认收货
            </el-button>
          </template>
          <template v-else-if="currentItem?.status === '待付款'">
            <el-button type="warning" @click="handleDetailRemind">
              <el-icon><Bell /></el-icon>发送催付
            </el-button>
          </template>
          <template v-else-if="currentItem?.status === '已完成'">
            <el-button type="warning" @click="handleApplyRefund">
              <el-icon><Service /></el-icon>申请售后
            </el-button>
          </template>
        </div>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  CopyDocument,
  Clock,
  Printer,
  Location,
  User,
  Phone,
  LocationFilled,
  Check,
  Goods,
  Money,
  Ticket,
  List,
  Box,
  CircleCheck,
  Bell,
  Service,
} from '@element-plus/icons-vue'
import BaseListPage from '@/components/BaseListPage.vue'

interface MallSalesItem {
  orderNo: string
  member: string
  phone: string
  store: string
  supplier: string
  shop: string
  orderAmount: number
  discountAmount: number
  payAmount: number
  payType: string
  status: string
  orderTime: string
  goodsName: string
  goodsCount: number
  transactionNo: string
  batchNo: string
  receiverPhone: string
  memberPhone: string
  goodsCode: string
}

interface GoodsItem {
  id: string
  name: string
  image: string
  spec: string
  price: number
  quantity: number
}

interface OperationLog {
  action: string
  time: string
  operator: string
  type: 'primary' | 'success' | 'warning' | 'danger' | 'info'
  remark?: string
}

interface DetailData {
  receiver: {
    name: string
    phone: string
    province: string
    city: string
    district: string
    address: string
    deliveryType: string
    remark: string
  }
  goodsList: GoodsItem[]
  amount: {
    goodsTotal: number
    shippingFee: number
    couponDiscount: number
    memberDiscount: number
    pointsDiscount: number
    otherDiscount: number
    payTotal: number
  }
  payTime: string
  invoice: {
    title: string
    taxNo: string
  }
  operationLogs: OperationLog[]
  merchantRemark: string
}

const tabs = [
  { name: 'all', label: '全部' },
  { name: '待付款', label: '待付款' },
  { name: '待成团', label: '待成团' },
  { name: '待审核', label: '待审核' },
  { name: '待发货', label: '待发货' },
  { name: '部分发货', label: '部分发货' },
  { name: '待收货', label: '待收货' },
  { name: '待提货', label: '待提货' },
  { name: '已完成', label: '已完成' },
  { name: '已取消', label: '已取消' },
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
  if (type === 'today') {
    return [fmt(start), fmt(end)]
  }
  if (type === 'yesterday') {
    start.setDate(start.getDate() - 1)
    end.setDate(end.getDate() - 1)
    return [fmt(start), fmt(end)]
  }
  if (type === '7days') {
    start.setDate(start.getDate() - 6)
    return [fmt(start), fmt(end)]
  }
  if (type === '30days') {
    start.setDate(start.getDate() - 29)
    return [fmt(start), fmt(end)]
  }
  return ['', '']
}

const filterForm = reactive<Record<string, any>>({
  orderTime: [],
  supplier: '',
  shop: '',
  orderNo: '',
  transactionNo: '',
  batchNo: '',
  memberPhone: '',
  receiverPhone: '',
  goodsCode: '',
})

const filters = [
  { prop: 'orderTime', label: '下单时间', type: 'daterange' as const },
  { prop: 'supplier', label: '供应商', type: 'input' as const },
  { prop: 'shop', label: '店铺', type: 'input' as const },
  { prop: 'orderNo', label: '销售单号', type: 'input' as const },
  { prop: 'transactionNo', label: '交易流水号', type: 'input' as const },
  { prop: 'batchNo', label: '订单批次号', type: 'input' as const },
  { prop: 'memberPhone', label: '会员手机号', type: 'input' as const },
  { prop: 'receiverPhone', label: '收货人手机号', type: 'input' as const },
  { prop: 'goodsCode', label: '商品编码', type: 'input' as const },
]

const columns = [
  { prop: 'orderNo', label: '订单号', width: 170 },
  { prop: 'member', label: '会员信息', minWidth: 180, slot: 'customer' as const },
  { prop: 'goodsInfo', label: '商品明细', minWidth: 220, slot: 'goodsInfo' },
  { prop: 'orderAmount', label: '订单金额', width: 120, align: 'right' as const, formatter: (_r: any, _c: any, val: number) => `¥${val.toFixed(2)}` },
  { prop: 'payAmount', label: '实付金额', width: 120, align: 'right' as const, formatter: (_r: any, _c: any, val: number) => `¥${val.toFixed(2)}` },
  { prop: 'payType', label: '支付方式', width: 110, align: 'center' as const, slot: 'payType' },
  { prop: 'status', label: '状态', width: 100, align: 'center' as const, slot: 'status' },
  { prop: 'orderTime', label: '下单时间', width: 170 },
]

const goodsImagePool = [
  'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&h=200&fit=crop',
  'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=200&h=200&fit=crop',
  'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=200&h=200&fit=crop',
  'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=200&h=200&fit=crop',
]

const goodsNamePool = [
  '泓盈优选 纯棉透气短袖T恤 夏季新款',
  '时尚休闲运动鞋 轻便透气跑步鞋',
  '高端真皮手提包 女士单肩斜挎包',
  '智能蓝牙降噪耳机 无线入耳式',
  '天然蚕丝被 春秋被芯 双人被子',
  '进口红酒 干红葡萄酒 750ml',
]

const specPool = ['颜色：黑色 / 尺码：L', '颜色：白色 / 尺码：M', '颜色：蓝色 / 尺码：XL', '规格：标准款', '颜色：红色 / 尺码：S']

const allTableData = ref<MallSalesItem[]>([
  { orderNo: 'MS20260724001', member: '林小红', phone: '13900139001', store: '洋湖水街-瑞幸咖啡', supplier: '优选供应商', shop: '洋湖水街旗舰店', orderAmount: 1299.00, discountAmount: 100.00, payAmount: 1199.00, payType: '微信支付', status: '已完成', orderTime: '2026-07-24 10:25:30', goodsName: '泓盈优选 纯棉透气短袖T恤 等3件商品', goodsCount: 3, transactionNo: 'TXN2026072400001', batchNo: 'BATCH20260724A', memberPhone: '13900139001', receiverPhone: '13900139001', goodsCode: 'SP001' },
  { orderNo: 'MS20260724002', member: '陈志强', phone: '13900139002', store: '洋湖水街-麦当劳', supplier: '品质供应商', shop: '洋湖水街-品质店', orderAmount: 899.00, discountAmount: 50.00, payAmount: 849.00, payType: '支付宝', status: '待发货', orderTime: '2026-07-24 09:30:18', goodsName: '时尚休闲运动鞋 等2件商品', goodsCount: 2, transactionNo: 'TXN2026072400002', batchNo: 'BATCH20260724A', memberPhone: '13900139002', receiverPhone: '13900139002', goodsCode: 'SP002' },
  { orderNo: 'MS20260724003', member: '黄丽萍', phone: '13900139003', store: '洋湖水街-罗森', supplier: '优选供应商', shop: '洋湖水街旗舰店', orderAmount: 2599.00, discountAmount: 200.00, payAmount: 2399.00, payType: '微信支付', status: '待付款', orderTime: '2026-07-24 08:15:42', goodsName: '高端真皮手提包 等4件商品', goodsCount: 4, transactionNo: 'TXN2026072400003', batchNo: 'BATCH20260724B', memberPhone: '13900139003', receiverPhone: '13900139003', goodsCode: 'SP003' },
  { orderNo: 'MS20260724004', member: '王晓明', phone: '13900139004', store: '洋湖水街-瑞幸咖啡', supplier: '快捷供应商', shop: '洋湖水街-快购店', orderAmount: 399.00, discountAmount: 20.00, payAmount: 379.00, payType: '银联卡', status: '待成团', orderTime: '2026-07-24 11:20:55', goodsName: '智能蓝牙降噪耳机 等1件商品', goodsCount: 1, transactionNo: 'TXN2026072400004', batchNo: 'BATCH20260724B', memberPhone: '13900139004', receiverPhone: '13900139004', goodsCode: 'SP004' },
  { orderNo: 'MS20260723001', member: '赵敏', phone: '13900139005', store: '洋湖水街-麦当劳', supplier: '优选供应商', shop: '洋湖水街旗舰店', orderAmount: 1599.00, discountAmount: 150.00, payAmount: 1449.00, payType: '微信支付', status: '已完成', orderTime: '2026-07-23 18:20:08', goodsName: '天然蚕丝被 等2件商品', goodsCount: 2, transactionNo: 'TXN2026072300001', batchNo: 'BATCH20260723A', memberPhone: '13900139005', receiverPhone: '13900139005', goodsCode: 'SP005' },
  { orderNo: 'MS20260723002', member: '周建华', phone: '13900139006', store: '洋湖水街-罗森', supplier: '品质供应商', shop: '洋湖水街-品质店', orderAmount: 699.00, discountAmount: 30.00, payAmount: 669.00, payType: '支付宝', status: '待审核', orderTime: '2026-07-23 14:30:42', goodsName: '进口红酒 等3件商品', goodsCount: 3, transactionNo: 'TXN2026072300002', batchNo: 'BATCH20260723A', memberPhone: '13900139006', receiverPhone: '13900139006', goodsCode: 'SP006' },
  { orderNo: 'MS20260722001', member: '吴美玲', phone: '13900139007', store: '洋湖水街-瑞幸咖啡', supplier: '优选供应商', shop: '洋湖水街旗舰店', orderAmount: 3299.00, discountAmount: 300.00, payAmount: 2999.00, payType: '微信支付', status: '部分发货', orderTime: '2026-07-22 16:20:33', goodsName: '高端真皮手提包 等5件商品', goodsCount: 5, transactionNo: 'TXN2026072200001', batchNo: 'BATCH20260722A', memberPhone: '13900139007', receiverPhone: '13900139007', goodsCode: 'SP007' },
  { orderNo: 'MS20260722002', member: '郑文斌', phone: '13900139008', store: '洋湖水街-麦当劳', supplier: '快捷供应商', shop: '洋湖水街-快购店', orderAmount: 499.00, discountAmount: 25.00, payAmount: 474.00, payType: '银联卡', status: '已取消', orderTime: '2026-07-22 11:30:55', goodsName: '智能蓝牙降噪耳机 等1件商品', goodsCount: 1, transactionNo: 'TXN2026072200002', batchNo: 'BATCH20260722A', memberPhone: '13900139008', receiverPhone: '13900139008', goodsCode: 'SP008' },
  { orderNo: 'MS20260721001', member: '孙丽', phone: '13900139009', store: '洋湖水街-罗森', supplier: '优选供应商', shop: '洋湖水街旗舰店', orderAmount: 1899.00, discountAmount: 120.00, payAmount: 1779.00, payType: '微信支付', status: '待收货', orderTime: '2026-07-21 09:25:18', goodsName: '天然蚕丝被 等3件商品', goodsCount: 3, transactionNo: 'TXN2026072100001', batchNo: 'BATCH20260721A', memberPhone: '13900139009', receiverPhone: '13900139009', goodsCode: 'SP009' },
  { orderNo: 'MS20260720001', member: '冯刚', phone: '13900139010', store: '洋湖水街-瑞幸咖啡', supplier: '品质供应商', shop: '洋湖水街-品质店', orderAmount: 799.00, discountAmount: 40.00, payAmount: 759.00, payType: '支付宝', status: '已完成', orderTime: '2026-07-20 15:40:30', goodsName: '时尚休闲运动鞋 等2件商品', goodsCount: 2, transactionNo: 'TXN2026072000001', batchNo: 'BATCH20260720A', memberPhone: '13900139010', receiverPhone: '13900139010', goodsCode: 'SP010' },
  { orderNo: 'MS20260720002', member: '杨静', phone: '13900139011', store: '洋湖水街-麦当劳', supplier: '优选供应商', shop: '洋湖水街旗舰店', orderAmount: 2299.00, discountAmount: 180.00, payAmount: 2119.00, payType: '微信支付', status: '待提货', orderTime: '2026-07-20 13:10:22', goodsName: '高端真皮手提包 等3件商品', goodsCount: 3, transactionNo: 'TXN2026072000002', batchNo: 'BATCH20260720A', memberPhone: '13900139011', receiverPhone: '13900139011', goodsCode: 'SP011' },
  { orderNo: 'MS20260719001', member: '朱伟', phone: '13900139012', store: '洋湖水街-罗森', supplier: '快捷供应商', shop: '洋湖水街-快购店', orderAmount: 599.00, discountAmount: 15.00, payAmount: 584.00, payType: '银联卡', status: '已完成', orderTime: '2026-07-19 17:55:48', goodsName: '进口红酒 等2件商品', goodsCount: 2, transactionNo: 'TXN2026071900001', batchNo: 'BATCH20260719A', memberPhone: '13900139012', receiverPhone: '13900139012', goodsCode: 'SP012' },
])

const filteredData = computed(() => {
  let data = [...allTableData.value]
  if (activeTab.value !== 'all') {
    data = data.filter(item => item.status === activeTab.value)
  }
  if (filterForm.orderNo) {
    data = data.filter(item => item.orderNo.includes(filterForm.orderNo))
  }
  if (filterForm.supplier) {
    data = data.filter(item => item.supplier.includes(filterForm.supplier))
  }
  if (filterForm.shop) {
    data = data.filter(item => item.shop.includes(filterForm.shop))
  }
  if (filterForm.transactionNo) {
    data = data.filter(item => item.transactionNo.includes(filterForm.transactionNo))
  }
  if (filterForm.batchNo) {
    data = data.filter(item => item.batchNo.includes(filterForm.batchNo))
  }
  if (filterForm.memberPhone) {
    data = data.filter(item => item.phone.includes(filterForm.memberPhone))
  }
  if (filterForm.receiverPhone) {
    data = data.filter(item => item.receiverPhone.includes(filterForm.receiverPhone))
  }
  if (filterForm.goodsCode) {
    data = data.filter(item => item.goodsCode.includes(filterForm.goodsCode))
  }
  if (filterForm.orderTime && filterForm.orderTime.length === 2) {
    const [start, end] = filterForm.orderTime
    data = data.filter(item => {
      const t = item.orderTime.substring(0, 10)
      return t >= start && t <= end
    })
  }
  return data
})

function handleTabChange(name: string) {
  activeTab.value = name
}

function handleQuickDate(type: string) {
  activeQuickDate.value = type
  if (type === '') {
    filterForm.orderTime = []
    return
  }
  const [start, end] = getDateRange(type)
  filterForm.orderTime = [start, end]
}

function statusType(status: string) {
  if (status === '已完成') return 'success'
  if (status === '待发货') return 'warning'
  if (status === '已发货') return 'primary'
  if (status === '待付款') return 'warning'
  if (status === '已取消') return 'danger'
  if (status === '待成团' || status === '待审核') return 'info'
  if (status === '部分发货') return 'primary'
  if (status === '待收货' || status === '待提货') return 'success'
  return 'info'
}

const detailVisible = ref(false)
const currentItem = ref<MallSalesItem>()

const detailData = reactive<DetailData>({
  receiver: {
    name: '',
    phone: '',
    province: '',
    city: '',
    district: '',
    address: '',
    deliveryType: '',
    remark: '',
  },
  goodsList: [],
  amount: {
    goodsTotal: 0,
    shippingFee: 0,
    couponDiscount: 0,
    memberDiscount: 0,
    pointsDiscount: 0,
    otherDiscount: 0,
    payTotal: 0,
  },
  payTime: '',
  invoice: {
    title: '',
    taxNo: '',
  },
  operationLogs: [],
  merchantRemark: '',
})

function generateGoodsList(seed: number, totalAmount: number): GoodsItem[] {
  const count = (seed % 3) + 1
  const list: GoodsItem[] = []
  let remaining = totalAmount
  for (let i = 0; i < count; i++) {
    const isLast = i === count - 1
    const price = isLast ? remaining / ((seed % 2) + 1) : Math.round((totalAmount / count) * 0.8 * 100) / 100
    const quantity = isLast ? 1 : (seed % 2) + 1
    list.push({
      id: `G${seed}${i}`,
      name: goodsNamePool[(seed + i) % goodsNamePool.length],
      image: goodsImagePool[(seed + i) % goodsImagePool.length],
      spec: specPool[(seed + i) % specPool.length],
      price: isLast ? Math.round(price * 100) / 100 : price,
      quantity,
    })
    remaining = isLast ? 0 : remaining - price * quantity
  }
  const sum = list.reduce((s, g) => s + g.price * g.quantity, 0)
  if (list.length > 0) {
    list[list.length - 1].price = Math.round((list[list.length - 1].price + (totalAmount - sum)) * 100) / 100
  }
  return list
}

function generateLogs(status: string, orderTime: string, member: string): OperationLog[] {
  const baseDate = orderTime.substring(0, 10)
  const allLogs: OperationLog[] = [
    { action: '用户提交订单', time: orderTime, operator: `用户${member}`, type: 'primary' },
    { action: '支付成功', time: `${baseDate} ${String(Number(orderTime.substring(11, 13)) + 0).padStart(2, '0')}:${String(Number(orderTime.substring(14, 16)) + 3).padStart(2, '0')}:${orderTime.substring(17, 19)}`, operator: '系统', type: 'success', remark: '支付方式：微信支付' },
    { action: '商家接单', time: `${baseDate} ${String(Number(orderTime.substring(11, 13)) + 1).padStart(2, '0')}:${orderTime.substring(14, 19)}`, operator: '商家张三', type: 'warning' },
    { action: '商品已发货', time: `${baseDate} ${String(Number(orderTime.substring(11, 13)) + 3).padStart(2, '0')}:${orderTime.substring(14, 19)}`, operator: '商家李四', type: 'primary', remark: '快递公司：顺丰速运，单号：SF1234567890' },
    { action: '确认收货', time: `${baseDate} ${String(Number(orderTime.substring(11, 13)) + 26).padStart(2, '0')}:${orderTime.substring(14, 19)}`, operator: `用户${member}`, type: 'success' },
    { action: '订单已完成', time: `${baseDate} ${String(Number(orderTime.substring(11, 13)) + 26).padStart(2, '0')}:${String(Number(orderTime.substring(14, 16)) + 5).padStart(2, '0')}:${orderTime.substring(17, 19)}`, operator: '系统', type: 'success', remark: '感谢您的惠顾，期待再次光临！' },
  ]
  if (status === '待付款') return [allLogs[0]]
  if (status === '待发货' || status === '待成团' || status === '待审核') return allLogs.slice(0, 3)
  if (status === '部分发货' || status === '已发货' || status === '待收货') return allLogs.slice(0, 4)
  if (status === '已取消') {
    return [allLogs[0], { action: '订单已取消', time: `${baseDate} ${String(Number(orderTime.substring(11, 13)) + 2).padStart(2, '0')}:${orderTime.substring(14, 19)}`, operator: `用户${member}`, type: 'danger', remark: '取消原因：用户主动取消' }]
  }
  return allLogs
}

function generateDetailData(item: MallSalesItem) {
  const seed = parseInt(item.orderNo.slice(-3))
  detailData.receiver = {
    name: item.member,
    phone: item.phone,
    province: '湖南省',
    city: '深圳市',
    district: seed % 3 === 0 ? '南山区' : seed % 3 === 1 ? '福田区' : '罗湖区',
    address: `${seed % 3 === 0 ? '科技园南区' : seed % 3 === 1 ? '购物公园' : '东门老街'}XX路XX号XX大厦${100 + seed}室`,
    deliveryType: seed % 3 === 0 ? '快递配送' : seed % 3 === 1 ? '同城配送' : '到店自提',
    remark: seed % 2 === 0 ? '请尽量在工作日下午送达，谢谢！' : '',
  }
  detailData.goodsList = generateGoodsList(seed, item.orderAmount)
  const goodsTotal = detailData.goodsList.reduce((s, g) => s + g.price * g.quantity, 0)
  const shippingFee = seed % 4 === 0 ? 0 : 10
  const memberDiscount = Math.round(item.payAmount * 0.02 * 100) / 100
  const couponDiscount = Math.round(item.discountAmount * 0.5 * 100) / 100
  const pointsDiscount = Math.round(item.discountAmount * 0.3 * 100) / 100
  const otherDiscount = Math.max(0, Math.round((item.discountAmount - couponDiscount - pointsDiscount - memberDiscount) * 100) / 100)
  detailData.amount = {
    goodsTotal,
    shippingFee,
    couponDiscount,
    memberDiscount,
    pointsDiscount,
    otherDiscount,
    payTotal: item.payAmount,
  }
  if (item.status !== '待付款') {
    detailData.payTime = `${item.orderTime.substring(0, 11)}${String(Number(item.orderTime.substring(11, 13))).padStart(2, '0')}:${String(Number(item.orderTime.substring(14, 16)) + 2).padStart(2, '0')}:${item.orderTime.substring(17, 19)}`
  } else {
    detailData.payTime = ''
  }
  detailData.invoice = seed % 2 === 0
    ? { title: '泓盈商管商业管理有限公司', taxNo: '91440300MA5DXXXXXX' }
    : { title: '', taxNo: '' }
  detailData.operationLogs = generateLogs(item.status, item.orderTime, item.member)
  detailData.merchantRemark = seed % 3 === 0 ? 'VIP会员，优先处理' : ''
}

function handleView(row: any) {
  currentItem.value = row
  generateDetailData(row)
  detailVisible.value = true
}

function copyOrderNo() {
  if (currentItem.value?.orderNo) {
    navigator.clipboard.writeText(currentItem.value.orderNo)
    ElMessage.success('订单号已复制到剪贴板')
  }
}

function saveMerchantRemark() {
  ElMessage.success('商家备注保存成功')
}

function handleShip(row: any) {
  row.status = '已发货'
  ElMessage.success(`订单【${row.orderNo}】发货成功`)
}

function handleDetailShip() {
  if (currentItem.value) {
    currentItem.value.status = '已发货'
    generateDetailData(currentItem.value)
    ElMessage.success(`订单【${currentItem.value.orderNo}】发货成功`)
  }
}

function handleBatchShip() {
  ElMessage.warning('请选择要发货的订单')
}

function handleInvoiceMark() {
  ElMessage.success('正在标记开票订单')
}

function handleExportGoods() {
  ElMessage.success('正在导出商品级订单数据')
}

function handleExportOrder() {
  ElMessage.success('正在导出订单级数据')
}

function handleRemind(row: any) {
  ElMessage.success(`已向【${row.member}】发送催付短信`)
}

function handleDetailRemind() {
  if (currentItem.value) {
    ElMessage.success(`已向【${currentItem.value.member}】发送催付短信`)
  }
}

function handleCancel(row: any) {
  ElMessageBox.confirm(`确定要取消订单【${row.orderNo}】吗？`, '取消订单确认', {
    confirmButtonText: '确定取消',
    cancelButtonText: '再想想',
    type: 'warning',
  }).then(() => {
    row.status = '已取消'
    ElMessage.success('订单已取消')
  }).catch(() => {})
}

function handleDetailCancel() {
  if (currentItem.value) {
    ElMessageBox.confirm(`确定要取消订单【${currentItem.value.orderNo}】吗？`, '取消订单确认', {
      confirmButtonText: '确定取消',
      cancelButtonText: '再想想',
      type: 'warning',
    }).then(() => {
      currentItem.value!.status = '已取消'
      generateDetailData(currentItem.value!)
      ElMessage.success('订单已取消')
    }).catch(() => {})
  }
}

function handleChangePrice() {
  ElMessage.info('改价功能开发中...')
}

function handleChangeAddress() {
  ElMessage.info('改地址功能开发中...')
}

function handleViewLogistics() {
  ElMessage.info('物流信息功能开发中...')
}

function handleConfirmReceive() {
  if (currentItem.value) {
    ElMessageBox.confirm(`确定已收到订单【${currentItem.value.orderNo}】的商品吗？`, '确认收货', {
      confirmButtonText: '确认收货',
      cancelButtonText: '再等等',
      type: 'success',
    }).then(() => {
      currentItem.value!.status = '已完成'
      generateDetailData(currentItem.value!)
      ElMessage.success('收货确认成功')
    }).catch(() => {})
  }
}

function handlePrint() {
  ElMessage.success('正在准备打印...')
}

function handleViewCancelReason() {
  ElMessageBox.alert('取消原因：用户主动取消\n取消时间：2026-07-22 13:30:00\n备注：不需要了', '取消原因', {
    confirmButtonText: '我知道了',
  })
}

function handleApplyRefund() {
  ElMessage.info('售后申请功能开发中...')
}

function handleGoodsRefund(row: any) {
  ElMessage.info(`商品【${row.name}】售后申请功能开发中...`)
}
</script>

<style scoped lang="scss">
.quick-date-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-left: 16px;
  padding-left: 16px;
  border-left: 1px solid #dcdfe6;
  .quick-date-label {
    color: #606266;
    font-size: 14px;
  }
}

.goods-info-cell {
  .goods-main {
    font-size: 13px;
    color: #303133;
    line-height: 1.4;
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .goods-sub {
    font-size: 12px;
    color: #909399;
    margin-top: 2px;
  }
}

.order-detail-dialog {
  :deep(.el-dialog__header) {
    padding: 0;
    margin: 0;
  }
  :deep(.el-dialog__body) {
    padding: 16px 20px;
    background: #f5f7fa;
    max-height: 65vh;
    overflow-y: auto;
  }
  :deep(.el-dialog__footer) {
    padding: 12px 20px;
    border-top: 1px solid #ebeef5;
  }
}

.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 16px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 4px 4px 0 0;
  color: #fff;

  .header-left {
    display: flex;
    flex-direction: column;
    gap: 8px;

    .status-tag {
      font-size: 16px;
      padding: 6px 16px;
      height: auto;
      line-height: 1.4;
    }

    .order-info {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 14px;

      .order-no-label {
        opacity: 0.85;
      }
      .order-no {
        font-weight: 600;
        letter-spacing: 0.5px;
      }
      :deep(.el-button) {
        color: #fff;
        opacity: 0.9;
        &:hover { opacity: 1; }
      }
    }

    .order-time {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 13px;
      opacity: 0.9;
    }
  }

  .header-right {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    justify-content: flex-end;
  }
}

.detail-body {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.section-card {
  border: none;
  border-radius: 8px;

  :deep(.el-card__header) {
    padding: 12px 16px;
    border-bottom: 1px solid #ebeef5;
    background: #fafbfc;
    border-radius: 8px 8px 0 0;
  }
  :deep(.el-card__body) {
    padding: 16px;
  }
}

.card-header {
  display: flex;
  align-items: center;
  gap: 8px;

  .card-icon {
    color: #409eff;
    font-size: 16px;
  }
  .card-title {
    font-size: 15px;
    font-weight: 600;
    color: #303133;
  }
  .card-count {
    margin-left: auto;
    font-size: 13px;
    color: #909399;
  }
}

.receiver-info {
  .info-row {
    margin-bottom: 12px;
    &:last-child { margin-bottom: 0; }

    .info-item {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 14px;
      &.full { align-items: flex-start; }

      .info-label {
        color: #909399;
        min-width: 88px;
        flex-shrink: 0;
      }
      .info-value {
        color: #303133;
        display: flex;
        align-items: center;
        gap: 6px;
        &.remark { color: #606266; }
      }
      .info-divider {
        width: 1px;
        height: 12px;
        background: #dcdfe6;
        margin: 0 4px;
      }
    }
  }

  .merchant-remark {
    .remark-edit {
      flex: 1;
    }
  }
}

.goods-name {
  font-size: 14px;
  color: #303133;
  line-height: 1.4;
}
.goods-spec {
  font-size: 12px;
  color: #909399;
}
.goods-price {
  color: #606266;
  font-size: 13px;
}
.goods-subtotal {
  color: #f56c6c;
  font-weight: 600;
  font-size: 14px;
}

.amount-detail {
  .amount-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 10px 40px;
  }
  .amount-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 14px;

    .amount-label {
      color: #909399;
    }
    .amount-value {
      color: #303133;
      &.discount {
        color: #67c23a;
      }
    }
  }
  .amount-total-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 0;

    .total-label {
      font-size: 16px;
      font-weight: 600;
      color: #303133;
    }
    .total-value {
      font-size: 26px;
      font-weight: 700;
      color: #f56c6c;
      letter-spacing: 0.5px;
    }
  }
  .pay-info {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 8px;

    .pay-info-row {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 14px;
      color: #606266;

      .pay-label {
        color: #909399;
        min-width: 80px;
      }
    }
  }
  .invoice-info {
    margin-top: 8px;
    .invoice-title {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 14px;
      font-weight: 500;
      color: #303133;
      margin-bottom: 10px;
      :deep(.el-icon) { color: #e6a23c; }
    }
    .invoice-content {
      background: #f5f7fa;
      padding: 12px 16px;
      border-radius: 6px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .invoice-row {
      display: flex;
      font-size: 13px;
      color: #606266;
      .invoice-label {
        color: #909399;
        min-width: 80px;
      }
    }
    .invoice-empty {
      font-size: 13px;
      color: #c0c4cc;
      padding: 12px 16px;
      background: #fafafa;
      border-radius: 6px;
      text-align: center;
    }
  }
}

.operation-timeline {
  padding-left: 8px;
  :deep(.el-timeline-item__timestamp) {
    color: #909399;
    font-size: 12px;
  }
  .log-content {
    display: flex;
    align-items: center;
    font-size: 14px;
    color: #303133;
    font-weight: 500;
    .log-action {
      color: #303133;
    }
  }
  .log-remark {
    font-size: 12px;
    color: #909399;
    margin-top: 4px;
    line-height: 1.5;
  }
}

.dialog-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  .footer-right {
    display: flex;
    gap: 8px;
  }
}
</style>