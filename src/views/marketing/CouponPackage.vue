<template>
  <div class="coupon-package-page">
    <div class="breadcrumb-bar">
      <el-breadcrumb separator=">">
        <el-breadcrumb-item :to="{ path: '/marketing/app-center' }">应用中心</el-breadcrumb-item>
        <el-breadcrumb-item>优惠券包</el-breadcrumb-item>
      </el-breadcrumb>
    </div>

    <div class="coupon-section">
      <div class="section-header">
        <h3 class="section-title">免费券包</h3>
        <el-button type="primary" @click="handleCreate('free')">立即新建</el-button>
      </div>
      <div class="filter-bar">
        <el-form :inline="true" class="filter-form">
          <el-form-item label="券包有效期">
            <el-date-picker
              v-model="freeFilter.validity"
              type="daterange"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              value-format="YYYY-MM-DD"
              style="width: 260px"
            />
          </el-form-item>
          <el-form-item label="券包名称">
            <el-input v-model="freeFilter.name" placeholder="请输入券包名称" clearable style="width: 180px" />
          </el-form-item>
          <el-form-item label="券包编码">
            <el-input v-model="freeFilter.code" placeholder="请输入券包编码" clearable style="width: 180px" />
          </el-form-item>
          <el-form-item label="领取条件">
            <el-select v-model="freeFilter.condition" placeholder="全部" clearable style="width: 140px">
              <el-option label="全部" value="" />
              <el-option label="免费领取" value="free" />
              <el-option label="积分兑换" value="points" />
            </el-select>
          </el-form-item>
          <el-form-item label="来源">
            <el-select v-model="freeFilter.source" placeholder="全部" clearable style="width: 140px">
              <el-option label="全部" value="" />
              <el-option label="自建" value="self" />
              <el-option label="平台" value="platform" />
            </el-select>
          </el-form-item>
          <el-form-item label="创建人">
            <el-select v-model="freeFilter.creator" placeholder="全部" clearable style="width: 140px">
              <el-option label="全部" value="" />
              <el-option label="管理员" value="admin" />
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleFreeSearch">筛选</el-button>
            <el-button @click="handleFreeReset">重置</el-button>
          </el-form-item>
        </el-form>
      </div>
      <el-tabs v-model="freeActiveTab" class="status-tabs">
        <el-tab-pane label="全部" name="all" />
        <el-tab-pane label="待发布" name="pending" />
        <el-tab-pane label="未开始" name="not_started" />
        <el-tab-pane label="进行中" name="ongoing" />
        <el-tab-pane label="已结束" name="ended" />
      </el-tabs>
      <div class="action-bar">
        <el-button @click="handleExport">导出</el-button>
      </div>
      <el-table :data="filteredFreeData" border stripe style="width: 100%">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="name" label="券包名称" min-width="200" />
        <el-table-column prop="code" label="券包编码" width="160" />
        <el-table-column prop="couponCount" label="券种数量" width="100" align="center" />
        <el-table-column prop="totalAmount" label="总面额(元)" width="120" align="right" />
        <el-table-column prop="total" label="发放总量" width="100" align="center" />
        <el-table-column prop="received" label="已领取" width="100" align="center" />
        <el-table-column prop="validity" label="有效期" min-width="220" />
        <el-table-column prop="condition" label="领取条件" width="100" align="center" />
        <el-table-column prop="source" label="来源" width="100" align="center" />
        <el-table-column prop="creator" label="创建人" width="100" align="center" />
        <el-table-column label="到期回池" width="100" align="center">
          <template #default="{ row }">
            <el-tag v-if="row.returnToPool" type="success" size="small">已开启</el-tag>
            <el-tag v-else type="info" size="small">未开启</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)" size="small" effect="dark">{{ row.statusText }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="220" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
            <el-button type="warning" link size="small" @click="handleEdit(row as any)">编辑</el-button>
            <el-button type="info" link size="small" @click="handleCopy(row as any)">复制</el-button>
            <el-button type="danger" link size="small" @click="handleDelete(row as any)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <div class="pagination">
        <el-pagination
          v-model:current-page="freePage"
          v-model:page-size="freePageSize"
          :page-sizes="[10, 20, 50, 100]"
          :total="filteredFreeData.length"
          layout="total, sizes, prev, pager, next, jumper"
        />
      </div>
    </div>

    <div class="coupon-section">
      <div class="section-header">
        <h3 class="section-title">付费券包</h3>
        <el-button type="primary" @click="handleCreate('paid')">立即新建</el-button>
      </div>
      <div class="filter-bar">
        <el-form :inline="true" class="filter-form">
          <el-form-item label="券包有效期">
            <el-date-picker
              v-model="paidFilter.validity"
              type="daterange"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              value-format="YYYY-MM-DD"
              style="width: 260px"
            />
          </el-form-item>
          <el-form-item label="券包名称">
            <el-input v-model="paidFilter.name" placeholder="请输入券包名称" clearable style="width: 180px" />
          </el-form-item>
          <el-form-item label="券包编码">
            <el-input v-model="paidFilter.code" placeholder="请输入券包编码" clearable style="width: 180px" />
          </el-form-item>
          <el-form-item label="领取条件">
            <el-select v-model="paidFilter.condition" placeholder="全部" clearable style="width: 140px">
              <el-option label="全部" value="" />
              <el-option label="付费购买" value="paid" />
              <el-option label="积分兑换" value="points" />
            </el-select>
          </el-form-item>
          <el-form-item label="来源">
            <el-select v-model="paidFilter.source" placeholder="全部" clearable style="width: 140px">
              <el-option label="全部" value="" />
              <el-option label="自建" value="self" />
              <el-option label="平台" value="platform" />
            </el-select>
          </el-form-item>
          <el-form-item label="创建人">
            <el-select v-model="paidFilter.creator" placeholder="全部" clearable style="width: 140px">
              <el-option label="全部" value="" />
              <el-option label="管理员" value="admin" />
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handlePaidSearch">筛选</el-button>
            <el-button @click="handlePaidReset">重置</el-button>
          </el-form-item>
        </el-form>
      </div>
      <el-tabs v-model="paidActiveTab" class="status-tabs">
        <el-tab-pane label="全部" name="all" />
        <el-tab-pane label="待发布" name="pending" />
        <el-tab-pane label="未开始" name="not_started" />
        <el-tab-pane label="进行中" name="ongoing" />
        <el-tab-pane label="已结束" name="ended" />
      </el-tabs>
      <div class="action-bar">
        <el-button @click="handleExport">导出</el-button>
      </div>
      <el-table :data="filteredPaidData" border stripe style="width: 100%">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="name" label="券包名称" min-width="200" />
        <el-table-column prop="code" label="券包编码" width="160" />
        <el-table-column prop="couponCount" label="券种数量" width="100" align="center" />
        <el-table-column prop="totalAmount" label="总面额(元)" width="120" align="right" />
        <el-table-column prop="price" label="售价(元)" width="100" align="right" />
        <el-table-column prop="total" label="发放总量" width="100" align="center" />
        <el-table-column prop="sold" label="已售" width="100" align="center" />
        <el-table-column prop="validity" label="有效期" min-width="220" />
        <el-table-column prop="condition" label="领取条件" width="100" align="center" />
        <el-table-column prop="source" label="来源" width="100" align="center" />
        <el-table-column prop="creator" label="创建人" width="100" align="center" />
        <el-table-column label="到期回池" width="100" align="center">
          <template #default="{ row }">
            <el-tag v-if="row.returnToPool" type="success" size="small">已开启</el-tag>
            <el-tag v-else type="info" size="small">未开启</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)" size="small" effect="dark">{{ row.statusText }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="220" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
            <el-button type="warning" link size="small" @click="handleEdit(row as any)">编辑</el-button>
            <el-button type="info" link size="small" @click="handleCopy(row as any)">复制</el-button>
            <el-button type="danger" link size="small" @click="handleDelete(row as any)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <div class="pagination">
        <el-pagination
          v-model:current-page="paidPage"
          v-model:page-size="paidPageSize"
          :page-sizes="[10, 20, 50, 100]"
          :total="filteredPaidData.length"
          layout="total, sizes, prev, pager, next, jumper"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { setupAuditListener } from '@/utils/auditHelper'
import { ElMessage, ElMessageBox } from 'element-plus'

const router = useRouter()

interface CouponPackageItem {
  id: number
  name: string
  code: string
  couponCount: number
  totalAmount: number
  price?: number
  total: number
  received: number
  sold?: number
  validity: string
  condition: string
  source: string
  creator: string
  status: string
  statusText: string
  type: 'free' | 'paid'
  returnToPool: boolean
}

const freeFilter = reactive({
  validity: [] as string[],
  name: '',
  code: '',
  condition: '',
  source: '',
  creator: '',
})

const paidFilter = reactive({
  validity: [] as string[],
  name: '',
  code: '',
  condition: '',
  source: '',
  creator: '',
})

const freeActiveTab = ref('all')
const paidActiveTab = ref('all')
const freePage = ref(1)
const freePageSize = ref(10)
const paidPage = ref(1)
const paidPageSize = ref(10)

const freeData = ref<CouponPackageItem[]>([
  { id: 1, name: '新人专享礼包', code: 'FREE001', couponCount: 3, totalAmount: 50, total: 5000, received: 3892, validity: '2026-07-01 至 2026-12-31', condition: '免费领取', source: '自建', creator: '管理员', status: 'ongoing', statusText: '进行中', type: 'free', returnToPool: true },
  { id: 2, name: '会员专享大礼包', code: 'FREE002', couponCount: 5, totalAmount: 200, total: 2000, received: 1345, validity: '2026-07-01 至 2026-12-31', condition: '免费领取', source: '自建', creator: '管理员', status: 'ongoing', statusText: '进行中', type: 'free', returnToPool: true },
  { id: 3, name: '周末特惠礼包', code: 'FREE003', couponCount: 4, totalAmount: 100, total: 1000, received: 567, validity: '2026-07-15 至 2026-08-15', condition: '免费领取', source: '自建', creator: '管理员', status: 'ongoing', statusText: '进行中', type: 'free', returnToPool: true },
  { id: 4, name: '618大促超级礼包', code: 'FREE004', couponCount: 6, totalAmount: 500, total: 500, received: 0, validity: '2026-08-18 至 2026-08-20', condition: '免费领取', source: '自建', creator: '管理员', status: 'not_started', statusText: '未开始', type: 'free', returnToPool: true },
  { id: 5, name: '中秋团圆礼包', code: 'FREE005', couponCount: 4, totalAmount: 200, total: 1000, received: 0, validity: '2026-09-15 至 2026-09-20', condition: '免费领取', source: '自建', creator: '管理员', status: 'pending', statusText: '待发布', type: 'free', returnToPool: true },
  { id: 6, name: '春节豪华大礼包', code: 'FREE006', couponCount: 5, totalAmount: 300, total: 3000, received: 3000, validity: '2026-02-01 至 2026-02-15', condition: '免费领取', source: '自建', creator: '管理员', status: 'ended', statusText: '已结束', type: 'free', returnToPool: true },
  { id: 7, name: '周年庆狂欢礼包', code: 'FREE007', couponCount: 5, totalAmount: 200, total: 2000, received: 2000, validity: '2026-06-15 至 2026-06-30', condition: '免费领取', source: '自建', creator: '管理员', status: 'ended', statusText: '已结束', type: 'free', returnToPool: true },
])

const paidData = ref<CouponPackageItem[]>([
  { id: 8, name: '超值省钱卡', code: 'PAID001', couponCount: 6, totalAmount: 200, price: 9.9, total: 10000, received: 0, sold: 5678, validity: '2026-07-01 至 2026-07-31', condition: '付费购买', source: '自建', creator: '管理员', status: 'ongoing', statusText: '进行中', type: 'paid', returnToPool: false },
  { id: 9, name: '月度尊享礼包', code: 'PAID002', couponCount: 8, totalAmount: 500, price: 29.9, total: 5000, received: 0, sold: 2345, validity: '2026-07-01 至 2026-07-31', condition: '付费购买', source: '自建', creator: '管理员', status: 'ongoing', statusText: '进行中', type: 'paid', returnToPool: false },
  { id: 10, name: '季度超级卡', code: 'PAID003', couponCount: 20, totalAmount: 1500, price: 99, total: 2000, received: 0, sold: 890, validity: '2026-07-01 至 2026-09-30', condition: '付费购买', source: '平台', creator: '管理员', status: 'ongoing', statusText: '进行中', type: 'paid', returnToPool: false },
  { id: 11, name: '双11预热礼包', code: 'PAID004', couponCount: 10, totalAmount: 800, price: 49.9, total: 3000, received: 0, sold: 0, validity: '2026-11-01 至 2026-11-11', condition: '付费购买', source: '自建', creator: '管理员', status: 'not_started', statusText: '未开始', type: 'paid', returnToPool: false },
  { id: 12, name: '年终盛典礼包', code: 'PAID005', couponCount: 12, totalAmount: 1000, price: 69.9, total: 5000, received: 0, sold: 0, validity: '2026-12-01 至 2026-12-31', condition: '付费购买', source: '自建', creator: '管理员', status: 'pending', statusText: '待发布', type: 'paid', returnToPool: false },
])

const filteredFreeData = computed(() => {
  let result = freeData.value
  if (freeActiveTab.value !== 'all') {
    result = result.filter(i => i.status === freeActiveTab.value)
  }
  if (freeFilter.name) {
    result = result.filter(i => i.name.includes(freeFilter.name))
  }
  if (freeFilter.code) {
    result = result.filter(i => i.code.includes(freeFilter.code))
  }
  return result
})

const filteredPaidData = computed(() => {
  let result = paidData.value
  if (paidActiveTab.value !== 'all') {
    result = result.filter(i => i.status === paidActiveTab.value)
  }
  if (paidFilter.name) {
    result = result.filter(i => i.name.includes(paidFilter.name))
  }
  if (paidFilter.code) {
    result = result.filter(i => i.code.includes(paidFilter.code))
  }
  return result
})

function getStatusType(status: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' {
  if (status === '待审核') return 'warning'
  if (status === '已驳回') return 'danger'
  if (status === 'ongoing') return 'success'
  if (status === 'not_started') return 'primary'
  if (status === 'pending') return 'warning'
  return 'info'
}

function handleCreate(type: string) {
  router.push(`/marketing/coupon-package-create?type=${type}`)
}
function handleView(row: CouponPackageItem) { ElMessage.info('查看券包：' + row.name) }
function handleEdit(row: CouponPackageItem) {
  router.push(`/marketing/coupon-package-create?type=${row.type}&id=${row.id}`)
}
function handleCopy(row: CouponPackageItem) {
  const newItem = { ...row, id: Date.now(), name: row.name + '_副本', code: row.code + '_COPY' }
  if (row.type === 'free') {
    freeData.value.unshift(newItem)
  } else {
    paidData.value.unshift(newItem)
  }
  ElMessage.success('已复制')
}
function handleDelete(row: CouponPackageItem) {
  ElMessageBox.confirm(`确认删除券包【${row.name}】吗？`, '提示', { type: 'warning' })
    .then(() => {
      if (row.type === 'free') {
        freeData.value = freeData.value.filter(i => i.id !== row.id)
      } else {
        paidData.value = paidData.value.filter(i => i.id !== row.id)
      }
      ElMessage.success('删除成功')
    }).catch(() => {})
}
function handleFreeSearch() { ElMessage.success('筛选成功') }
function handleFreeReset() {
  freeFilter.validity = []
  freeFilter.name = ''
  freeFilter.code = ''
  freeFilter.condition = ''
  freeFilter.source = ''
  freeFilter.creator = ''
}
function handlePaidSearch() { ElMessage.success('筛选成功') }
function handlePaidReset() {
  paidFilter.validity = []
  paidFilter.name = ''
  paidFilter.code = ''
  paidFilter.condition = ''
  paidFilter.source = ''
  paidFilter.creator = ''
}
function handleExport() { ElMessage.success('正在导出数据') }
// 审核事件监听 —— 审核通过/驳回后自动更新本地mock数据
setupAuditListener(freeData, { moduleName: 'CouponPackage' })
setupAuditListener(paidData, { moduleName: 'CouponPackage' })
</script>

<style scoped lang="scss">
.coupon-package-page {
  padding: 16px;
}
.breadcrumb-bar {
  margin-bottom: 16px;
  padding: 12px 16px;
  background: #fff;
  border-radius: 4px;
}
.coupon-section {
  background: #fff;
  padding: 20px;
  border-radius: 4px;
  margin-bottom: 20px;
}
.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}
.section-title {
  font-size: 18px;
  font-weight: 600;
  color: #303133;
  margin: 0;
}
.filter-bar {
  padding: 12px 0;
  border-bottom: 1px solid #ebeef5;
}
.filter-form {
  margin: 0;
}
.status-tabs {
  margin-top: 16px;
}
.action-bar {
  padding: 12px 0;
  text-align: left;
}
.pagination {
  margin-top: 16px;
  text-align: right;
}
</style>
