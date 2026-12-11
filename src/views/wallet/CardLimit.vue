<template>
  <div class="page-container">
    <!-- 额度使用看板 -->
    <div class="section-title">额度使用看板</div>
    <div class="board-section">
      <el-alert type="info" :closable="false" show-icon class="tip-alert">
        <template #title>
          额度，即钱包功能可充值售卡的卡面金额上限；额度不足时，可选择额度套餐开通，订购成功后可继续售卡。
        </template>
      </el-alert>
      <div class="board-cards">
        <div class="board-card">
          <div class="board-card-title">剩余可发卡额度（元）</div>
          <div class="board-card-value warn">¥ {{ formatNum(board.remaining) }}</div>
          <el-button type="danger" size="small" plain @click="handleBalanceReminder">余额提醒</el-button>
        </div>
        <div class="board-card">
          <div class="board-card-title">累计订购额度/累计已用额度（元）</div>
          <div class="board-card-value">
            <span>¥ {{ formatNum(board.total) }}</span>
            <span class="divider">/</span>
            <span class="used">¥ {{ formatNum(board.used) }}</span>
          </div>
          <el-button type="primary" link size="small" @click="viewRecords">查看发卡记录</el-button>
        </div>
      </div>
    </div>

    <!-- 额度订购 -->
    <div class="section-title">额度订购</div>
    <div class="package-section">
      <div v-for="pkg in packages" :key="pkg.name" class="package-card">
        <div class="package-name">{{ pkg.name }}</div>
        <div class="package-price">¥ {{ pkg.price.toLocaleString() }}</div>
        <el-button type="primary" @click="handleOrder(pkg)">立即订购</el-button>
      </div>
    </div>

    <!-- 订购记录 -->
    <el-tabs v-model="activeTab" class="record-tabs">
      <el-tab-pane
        v-for="tab in tabs"
        :key="tab"
        :label="tab"
        :name="tab"
      />
    </el-tabs>

    <div class="filter-bar">
      <el-form :inline="true">
        <el-form-item label="订购单号">
          <el-input v-model="filter.orderNo" placeholder="请输入订购单号" clearable style="width: 180px" />
        </el-form-item>
        <el-form-item label="订购人">
          <el-input v-model="filter.orderer" placeholder="请输入订购人" clearable style="width: 160px" />
        </el-form-item>
        <el-form-item label="订购套餐">
          <el-select v-model="filter.package" placeholder="全部" clearable style="width: 160px">
            <el-option label="全部" value="" />
            <el-option label="五十万售卡额度" value="五十万售卡额度" />
            <el-option label="一百万售卡额度" value="一百万售卡额度" />
            <el-option label="十万售卡额度" value="十万售卡额度" />
            <el-option label="一万售卡额度" value="一万售卡额度" />
          </el-select>
        </el-form-item>
        <el-form-item label="订购时间">
          <el-date-picker v-model="filter.dateRange" type="daterange" range-separator="至"
            start-placeholder="开始日期" end-placeholder="结束日期" style="width: 240px" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">筛选</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <div class="action-bar">
      <el-button type="success" @click="handleExport">导出</el-button>
    </div>

    <el-table :data="pagedData" border stripe>
      <el-table-column prop="orderNo" label="订购单号" width="220" />
      <el-table-column prop="package" label="订购套餐" width="180" />
      <el-table-column prop="quota" label="额度" width="120" align="right" />
      <el-table-column prop="price" label="订购价格" width="120" align="right">
        <template #default="{ row }">¥ {{ row.price.toLocaleString() }}</template>
      </el-table-column>
      <el-table-column prop="orderTime" label="订购时间" width="180" />
      <el-table-column prop="orderer" label="订购人" width="180" />
      <el-table-column prop="status" label="订购状态" width="100" align="center">
        <template #default="{ row }">
          <el-tag :type="statusType(row.status)" size="small">{{ row.status }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="160" fixed="right">
        <template #default="{ row }">
          <el-button v-if="row.status === '待审核'" type="danger" link size="small" @click="handleCancel(row as OrderItem)">取消</el-button>
          <el-button type="primary" link size="small" @click="viewLog(row as OrderItem)">操作记录</el-button>
        </template>
      </el-table-column>
    </el-table>

    <div class="pagination-container">
      <el-pagination v-model:current-page="currentPage" v-model:page-size="pageSize"
        :page-sizes="[10, 20, 50]" :total="filteredData.length"
        layout="total, sizes, prev, pager, next, jumper" background />
    </div>

    <!-- 订购弹窗 -->
    <el-dialog v-model="orderVisible" title="订购额度" width="480px">
      <el-form :model="orderForm" label-width="120px">
        <el-form-item label="订购套餐">
          <el-input :value="orderForm.packageName" disabled />
        </el-form-item>
        <el-form-item label="额度">
          <el-input :value="orderForm.quota + ''" disabled />
        </el-form-item>
        <el-form-item label="订购价格">
          <el-input :value="'¥ ' + orderForm.price.toLocaleString()" disabled />
        </el-form-item>
        <el-form-item label="支付方式" required>
          <el-radio-group v-model="orderForm.payType">
            <el-radio value="银行转账">银行转账</el-radio>
            <el-radio value="在线支付">在线支付</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="备注">
          <el-input v-model="orderForm.remark" type="textarea" :rows="3" placeholder="请输入备注" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="orderVisible = false">取消</el-button>
        <el-button type="primary" @click="submitOrder">提交订购</el-button>
      </template>
    </el-dialog>

    <!-- 操作记录弹窗 -->
    <el-dialog v-model="logVisible" title="操作记录" width="760px">
      <el-table :data="logData" border stripe>
        <el-table-column prop="operateTime" label="操作时间" width="170" />
        <el-table-column prop="operator" label="操作人" width="120" />
        <el-table-column prop="action" label="操作" width="100" />
        <el-table-column prop="content" label="操作内容" min-width="200" show-overflow-tooltip />
        <el-table-column prop="ip" label="IP" width="140" />
        <el-table-column prop="channel" label="操作渠道" width="120" />
      </el-table>
      <template #footer>
        <el-button type="primary" @click="logVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const board = reactive({
  remaining: 10283.02,
  total: 30000,
  used: 19716.98,
})

function formatNum(n: number) {
  return n.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

const packages = [
  { name: '五十万售卡额度', quota: 500000, price: 3000 },
  { name: '一百万售卡额度', quota: 1000000, price: 6000 },
  { name: '十万售卡额度', quota: 100000, price: 600 },
  { name: '一万售卡额度', quota: 10000, price: 60 },
]

const tabs = ['全部', '待审核', '已订购', '已取消', '已驳回']
const activeTab = ref('全部')

const filter = reactive({ orderNo: '', orderer: '', package: '', dateRange: [] as string[] })

interface OrderItem {
  orderNo: string
  package: string
  quota: number
  price: number
  orderTime: string
  orderer: string
  status: string
}

const tableData = ref<OrderItem[]>([
  { orderNo: 'DG1000000097', package: '五十万售卡额度', quota: 500000, price: 3000, orderTime: '2026-07-30 16:35:01', orderer: '钟方良 155****5912', status: '待审核' },
  { orderNo: 'DG1000000096', package: '五十万售卡额度', quota: 500000, price: 3000, orderTime: '2026-07-30 08:48:02', orderer: '钟方良 155****5912', status: '待审核' },
  { orderNo: 'DG1000000095', package: '五十万售卡额度', quota: 500000, price: 3000, orderTime: '2026-05-19 16:23:33', orderer: '18978489027 189****9027', status: '待审核' },
  { orderNo: 'DG1000000091', package: '五十万售卡额度', quota: 500000, price: 3000, orderTime: '2026-03-26 23:11:46', orderer: '杨丰远 135****1970', status: '待审核' },
  { orderNo: 'DG1000000090', package: '一百万售卡额度', quota: 1000000, price: 6000, orderTime: '2026-02-15 10:20:18', orderer: '王明 138****6789', status: '已订购' },
  { orderNo: 'DG1000000089', package: '十万售卡额度', quota: 100000, price: 600, orderTime: '2026-02-10 14:30:45', orderer: '李华 139****2345', status: '已订购' },
  { orderNo: 'DG1000000088', package: '一万售卡额度', quota: 10000, price: 60, orderTime: '2026-01-20 09:15:30', orderer: '张伟 137****3456', status: '已取消' },
  { orderNo: 'DG1000000087', package: '五十万售卡额度', quota: 500000, price: 3000, orderTime: '2026-01-15 16:40:22', orderer: '赵强 136****4567', status: '已驳回' },
])

const filteredData = computed(() => {
  let list = tableData.value
  if (activeTab.value !== '全部') {
    list = list.filter(i => i.status === activeTab.value)
  }
  if (filter.orderNo) list = list.filter(i => i.orderNo.includes(filter.orderNo))
  if (filter.orderer) list = list.filter(i => i.orderer.includes(filter.orderer))
  if (filter.package) list = list.filter(i => i.package === filter.package)
  if (filter.dateRange && filter.dateRange.length === 2) {
    const [start, end] = filter.dateRange
    list = list.filter(i => {
      const t = i.orderTime.slice(0, 10)
      return t >= start && t <= end
    })
  }
  return list
})

const currentPage = ref(1)
const pageSize = ref(10)
const pagedData = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  return filteredData.value.slice(start, start + pageSize.value)
})

function statusType(status: string): 'warning' | 'success' | 'info' | 'danger' {
  if (status === '待审核') return 'warning'
  if (status === '已订购') return 'success'
  if (status === '已取消') return 'info'
  return 'danger'
}

function handleSearch() { currentPage.value = 1 }
function handleReset() {
  filter.orderNo = ''
  filter.orderer = ''
  filter.package = ''
  filter.dateRange = []
  currentPage.value = 1
}
function handleExport() { ElMessage.success('正在导出数据') }
function handleBalanceReminder() { ElMessage.info('余额提醒：剩余额度较低，请及时订购') }
function viewRecords() { activeTab.value = '全部' }

interface OrderForm {
  packageName: string
  quota: number
  price: number
  payType: string
  remark: string
}

const orderVisible = ref(false)
const orderForm = reactive<OrderForm>({ packageName: '', quota: 0, price: 0, payType: '银行转账', remark: '' })

function handleOrder(pkg: typeof packages[0]) {
  orderForm.packageName = pkg.name
  orderForm.quota = pkg.quota
  orderForm.price = pkg.price
  orderForm.payType = '银行转账'
  orderForm.remark = ''
  orderVisible.value = true
}

function submitOrder() {
  if (!orderForm.payType) { ElMessage.warning('请选择支付方式'); return }
  ElMessage.success('订购提交成功，等待审核')
  orderVisible.value = false
}

const logVisible = ref(false)
const logData = ref([
  { operateTime: '2026-07-30 16:35:01', operator: '钟方良', action: '提交', content: '提交订购申请', ip: '192.168.1.100', channel: 'PC后台' },
  { operateTime: '2026-07-30 16:36:22', operator: '管理员', action: '审核', content: '审核通过', ip: '192.168.1.1', channel: 'PC后台' },
  { operateTime: '2026-07-30 16:37:15', operator: '管理员', action: '生效', content: '额度已生效', ip: '192.168.1.1', channel: 'PC后台' },
])
function viewLog(row: OrderItem) { logVisible.value = true }

function handleCancel(row: OrderItem) {
  ElMessageBox.confirm(`确认取消订购单【${row.orderNo}】吗？`, '提示', { type: 'warning' })
    .then(() => {
      row.status = '已取消'
      ElMessage.success('取消成功')
    })
    .catch(() => {})
}
</script>

<style scoped lang="scss">
.page-container {
  padding: 0;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: #303133;
  margin: 0 0 12px 0;
  padding-left: 10px;
  border-left: 3px solid #1890ff;
}

.board-section {
  margin-bottom: 28px;
}

.tip-alert {
  margin-bottom: 16px;
}

.board-cards {
  display: flex;
  gap: 16px;
}

.board-card {
  flex: 1;
  background: #fff;
  border: 1px solid #e4e7ed;
  border-radius: 8px;
  padding: 20px 24px;

  .board-card-title {
    color: #909399;
    font-size: 14px;
    margin-bottom: 12px;
  }

  .board-card-value {
    font-size: 28px;
    font-weight: 600;
    color: #303133;
    margin-bottom: 12px;

    &.warn { color: #e6a23c; }

    .divider { color: #dcdfe6; margin: 0 8px; }
    .used { color: #909399; font-size: 22px; font-weight: 500; }
  }
}

.package-section {
  display: flex;
  gap: 16px;
  margin-bottom: 28px;
}

.package-card {
  flex: 1;
  background: #fff;
  border: 1px solid #e4e7ed;
  border-radius: 8px;
  padding: 24px;
  text-align: center;
  transition: box-shadow 0.2s;

  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  }

  .package-name {
    font-size: 16px;
    color: #303133;
    margin-bottom: 12px;
  }

  .package-price {
    font-size: 32px;
    font-weight: 600;
    color: #f56c6c;
    margin-bottom: 16px;
  }
}

.record-tabs {
  margin-bottom: 16px;
}

.filter-bar {
  background: #fff;
  padding: 16px;
  border-radius: 4px;
  margin-bottom: 12px;
}

.action-bar {
  margin-bottom: 12px;
}

.pagination-container {
  margin-top: 16px;
  display: flex;
  justify-content: flex-end;
}
</style>
