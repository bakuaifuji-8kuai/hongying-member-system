<template>
  <div class="page-container">
    <div class="table-container">
      <el-tabs v-model="activeTab" class="trade-tabs">
        <el-tab-pane label="支付赠送积分" name="pay">
          <div class="filter-bar">
            <el-form :inline="true" class="filter-form">
              <el-form-item label="支付时间">
                <el-date-picker
                  v-model="filterDateRange"
                  type="daterange"
                  range-separator="至"
                  start-placeholder="开始时间"
                  end-placeholder="结束时间"
                  style="width: 320px"
                />
              </el-form-item>
              <el-form-item label="支付方式">
                <el-select v-model="filterPayType" placeholder="全部" style="width: 140px">
                  <el-option label="全部" value="" />
                  <el-option label="微信" value="微信" />
                  <el-option label="支付宝" value="支付宝" />
                </el-select>
              </el-form-item>
              <el-form-item label="支付交易号">
                <el-input v-model="filterTradeNo" placeholder="支付交易号" style="width: 180px" />
              </el-form-item>
              <el-form-item label="会员卡号">
                <el-input v-model="filterCardNo" placeholder="会员卡号" style="width: 160px" />
              </el-form-item>
              <el-form-item label="会员手机号">
                <el-input v-model="filterPhone" placeholder="会员手机号" style="width: 160px" />
              </el-form-item>
              <el-form-item label="门店">
                <el-select v-model="filterStore" placeholder="全部门店" style="width: 140px">
                  <el-option label="全部门店" value="" />
                  <el-option label="洋湖水街-瑞幸咖啡" value="洋湖水街-瑞幸咖啡" />
                  <el-option label="洋湖水街-麦当劳" value="洋湖水街-麦当劳" />
                  <el-option label="洋湖水街-罗森" value="洋湖水街-罗森" />
                </el-select>
              </el-form-item>
              <el-form-item label="店铺">
                <el-select v-model="filterShop" placeholder="全部店铺" style="width: 140px">
                  <el-option label="全部店铺" value="" />
                  <el-option label="超市" value="超市" />
                  <el-option label="餐饮" value="餐饮" />
                  <el-option label="服装" value="服装" />
                </el-select>
              </el-form-item>
              <el-form-item label="审核方式">
                <el-select v-model="filterAuditType" placeholder="全部" style="width: 120px">
                  <el-option label="全部" value="" />
                  <el-option label="自动" value="自动" />
                  <el-option label="人工" value="人工" />
                </el-select>
              </el-form-item>
              <el-form-item label="审核状态">
                <el-select v-model="filterAuditStatus" placeholder="全部" style="width: 120px">
                  <el-option label="全部" value="" />
                  <el-option label="已通过" value="已通过" />
                  <el-option label="待审核" value="待审核" />
                  <el-option label="已拒绝" value="已拒绝" />
                </el-select>
              </el-form-item>
              <el-form-item label="积分赠送状态">
                <el-select v-model="filterPointStatus" placeholder="全部" style="width: 120px">
                  <el-option label="全部" value="" />
                  <el-option label="已赠送" value="已赠送" />
                  <el-option label="赠送失败" value="赠送失败" />
                </el-select>
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="handleSearch">筛选</el-button>
                <el-button @click="handleReset">重置</el-button>
              </el-form-item>
            </el-form>
          </div>

          <div class="action-bar">
            <el-link type="primary" :underline="false" @click="handleExportHistory">查看导出历史</el-link>
            <el-button type="success" @click="handleExport">导出</el-button>
          </div>

          <el-table :data="payData" border stripe style="width: 100%">
            <el-table-column prop="payTime" label="支付时间" width="180" />
            <el-table-column prop="payType" label="支付方式" width="100" align="center" />
            <el-table-column prop="tradeNo" label="支付交易号" min-width="200" />
            <el-table-column prop="cardNo" label="会员卡号" width="160" />
            <el-table-column prop="phone" label="会员手机号" width="140" />
            <el-table-column prop="storeShop" label="门店店铺" min-width="200" />
            <el-table-column prop="auditType" label="审核方式" width="100" align="center" />
            <el-table-column prop="auditStatus" label="审核状态" width="100" align="center">
              <template #default="{ row }">
                <el-tag :type="getAuditStatusType(row.auditStatus)" size="small">{{ row.auditStatus }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="pointStatus" label="积分赠送状态" width="120" align="center">
              <template #default="{ row }">
                <el-tag :type="row.pointStatus === '已赠送' ? 'success' : 'danger'" size="small">{{ row.pointStatus }}</el-tag>
              </template>
            </el-table-column>
          </el-table>

          <div class="pagination">
            <el-pagination
              v-model:current-page="payPage"
              v-model:page-size="pageSize"
              :page-sizes="[10, 20, 50, 100]"
              :total="payData.length"
              layout="total, sizes, prev, pager, next, jumper"
              @size-change="handleSizeChange"
              @current-change="handlePayPageChange"
            />
          </div>
        </el-tab-pane>

        <el-tab-pane label="退款扣除积分" name="refund">
          <div class="filter-bar">
            <el-form :inline="true" class="filter-form">
              <el-form-item label="退款时间">
                <el-date-picker
                  v-model="filterRefundDateRange"
                  type="daterange"
                  range-separator="至"
                  start-placeholder="开始时间"
                  end-placeholder="结束时间"
                  style="width: 320px"
                />
              </el-form-item>
              <el-form-item label="退款交易号">
                <el-input v-model="filterRefundNo" placeholder="退款交易号" style="width: 180px" />
              </el-form-item>
              <el-form-item label="会员卡号">
                <el-input v-model="filterRefundCardNo" placeholder="会员卡号" style="width: 160px" />
              </el-form-item>
              <el-form-item label="会员手机号">
                <el-input v-model="filterRefundPhone" placeholder="会员手机号" style="width: 160px" />
              </el-form-item>
              <el-form-item label="门店">
                <el-select v-model="filterRefundStore" placeholder="全部门店" style="width: 140px">
                  <el-option label="全部门店" value="" />
                  <el-option label="洋湖水街-瑞幸咖啡" value="洋湖水街-瑞幸咖啡" />
                  <el-option label="洋湖水街-罗森" value="洋湖水街-罗森" />
                </el-select>
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="handleSearch">筛选</el-button>
                <el-button @click="handleReset">重置</el-button>
              </el-form-item>
            </el-form>
          </div>

          <div class="action-bar">
            <el-link type="primary" :underline="false" @click="handleExportHistory">查看导出历史</el-link>
            <el-button type="success" @click="handleExport">导出</el-button>
          </div>

          <el-table :data="refundData" border stripe style="width: 100%">
            <el-table-column prop="refundTime" label="退款时间" width="180" />
            <el-table-column prop="refundNo" label="退款交易号" min-width="200" />
            <el-table-column prop="cardNo" label="会员卡号" width="160" />
            <el-table-column prop="phone" label="会员手机号" width="140" />
            <el-table-column prop="storeShop" label="门店店铺" min-width="200" />
            <el-table-column prop="points" label="扣除积分" width="100" align="center">
              <template #default="{ row }">
                <el-tag type="danger" size="small">-{{ row.points }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="status" label="扣除状态" width="100" align="center">
              <template #default="{ row }">
                <el-tag :type="row.status === '已扣除' ? 'success' : 'warning'" size="small">{{ row.status }}</el-tag>
              </template>
            </el-table-column>
          </el-table>

          <div class="pagination">
            <el-pagination
              v-model:current-page="refundPage"
              v-model:page-size="pageSize"
              :page-sizes="[10, 20, 50, 100]"
              :total="refundData.length"
              layout="total, sizes, prev, pager, next, jumper"
              @size-change="handleSizeChange"
              @current-change="handleRefundPageChange"
            />
          </div>
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'

const activeTab = ref('pay')
const pageSize = ref(10)
const payPage = ref(1)
const refundPage = ref(1)

const filterDateRange = ref<[Date, Date] | null>(null)
const filterPayType = ref('')
const filterTradeNo = ref('')
const filterCardNo = ref('')
const filterPhone = ref('')
const filterStore = ref('')
const filterShop = ref('')
const filterAuditType = ref('')
const filterAuditStatus = ref('')
const filterPointStatus = ref('')

const filterRefundDateRange = ref<[Date, Date] | null>(null)
const filterRefundNo = ref('')
const filterRefundCardNo = ref('')
const filterRefundPhone = ref('')
const filterRefundStore = ref('')

interface PayTradeItem {
  payTime: string
  payType: string
  tradeNo: string
  cardNo: string
  phone: string
  storeShop: string
  auditType: string
  auditStatus: string
  pointStatus: string
}

interface RefundTradeItem {
  refundTime: string
  refundNo: string
  cardNo: string
  phone: string
  storeShop: string
  points: number
  status: string
}

const payData = ref<PayTradeItem[]>([
  { payTime: '2026-07-24 10:25:30', payType: '微信', tradeNo: '4200001234202607241234567890', cardNo: '888800000001', phone: '13900139001', storeShop: '洋湖水街-瑞幸咖啡-超市', auditType: '自动', auditStatus: '已通过', pointStatus: '已赠送' },
  { payTime: '2026-07-24 09:30:15', payType: '支付宝', tradeNo: '20260724123456789012345', cardNo: '888800000002', phone: '13900139002', storeShop: '洋湖水街-罗森-服装', auditType: '自动', auditStatus: '已通过', pointStatus: '已赠送' },
  { payTime: '2026-07-24 08:45:22', payType: '微信', tradeNo: '4200001234202607240987654321', cardNo: '888800000003', phone: '13900139003', storeShop: '洋湖水街-瑞幸咖啡-餐饮', auditType: '人工', auditStatus: '待审核', pointStatus: '待赠送' },
  { payTime: '2026-07-23 18:20:08', payType: '微信', tradeNo: '4200001234202607231122334455', cardNo: '888800000004', phone: '13900139004', storeShop: '洋湖水街-麦当劳-珠宝', auditType: '自动', auditStatus: '已通过', pointStatus: '已赠送' },
  { payTime: '2026-07-23 15:10:45', payType: '支付宝', tradeNo: '20260723678901234567890', cardNo: '888800000005', phone: '13900139005', storeShop: '洋湖水街-罗森-数码', auditType: '人工', auditStatus: '已拒绝', pointStatus: '赠送失败' },
])

const refundData = ref<RefundTradeItem[]>([
  { refundTime: '2026-07-24 11:30:00', refundNo: 'TK202607240001', cardNo: '888800000001', phone: '13900139001', storeShop: '洋湖水街-瑞幸咖啡-超市', points: 328, status: '已扣除' },
  { refundTime: '2026-07-23 16:45:30', refundNo: 'TK202607230001', cardNo: '888800000006', phone: '13900139006', storeShop: '洋湖水街-罗森-服装', points: 599, status: '已扣除' },
  { refundTime: '2026-07-22 14:20:15', refundNo: 'TK202607220001', cardNo: '888800000007', phone: '13900139007', storeShop: '洋湖水街-瑞幸咖啡-餐饮', points: 150, status: '扣除中' },
])

function getAuditStatusType(status: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' {
  if (status === '已通过') return 'success'
  if (status === '待审核') return 'warning'
  return 'danger'
}

function handleSearch() {
  ElMessage.success('筛选成功')
}

function handleReset() {
  filterPayType.value = ''
  filterTradeNo.value = ''
  filterCardNo.value = ''
  filterPhone.value = ''
  filterStore.value = ''
  filterShop.value = ''
  filterAuditType.value = ''
  filterAuditStatus.value = ''
  filterPointStatus.value = ''
  filterDateRange.value = null
  ElMessage.info('已重置筛选条件')
}

function handleExport() {
  ElMessage.success('正在导出数据')
}

function handleExportHistory() {
  ElMessage.info('查看导出历史')
}

function handleSizeChange(val: number) {
  pageSize.value = val
}

function handlePayPageChange(val: number) {
  payPage.value = val
}

function handleRefundPageChange(val: number) {
  refundPage.value = val
}
</script>

<style scoped lang="scss">
.trade-tabs {
  background: #fff;
  border-radius: 4px;
  padding: 0 20px;
}

.filter-bar {
  margin-bottom: 16px;
}

.action-bar {
  margin-bottom: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.pagination {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}
</style>
