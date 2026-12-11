<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" class="filter-form">
        <el-form-item label="使用有效期">
          <el-date-picker
            v-model="filterValidity"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            style="width: 260px"
          />
        </el-form-item>
        <el-form-item label="券名称">
          <el-input v-model="filterName" placeholder="请输入券名称" style="width: 160px" clearable />
        </el-form-item>
        <el-form-item label="券编码">
          <el-input v-model="filterCode" placeholder="请输入券编码" style="width: 160px" clearable />
        </el-form-item>
        <el-form-item label="优惠类型">
          <el-select v-model="filterDiscountType" placeholder="全部" style="width: 120px" clearable>
            <el-option label="全部" value="" />
            <el-option label="满减" value="满减" />
            <el-option label="折扣" value="折扣" />
          </el-select>
        </el-form-item>
        <el-form-item label="适用业态">
          <el-select v-model="filterBusiness" placeholder="全部" style="width: 120px" clearable>
            <el-option label="全部" value="" />
            <el-option label="购百" value="购百" />
            <el-option label="超市" value="超市" />
          </el-select>
        </el-form-item>
        <el-form-item label="适用门店">
          <el-select v-model="filterStore" placeholder="全部" style="width: 130px" clearable>
            <el-option label="全部" value="" />
            <el-option label="洋湖水街-瑞幸咖啡" value="洋湖水街-瑞幸咖啡" />
            <el-option label="洋湖水街-麦当劳" value="洋湖水街-麦当劳" />
            <el-option label="洋湖水街-罗森" value="洋湖水街-罗森" />
          </el-select>
        </el-form-item>
        <el-form-item label="适用店铺">
          <el-select v-model="filterShop" placeholder="全部" style="width: 120px" clearable>
            <el-option label="全部" value="" />
            <el-option label="超市" value="超市" />
            <el-option label="服装" value="服装" />
            <el-option label="珠宝" value="珠宝" />
          </el-select>
        </el-form-item>
        <el-form-item label="领取条件">
          <el-select v-model="filterReceive" placeholder="全部" style="width: 130px" clearable>
            <el-option label="全部" value="" />
            <el-option label="免费领取" value="免费领取" />
            <el-option label="花钱购买" value="花钱购买" />
            <el-option label="积分兑换" value="积分兑换" />
          </el-select>
        </el-form-item>
        <el-form-item label="来源">
          <el-select v-model="filterSource" placeholder="全部" style="width: 120px" clearable>
            <el-option label="全部" value="" />
            <el-option label="后台创建" value="后台创建" />
            <el-option label="抖音" value="抖音" />
          </el-select>
        </el-form-item>
        <el-form-item label="创建人">
          <el-input v-model="filterCreator" placeholder="请输入" style="width: 120px" clearable />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">筛选</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <div class="coupon-section">
      <div class="section-header">
        <div class="section-title">满减券</div>
        <el-button type="primary" @click="handleCreate('fullReduce')">立即新建</el-button>
      </div>

      <el-tabs v-model="fullReduceActiveTab" class="content-tabs">
        <el-tab-pane label="全部" name="all" />
        <el-tab-pane label="待发布" name="待发布" />
        <el-tab-pane label="已发布" name="已发布" />
        <el-tab-pane label="进行中" name="进行中" />
        <el-tab-pane label="领券已结束" name="领券已结束" />
        <el-tab-pane label="用券已结束" name="用券已结束" />
      </el-tabs>

      <div class="action-bar">
        <el-button type="success" @click="handleExport('fullReduce')">导出</el-button>
      </div>

      <div class="table-container">
        <el-table :data="fullReduceTableData" v-loading="fullReduceLoading" stripe>
          <el-table-column label="券图片" width="80" align="center">
            <template #default="{ row }">
              <el-image :src="row.image" style="width: 48px; height: 48px; border-radius: 4px" :preview-src-list="[row.image]" />
            </template>
          </el-table-column>
          <el-table-column prop="name" label="券名称" min-width="180" show-overflow-tooltip />
          <el-table-column prop="code" label="券编码" width="140" />
          <el-table-column prop="discountType" label="优惠类型" width="100" align="center">
            <template #default="{ row }">
              <el-tag type="warning" size="small">{{ row.discountType }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="businessType" label="适用业态" width="100" align="center">
            <template #default="{ row }">
              <el-tag v-for="item in row.businessType" :key="item" size="small" style="margin-right: 4px">{{ item }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="store" label="适用门店" width="160" show-overflow-tooltip />
          <el-table-column prop="shop" label="适用店铺" width="120" show-overflow-tooltip />
          <el-table-column prop="receiveType" label="领取条件" width="100" align="center" />
          <el-table-column label="到期回池" width="100" align="center">
            <template #default="{ row }">
              <el-tag v-if="row.returnToPool" type="success" size="small">已开启</el-tag>
              <el-tag v-else type="info" size="small">未开启</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="source" label="来源" width="100" align="center" />
          <el-table-column prop="creator" label="创建人" width="100" />
          <el-table-column prop="validity" label="使用有效期" width="200" />
          <el-table-column label="操作" width="360" fixed="right">
            <template #default="{ row }">
              <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
              <el-button v-if="row.status === '已发布' || row.status === '进行中'" type="warning" link size="small" @click="handleEdit(row as any)">紧急修改</el-button>
              <el-button v-if="row.status === '进行中'" type="danger" link size="small" @click="handleStop(row as any)">结束</el-button>
              <el-button type="info" link size="small" @click="handleActivityData(row as any)">活动数据</el-button>
              <el-button type="info" link size="small" @click="handleViewLog(row as any)">操作日志</el-button>
              <el-button v-if="row.status === '进行中'" type="success" link size="small" @click="handleGenQrCode(row as any)">生成二维码</el-button>
              <el-button type="info" link size="small" @click="handleCopy(row as any)">复制</el-button>
              <el-button v-if="row.status === '待发布'" type="danger" link size="small" @click="handleDelete(row as any)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>

      <div class="pagination-container">
        <el-pagination
          v-model:current-page="fullReduceCurrentPage"
          v-model:page-size="fullReducePageSize"
          :page-sizes="[10, 20, 50, 100]"
          :total="fullReduceTotal"
          layout="total, sizes, prev, pager, next, jumper"
          background
        />
      </div>
    </div>

    <div class="coupon-section">
      <div class="section-header">
        <div class="section-title">折扣券</div>
        <el-button type="primary" @click="handleCreate('discount')">立即新建</el-button>
      </div>

      <el-tabs v-model="discountActiveTab" class="content-tabs">
        <el-tab-pane label="全部" name="all" />
        <el-tab-pane label="待发布" name="待发布" />
        <el-tab-pane label="已发布" name="已发布" />
        <el-tab-pane label="进行中" name="进行中" />
        <el-tab-pane label="领券已结束" name="领券已结束" />
        <el-tab-pane label="用券已结束" name="用券已结束" />
      </el-tabs>

      <div class="action-bar">
        <el-button type="success" @click="handleExport('discount')">导出</el-button>
      </div>

      <div class="table-container">
        <el-table :data="discountTableData" v-loading="discountLoading" stripe>
          <el-table-column label="券图片" width="80" align="center">
            <template #default="{ row }">
              <el-image :src="row.image" style="width: 48px; height: 48px; border-radius: 4px" :preview-src-list="[row.image]" />
            </template>
          </el-table-column>
          <el-table-column prop="name" label="券名称" min-width="180" show-overflow-tooltip />
          <el-table-column prop="code" label="券编码" width="140" />
          <el-table-column prop="discountType" label="优惠类型" width="100" align="center">
            <template #default="{ row }">
              <el-tag type="success" size="small">{{ row.discountType }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="businessType" label="适用业态" width="100" align="center">
            <template #default="{ row }">
              <el-tag v-for="item in row.businessType" :key="item" size="small" style="margin-right: 4px">{{ item }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="store" label="适用门店" width="160" show-overflow-tooltip />
          <el-table-column prop="shop" label="适用店铺" width="120" show-overflow-tooltip />
          <el-table-column prop="receiveType" label="领取条件" width="100" align="center" />
          <el-table-column label="到期回池" width="100" align="center">
            <template #default="{ row }">
              <el-tag v-if="row.returnToPool" type="success" size="small">已开启</el-tag>
              <el-tag v-else type="info" size="small">未开启</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="source" label="来源" width="100" align="center" />
          <el-table-column prop="creator" label="创建人" width="100" />
          <el-table-column prop="validity" label="使用有效期" width="200" />
          <el-table-column label="操作" width="200" fixed="right">
            <template #default="{ row }">
              <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
              <el-button type="warning" link size="small" @click="handleEdit(row as any)">编辑</el-button>
              <el-button v-if="row.status === '进行中'" type="danger" link size="small" @click="handleStop(row as any)">终止</el-button>
              <el-button type="info" link size="small" @click="handleCopy(row as any)">复制</el-button>
              <el-button v-if="row.status === '待发布'" type="danger" link size="small" @click="handleDelete(row as any)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>

      <div class="pagination-container">
        <el-pagination
          v-model:current-page="discountCurrentPage"
          v-model:page-size="discountPageSize"
          :page-sizes="[10, 20, 50, 100]"
          :total="discountTotal"
          layout="total, sizes, prev, pager, next, jumper"
          background
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { setupAuditListener } from '@/utils/auditHelper'
import { ElMessage, ElMessageBox } from 'element-plus'

const router = useRouter()

const filterValidity = ref('')
const filterName = ref('')
const filterCode = ref('')
const filterDiscountType = ref('')
const filterBusiness = ref('')
const filterStore = ref('')
const filterShop = ref('')
const filterReceive = ref('')
const filterSource = ref('')
const filterCreator = ref('')

const fullReduceLoading = ref(false)
const fullReduceCurrentPage = ref(1)
const fullReducePageSize = ref(10)
const fullReduceTotal = ref(256)
const fullReduceActiveTab = ref('all')

const discountLoading = ref(false)
const discountCurrentPage = ref(1)
const discountPageSize = ref(10)
const discountTotal = ref(128)
const discountActiveTab = ref('all')

interface CouponItem {
  id: number
  name: string
  code: string
  image: string
  discountType: string
  businessType: string[]
  store: string
  shop: string
  receiveType: string
  returnToPool: boolean
  source: string
  creator: string
  validity: string
  status: string
}

const fullReduceTableData = ref<CouponItem[]>([
  { id: 1, name: '满200减20券', code: 'SPMJ202607001', image: '', discountType: '满减', businessType: ['购百'], store: '全部门店', shop: '全部店铺', receiveType: '免费领取', returnToPool: true, source: '后台创建', creator: 'admin', validity: '2026-07-01 至 2026-07-31', status: '进行中' },
  { id: 2, name: '满500减50券', code: 'SPMJ202607002', image: '', discountType: '满减', businessType: ['购百', '超市'], store: '洋湖水街-瑞幸咖啡', shop: '超市', receiveType: '免费领取', returnToPool: false, source: '后台创建', creator: '张三', validity: '2026-06-15 至 2026-08-15', status: '进行中' },
  { id: 3, name: '满100减15美食券', code: 'SPMJ202607003', image: '', discountType: '满减', businessType: ['购百'], store: '洋湖水街-麦当劳', shop: '餐饮', receiveType: '积分兑换', returnToPool: true, source: '后台创建', creator: '李四', validity: '2026-07-10 至 2026-09-10', status: '已发布' },
  { id: 4, name: '满300减30服饰券', code: 'SPMJ202607004', image: '', discountType: '满减', businessType: ['购百'], store: '全部门店', shop: '服装', receiveType: '花钱购买', returnToPool: true, source: '后台创建', creator: 'admin', validity: '2026-08-01 至 2026-08-31', status: '待发布' },
  { id: 5, name: '满1000减100家电券', code: 'SPMJ202606001', image: '', discountType: '满减', businessType: ['购百'], store: '洋湖水街-罗森', shop: '数码', receiveType: '积分兑换', returnToPool: true, source: '抖音', creator: '王五', validity: '2026-06-01 至 2026-06-10', status: '用券已结束' },
])

const discountTableData = ref<CouponItem[]>([
  { id: 101, name: '会员日8.5折券', code: 'SPZK202607001', image: '', discountType: '折扣', businessType: ['购百'], store: '全部门店', shop: '全部店铺', receiveType: '免费领取', returnToPool: true, source: '后台创建', creator: 'admin', validity: '2026-07-22 至 2026-07-26', status: '进行中' },
  { id: 102, name: '夏季9折券', code: 'SPZK202607002', image: '', discountType: '折扣', businessType: ['购百', '超市'], store: '洋湖水街-瑞幸咖啡', shop: '服装', receiveType: '免费领取', returnToPool: false, source: '后台创建', creator: '张三', validity: '2026-07-15 至 2026-08-15', status: '进行中' },
  { id: 103, name: '珠宝8折券', code: 'SPZK202607003', image: '', discountType: '折扣', businessType: ['购百'], store: '洋湖水街-麦当劳', shop: '珠宝', receiveType: '积分兑换', returnToPool: true, source: '后台创建', creator: '李四', validity: '2026-08-01 至 2026-08-31', status: '已发布' },
  { id: 104, name: '新用户7.5折券', code: 'SPZK202607004', image: '', discountType: '折扣', businessType: ['超市'], store: '全部门店', shop: '超市', receiveType: '花钱购买', returnToPool: false, source: '后台创建', creator: 'admin', validity: '2026-09-01 至 2026-09-30', status: '待发布' },
])

function handleSearch() {
  fullReduceLoading.value = true
  discountLoading.value = true
  setTimeout(() => {
    fullReduceLoading.value = false
    discountLoading.value = false
  }, 500)
}

function handleReset() {
  filterValidity.value = ''
  filterName.value = ''
  filterCode.value = ''
  filterDiscountType.value = ''
  filterBusiness.value = ''
  filterStore.value = ''
  filterShop.value = ''
  filterReceive.value = ''
  filterSource.value = ''
  filterCreator.value = ''
}

function handleCreate(type: string) {
  router.push({ path: '/marketing/goods-coupon-create', query: { type } })
}

function handleExport(type: string) {
  const typeName = type === 'fullReduce' ? '满减券' : '折扣券'
  ElMessage.success(`正在导出${typeName}数据`)
}

function handleView(row: CouponItem) {
  ElMessage.info(`查看商品券：${row.name}`)
}

function handleEdit(row: CouponItem) {
  const type = row.discountType === '满减' ? 'fullReduce' : 'discount'
  router.push({ path: '/marketing/goods-coupon-create', query: { type, id: row.id } })
}

function handleStop(row: CouponItem) {
  ElMessageBox.confirm(`确认终止商品券【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      row.status = '用券已结束'
      ElMessage.success('已终止')
    }).catch(() => {})
}

function handleCopy(row: CouponItem) {
  const targetList = row.discountType === '满减' ? fullReduceTableData : discountTableData
  targetList.value.unshift({ ...row, id: Date.now(), name: `${row.name}_副本`, code: `${row.code.slice(0, 4)}${Date.now()}` })
  ElMessage.success('已复制')
}

function handleDelete(row: CouponItem) {
  ElMessageBox.confirm(`确认删除商品券【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      if (row.discountType === '满减') {
        fullReduceTableData.value = fullReduceTableData.value.filter(i => i.id !== row.id)
      } else {
        discountTableData.value = discountTableData.value.filter(i => i.id !== row.id)
      }
      ElMessage.success('删除成功')
    })
    .catch(() => {})
}

function handleActivityData(row: any) {
  ElMessage.info(`查看【${row.name}】的活动数据`)
}

function handleViewLog(row: any) {
  ElMessage.info(`查看【${row.name}】的操作日志`)
}

function handleGenQrCode(row: any) {
  ElMessage.success(`正在生成【${row.name}】的二维码`)
}
// 审核事件监听 —— 审核通过/驳回后自动更新本地mock数据
setupAuditListener(fullReduceTableData, { moduleName: 'GoodsCoupon' })
setupAuditListener(discountTableData, { moduleName: 'GoodsCoupon' })
</script>

<style scoped lang="scss">
.filter-bar {
  background: #fff;
  padding: 16px 20px 0;
  border-radius: 4px;
  margin-bottom: 12px;
}
.coupon-section {
  margin-bottom: 16px;
  &:last-child { margin-bottom: 0; }
}
.section-header {
  background: #fff;
  padding: 16px 20px;
  border-radius: 4px 4px 0 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #ebeef5;
}
.section-title {
  font-size: 16px;
  font-weight: 600;
  color: #303133;
}
.content-tabs {
  background: #fff;
  padding: 0 20px;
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
}
.pagination-container {
  background: #fff;
  padding: 16px 20px;
  border-radius: 0 0 4px 4px;
  display: flex;
  justify-content: flex-end;
}
</style>
