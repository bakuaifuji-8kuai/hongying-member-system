<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" class="filter-form">
        <el-form-item label="订单号">
          <el-input v-model="filterOrderNo" placeholder="请输入订单号" style="width: 180px" clearable />
        </el-form-item>
        <el-form-item label="会员">
          <el-input v-model="filterMember" placeholder="会员昵称/手机号" style="width: 160px" clearable />
        </el-form-item>
        <el-form-item label="礼品类型">
          <el-select v-model="filterType" placeholder="全部" style="width: 120px" clearable>
            <el-option label="全部" value="" />
            <el-option label="实物礼品" value="实物" />
            <el-option label="优惠券礼品" value="优惠券" />
            <el-option label="停车券礼品" value="停车券" />
          </el-select>
        </el-form-item>
        <el-form-item label="提货方式">
          <el-select v-model="filterDelivery" placeholder="全部" style="width: 110px" clearable>
            <el-option label="全部" value="" />
            <el-option label="邮寄" value="邮寄" />
            <el-option label="自提" value="自提" />
          </el-select>
        </el-form-item>
        <el-form-item label="订单状态">
          <el-select v-model="filterStatus" placeholder="全部" style="width: 120px" clearable>
            <el-option label="全部" value="" />
            <el-option label="待支付" value="待支付" />
            <el-option label="待发货" value="待发货" />
            <el-option label="待自提" value="待自提" />
            <el-option label="已核销" value="已核销" />
            <el-option label="已完成" value="已完成" />
            <el-option label="已取消" value="已取消" />
            <el-option label="已退款" value="已退款" />
          </el-select>
        </el-form-item>
        <el-form-item label="下单时间">
          <el-date-picker
            v-model="filterTime"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            style="width: 260px"
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">筛选</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <el-tabs v-model="activeTab" class="content-tabs">
      <el-tab-pane label="全部" name="all" />
      <el-tab-pane label="待支付" name="待支付" />
      <el-tab-pane label="待发货" name="待发货" />
      <el-tab-pane label="待自提" name="待自提" />
      <el-tab-pane label="已完成" name="已完成" />
      <el-tab-pane label="已取消" name="已取消" />
      <el-tab-pane label="已退款" name="已退款" />
    </el-tabs>

    <div class="action-bar">
      <el-button type="success" @click="handleExport">
        <el-icon><Download /></el-icon>导出
      </el-button>
    </div>

    <div class="table-container">
      <el-table :data="pagedData" v-loading="loading" stripe>
        <el-table-column prop="orderNo" label="订单号" width="180" />
        <el-table-column prop="memberName" label="会员" width="120" />
        <el-table-column prop="memberPhone" label="手机号" width="130" />
        <el-table-column prop="goodsName" label="礼品名称" min-width="160" show-overflow-tooltip />
        <el-table-column prop="goodsType" label="类型" width="90" align="center">
          <template #default="{ row }">
            <el-tag :type="getTypeTag(row.goodsType)" size="small">{{ row.goodsType }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="消耗积分" width="100" align="right">
          <template #default="{ row }">
            <span class="points">{{ row.points.toLocaleString() }}</span>
          </template>
        </el-table-column>
        <el-table-column label="支付现金" width="110" align="right">
          <template #default="{ row }">
            <span v-if="row.cashAmount > 0" class="cash">¥{{ row.cashAmount.toFixed(2) }}</span>
            <span v-else class="free">-</span>
          </template>
        </el-table-column>
        <el-table-column prop="deliveryType" label="提货方式" width="100" align="center">
          <template #default="{ row }">
            <el-tag v-if="row.deliveryType === '邮寄'" type="primary" size="small">邮寄</el-tag>
            <el-tag v-else type="success" size="small">自提</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)" size="small">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="下单时间" width="170" />
        <el-table-column label="操作" width="280" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row)">详情</el-button>
            <el-button v-if="row.status === '待发货' && row.deliveryType === '邮寄'" type="warning" link size="small" @click="handleShip(row)">发货</el-button>
            <el-button v-if="row.status === '待自提'" type="success" link size="small" @click="handleVerify(row)">核销</el-button>
            <el-button v-if="row.status === '待支付' || row.status === '待发货' || row.status === '待自提'" type="danger" link size="small" @click="handleCancel(row)">取消</el-button>
            <el-button v-if="row.status === '已完成'" type="warning" link size="small" @click="handleRefund(row)">退款</el-button>
            <el-button
              v-if="row.status === '已完成' && (row.goodsType === '优惠券' || row.goodsType === '停车券')"
              type="success" link size="small"
              @click="handleReissueCoupon(row)"
            >重新发放券</el-button>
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

    <el-dialog v-model="detailVisible" title="订单详情" width="820px" class="detail-dialog">
      <template v-if="currentOrder">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="订单号" :span="2">{{ currentOrder.orderNo }}</el-descriptions-item>
          <el-descriptions-item label="会员昵称">{{ currentOrder.memberName }}</el-descriptions-item>
          <el-descriptions-item label="手机号">{{ currentOrder.memberPhone }}</el-descriptions-item>
          <el-descriptions-item label="礼品名称">{{ currentOrder.goodsName }}</el-descriptions-item>
          <el-descriptions-item label="礼品类型">{{ currentOrder.goodsType }}</el-descriptions-item>
          <el-descriptions-item label="消耗积分">
            <span class="points">{{ currentOrder.points.toLocaleString() }}</span>
          </el-descriptions-item>
          <el-descriptions-item label="支付现金">
            <span v-if="currentOrder.cashAmount > 0" class="cash">¥{{ currentOrder.cashAmount.toFixed(2) }}</span>
            <span v-else class="free">免费</span>
          </el-descriptions-item>
          <el-descriptions-item label="提货方式">{{ currentOrder.deliveryType }}</el-descriptions-item>
          <el-descriptions-item label="订单状态">
            <el-tag :type="getStatusType(currentOrder.status)" size="small">{{ currentOrder.status }}</el-tag>
          </el-descriptions-item>
          <el-descriptions-item v-if="currentOrder.refundReason" label="退款原因" :span="2">{{ currentOrder.refundReason }}</el-descriptions-item>
          <el-descriptions-item label="下单时间" :span="2">{{ currentOrder.createTime }}</el-descriptions-item>
        </el-descriptions>

        <template v-if="currentOrder.specs && currentOrder.specs.length > 0">
          <div class="detail-section-title">商品规格</div>
          <el-table :data="currentOrder.specs" border size="small">
            <el-table-column prop="name" label="规格名称" min-width="160" />
            <el-table-column prop="value" label="规格值" min-width="120" />
          </el-table>
        </template>

        <template v-if="currentOrder.deliveryType === '邮寄' && currentOrder.address">
          <div class="detail-section-title">收货地址</div>
          <el-descriptions :column="2" border>
            <el-descriptions-item label="收货人">{{ currentOrder.address.receiver }}</el-descriptions-item>
            <el-descriptions-item label="联系电话">{{ currentOrder.address.phone }}</el-descriptions-item>
            <el-descriptions-item label="收货地址" :span="2">{{ currentOrder.address.fullAddress }}</el-descriptions-item>
          </el-descriptions>
        </template>

        <template v-if="currentOrder.deliveryType === '自提'">
          <div class="detail-section-title">核销门店</div>
          <el-descriptions :column="2" border>
            <el-descriptions-item label="自提核销码">{{ currentOrder.pickupCode }}</el-descriptions-item>
            <el-descriptions-item label="自提门店">{{ currentOrder.pickupStore }}</el-descriptions-item>
            <el-descriptions-item v-if="currentOrder.verifyTime" label="核销时间" :span="2">{{ currentOrder.verifyTime }}</el-descriptions-item>
          </el-descriptions>
        </template>

        <template v-if="currentOrder.deliveryType === '邮寄' && currentOrder.logistics && currentOrder.logistics.company">
          <div class="detail-section-title">物流跟踪</div>
          <el-descriptions :column="2" border>
            <el-descriptions-item label="物流公司">{{ currentOrder.logistics.company }}</el-descriptions-item>
            <el-descriptions-item label="物流单号">{{ currentOrder.logistics.trackingNo }}</el-descriptions-item>
          </el-descriptions>
          <el-timeline v-if="currentOrder.logistics.traces && currentOrder.logistics.traces.length > 0" class="logistics-timeline">
            <el-timeline-item
              v-for="(trace, index) in currentOrder.logistics.traces"
              :key="index"
              :timestamp="trace.time"
              :type="index === 0 ? 'primary' : ''"
              placement="top"
            >
              {{ trace.description }}
            </el-timeline-item>
          </el-timeline>
        </template>

        <template v-if="(currentOrder.goodsType === '优惠券' || currentOrder.goodsType === '停车券') && currentOrder.couponRecords && currentOrder.couponRecords.length > 0">
          <div class="detail-section-title">券发放记录</div>
          <el-table :data="currentOrder.couponRecords" border size="small">
            <el-table-column prop="couponNo" label="券编号" width="180" />
            <el-table-column prop="couponName" label="券名称" min-width="160" />
            <el-table-column prop="status" label="状态" width="90" align="center">
              <template #default="{ row }">
                <el-tag :type="getCouponStatusType(row.status)" size="small">{{ row.status }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="sendTime" label="发放时间" width="160" />
            <el-table-column prop="expireTime" label="有效期至" width="160" />
          </el-table>
        </template>

        <template v-if="currentOrder.operationLogs && currentOrder.operationLogs.length > 0">
          <div class="detail-section-title">操作日志</div>
          <el-timeline class="log-timeline">
            <el-timeline-item
              v-for="(log, index) in currentOrder.operationLogs"
              :key="index"
              :timestamp="log.time"
              :type="getLogType(log.action)"
              placement="top"
            >
              <div class="log-item">
                <span class="log-action">{{ log.action }}</span>
                <span class="log-operator">操作人：{{ log.operator }}</span>
                <span v-if="log.reason" class="log-reason">原因：{{ log.reason }}</span>
              </div>
            </el-timeline-item>
          </el-timeline>
        </template>
      </template>

      <template #footer>
        <el-button @click="detailVisible = false">关闭</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="shipVisible" title="录入物流" width="500px">
      <el-form label-width="100px">
        <el-form-item label="物流公司">
          <el-select v-model="shipForm.company" placeholder="请选择" style="width: 300px">
            <el-option label="顺丰速运" value="顺丰" />
            <el-option label="京东物流" value="京东" />
            <el-option label="圆通速递" value="圆通" />
            <el-option label="中通快递" value="中通" />
          </el-select>
        </el-form-item>
        <el-form-item label="物流单号">
          <el-input v-model="shipForm.trackingNo" placeholder="请输入物流单号" style="width: 300px" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="shipVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmShip">确定发货</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="refundVisible" title="订单退款" width="500px">
      <el-form label-width="100px">
        <el-form-item label="退款原因">
          <el-input v-model="refundForm.reason" type="textarea" :rows="3" placeholder="请输入退款原因" style="width: 350px" />
        </el-form-item>
        <el-alert type="warning" :closable="false" show-icon>
          <template #title>退款将返还会员积分、退回现金，请谨慎操作</template>
        </el-alert>
      </el-form>
      <template #footer>
        <el-button @click="refundVisible = false">取消</el-button>
        <el-button type="danger" @click="confirmRefund">确认退款</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, watch } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Download } from '@element-plus/icons-vue'

const STORAGE_KEY = 'pointOrders'

const loading = ref(false)
const currentPage = ref(1)
const pageSize = ref(10)

const filterOrderNo = ref('')
const filterMember = ref('')
const filterType = ref('')
const filterDelivery = ref('')
const filterStatus = ref('')
const filterTime = ref('')
const activeTab = ref('all')

interface GoodsSpec {
  name: string
  value: string
}

interface AddressInfo {
  receiver: string
  phone: string
  fullAddress: string
}

interface LogisticsTrace {
  time: string
  description: string
}

interface LogisticsInfo {
  company: string
  trackingNo: string
  traces?: LogisticsTrace[]
}

interface CouponRecord {
  couponNo: string
  couponName: string
  status: string
  sendTime: string
  expireTime: string
}

interface OperationLog {
  action: string
  operator: string
  time: string
  reason?: string
}

interface OrderItem {
  id: number
  orderNo: string
  memberName: string
  memberPhone: string
  goodsName: string
  goodsType: string
  points: number
  cashAmount: number
  deliveryType: string
  status: string
  createTime: string
  specs?: GoodsSpec[]
  address?: AddressInfo
  logistics?: LogisticsInfo
  trackingNo?: string
  pickupCode?: string
  pickupStore?: string
  verifyTime?: string
  couponRecords?: CouponRecord[]
  refundReason?: string
  operationLogs: OperationLog[]
}

const defaultData: OrderItem[] = [
  {
    id: 1, orderNo: 'JF20260801001', memberName: '张三', memberPhone: '138****8888',
    goodsName: '星巴克中杯咖啡', goodsType: '实物', points: 500, cashAmount: 0,
    deliveryType: '邮寄', status: '待发货', createTime: '2026-08-01 10:30',
    specs: [{ name: '规格', value: '中杯' }, { name: '口味', value: '拿铁' }],
    address: { receiver: '张三', phone: '138****8888', fullAddress: '长沙市岳麓区科技园南路10号洋湖水街A座1801' },
    operationLogs: [
      { action: '创建订单', operator: '系统', time: '2026-08-01 10:30', reason: '会员积分兑换' },
      { action: '支付成功', operator: '系统', time: '2026-08-01 10:31', reason: '积分+现金支付完成' },
    ]
  },
  {
    id: 2, orderNo: 'JF20260801002', memberName: '李四', memberPhone: '139****6666',
    goodsName: '50元全场通用券', goodsType: '优惠券', points: 1000, cashAmount: 0,
    deliveryType: '自提', status: '已完成', createTime: '2026-08-01 09:15',
    pickupCode: 'JT20260801A001', pickupStore: '洋湖水街-瑞幸咖啡', verifyTime: '2026-08-01 14:20',
    specs: [{ name: '面额', value: '50元' }, { name: '适用范围', value: '全场通用' }],
    couponRecords: [
      { couponNo: 'CP202608010001', couponName: '50元全场通用券', status: '已核销', sendTime: '2026-08-01 09:16', expireTime: '2026-09-01 23:59' },
    ],
    operationLogs: [
      { action: '创建订单', operator: '系统', time: '2026-08-01 09:15', reason: '会员积分兑换' },
      { action: '支付成功', operator: '系统', time: '2026-08-01 09:15', reason: '积分支付完成' },
      { action: '核销完成', operator: '王经理', time: '2026-08-01 14:20', reason: '会员到店核销' },
    ]
  },
  {
    id: 3, orderNo: 'JF20260801003', memberName: '王五', memberPhone: '137****7777',
    goodsName: '2小时免费停车券', goodsType: '停车券', points: 300, cashAmount: 0,
    deliveryType: '自提', status: '已完成', createTime: '2026-08-01 08:00',
    pickupCode: 'JT20260801B001', pickupStore: '洋湖水街-麦当劳', verifyTime: '2026-08-01 12:30',
    specs: [{ name: '时长', value: '2小时' }, { name: '适用门店', value: '全部门店' }],
    couponRecords: [
      { couponNo: 'PK202608010001', couponName: '2小时免费停车券', status: '已核销', sendTime: '2026-08-01 08:01', expireTime: '2026-09-01 23:59' },
    ],
    operationLogs: [
      { action: '创建订单', operator: '系统', time: '2026-08-01 08:00', reason: '会员积分兑换' },
      { action: '支付成功', operator: '系统', time: '2026-08-01 08:00', reason: '积分支付完成' },
      { action: '核销完成', operator: '李主管', time: '2026-08-01 12:30', reason: '会员到店核销' },
    ]
  },
  {
    id: 4, orderNo: 'JF20260801004', memberName: '赵六', memberPhone: '136****5555',
    goodsName: '品牌抱枕', goodsType: '实物', points: 800, cashAmount: 20,
    deliveryType: '邮寄', status: '待支付', createTime: '2026-08-01 11:00',
    specs: [{ name: '尺寸', value: '45*45cm' }, { name: '颜色', value: '米白色' }],
    address: { receiver: '赵六', phone: '136****5555', fullAddress: '广州市天河区体育西路103号维多利广场B塔2505' },
    operationLogs: [
      { action: '创建订单', operator: '系统', time: '2026-08-01 11:00', reason: '会员积分兑换' },
    ]
  },
  {
    id: 5, orderNo: 'JF20260731005', memberName: '孙七', memberPhone: '135****3333',
    goodsName: '限量版马克杯', goodsType: '实物', points: 1500, cashAmount: 0,
    deliveryType: '自提', status: '待自提', createTime: '2026-07-31 16:45',
    pickupCode: 'JT20260731C001', pickupStore: '洋湖水街-罗森',
    specs: [{ name: '容量', value: '350ml' }, { name: '材质', value: '陶瓷' }],
    operationLogs: [
      { action: '创建订单', operator: '系统', time: '2026-07-31 16:45', reason: '会员积分兑换' },
      { action: '支付成功', operator: '系统', time: '2026-07-31 16:46', reason: '积分支付完成' },
    ]
  },
  {
    id: 6, orderNo: 'JF20260731006', memberName: '周八', memberPhone: '134****2222',
    goodsName: '超市满200减30券', goodsType: '优惠券', points: 800, cashAmount: 0,
    deliveryType: '自提', status: '已完成', createTime: '2026-07-31 14:20', verifyTime: '2026-07-31 15:00',
    specs: [{ name: '面额', value: '30元' }, { name: '使用条件', value: '满200元可用' }],
    couponRecords: [
      { couponNo: 'CP202607310002', couponName: '超市满200减30券', status: '已核销', sendTime: '2026-07-31 14:21', expireTime: '2026-08-31 23:59' },
    ],
    operationLogs: [
      { action: '创建订单', operator: '系统', time: '2026-07-31 14:20', reason: '会员积分兑换' },
      { action: '支付成功', operator: '系统', time: '2026-07-31 14:20', reason: '积分支付完成' },
      { action: '核销完成', operator: '陈店长', time: '2026-07-31 15:00', reason: '会员到店核销' },
    ]
  },
  {
    id: 7, orderNo: 'JF20260731007', memberName: '吴九', memberPhone: '133****1111',
    goodsName: '5小时停车券', goodsType: '停车券', points: 500, cashAmount: 5,
    deliveryType: '自提', status: '已退款', createTime: '2026-07-31 10:00', refundReason: '会员申请退款',
    specs: [{ name: '时长', value: '5小时' }, { name: '适用门店', value: '全部门店' }],
    couponRecords: [
      { couponNo: 'PK202607310003', couponName: '5小时停车券', status: '已失效', sendTime: '2026-07-31 10:01', expireTime: '2026-08-31 23:59' },
    ],
    operationLogs: [
      { action: '创建订单', operator: '系统', time: '2026-07-31 10:00', reason: '会员积分兑换' },
      { action: '支付成功', operator: '系统', time: '2026-07-31 10:00', reason: '积分+现金支付完成' },
      { action: '订单退款', operator: '管理员', time: '2026-07-31 18:00', reason: '会员申请退款' },
    ]
  },
  {
    id: 8, orderNo: 'JF20260730008', memberName: '郑十', memberPhone: '132****9999',
    goodsName: '星巴克中杯咖啡', goodsType: '实物', points: 500, cashAmount: 0,
    deliveryType: '邮寄', status: '已取消', createTime: '2026-07-30 18:30',
    specs: [{ name: '规格', value: '中杯' }, { name: '口味', value: '美式' }],
    address: { receiver: '郑十', phone: '132****9999', fullAddress: '北京市朝阳区建国路88号现代城SOHO 2号楼1208' },
    operationLogs: [
      { action: '创建订单', operator: '系统', time: '2026-07-30 18:30', reason: '会员积分兑换' },
      { action: '订单取消', operator: '管理员', time: '2026-07-30 19:00', reason: '会员主动取消' },
    ]
  },
  {
    id: 9, orderNo: 'JF20260802009', memberName: '冯十一', memberPhone: '131****8888',
    goodsName: '品牌抱枕', goodsType: '实物', points: 800, cashAmount: 20,
    deliveryType: '邮寄', status: '已发货', createTime: '2026-08-02 09:00',
    specs: [{ name: '尺寸', value: '45*45cm' }, { name: '颜色', value: '深灰色' }],
    address: { receiver: '冯十一', phone: '131****8888', fullAddress: '上海市浦东新区陆家嘴环路1000号恒生银行大厦20楼' },
    logistics: {
      company: '顺丰', trackingNo: 'SF2026080200900',
      traces: [
        { time: '2026-08-02 14:00', description: '快件已到达【上海浦东集散中心】' },
        { time: '2026-08-02 10:30', description: '快件已从【上海浦东营业点】发出' },
        { time: '2026-08-02 09:30', description: '【上海浦东营业点】已揽收' },
      ]
    },
    trackingNo: '顺丰SF2026080200900',
    operationLogs: [
      { action: '创建订单', operator: '系统', time: '2026-08-02 09:00', reason: '会员积分兑换' },
      { action: '支付成功', operator: '系统', time: '2026-08-02 09:01', reason: '积分+现金支付完成' },
      { action: '订单发货', operator: '王发货', time: '2026-08-02 09:30', reason: '已发货顺丰SF2026080200900' },
    ]
  },
  {
    id: 10, orderNo: 'JF20260802010', memberName: '陈十二', memberPhone: '130****7777',
    goodsName: '100元品类券(服装)', goodsType: '优惠券', points: 2000, cashAmount: 0,
    deliveryType: '自提', status: '已完成', createTime: '2026-08-02 08:00', verifyTime: '2026-08-02 10:30',
    pickupCode: 'JT20260802D010', pickupStore: '洋湖水街-瑞幸咖啡',
    specs: [{ name: '面额', value: '100元' }, { name: '适用品类', value: '服装' }],
    couponRecords: [
      { couponNo: 'CP202608020004', couponName: '100元品类券(服装)', status: '已核销', sendTime: '2026-08-02 08:01', expireTime: '2026-12-31 23:59' },
    ],
    operationLogs: [
      { action: '创建订单', operator: '系统', time: '2026-08-02 08:00', reason: '会员积分兑换' },
      { action: '支付成功', operator: '系统', time: '2026-08-02 08:00', reason: '积分支付完成' },
      { action: '核销完成', operator: '刘导购', time: '2026-08-02 10:30', reason: '会员到店核销' },
    ]
  },
]

function loadFromStorage(): OrderItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const data = JSON.parse(raw)
      if (Array.isArray(data) && data.length > 0) {
        return data.map((item: any) => ({
          ...item,
          operationLogs: item.operationLogs ?? [],
          specs: item.specs ?? [],
          couponRecords: item.couponRecords ?? [],
        }))
      }
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultData))
  } catch { /* ignore */ }
  return defaultData
}

function saveToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tableData.value))
}

const tableData = ref<OrderItem[]>(loadFromStorage())

const filteredData = computed(() => {
  let data = tableData.value
  if (activeTab.value !== 'all') {
    data = data.filter(i => i.status === activeTab.value)
  }
  if (filterOrderNo.value) data = data.filter(i => i.orderNo.includes(filterOrderNo.value))
  if (filterMember.value) data = data.filter(i => i.memberName.includes(filterMember.value) || i.memberPhone.includes(filterMember.value))
  if (filterType.value) data = data.filter(i => i.goodsType === filterType.value)
  if (filterDelivery.value) data = data.filter(i => i.deliveryType === filterDelivery.value)
  if (filterStatus.value) data = data.filter(i => i.status === filterStatus.value)
  return data
})

const pagedData = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  return filteredData.value.slice(start, start + pageSize.value)
})

watch(filteredData, () => {
  const maxPage = Math.max(1, Math.ceil(filteredData.value.length / pageSize.value))
  if (currentPage.value > maxPage) currentPage.value = maxPage
})

function getTypeTag(type: string) {
  const map: Record<string, string> = { '实物': '', '优惠券': 'success', '停车券': 'warning' }
  return map[type] || ''
}
function getStatusType(status: string) {
  const map: Record<string, string> = { '待支付': 'warning', '待发货': 'primary', '待自提': 'success', '已核销': 'success', '已完成': 'info', '已取消': 'danger', '已退款': 'danger' }
  return map[status] || 'info'
}
function getCouponStatusType(status: string) {
  const map: Record<string, string> = { '已发放': 'success', '已核销': 'primary', '已失效': 'info', '已使用': 'warning' }
  return map[status] || 'info'
}
function getLogType(action: string) {
  if (action.includes('取消') || action.includes('退款')) return 'danger'
  if (action.includes('发货')) return 'warning'
  if (action.includes('核销')) return 'success'
  if (action.includes('创建')) return 'info'
  return 'primary'
}

function handleSearch() {
  currentPage.value = 1
  loading.value = true
  setTimeout(() => loading.value = false, 300)
}
function handleReset() {
  filterOrderNo.value = ''
  filterMember.value = ''
  filterType.value = ''
  filterDelivery.value = ''
  filterStatus.value = ''
  filterTime.value = ''
  currentPage.value = 1
}
function handleExport() { ElMessage.success('正在导出积分订单数据') }

const detailVisible = ref(false)
const currentOrder = ref<OrderItem | null>(null)

function handleView(row: OrderItem) { currentOrder.value = row; detailVisible.value = true }

function addOperationLog(order: OrderItem, action: string, operator: string, reason?: string) {
  const log: OperationLog = {
    action,
    operator,
    time: new Date().toLocaleString(),
    reason,
  }
  if (!order.operationLogs) {
    order.operationLogs = []
  }
  order.operationLogs.push(log)
}

const shipVisible = ref(false)
const shipForm = reactive({ company: '', trackingNo: '' })
let shipTarget: OrderItem | null = null

function handleShip(row: OrderItem) {
  shipTarget = row
  shipForm.company = ''
  shipForm.trackingNo = ''
  shipVisible.value = true
}
function confirmShip() {
  if (!shipForm.company || !shipForm.trackingNo) {
    ElMessage.warning('请填写完整物流信息')
    return
  }
  if (shipTarget) {
    shipTarget.status = '已发货'
    shipTarget.trackingNo = `${shipForm.company}${shipForm.trackingNo}`
    shipTarget.logistics = {
      company: shipForm.company,
      trackingNo: shipForm.trackingNo,
      traces: [
        { time: new Date().toLocaleString(), description: `${shipForm.company}已揽收` },
      ],
    }
    addOperationLog(shipTarget, '订单发货', '管理员', `已发货${shipForm.company}${shipForm.trackingNo}`)
    saveToStorage()
    ElMessage.success('发货成功')
  }
  shipVisible.value = false
}

function handleVerify(row: OrderItem) {
  ElMessageBox.confirm(`确认核销订单【${row.orderNo}】吗?核销后不可撤销。`, '核销确认', { type: 'warning' })
    .then(() => {
      row.status = '已核销'
      row.verifyTime = new Date().toLocaleString()
      addOperationLog(row, '核销完成', '管理员', '会员到店核销')
      if (row.goodsType === '优惠券' || row.goodsType === '停车券') {
        autoIssueCoupons(row)
      }
      saveToStorage()
      ElMessage.success('核销成功')
    }).catch(() => {})
}

function handleCancel(row: OrderItem) {
  ElMessageBox.confirm(`确认取消订单【${row.orderNo}】吗?取消后将返还积分、释放库存。`, '取消确认', { type: 'warning' })
    .then(() => {
      row.status = '已取消'
      addOperationLog(row, '订单取消', '管理员', '会员主动取消')
      saveToStorage()
      ElMessage.success('订单已取消，积分已返还')
    }).catch(() => {})
}

const refundVisible = ref(false)
const refundForm = reactive({ reason: '' })
let refundTarget: OrderItem | null = null

function handleRefund(row: OrderItem) {
  refundTarget = row
  refundForm.reason = ''
  refundVisible.value = true
}
function confirmRefund() {
  if (!refundForm.reason) {
    ElMessage.warning('请填写退款原因')
    return
  }
  if (refundTarget) {
    refundTarget.status = '已退款'
    refundTarget.refundReason = refundForm.reason
    addOperationLog(refundTarget, '订单退款', '管理员', refundForm.reason)
    saveToStorage()
    ElMessage.success('退款成功')
  }
  refundVisible.value = false
}

function autoIssueCoupons(order: OrderItem) {
  if (!order.couponRecords) {
    order.couponRecords = []
  }
  const now = new Date()
  const expireDate = new Date()
  expireDate.setDate(expireDate.getDate() + 30)
  const couponPrefix = order.goodsType === '优惠券' ? 'CP' : 'PK'
  const couponNo = `${couponPrefix}${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}${String(order.id).padStart(4, '0')}`
  order.couponRecords.push({
    couponNo,
    couponName: order.goodsName,
    status: '已发放',
    sendTime: now.toLocaleString(),
    expireTime: `${expireDate.getFullYear()}-${String(expireDate.getMonth() + 1).padStart(2, '0')}-${String(expireDate.getDate()).padStart(2, '0')} 23:59`,
  })
}

function handleReissueCoupon(row: OrderItem) {
  ElMessageBox.confirm(`确认重新发放【${row.goodsName}】的券吗?将会为该订单重新生成一张新券。`, '重新发放券', { type: 'warning' })
    .then(() => {
      autoIssueCoupons(row)
      addOperationLog(row, '重新发放券', '管理员', '会员申请重新发放')
      saveToStorage()
      ElMessage.success('券已重新发放')
    }).catch(() => {})
}
</script>

<style scoped lang="scss">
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
  .points { color: #e6a23c; font-weight: 600; }
  .cash { color: #f56c6c; font-weight: 600; }
  .free { color: #67c23a; }
}
.pagination-container {
  background: #fff;
  padding: 16px 20px;
  margin-top: 12px;
  border-radius: 4px;
  display: flex;
  justify-content: flex-end;
}
.detail-dialog {
  .detail-section-title {
    font-size: 15px;
    font-weight: 600;
    color: #303133;
    margin: 16px 0 8px;
    padding-left: 10px;
    border-left: 3px solid #409eff;
  }
  .points { color: #e6a23c; font-weight: 600; }
  .cash { color: #f56c6c; font-weight: 600; }
  .free { color: #67c23a; }
  .logistics-timeline {
    padding: 12px 20px 0;
  }
  .log-timeline {
    padding: 12px 0 0;
  }
  .log-item {
    display: flex;
    flex-direction: column;
    gap: 4px;
    font-size: 13px;
    color: #606266;
    .log-action {
      font-weight: 600;
      color: #303133;
    }
    .log-operator {
      color: #606266;
    }
    .log-reason {
      color: #909399;
    }
  }
}
</style>