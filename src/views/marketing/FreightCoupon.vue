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
        <el-form-item label="运费优惠类型">
          <el-select v-model="filterFreightType" placeholder="全部" style="width: 140px" clearable>
            <el-option label="全部" value="" />
            <el-option label="满N元免运费" value="满N元免运费" />
            <el-option label="固定减免N元" value="固定减免N元" />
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

    <el-tabs v-model="activeTab" class="content-tabs">
      <el-tab-pane label="全部" name="all" />
      <el-tab-pane label="待发布" name="待发布" />
      <el-tab-pane label="已发布" name="已发布" />
      <el-tab-pane label="进行中" name="进行中" />
      <el-tab-pane label="领券已结束" name="领券已结束" />
      <el-tab-pane label="用券已结束" name="用券已结束" />
    </el-tabs>

    <div class="action-bar">
      <el-button type="primary" @click="handleCreate">新建运费券</el-button>
      <el-button type="success" @click="handleExport">导出</el-button>
    </div>

    <div class="table-container">
      <el-table :data="tableData" v-loading="loading" stripe>
        <el-table-column label="券图片" width="80" align="center">
          <template #default="{ row }">
            <el-image :src="row.image" style="width: 48px; height: 48px; border-radius: 4px" :preview-src-list="[row.image]" />
          </template>
        </el-table-column>
        <el-table-column prop="name" label="券名称" min-width="180" show-overflow-tooltip />
        <el-table-column prop="code" label="券编码" width="140" />
        <el-table-column prop="freightType" label="运费优惠类型" width="140" align="center">
          <template #default="{ row }">
            <el-tag size="small" :type="getFreightTypeTagType(row.freightType)">{{ row.freightType }}</el-tag>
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
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :page-sizes="[10, 20, 50, 100]"
        :total="total"
        layout="total, sizes, prev, pager, next, jumper"
        background
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { setupAuditListener } from '@/utils/auditHelper'
import { ElMessage, ElMessageBox } from 'element-plus'

const router = useRouter()

const loading = ref(false)
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(507)

const filterValidity = ref('')
const filterName = ref('')
const filterCode = ref('')
const filterFreightType = ref('')
const filterBusiness = ref('')
const filterStore = ref('')
const filterShop = ref('')
const filterReceive = ref('')
const filterSource = ref('')
const filterCreator = ref('')

const activeTab = ref('all')

interface CouponItem {
  id: number
  name: string
  code: string
  image: string
  freightType: string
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

const tableData = ref<CouponItem[]>([
  { id: 1, name: '满99元免运费券', code: 'YF202607001', image: '', freightType: '满N元免运费', businessType: ['购百'], store: '全部门店', shop: '全部店铺', receiveType: '免费领取', returnToPool: true, source: '后台创建', creator: 'admin', validity: '2026-07-01 至 2026-07-31', status: '进行中' },
  { id: 2, name: '新人5元运费券', code: 'YF202607002', image: '', freightType: '固定减免N元', businessType: ['购百', '超市'], store: '洋湖水街-瑞幸咖啡', shop: '超市', receiveType: '免费领取', publicType: '不公开', source: '后台创建', creator: '张三', validity: '2026-06-15 至 2026-08-15', status: '进行中' },
  { id: 3, name: '超市8折运费券', code: 'YF202607003', image: '', freightType: '折扣', businessType: ['购百'], store: '洋湖水街-麦当劳', shop: '超市', receiveType: '积分兑换', returnToPool: true, source: '后台创建', creator: '李四', validity: '2026-07-10 至 2026-09-10', status: '已发布' },
  { id: 4, name: '满199免运费券', code: 'YF202607004', image: '', freightType: '满N元免运费', businessType: ['购百'], store: '全部门店', shop: '全部店铺', receiveType: '花钱购买', returnToPool: true, source: '后台创建', creator: 'admin', validity: '2026-08-01 至 2026-08-31', status: '待发布' },
  { id: 5, name: '中天街10元运费券', code: 'YF202606001', image: '', freightType: '固定减免N元', businessType: ['超市'], store: '洋湖水街-罗森', shop: '超市', receiveType: '积分兑换', publicType: '允许员工发放', source: '抖音', creator: '王五', validity: '2026-06-01 至 2026-06-10', status: '用券已结束' },
  { id: 6, name: '12元运费劵', code: 'YF202605001', image: '', freightType: '固定减免N元', businessType: ['购百'], store: '全部门店', shop: '全部店铺', receiveType: '免费领取', returnToPool: false, source: '后台创建', creator: 'admin', validity: '2026-05-01 至 2026-05-15', status: '领券已结束' },
  { id: 7, name: '满59免运费劵', code: 'YF202605002', image: '', freightType: '满N元免运费', businessType: ['超市'], store: '洋湖水街-瑞幸咖啡', shop: '超市', receiveType: '免费领取', returnToPool: true, source: '后台创建', creator: '赵六', validity: '2026-05-10 至 2026-05-20', status: '用券已结束' },
  { id: 8, name: '7折运费劵', code: 'YF202604001', image: '', freightType: '折扣', businessType: ['购百', '超市'], store: '全部门店', shop: '全部店铺', receiveType: '积分兑换', returnToPool: true, source: '后台创建', creator: 'admin', validity: '2026-04-01 至 2026-04-30', status: '用券已结束' },
  { id: 9, name: 'ces测试运费券', code: 'YF202607005', image: '', freightType: '固定减免N元', businessType: ['购百'], store: '洋湖水街-麦当劳', shop: '服装', receiveType: '免费领取', publicType: '不公开', source: '后台创建', creator: 'ces', validity: '2026-07-20 至 2026-08-20', status: '已发布' },
  { id: 10, name: '无门槛3元运费券', code: 'YF202607006', image: '', freightType: '固定减免N元', businessType: ['超市'], store: '全部门店', shop: '超市', receiveType: '免费领取', returnToPool: true, source: '后台创建', creator: 'admin', validity: '2026-07-25 至 2026-07-31', status: '待发布' },
])

function getFreightTypeTagType(type: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' {
  if (type === '满N元免运费') return 'success'
  if (type === '固定减免N元') return 'warning'
  return 'primary'
}

function handleSearch() { loading.value = true; setTimeout(() => loading.value = false, 500) }
function handleReset() {
  filterValidity.value = ''; filterName.value = ''; filterCode.value = ''; filterFreightType.value = ''
  filterBusiness.value = ''; filterStore.value = ''; filterShop.value = ''; filterReceive.value = ''
  filterSource.value = ''; filterCreator.value = ''
}
function handleCreate() { router.push('/marketing/freight-coupon-create') }
function handleExport() { ElMessage.success('正在导出运费券数据') }
function handleView(row: CouponItem) { ElMessage.info(`查看运费券：${row.name}`) }
function handleEdit(row: CouponItem) { router.push('/marketing/freight-coupon-create') }
function handleStop(row: CouponItem) {
  ElMessageBox.confirm(`确认终止运费券【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => { row.status = '用券已结束'; ElMessage.success('已终止') }).catch(() => {})
}
function handleCopy(row: CouponItem) {
  tableData.value.unshift({ ...row, id: Date.now(), name: `${row.name}_副本`, code: `YF${Date.now()}` })
  ElMessage.success('已复制')
}
function handleDelete(row: CouponItem) {
  ElMessageBox.confirm(`确认删除运费券【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => { tableData.value = tableData.value.filter(i => i.id !== row.id); ElMessage.success('删除成功') })
    .catch(() => {})
}
// 审核事件监听 —— 审核通过/驳回后自动更新本地mock数据
setupAuditListener(tableData, { moduleName: 'FreightCoupon' })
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
</style>
