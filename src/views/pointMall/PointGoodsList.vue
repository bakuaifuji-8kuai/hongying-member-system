<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" class="filter-form">
        <el-form-item label="礼品名称">
          <el-input v-model="filterName" placeholder="请输入礼品名称" style="width: 180px" clearable />
        </el-form-item>
        <el-form-item label="礼品类型">
          <el-select v-model="filterType" placeholder="全部" style="width: 130px" clearable>
            <el-option label="全部" value="" />
            <el-option label="实物礼品" value="实物" />
            <el-option label="优惠券礼品" value="优惠券" />
            <el-option label="停车券礼品" value="停车券" />
          </el-select>
        </el-form-item>
        <el-form-item label="兑换模式">
          <el-select v-model="filterMode" placeholder="全部" style="width: 130px" clearable>
            <el-option label="全部" value="" />
            <el-option label="纯积分" value="pure" />
            <el-option label="积分+现金" value="mixed" />
          </el-select>
        </el-form-item>
        <el-form-item label="提货方式">
          <el-select v-model="filterDelivery" placeholder="全部" style="width: 130px" clearable>
            <el-option label="全部" value="" />
            <el-option label="邮寄" value="邮寄" />
            <el-option label="到店自提" value="自提" />
            <el-option label="两者都支持" value="两者" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="filterStatus" placeholder="全部" style="width: 120px" clearable>
            <el-option label="全部" value="" />
            <el-option label="已上架" value="已上架" />
            <el-option label="已下架" value="已下架" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">筛选</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <el-tabs v-model="activeTab" class="content-tabs">
      <el-tab-pane label="全部" name="all" />
      <el-tab-pane label="实物礼品" name="实物" />
      <el-tab-pane label="优惠券礼品" name="优惠券" />
      <el-tab-pane label="停车券礼品" name="停车券" />
    </el-tabs>

    <div class="action-bar">
      <el-button type="primary" @click="handleCreate">
        <el-icon><Plus /></el-icon>新建礼品
      </el-button>
      <el-button type="success" @click="handleExport">
        <el-icon><Download /></el-icon>导出
      </el-button>
      <div v-if="selectedIds.length > 0" class="batch-actions">
        <span class="batch-tip">已选 {{ selectedIds.length }} 项</span>
        <el-button type="success" size="small" @click="handleBatchOnSale">批量上架</el-button>
        <el-button type="info" size="small" @click="handleBatchOffSale">批量下架</el-button>
        <el-button type="danger" size="small" @click="handleBatchDelete">批量删除</el-button>
      </div>
    </div>

    <div class="table-container">
      <el-table :data="pagedData" v-loading="loading" stripe @selection-change="handleSelectionChange">
        <el-table-column type="selection" width="45" align="center" />
        <el-table-column prop="image" label="礼品图片" width="90" align="center">
          <template #default="{ row }">
            <el-image :src="row.image" style="width: 60px; height: 60px" fit="cover" />
          </template>
        </el-table-column>
        <el-table-column prop="name" label="礼品名称" min-width="160" show-overflow-tooltip />
        <el-table-column prop="type" label="礼品类型" width="110" align="center">
          <template #default="{ row }">
            <el-tag :type="getTypeTag(row.type)" size="small">{{ row.type }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="exchangeMode" label="兑换模式" width="120" align="center">
          <template #default="{ row }">
            <el-tag :type="row.exchangeMode === '纯积分' ? 'primary' : 'warning'" size="small">{{ row.exchangeMode }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="所需积分" width="100" align="right">
          <template #default="{ row }">
            <span class="points">{{ row.points.toLocaleString() }}</span>
          </template>
        </el-table-column>
        <el-table-column v-if="hasMixedMode" label="应付现金" width="110" align="right">
          <template #default="{ row }">
            <span v-if="row.cashAmount > 0" class="cash">¥{{ row.cashAmount.toFixed(2) }}</span>
            <span v-else class="free">免费</span>
          </template>
        </el-table-column>
        <el-table-column prop="deliveryType" label="提货方式" width="110" align="center" />
        <el-table-column label="规格" min-width="200">
          <template #default="{ row }">
            <div class="spec-cell">
              <span>库存: {{ row.stock }}</span>
              <span>已兑: {{ row.sales }}</span>
              <span v-if="row.dailyLimit">日限: {{ row.dailyLimit }}件</span>
              <span v-if="row.totalLimit">总限: {{ row.totalLimit }}件</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="stock" label="库存" width="90" align="center">
          <template #default="{ row }">
            <span :class="{ 'low-stock': row.stock <= 10 }">{{ row.stock }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="sales" label="已兑换" width="90" align="center" />
        <el-table-column prop="status" label="状态" width="90" align="center">
          <template #default="{ row }">
            <el-tag :type="row.status === '已上架' ? 'success' : 'info'" size="small">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="280" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
            <el-button type="warning" link size="small" @click="handleEdit(row)">编辑</el-button>
            <el-button v-if="row.status === '已下架'" type="success" link size="small" @click="handleOnSale(row)">上架</el-button>
            <el-button v-if="row.status === '已上架'" type="info" link size="small" @click="handleOffSale(row)">下架</el-button>
            <el-button type="danger" link size="small" @click="handleDelete(row)">删除</el-button>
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

    <el-dialog v-model="detailVisible" title="礼品详情" width="760px" class="detail-dialog">
      <el-descriptions v-if="currentGoods" :column="2" border>
        <el-descriptions-item label="礼品名称" :span="2">
          <div class="detail-title">
            <el-image :src="currentGoods.image" style="width: 80px; height: 80px" fit="cover" />
            <span class="detail-name">{{ currentGoods.name }}</span>
          </div>
        </el-descriptions-item>
        <el-descriptions-item label="礼品类型">
          <el-tag :type="getTypeTag(currentGoods.type)" size="small">{{ currentGoods.type }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="兑换模式">
          <el-tag :type="currentGoods.exchangeMode === '纯积分' ? 'primary' : 'warning'" size="small">{{ currentGoods.exchangeMode }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="所需积分">
          <span class="points">{{ currentGoods.points.toLocaleString() }}</span>
        </el-descriptions-item>
        <el-descriptions-item label="应付现金">
          <span v-if="currentGoods.cashAmount > 0" class="cash">¥{{ currentGoods.cashAmount.toFixed(2) }}</span>
          <span v-else class="free">免费</span>
        </el-descriptions-item>
        <el-descriptions-item label="提货方式">{{ currentGoods.deliveryType }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="currentGoods.status === '已上架' ? 'success' : 'info'" size="small">{{ currentGoods.status }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="库存">
          <span :class="{ 'low-stock': currentGoods.stock <= 10 }">{{ currentGoods.stock }} 件</span>
        </el-descriptions-item>
        <el-descriptions-item label="已兑换">{{ currentGoods.sales }} 件</el-descriptions-item>
        <el-descriptions-item v-if="currentGoods.dailyLimit" label="每人每日限购">{{ currentGoods.dailyLimit }} 件</el-descriptions-item>
        <el-descriptions-item v-if="currentGoods.totalLimit" label="每人总限购">{{ currentGoods.totalLimit }} 件</el-descriptions-item>
        <el-descriptions-item label="排序" v-if="currentGoods.sort !== undefined">{{ currentGoods.sort }}</el-descriptions-item>
        <el-descriptions-item label="启用" v-if="currentGoods.enabled !== undefined">{{ currentGoods.enabled ? '是' : '否' }}</el-descriptions-item>
        <el-descriptions-item v-if="currentGoods.relatedName" label="关联商品/券" :span="2">{{ currentGoods.relatedName }}</el-descriptions-item>
        <el-descriptions-item v-if="currentGoods.description" label="兑换说明" :span="2">{{ currentGoods.description }}</el-descriptions-item>
        <el-descriptions-item v-if="currentGoods.detail" label="详情描述" :span="2">
          <div class="detail-content">{{ currentGoods.detail }}</div>
        </el-descriptions-item>
      </el-descriptions>

      <template v-if="currentGoods && currentGoods.specs && currentGoods.specs.length > 0">
        <div class="detail-section-title">规格列表</div>
        <el-table :data="currentGoods.specs" border size="small">
          <el-table-column prop="name" label="规格名称" min-width="160" />
          <el-table-column label="所需积分" width="120" align="right">
            <template #default="{ row }">
              <span class="points">{{ row.points.toLocaleString() }}</span>
            </template>
          </el-table-column>
          <el-table-column label="应付现金" width="120" align="right">
            <template #default="{ row }">
              <span v-if="row.cashAmount > 0" class="cash">¥{{ row.cashAmount.toFixed(2) }}</span>
              <span v-else class="free">免费</span>
            </template>
          </el-table-column>
          <el-table-column prop="stock" label="库存" width="100" align="center" />
        </el-table>
      </template>

      <template v-if="currentGoods && (currentGoods.type === '优惠券' || currentGoods.type === '停车券')">
        <div class="detail-section-title">券专属配置</div>
        <el-descriptions :column="2" border>
          <el-descriptions-item label="发放券张数">{{ currentGoods.couponCount || 1 }} 张 / 每次兑换</el-descriptions-item>
          <el-descriptions-item label="券有效期规则">{{ currentGoods.couponValidType || '领取后N天有效' }}</el-descriptions-item>
          <el-descriptions-item v-if="currentGoods.couponValidType === '领取后N天有效'" label="有效天数">{{ currentGoods.couponValidDays || 30 }} 天</el-descriptions-item>
          <el-descriptions-item v-else label="有效期">
            <span v-if="currentGoods.couponValidRange && currentGoods.couponValidRange.length === 2">
              {{ currentGoods.couponValidRange[0] }} 至 {{ currentGoods.couponValidRange[1] }}
            </span>
            <span v-else>-</span>
          </el-descriptions-item>
        </el-descriptions>
      </template>

      <template v-if="currentGoods && (currentGoods.deliveryType === '自提' || currentGoods.deliveryType === '两者')">
        <div class="detail-section-title">自提信息</div>
        <el-descriptions :column="2" border>
          <el-descriptions-item label="自提门店" :span="2">
            <span v-if="currentGoods.pickupStores && currentGoods.pickupStores.length > 0">
              {{ currentGoods.pickupStores.join('、') }}
            </span>
            <span v-else>-</span>
          </el-descriptions-item>
          <el-descriptions-item label="自提有效期" :span="2">{{ currentGoods.pickupDays || 7 }} 天</el-descriptions-item>
        </el-descriptions>
      </template>

      <template #footer>
        <el-button @click="detailVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus, Download } from '@element-plus/icons-vue'

const STORAGE_KEY = 'pointGoods'

const router = useRouter()

const loading = ref(false)
const currentPage = ref(1)
const pageSize = ref(10)
const selectedIds = ref<number[]>([])

const filterName = ref('')
const filterType = ref('')
const filterMode = ref('')
const filterDelivery = ref('')
const filterStatus = ref('')
const activeTab = ref('all')

interface PointGoods {
  id: number
  name: string
  type: string
  exchangeMode: string
  points: number
  cashAmount: number
  deliveryType: string
  stock: number
  sales: number
  status: string
  image: string
  description?: string
  detail?: string
  sort?: number
  enabled?: boolean
  relatedId?: number | string
  relatedName?: string
  dailyLimit?: number
  totalLimit?: number
  pickupStores?: string[]
  pickupDays?: number
  couponCount?: number
  couponValidType?: string
  couponValidDays?: number
  couponValidRange?: string[]
  specs?: GoodsSpec[]
  swiperList?: any[]
}

interface GoodsSpec {
  id: string
  name: string
  points: number
  cashAmount: number
  stock: number
}

const defaultData: PointGoods[] = [
  { id: 1, name: '星巴克中杯咖啡', type: '实物', exchangeMode: '纯积分', points: 500, cashAmount: 0, deliveryType: '邮寄', stock: 200, sales: 56, status: '已上架', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=星巴克咖啡&image_size=square', dailyLimit: 5, totalLimit: 20, sort: 1, enabled: true, relatedId: 'SP001', relatedName: '星巴克中杯咖啡', description: '中杯，可选多种口味', detail: '新鲜烘焙，口感丰富' },
  { id: 2, name: '50元全场通用券', type: '优惠券', exchangeMode: '纯积分', points: 1000, cashAmount: 0, deliveryType: '两者', stock: 500, sales: 120, status: '已上架', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=50元优惠券&image_size=square', couponCount: 1, couponValidType: '领取后N天有效', couponValidDays: 30, sort: 2, enabled: true, relatedId: 'SP005', relatedName: '50元全场通用券', description: '全场品类通用' },
  { id: 3, name: '2小时免费停车券', type: '停车券', exchangeMode: '纯积分', points: 300, cashAmount: 0, deliveryType: '自提', stock: 1000, sales: 320, status: '已上架', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=停车券&image_size=square', couponCount: 1, couponValidType: '领取后N天有效', couponValidDays: 30, pickupStores: ['洋湖水街-瑞幸咖啡', '洋湖水街-麦当劳'], pickupDays: 7, sort: 3, enabled: true, relatedId: 'P001', relatedName: '2小时免费停车券', description: '适用于全部门店停车场' },
  { id: 4, name: '品牌抱枕', type: '实物', exchangeMode: '积分+现金', points: 800, cashAmount: 20, deliveryType: '邮寄', stock: 50, sales: 12, status: '已上架', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=品牌抱枕&image_size=square', dailyLimit: 2, totalLimit: 5, sort: 4, enabled: true, relatedId: 'SP002', relatedName: '品牌抱枕', description: '45*45cm，多色可选' },
  { id: 5, name: '100元品类券(服装)', type: '优惠券', exchangeMode: '纯积分', points: 2000, cashAmount: 0, deliveryType: '两者', stock: 0, sales: 88, status: '已下架', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=100元品类券&image_size=square', couponCount: 1, couponValidType: '固定日期', couponValidRange: ['2026-01-01', '2026-12-31'], sort: 5, enabled: true, relatedId: 'SP006', relatedName: '100元品类券', description: '服装品类专用' },
  { id: 6, name: '5小时停车券', type: '停车券', exchangeMode: '积分+现金', points: 500, cashAmount: 5, deliveryType: '自提', stock: 300, sales: 45, status: '已上架', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=5小时停车券&image_size=square', couponCount: 1, couponValidType: '领取后N天有效', couponValidDays: 30, pickupStores: ['洋湖水街-瑞幸咖啡', '洋湖水街-罗森'], pickupDays: 7, sort: 6, enabled: true, relatedId: 'P002', relatedName: '5小时停车券', description: '适用于全部门店停车场' },
  { id: 7, name: '限量版马克杯', type: '实物', exchangeMode: '纯积分', points: 1500, cashAmount: 0, deliveryType: '自提', stock: 10, sales: 8, status: '已上架', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=限量版马克杯&image_size=square', dailyLimit: 1, totalLimit: 3, pickupStores: ['洋湖水街-罗森'], pickupDays: 7, sort: 7, enabled: true, relatedId: 'SP003', relatedName: '限量版马克杯', description: '陶瓷材质，350ml' },
  { id: 8, name: '超市满200减30券', type: '优惠券', exchangeMode: '纯积分', points: 800, cashAmount: 0, deliveryType: '两者', stock: 800, sales: 200, status: '已上架', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=超市优惠券&image_size=square', couponCount: 1, couponValidType: '领取后N天有效', couponValidDays: 30, sort: 8, enabled: true, relatedId: 'SP004', relatedName: '超市满200减30券', description: '超市全场通用' },
]

function loadFromStorage(): PointGoods[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const data = JSON.parse(raw)
      if (Array.isArray(data) && data.length > 0) {
        return data.map((item: any) => ({
          ...item,
          sales: item.sales ?? 0,
          specs: item.specs ?? [],
          swiperList: item.swiperList ?? [],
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

const tableData = ref<PointGoods[]>(loadFromStorage())

const filteredData = computed(() => {
  let data = tableData.value
  if (activeTab.value !== 'all') {
    data = data.filter(i => i.type === activeTab.value)
  }
  if (filterName.value) data = data.filter(i => i.name.includes(filterName.value))
  if (filterType.value) data = data.filter(i => i.type === filterType.value)
  if (filterMode.value) {
    const modeText = filterMode.value === 'pure' ? '纯积分' : '积分+现金'
    data = data.filter(i => i.exchangeMode === modeText)
  }
  if (filterDelivery.value) data = data.filter(i => i.deliveryType === filterDelivery.value)
  if (filterStatus.value) data = data.filter(i => i.status === filterStatus.value)
  return data
})

const pagedData = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  return filteredData.value.slice(start, start + pageSize.value)
})

const hasMixedMode = computed(() => tableData.value.some(i => i.cashAmount > 0))

watch(filteredData, () => {
  const maxPage = Math.max(1, Math.ceil(filteredData.value.length / pageSize.value))
  if (currentPage.value > maxPage) currentPage.value = maxPage
})

function getTypeTag(type: string) {
  const map: Record<string, string> = { '实物': '', '优惠券': 'success', '停车券': 'warning' }
  return map[type] || ''
}

function handleSearch() {
  currentPage.value = 1
  loading.value = true
  setTimeout(() => loading.value = false, 300)
}

function handleReset() {
  filterName.value = ''
  filterType.value = ''
  filterMode.value = ''
  filterDelivery.value = ''
  filterStatus.value = ''
  currentPage.value = 1
}

function handleCreate() {
  router.push('/point-mall/goods-create')
}

function handleExport() {
  ElMessage.success('正在导出积分商品数据')
}

function handleSelectionChange(rows: PointGoods[]) {
  selectedIds.value = rows.map(r => r.id)
}

const detailVisible = ref(false)
const currentGoods = ref<PointGoods | null>(null)

function handleView(row: PointGoods) {
  currentGoods.value = row
  detailVisible.value = true
}

function handleEdit(row: PointGoods) {
  router.push(`/point-mall/goods-create?id=${row.id}`)
}

function handleOnSale(row: PointGoods) {
  ElMessageBox.confirm(`确认上架【${row.name}】到积分商城吗?`, '提示', { type: 'warning' })
    .then(() => {
      row.status = '已上架'
      saveToStorage()
      ElMessage.success('上架成功')
    }).catch(() => {})
}

function handleOffSale(row: PointGoods) {
  ElMessageBox.confirm(`确认下架【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      row.status = '已下架'
      saveToStorage()
      ElMessage.success('已下架')
    }).catch(() => {})
}

function handleDelete(row: PointGoods) {
  ElMessageBox.confirm(`确认删除【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      tableData.value = tableData.value.filter(i => i.id !== row.id)
      saveToStorage()
      ElMessage.success('删除成功')
    }).catch(() => {})
}

function handleBatchOnSale() {
  if (selectedIds.value.length === 0) return
  ElMessageBox.confirm(`确认批量上架选中的 ${selectedIds.value.length} 件商品吗?`, '批量上架', { type: 'warning' })
    .then(() => {
      tableData.value.forEach(item => {
        if (selectedIds.value.includes(item.id)) item.status = '已上架'
      })
      saveToStorage()
      ElMessage.success(`已批量上架 ${selectedIds.value.length} 件商品`)
      selectedIds.value = []
    }).catch(() => {})
}

function handleBatchOffSale() {
  if (selectedIds.value.length === 0) return
  ElMessageBox.confirm(`确认批量下架选中的 ${selectedIds.value.length} 件商品吗?`, '批量下架', { type: 'warning' })
    .then(() => {
      tableData.value.forEach(item => {
        if (selectedIds.value.includes(item.id)) item.status = '已下架'
      })
      saveToStorage()
      ElMessage.success(`已批量下架 ${selectedIds.value.length} 件商品`)
      selectedIds.value = []
    }).catch(() => {})
}

function handleBatchDelete() {
  if (selectedIds.value.length === 0) return
  ElMessageBox.confirm(`确认批量删除选中的 ${selectedIds.value.length} 件商品吗?删除后不可恢复。`, '批量删除', { type: 'error' })
    .then(() => {
      tableData.value = tableData.value.filter(i => !selectedIds.value.includes(i.id))
      saveToStorage()
      ElMessage.success(`已批量删除 ${selectedIds.value.length} 件商品`)
      selectedIds.value = []
    }).catch(() => {})
}

onMounted(() => {
  tableData.value = loadFromStorage()
})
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
  align-items: center;
}
.batch-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-left: 16px;
  padding-left: 16px;
  border-left: 1px solid #ebeef5;
  .batch-tip {
    color: #606266;
    font-size: 13px;
  }
}
.table-container {
  background: #fff;
  padding: 0 20px 16px;
  border-radius: 0 0 4px 4px;
  .points { color: #e6a23c; font-weight: 600; }
  .cash { color: #f56c6c; font-weight: 600; }
  .free { color: #67c23a; }
  .low-stock { color: #f56c6c; font-weight: 600; }
}
.spec-cell {
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 13px;
  color: #606266;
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
  .detail-title {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .detail-name {
    font-size: 16px;
    font-weight: 600;
    color: #303133;
  }
  .detail-content {
    white-space: pre-wrap;
    line-height: 1.6;
  }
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
  .low-stock { color: #f56c6c; font-weight: 600; }
}
</style>