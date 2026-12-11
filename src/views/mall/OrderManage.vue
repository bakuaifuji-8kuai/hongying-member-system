<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" class="filter-form">
        <el-form-item label="订单号">
          <el-input v-model="filterOrderNo" placeholder="请输入订单号" style="width: 180px" clearable />
        </el-form-item>
        <el-form-item label="会员姓名">
          <el-input v-model="filterMember" placeholder="请输入会员姓名" style="width: 140px" clearable />
        </el-form-item>
        <el-form-item label="手机号">
          <el-input v-model="filterPhone" placeholder="请输入手机号" style="width: 140px" clearable />
        </el-form-item>
        <el-form-item label="订单状态">
          <el-select v-model="filterStatus" placeholder="全部" style="width: 120px" clearable>
            <el-option label="全部" value="" />
            <el-option label="待付款" value="待付款" />
            <el-option label="待发货" value="待发货" />
            <el-option label="已发货" value="已发货" />
            <el-option label="已完成" value="已完成" />
            <el-option label="已取消" value="已取消" />
          </el-select>
        </el-form-item>
        <el-form-item label="下单时间">
          <el-date-picker
            v-model="filterOrderTime"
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

    <el-tabs v-model="activeTab" class="content-tabs" @tab-change="handleTabChange">
      <el-tab-pane label="全部" name="all" />
      <el-tab-pane label="待付款" name="待付款" />
      <el-tab-pane label="待发货" name="待发货" />
      <el-tab-pane label="已发货" name="已发货" />
      <el-tab-pane label="已完成" name="已完成" />
      <el-tab-pane label="已取消" name="已取消" />
    </el-tabs>

    <div class="action-bar">
      <el-button type="success" @click="handleExport">导出订单</el-button>
      <el-button type="warning" @click="handleBatchShip" :disabled="!selectedRows.length">批量发货</el-button>
      <el-button type="primary" @click="handleBatchPrint" :disabled="!selectedRows.length">批量打印</el-button>
    </div>

    <div class="table-container">
      <el-table
        :data="tableData"
        v-loading="loading"
        stripe
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" width="50" align="center" />
        <el-table-column prop="orderNo" label="订单号" width="170" />
        <el-table-column prop="member" label="会员姓名" width="100" />
        <el-table-column prop="phone" label="手机号" width="120" />
        <el-table-column prop="store" label="门店" min-width="160" show-overflow-tooltip />
        <el-table-column prop="goodsCount" label="商品数量" width="90" align="center" />
        <el-table-column prop="orderAmount" label="订单金额" width="110" align="right">
          <template #default="{ row }">¥{{ row.orderAmount.toFixed(2) }}</template>
        </el-table-column>
        <el-table-column prop="discountAmount" label="优惠金额" width="110" align="right">
          <template #default="{ row }" style="color: #F56C6C">¥{{ row.discountAmount.toFixed(2) }}</template>
        </el-table-column>
        <el-table-column prop="payAmount" label="实付金额" width="110" align="right">
          <template #default="{ row }" style="color: #E6A23C; font-weight: 600">¥{{ row.payAmount.toFixed(2) }}</template>
        </el-table-column>
        <el-table-column prop="payType" label="支付方式" width="100" align="center">
          <template #default="{ row }">
            <el-tag size="small">{{ row.payType }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="订单状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="statusTagType(row.status)" size="small">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="orderTime" label="下单时间" width="170" />
        <el-table-column label="操作" width="200" fixed="right" align="center">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
            <el-button v-if="row.status === '待发货'" type="success" link size="small" @click="handleShip(row as any)">发货</el-button>
            <el-button v-if="row.status === '待付款'" type="warning" link size="small" @click="handleRemind(row as any)">催付</el-button>
            <el-button v-if="row.status === '待付款' || row.status === '待发货'" type="danger" link size="small" @click="handleCancel(row as any)">取消</el-button>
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

    <el-dialog v-model="detailDialogVisible" title="订单详情" width="720px" destroy-on-close>
      <div v-if="currentItem" class="order-detail">
        <div class="detail-section">
          <div class="section-title">订单信息</div>
          <el-descriptions :column="2" border size="small">
            <el-descriptions-item label="订单号">{{ currentItem.orderNo }}</el-descriptions-item>
            <el-descriptions-item label="订单状态">
              <el-tag :type="statusTagType(currentItem.status)" size="small">{{ currentItem.status }}</el-tag>
            </el-descriptions-item>
            <el-descriptions-item label="下单时间">{{ currentItem.orderTime }}</el-descriptions-item>
            <el-descriptions-item label="支付时间">{{ currentItem.payTime || '-' }}</el-descriptions-item>
            <el-descriptions-item label="支付方式">{{ currentItem.payType }}</el-descriptions-item>
            <el-descriptions-item label="发货时间">{{ currentItem.shipTime || '-' }}</el-descriptions-item>
          </el-descriptions>
        </div>

        <div class="detail-section">
          <div class="section-title">收货信息</div>
          <el-descriptions :column="2" border size="small">
            <el-descriptions-item label="收货人">{{ currentItem.receiver }}</el-descriptions-item>
            <el-descriptions-item label="手机号">{{ currentItem.phone }}</el-descriptions-item>
            <el-descriptions-item label="收货地址" :span="2">{{ currentItem.address }}</el-descriptions-item>
          </el-descriptions>
        </div>

        <div class="detail-section">
          <div class="section-title">商品清单</div>
          <el-table :data="currentItem.goodsList" border stripe size="small">
            <el-table-column prop="image" label="商品图片" width="60" align="center">
              <template #default="{ row }">
                <el-image :src="row.image" style="width: 40px; height: 40px" fit="cover" />
              </template>
            </el-table-column>
            <el-table-column prop="name" label="商品名称" min-width="180" show-overflow-tooltip />
            <el-table-column prop="sku" label="规格" width="100" />
            <el-table-column prop="price" label="单价" width="90" align="right">
              <template #default="{ row }">¥{{ row.price.toFixed(2) }}</template>
            </el-table-column>
            <el-table-column prop="quantity" label="数量" width="70" align="center" />
            <el-table-column prop="subtotal" label="小计" width="100" align="right">
              <template #default="{ row }">¥{{ row.subtotal.toFixed(2) }}</template>
            </el-table-column>
          </el-table>
        </div>

        <div class="detail-section">
          <div class="section-title">金额明细</div>
          <div class="amount-detail">
            <div class="amount-row">
              <span>商品总额：</span>
              <span>¥{{ currentItem.orderAmount.toFixed(2) }}</span>
            </div>
            <div class="amount-row">
              <span>优惠金额：</span>
              <span style="color: #F56C6C">-¥{{ currentItem.discountAmount.toFixed(2) }}</span>
            </div>
            <div class="amount-row">
              <span>运费：</span>
              <span>¥{{ currentItem.freight.toFixed(2) }}</span>
            </div>
            <div class="amount-row total">
              <span>实付金额：</span>
              <span style="color: #E6A23C; font-size: 16px; font-weight: 600">¥{{ currentItem.payAmount.toFixed(2) }}</span>
            </div>
          </div>
        </div>
      </div>
      <template #footer>
        <el-button @click="detailDialogVisible = false">关闭</el-button>
        <el-button v-if="currentItem?.status === '待发货'" type="success" @click="handleShip(currentItem)">发货</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="shipDialogVisible" title="订单发货" width="480px" destroy-on-close>
      <el-form :model="shipForm" :rules="shipRules" ref="shipFormRef" label-width="100px">
        <el-form-item label="物流公司" prop="logisticsCompany">
          <el-select v-model="shipForm.logisticsCompany" placeholder="请选择物流公司" style="width: 100%">
            <el-option label="顺丰速运" value="顺丰速运" />
            <el-option label="京东物流" value="京东物流" />
            <el-option label="圆通速递" value="圆通速递" />
            <el-option label="中通快递" value="中通快递" />
            <el-option label="韵达快递" value="韵达快递" />
            <el-option label="申通快递" value="申通快递" />
            <el-option label="邮政EMS" value="邮政EMS" />
          </el-select>
        </el-form-item>
        <el-form-item label="物流单号" prop="trackingNo">
          <el-input v-model="shipForm.trackingNo" placeholder="请输入物流单号" />
        </el-form-item>
        <el-form-item label="发货备注">
          <el-input v-model="shipForm.remark" type="textarea" :rows="2" placeholder="请输入发货备注（选填）" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="shipDialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="shipping" @click="handleConfirmShip">确认发货</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus'

const loading = ref(false)
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(156)

const filterOrderNo = ref('')
const filterMember = ref('')
const filterPhone = ref('')
const filterStatus = ref('')
const filterOrderTime = ref('')

const activeTab = ref('all')
const selectedRows = ref<any[]>([])

const detailDialogVisible = ref(false)
const shipDialogVisible = ref(false)
const currentItem = ref<any>()
const shipping = ref(false)
const shipFormRef = ref<FormInstance>()

const placeholderImg = 'https://via.placeholder.com/40x40/409EFF/FFFFFF?text=G'

interface OrderGoodsItem {
  image: string
  name: string
  sku: string
  price: number
  quantity: number
  subtotal: number
}

interface OrderItem {
  id: number
  orderNo: string
  member: string
  phone: string
  store: string
  receiver: string
  address: string
  goodsCount: number
  orderAmount: number
  discountAmount: number
  freight: number
  payAmount: number
  payType: string
  status: string
  orderTime: string
  payTime: string | null
  shipTime: string | null
  goodsList: OrderGoodsItem[]
}

const tableData = ref<OrderItem[]>([
  {
    id: 1, orderNo: 'DD202607240001', member: '林小红', phone: '13900139001', store: '洋湖水街-瑞幸咖啡',
    receiver: '林小红', address: '长沙市岳麓区桃园路88号',
    goodsCount: 2, orderAmount: 1299.00, discountAmount: 100.00, freight: 0.00, payAmount: 1199.00,
    payType: '微信支付', status: '已完成', orderTime: '2026-07-24 10:25:30', payTime: '2026-07-24 10:26:00', shipTime: '2026-07-24 14:30:00',
    goodsList: [
      { image: placeholderImg, name: '夏季纯棉T恤男款短袖', sku: 'M码/白色', price: 99.00, quantity: 2, subtotal: 198.00 },
      { image: placeholderImg, name: '护肤三件套补水保湿', sku: '套装', price: 1101.00, quantity: 1, subtotal: 1101.00 },
    ]
  },
  {
    id: 2, orderNo: 'DD202607240002', member: '陈志强', phone: '13900139002', store: '洋湖水街-麦当劳',
    receiver: '陈志强', address: '长沙市岳麓区福华路100号',
    goodsCount: 1, orderAmount: 899.00, discountAmount: 50.00, freight: 0.00, payAmount: 849.00,
    payType: '支付宝', status: '已发货', orderTime: '2026-07-24 09:30:18', payTime: '2026-07-24 09:31:00', shipTime: '2026-07-24 11:20:00',
    goodsList: [
      { image: placeholderImg, name: '小米电视55寸4K超高清', sku: '55英寸', price: 849.00, quantity: 1, subtotal: 849.00 },
    ]
  },
  {
    id: 3, orderNo: 'DD202607240003', member: '黄丽萍', phone: '13900139003', store: '洋湖水街-罗森',
    receiver: '黄丽萍', address: '长沙市岳麓区深南东路5000号',
    goodsCount: 3, orderAmount: 2599.00, discountAmount: 200.00, freight: 0.00, payAmount: 2399.00,
    payType: '微信支付', status: '待发货', orderTime: '2026-07-24 08:15:42', payTime: '2026-07-24 08:16:30', shipTime: null,
    goodsList: [
      { image: placeholderImg, name: '华为无线耳机标准版', sku: '标准版', price: 499.00, quantity: 1, subtotal: 499.00 },
      { image: placeholderImg, name: '海尔电饭煲4L智能款', sku: '4L', price: 269.00, quantity: 1, subtotal: 269.00 },
      { image: placeholderImg, name: '三只松鼠坚果礼盒1.5kg', sku: '1.5kg装', price: 1831.00, quantity: 1, subtotal: 1831.00 },
    ]
  },
  {
    id: 4, orderNo: 'DD202607240004', member: '王晓明', phone: '13900139004', store: '洋湖水街-瑞幸咖啡',
    receiver: '王晓明', address: '长沙市岳麓区科技园南区',
    goodsCount: 2, orderAmount: 399.00, discountAmount: 20.00, freight: 0.00, payAmount: 379.00,
    payType: '银联卡', status: '待付款', orderTime: '2026-07-24 11:20:55', payTime: null, shipTime: null,
    goodsList: [
      { image: placeholderImg, name: '飞科电动牙刷充电款', sku: '充电款', price: 89.00, quantity: 1, subtotal: 89.00 },
      { image: placeholderImg, name: '罗菲琳口红正红色', sku: '正红色', price: 290.00, quantity: 1, subtotal: 290.00 },
    ]
  },
  {
    id: 5, orderNo: 'DD202607230001', member: '赵敏', phone: '13900139005', store: '洋湖水街-麦当劳',
    receiver: '赵敏', address: '长沙市岳麓区车公庙',
    goodsCount: 4, orderAmount: 1599.00, discountAmount: 150.00, freight: 0.00, payAmount: 1449.00,
    payType: '微信支付', status: '已完成', orderTime: '2026-07-23 18:20:08', payTime: '2026-07-23 18:21:00', shipTime: '2026-07-24 09:30:00',
    goodsList: [
      { image: placeholderImg, name: '可口可乐330ml*24罐', sku: '24罐装', price: 59.90, quantity: 2, subtotal: 119.80 },
      { image: placeholderImg, name: '维达抽纸3层120抽*24包', sku: '24包装', price: 49.90, quantity: 2, subtotal: 99.80 },
    ]
  },
  {
    id: 6, orderNo: 'DD202607230002', member: '周建华', phone: '13900139006', store: '洋湖水街-罗森',
    receiver: '周建华', address: '长沙市岳麓区东门老街',
    goodsCount: 1, orderAmount: 699.00, discountAmount: 30.00, freight: 0.00, payAmount: 669.00,
    payType: '支付宝', status: '已完成', orderTime: '2026-07-23 14:30:42', payTime: '2026-07-23 14:31:00', shipTime: '2026-07-23 16:30:00',
    goodsList: [
      { image: placeholderImg, name: '护肤三件套补水保湿', sku: '套装', price: 669.00, quantity: 1, subtotal: 669.00 },
    ]
  },
  {
    id: 7, orderNo: 'DD202607220001', member: '吴美玲', phone: '13900139007', store: '洋湖水街-瑞幸咖啡',
    receiver: '吴美玲', address: '长沙市岳麓区蛇口',
    goodsCount: 5, orderAmount: 3299.00, discountAmount: 300.00, freight: 0.00, payAmount: 2999.00,
    payType: '微信支付', status: '已完成', orderTime: '2026-07-22 16:20:33', payTime: '2026-07-22 16:21:00', shipTime: '2026-07-23 10:30:00',
    goodsList: [
      { image: placeholderImg, name: '夏季纯棉T恤男款短袖', sku: 'L码/黑色', price: 99.00, quantity: 3, subtotal: 297.00 },
      { image: placeholderImg, name: '小米电视55寸4K超高清', sku: '55英寸', price: 2702.00, quantity: 1, subtotal: 2702.00 },
    ]
  },
  {
    id: 8, orderNo: 'DD202607220002', member: '郑文斌', phone: '13900139008', store: '洋湖水街-麦当劳',
    receiver: '郑文斌', address: '长沙市岳麓区华强北',
    goodsCount: 2, orderAmount: 499.00, discountAmount: 25.00, freight: 0.00, payAmount: 474.00,
    payType: '银联卡', status: '已取消', orderTime: '2026-07-22 11:30:55', payTime: null, shipTime: null,
    goodsList: [
      { image: placeholderImg, name: '飞科电动牙刷充电款', sku: '充电款', price: 89.00, quantity: 1, subtotal: 89.00 },
      { image: placeholderImg, name: '华为无线耳机标准版', sku: '标准版', price: 385.00, quantity: 1, subtotal: 385.00 },
    ]
  },
  {
    id: 9, orderNo: 'DD202607210001', member: '孙丽', phone: '13900139009', store: '洋湖水街-罗森',
    receiver: '孙丽', address: '长沙市岳麓区国贸大厦',
    goodsCount: 3, orderAmount: 1899.00, discountAmount: 120.00, freight: 0.00, payAmount: 1779.00,
    payType: '微信支付', status: '已完成', orderTime: '2026-07-21 09:25:18', payTime: '2026-07-21 09:26:00', shipTime: '2026-07-21 14:30:00',
    goodsList: [
      { image: placeholderImg, name: '三只松鼠坚果礼盒1.5kg', sku: '1.5kg装', price: 128.00, quantity: 2, subtotal: 256.00 },
      { image: placeholderImg, name: '海尔电饭煲4L智能款', sku: '4L', price: 1643.00, quantity: 1, subtotal: 1643.00 },
    ]
  },
  {
    id: 10, orderNo: 'DD202607200001', member: '冯刚', phone: '13900139010', store: '洋湖水街-瑞幸咖啡',
    receiver: '冯刚', address: '长沙市岳麓区西丽',
    goodsCount: 1, orderAmount: 799.00, discountAmount: 40.00, freight: 0.00, payAmount: 759.00,
    payType: '支付宝', status: '已完成', orderTime: '2026-07-20 15:40:30', payTime: '2026-07-20 15:41:00', shipTime: '2026-07-21 09:30:00',
    goodsList: [
      { image: placeholderImg, name: '罗菲琳口红正红色', sku: '正红色', price: 759.00, quantity: 1, subtotal: 759.00 },
    ]
  },
])

const shipForm = reactive({
  logisticsCompany: '',
  trackingNo: '',
  remark: '',
})

const shipRules: FormRules = {
  logisticsCompany: [{ required: true, message: '请选择物流公司', trigger: 'change' }],
  trackingNo: [{ required: true, message: '请输入物流单号', trigger: 'blur' }],
}

function statusTagType(status: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' {
  if (status === '已完成') return 'success'
  if (status === '待发货') return 'warning'
  if (status === '已发货') return 'primary'
  if (status === '待付款') return 'warning'
  if (status === '已取消') return 'info'
  return 'info'
}

function handleSearch() {
  loading.value = true
  setTimeout(() => loading.value = false, 500)
}

function handleReset() {
  filterOrderNo.value = ''
  filterMember.value = ''
  filterPhone.value = ''
  filterStatus.value = ''
  filterOrderTime.value = ''
}

function handleTabChange(tab: any) {
  filterStatus.value = tab === 'all' ? '' : tab
}

function handleSelectionChange(rows: any[]) {
  selectedRows.value = rows
}

function handleView(row: OrderItem) {
  currentItem.value = row
  detailDialogVisible.value = true
}

function handleShip(row: OrderItem) {
  currentItem.value = row
  shipForm.logisticsCompany = ''
  shipForm.trackingNo = ''
  shipForm.remark = ''
  shipFormRef.value?.clearValidate()
  shipDialogVisible.value = true
}

function handleConfirmShip() {
  shipFormRef.value?.validate((valid) => {
    if (!valid) return
    shipping.value = true
    setTimeout(() => {
      shipping.value = false
      if (currentItem.value) {
        currentItem.value.status = '已发货'
        currentItem.value.shipTime = new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-')
      }
      ElMessage.success('发货成功')
      shipDialogVisible.value = false
      detailDialogVisible.value = false
    }, 800)
  })
}

function handleRemind(row: OrderItem) {
  ElMessage.success(`已向会员【${row.member}】发送催付提醒`)
}

function handleCancel(row: OrderItem) {
  ElMessageBox.confirm(`确认取消订单【${row.orderNo}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      row.status = '已取消'
      ElMessage.success('订单已取消')
    })
    .catch(() => {})
}

function handleBatchShip() {
  if (!selectedRows.value.length) {
    ElMessage.warning('请选择要发货的订单')
    return
  }
  const unshipped = selectedRows.value.filter(r => r.status === '待发货')
  if (!unshipped.length) {
    ElMessage.warning('所选订单中没有待发货的订单')
    return
  }
  ElMessageBox.confirm(`确认批量发货 ${unshipped.length} 个待发货订单吗?`, '提示', { type: 'warning' })
    .then(() => {
      unshipped.forEach(row => {
        row.status = '已发货'
        row.shipTime = new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-')
      })
      ElMessage.success('批量发货成功')
    })
    .catch(() => {})
}

function handleBatchPrint() {
  if (!selectedRows.value.length) {
    ElMessage.warning('请选择要打印的订单')
    return
  }
  ElMessage.success(`正在打印 ${selectedRows.value.length} 个订单`)
}

function handleExport() {
  ElMessage.success('正在导出订单数据')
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
}
.pagination-container {
  background: #fff;
  padding: 16px 20px;
  margin-top: 12px;
  border-radius: 4px;
  display: flex;
  justify-content: flex-end;
}
.order-detail {
  .detail-section {
    margin-bottom: 20px;
    &:last-of-type { margin-bottom: 0; }
  }
  .section-title {
    font-size: 14px;
    font-weight: 600;
    color: #303133;
    margin-bottom: 12px;
  }
}
.amount-detail {
  padding: 12px 20px;
  background: #f5f7fa;
  border-radius: 4px;
  .amount-row {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    margin-bottom: 8px;
    &:last-of-type { margin-bottom: 0; }
    &.total {
      padding-top: 8px;
      border-top: 1px solid #e4e7ed;
      margin-top: 8px;
    }
    span:first-child {
      color: #606266;
      margin-right: 40px;
    }
  }
}
</style>
