<template>
  <div class="floor-unit-view">
    <div class="view-header">
      <div class="header-title">
        <h2>楼层铺位可视化</h2>
        <p class="subtitle">选择商业体、楼栋和楼层，查看铺位实时状态</p>
      </div>
    </div>

    <div class="filter-bar">
      <div class="filter-item">
        <label>商业体</label>
        <el-select
          v-model="selectedComplexId"
          placeholder="请选择商业体"
          @change="handleComplexChange"
        >
          <el-option
            v-for="complex in complexOptions"
            :key="complex.id"
            :label="complex.name"
            :value="complex.id"
          />
        </el-select>
      </div>
      <div class="filter-item">
        <label>楼栋</label>
        <el-select
          v-model="selectedBuildingId"
          placeholder="请选择楼栋"
          :disabled="!selectedComplexId"
          @change="handleBuildingChange"
        >
          <el-option
            v-for="building in buildingOptions"
            :key="building.id"
            :label="building.name"
            :value="building.id"
          />
        </el-select>
      </div>
      <div class="filter-item">
        <label>楼层</label>
        <el-select
          v-model="selectedFloorId"
          placeholder="请选择楼层"
          :disabled="!selectedBuildingId"
          @change="handleFloorChange"
        >
          <el-option
            v-for="floor in floorOptions"
            :key="floor.id"
            :label="floor.name"
            :value="floor.id"
          />
        </el-select>
      </div>
      <div class="filter-actions">
        <el-button @click="handleReset">重置</el-button>
      </div>
    </div>

    <div class="floor-tabs" v-if="buildingOptions.length > 0">
      <button
        v-for="floor in floorOptions"
        :key="floor.id"
        class="floor-tab"
        :class="{ active: floor.id === selectedFloorId }"
        @click="selectedFloorId = floor.id"
      >
        <span class="tab-name">{{ floor.name }}</span>
        <span class="tab-count">{{ floor.shops.length }} 铺</span>
      </button>
    </div>

    <div class="stats-row" v-if="currentFloor">
      <div class="stat-card stat-total">
        <div class="stat-icon">
          <el-icon :size="22"><OfficeBuilding /></el-icon>
        </div>
        <div class="stat-content">
          <span class="stat-value">{{ stats.total }}</span>
          <span class="stat-label">总铺位数</span>
        </div>
      </div>
      <div class="stat-card stat-occupied">
        <div class="stat-icon">
          <el-icon :size="22"><Shop /></el-icon>
        </div>
        <div class="stat-content">
          <span class="stat-value">{{ stats.occupied }}</span>
          <span class="stat-label">已入驻</span>
        </div>
      </div>
      <div class="stat-card stat-vacant">
        <div class="stat-icon">
          <el-icon :size="22"><Key /></el-icon>
        </div>
        <div class="stat-content">
          <span class="stat-value">{{ stats.vacant }}</span>
          <span class="stat-label">空铺</span>
        </div>
      </div>
      <div class="stat-card stat-rate">
        <div class="stat-icon">
          <el-icon :size="22"><TrendCharts /></el-icon>
        </div>
        <div class="stat-content">
          <span class="stat-value">{{ stats.rate }}%</span>
          <span class="stat-label">出租率</span>
        </div>
      </div>
    </div>

    <div class="legend-bar" v-if="currentFloor">
      <div class="legend-item">
        <span class="legend-dot occupied"></span>
        <span>已入驻</span>
      </div>
      <div class="legend-item">
        <span class="legend-dot vacant"></span>
        <span>空铺</span>
      </div>
      <div class="legend-item">
        <span class="legend-dot reserved"></span>
        <span>预留</span>
      </div>
      <div class="legend-item">
        <span class="legend-dot maintenance"></span>
        <span>维护中</span>
      </div>
    </div>

    <div class="shop-grid-wrapper" v-if="currentFloor">
      <div class="shop-grid">
        <div
          v-for="shop in currentFloor.shops"
          :key="shop.id"
          class="shop-card"
          :class="[`status-${shop.status}`]"
          @click="handleShopClick(shop)"
        >
          <div class="card-color-bar"></div>

          <div class="card-body">
            <div class="card-top">
              <span class="shop-code">{{ shop.code }}</span>
              <el-tag
                :type="getStatusTagType(shop.status)"
                size="small"
                effect="dark"
                class="status-tag"
              >
                {{ getStatusText(shop.status) }}
              </el-tag>
            </div>

            <div class="card-area">
              <span class="area-value">{{ shop.area }}</span>
              <span class="area-unit">㎡</span>
            </div>

            <div class="card-content">
              <template v-if="shop.status === 'occupied'">
                <div class="store-name" :title="shop.storeName ?? ''">
                  {{ shop.storeName }}
                </div>
                <div class="store-category" v-if="shop.storeCategory">
                  {{ shop.storeCategory }}
                </div>
                <div class="store-rent">
                  <span class="rent-symbol">¥</span>
                  <span class="rent-amount">{{ shop.rentAmount }}</span>
                  <span class="rent-unit">/月</span>
                </div>
              </template>

              <template v-else-if="shop.status === 'vacant'">
                <div class="bind-hint">
                  <el-icon :size="14"><Link /></el-icon>
                  <span>点击绑定店铺</span>
                </div>
              </template>

              <template v-else-if="shop.status === 'reserved'">
                <div class="status-placeholder">
                  <el-icon :size="16"><Clock /></el-icon>
                  <span>预留中</span>
                </div>
              </template>

              <template v-else-if="shop.status === 'maintenance'">
                <div class="status-placeholder maintenance">
                  <el-icon :size="16"><Tools /></el-icon>
                  <span>维护中</span>
                </div>
              </template>
            </div>
          </div>
        </div>
      </div>
    </div>

    <el-empty
      v-else-if="!selectedComplexId"
      description="请选择商业体开始查看"
      class="empty-state"
    />
    <el-empty
      v-else-if="!selectedFloorId && selectedComplexId"
      description="请选择楼层"
      class="empty-state"
    />

    <el-dialog
      v-model="bindDialogVisible"
      title="绑定店铺"
      width="480px"
      :close-on-click-modal="false"
    >
      <div class="bind-shop-info" v-if="selectedShop">
        <div class="info-row">
          <span class="info-label">铺位编号</span>
          <span class="info-value">{{ selectedShop.code }}</span>
        </div>
        <div class="info-row">
          <span class="info-label">使用面积</span>
          <span class="info-value">{{ selectedShop.area }} ㎡</span>
        </div>
      </div>
      <el-form :model="bindForm" label-width="100px" class="bind-form">
        <el-form-item label="店铺名称">
          <el-input v-model="bindForm.storeName" placeholder="请输入店铺名称" />
        </el-form-item>
        <el-form-item label="店铺分类">
          <el-select v-model="bindForm.storeCategory" placeholder="请选择分类" style="width: 100%">
            <el-option label="咖啡茶饮" value="咖啡茶饮" />
            <el-option label="快餐" value="快餐" />
            <el-option label="餐饮" value="餐饮" />
            <el-option label="服饰" value="服饰" />
            <el-option label="数码电器" value="数码电器" />
            <el-option label="美妆个护" value="美妆个护" />
            <el-option label="运动服饰" value="运动服饰" />
            <el-option label="生活杂货" value="生活杂货" />
            <el-option label="超市" value="超市" />
            <el-option label="甜品" value="甜品" />
            <el-option label="教育培训" value="教育培训" />
            <el-option label="休闲娱乐" value="休闲娱乐" />
          </el-select>
        </el-form-item>
        <el-form-item label="月租金">
          <el-input-number v-model="bindForm.rentAmount" :min="0" :step="100" controls-position="right" />
          <span class="unit-suffix">元/月</span>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="bindDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleBindSubmit">确认绑定</el-button>
      </template>
    </el-dialog>

    <el-dialog
      v-model="detailDialogVisible"
      title="铺位详情"
      width="620px"
      :close-on-click-modal="false"
    >
      <template v-if="selectedShop">
        <div class="detail-header">
          <div class="detail-title-row">
            <span class="detail-code">{{ selectedShop.code }}</span>
            <el-tag :type="getStatusTagType(selectedShop.status)" effect="dark" size="default">
              {{ getStatusText(selectedShop.status) }}
            </el-tag>
          </div>
          <div class="detail-store" v-if="selectedShop.storeName">
            <el-icon :size="18"><Shop /></el-icon>
            <span>{{ selectedShop.storeName }}</span>
            <el-tag v-if="selectedShop.storeCategory" size="small" effect="plain">{{ selectedShop.storeCategory }}</el-tag>
          </div>
        </div>

        <el-descriptions :column="3" border class="detail-desc">
          <el-descriptions-item label="使用面积">{{ selectedShop.area }} ㎡</el-descriptions-item>
          <el-descriptions-item label="月租金">¥{{ selectedShop.rentAmount }}</el-descriptions-item>
          <el-descriptions-item label="铺面朝向">{{ getOrientationText(selectedShop.orientation) }}</el-descriptions-item>
          <el-descriptions-item label="店铺类型">{{ getLayoutTypeText(selectedShop.layoutType) }}</el-descriptions-item>
          <el-descriptions-item label="门宽">{{ selectedShop.doorWidth }} m</el-descriptions-item>
          <el-descriptions-item label="橱窗面积">{{ selectedShop.windowArea }} ㎡</el-descriptions-item>
          <el-descriptions-item label="配套设施" :span="3">
            <div class="facilities-list">
              <el-tag
                v-for="fac in selectedShop.facilities"
                :key="fac"
                size="small"
                effect="plain"
                class="facility-tag"
              >
                {{ fac }}
              </el-tag>
              <span v-if="!selectedShop.facilities.length" class="no-facilities">暂无配套</span>
            </div>
          </el-descriptions-item>
        </el-descriptions>

        <div class="detail-actions">
          <el-button type="primary" @click="openHistoryDialog">
            <el-icon><Tickets /></el-icon>
            查看入驻历史
          </el-button>
          <el-button
            v-if="selectedShop.status === 'occupied'"
            type="warning"
            @click="handleVacateShop"
          >
            <el-icon><CircleClose /></el-icon>
            解除入驻
          </el-button>
        </div>
      </template>
      <template #footer>
        <el-button @click="detailDialogVisible = false">关闭</el-button>
      </template>
    </el-dialog>

    <OccupancyHistory
      v-model="historyDialogVisible"
      :shop="selectedShop"
      :history-list="selectedShop?.occupancyHistory ?? []"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  OfficeBuilding,
  Shop,
  Key,
  TrendCharts,
  Tickets,
  CircleClose,
  Link,
  Clock,
  Tools
} from '@element-plus/icons-vue'
import {
  initialCommercialComplex,
  type CommercialComplex,
  type Building,
  type Floor,
  type ShopUnit
} from '@/views/store/data/buildingUnitData'
import OccupancyHistory from '@/views/store/components/OccupancyHistory.vue'

const complexData = ref<CommercialComplex>(JSON.parse(JSON.stringify(initialCommercialComplex)))

const selectedComplexId = ref<string>(complexData.value.id)
const selectedBuildingId = ref<string>('')
const selectedFloorId = ref<string>('')

const complexOptions = computed(() => [complexData.value])

const buildingOptions = computed<Building[]>(() => {
  if (!selectedComplexId.value) return []
  return complexData.value.buildings
})

const floorOptions = computed<Floor[]>(() => {
  if (!selectedBuildingId.value) return []
  const building = buildingOptions.value.find((b) => b.id === selectedBuildingId.value)
  return building?.floors ?? []
})

const currentFloor = computed<Floor | null>(() => {
  if (!selectedFloorId.value) return null
  return floorOptions.value.find((f) => f.id === selectedFloorId.value) ?? null
})

const stats = computed(() => {
  const shops = currentFloor.value?.shops ?? []
  const total = shops.length
  const occupied = shops.filter((s) => s.status === 'occupied').length
  const vacant = shops.filter((s) => s.status === 'vacant').length
  const reserved = shops.filter((s) => s.status === 'reserved').length
  const maintenance = shops.filter((s) => s.status === 'maintenance').length
  const rate = total > 0 ? Math.round((occupied / total) * 10000) / 100 : 0
  return { total, occupied, vacant, reserved, maintenance, rate }
})

const selectedShop = ref<ShopUnit | null>(null)
const bindDialogVisible = ref(false)
const detailDialogVisible = ref(false)
const historyDialogVisible = ref(false)

const bindForm = reactive({
  storeName: '',
  storeCategory: '',
  rentAmount: 0
})

function handleComplexChange() {
  selectedBuildingId.value = ''
  selectedFloorId.value = ''
}

function handleBuildingChange() {
  const firstFloor = floorOptions.value[0]
  selectedFloorId.value = firstFloor?.id ?? ''
}

function handleFloorChange() {}

function handleReset() {
  selectedComplexId.value = complexData.value.id
  selectedBuildingId.value = ''
  selectedFloorId.value = ''
}

function handleShopClick(shop: ShopUnit) {
  selectedShop.value = shop
  if (shop.status === 'vacant') {
    Object.assign(bindForm, { storeName: '', storeCategory: '', rentAmount: Math.round(shop.area * 100) })
    bindDialogVisible.value = true
  } else {
    detailDialogVisible.value = true
  }
}

function handleBindSubmit() {
  if (!selectedShop.value) return
  if (!bindForm.storeName) {
    ElMessage.warning('请输入店铺名称')
    return
  }
  const shopId = selectedShop.value.id
  const building = complexData.value.buildings.find((b) =>
    b.floors.some((f) => f.shops.some((s) => s.id === shopId))
  )
  const floor = building?.floors.find((f) => f.shops.some((s) => s.id === shopId))
  if (!building || !floor) {
    ElMessage.error('找不到铺位')
    return
  }
  const shopIndex = floor.shops.findIndex((s) => s.id === shopId)
  if (shopIndex === -1) return

  const occupancyHistory = [
    ...floor.shops[shopIndex].occupancyHistory,
    {
      id: `oh-${shopId}-${Date.now()}`,
      storeName: bindForm.storeName,
      storeCategory: bindForm.storeCategory,
      startDate: new Date().toISOString().slice(0, 10),
      endDate: null,
      status: 'current' as const,
      rentAmount: bindForm.rentAmount
    }
  ]

  const updatedShop: ShopUnit = {
    ...floor.shops[shopIndex],
    status: 'occupied',
    storeId: `store-${Date.now()}`,
    storeName: bindForm.storeName,
    storeCategory: bindForm.storeCategory,
    rentAmount: bindForm.rentAmount,
    occupancyHistory
  }

  floor.shops[shopIndex] = updatedShop
  selectedShop.value = updatedShop
  bindDialogVisible.value = false
  ElMessage.success(`已绑定店铺：${bindForm.storeName}`)
}

function handleVacateShop() {
  if (!selectedShop.value) return
  ElMessageBox.confirm('确定要解除该铺位的入驻吗？', '提示', {
    type: 'warning'
  }).then(() => {
    const shopId = selectedShop.value!.id
    for (const building of complexData.value.buildings) {
      for (const floor of building.floors) {
        const idx = floor.shops.findIndex((s) => s.id === shopId)
        if (idx !== -1) {
          const updated = {
            ...floor.shops[idx],
            status: 'vacant' as const,
            storeId: null,
            storeName: null,
            storeCategory: null,
            rentAmount: 0
          }
          floor.shops[idx] = updated
          selectedShop.value = updated
          ElMessage.success('已解除入驻')
          return
        }
      }
    }
  }).catch(() => {})
}

function openHistoryDialog() {
  historyDialogVisible.value = true
}

function getStatusText(status: string) {
  const map = {
    vacant: '空铺',
    occupied: '已入驻',
    reserved: '预留',
    maintenance: '维护中'
  }
  return map[status] ?? status
}

function getStatusTagType(status: string) {
  const map = {
    vacant: 'info',
    occupied: 'success',
    reserved: 'warning',
    maintenance: 'danger'
  }
  return map[status] ?? 'info'
}

function getOrientationText(orientation: string) {
  const map = {
    east: '东',
    west: '西',
    south: '南',
    north: '北'
  }
  return map[orientation] ?? orientation
}

function getLayoutTypeText(type: string) {
  const map = {
    open: '开放式',
    closed: '封闭式',
    'semi-open': '半开放式'
  }
  return map[type] ?? type
}

selectedBuildingId.value = buildingOptions.value[0]?.id ?? ''
if (selectedBuildingId.value) {
  selectedFloorId.value = floorOptions.value[0]?.id ?? ''
}
</script>

<style scoped lang="scss">
.floor-unit-view {
  padding: 20px;
  background: #f5f7fa;
  min-height: 100%;
}

.view-header {
  margin-bottom: 20px;

  h2 {
    margin: 0 0 6px;
    font-size: 22px;
    font-weight: 600;
    color: #303133;
  }

  .subtitle {
    margin: 0;
    font-size: 14px;
    color: #909399;
  }
}

.filter-bar {
  display: flex;
  gap: 16px;
  align-items: flex-end;
  padding: 18px 20px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.04);
  margin-bottom: 16px;
  flex-wrap: wrap;

  .filter-item {
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-width: 180px;

    label {
      font-size: 13px;
      color: #606266;
      font-weight: 500;
    }

    .el-select {
      width: 100%;
    }
  }

  .filter-actions {
    margin-left: auto;
  }
}

.floor-tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
  flex-wrap: wrap;

  .floor-tab {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 20px;
    background: #fff;
    border: 2px solid #e4e7ed;
    border-radius: 10px;
    cursor: pointer;
    transition: all 0.25s ease;
    font-size: 14px;

    &:hover {
      border-color: #409eff;
      transform: translateY(-1px);
    }

    &.active {
      background: linear-gradient(135deg, #409eff 0%, #66b1ff 100%);
      border-color: #409eff;
      color: #fff;
      box-shadow: 0 4px 12px rgba(64, 158, 255, 0.35);

      .tab-count {
        background: rgba(255, 255, 255, 0.25);
        color: #fff;
      }
    }

    .tab-name {
      font-weight: 600;
    }

    .tab-count {
      padding: 2px 8px;
      background: #f0f2f5;
      border-radius: 10px;
      font-size: 12px;
      color: #909399;
    }
  }
}

.stats-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 16px;

  .stat-card {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 16px 18px;
    background: #fff;
    border-radius: 12px;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.04);
    transition: transform 0.2s ease, box-shadow 0.2s ease;

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);
    }

    .stat-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 44px;
      height: 44px;
      border-radius: 10px;
      color: #fff;
    }

    &.stat-total .stat-icon {
      background: linear-gradient(135deg, #667eea, #764ba2);
    }

    &.stat-occupied .stat-icon {
      background: linear-gradient(135deg, #11998e, #38ef7d);
    }

    &.stat-vacant .stat-icon {
      background: linear-gradient(135deg, #a8a8a8, #c4c4c4);
    }

    &.stat-rate .stat-icon {
      background: linear-gradient(135deg, #f093fb, #f5576c);
    }

    .stat-content {
      display: flex;
      flex-direction: column;
      gap: 2px;

      .stat-value {
        font-size: 22px;
        font-weight: 700;
        color: #303133;
        font-variant-numeric: tabular-nums;
      }

      .stat-label {
        font-size: 13px;
        color: #909399;
      }
    }
  }
}

.legend-bar {
  display: flex;
  gap: 28px;
  padding: 10px 20px;
  background: #fff;
  border-radius: 10px;
  margin-bottom: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.03);

  .legend-item {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
    color: #606266;
  }

  .legend-dot {
    width: 14px;
    height: 14px;
    border-radius: 3px;

    &.occupied {
      background: linear-gradient(135deg, #409eff, #66b1ff);
    }

    &.vacant {
      background: linear-gradient(135deg, #c0c4cc, #dcdfe6);
    }

    &.reserved {
      background: linear-gradient(135deg, #e6a23c, #f0c37a);
    }

    &.maintenance {
      background: linear-gradient(135deg, #f56c6c, #f89898);
    }
  }
}

.shop-grid-wrapper {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.04);
}

.shop-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 12px;
}

.shop-card {
  display: flex;
  background: #fff;
  border: 1px solid #e4e7ed;
  border-radius: 10px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;

  &:hover {
    border-color: #c0c4cc;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
    transform: translateY(-1px);
  }

  .card-color-bar {
    width: 4px;
    flex-shrink: 0;
  }

  &.status-occupied {
    .card-color-bar {
      background: linear-gradient(180deg, #409eff, #66b1ff);
    }
    &:hover {
      border-color: #409eff;
    }
  }

  &.status-vacant {
    .card-color-bar {
      background: linear-gradient(180deg, #909399, #c0c4cc);
    }
    &:hover {
      border-color: #909399;
    }
  }

  &.status-reserved {
    .card-color-bar {
      background: linear-gradient(180deg, #e6a23c, #f0c37a);
    }
    &:hover {
      border-color: #e6a23c;
    }
  }

  &.status-maintenance {
    .card-color-bar {
      background: linear-gradient(180deg, #f56c6c, #f89898);
    }
    &:hover {
      border-color: #f56c6c;
    }
  }

  .card-body {
    flex: 1;
    padding: 12px 14px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    min-width: 0;
  }

  .card-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;

    .shop-code {
      font-weight: 700;
      font-size: 13px;
      color: #303133;
      letter-spacing: 0.3px;
    }

    .status-tag {
      flex-shrink: 0;
    }
  }

  .card-area {
    display: flex;
    align-items: baseline;
    gap: 3px;

    .area-value {
      font-size: 20px;
      font-weight: 700;
      color: #303133;
      font-variant-numeric: tabular-nums;
    }

    .area-unit {
      font-size: 12px;
      color: #909399;
    }
  }

  .card-content {
    min-height: 40px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .store-name {
    font-size: 14px;
    font-weight: 600;
    color: #303133;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .store-category {
    font-size: 12px;
    color: #909399;
  }

  .store-rent {
    margin-top: auto;
    display: flex;
    align-items: baseline;
    gap: 1px;

    .rent-symbol {
      font-size: 12px;
      color: #e6a23c;
      font-weight: 500;
    }

    .rent-amount {
      font-size: 16px;
      font-weight: 700;
      color: #e6a23c;
      font-variant-numeric: tabular-nums;
    }

    .rent-unit {
      font-size: 11px;
      color: #909399;
    }
  }

  .bind-hint {
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 12px;
    color: #409eff;
    font-weight: 500;
    margin-top: auto;
  }

  .status-placeholder {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 12px;
    color: #606266;
    margin-top: auto;

    &.maintenance {
      color: #f56c6c;
    }
  }
}

.empty-state {
  padding: 80px 0;
}

.bind-shop-info {
  background: linear-gradient(135deg, #f0f4ff 0%, #f5f7fa 100%);
  border-radius: 10px;
  padding: 14px 16px;
  margin-bottom: 16px;
  display: flex;
  gap: 32px;

  .info-row {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .info-label {
    font-size: 12px;
    color: #909399;
  }

  .info-value {
    font-size: 15px;
    font-weight: 600;
    color: #303133;
  }
}

.bind-form {
  .unit-suffix {
    margin-left: 8px;
    color: #909399;
    font-size: 14px;
  }
}

.detail-header {
  margin-bottom: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid #ebeef5;

  .detail-title-row {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 10px;

    .detail-code {
      font-size: 18px;
      font-weight: 700;
      color: #303133;
    }
  }

  .detail-store {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 15px;
    color: #606266;
    font-weight: 500;
  }
}

.detail-desc {
  margin-bottom: 16px;

  .facilities-list {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;

    .facility-tag {
      margin-right: 0;
    }

    .no-facilities {
      color: #c0c4cc;
      font-size: 13px;
    }
  }
}

.detail-actions {
  display: flex;
  gap: 10px;
  justify-content: flex-end;
}

@media (max-width: 1200px) {
  .stats-row {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .filter-bar {
    flex-direction: column;
    align-items: stretch;

    .filter-item {
      min-width: 100%;
    }

    .filter-actions {
      margin-left: 0;
    }
  }

  .stats-row {
    grid-template-columns: repeat(2, 1fr);
  }

  .shop-grid {
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  }

  .legend-bar {
    flex-wrap: wrap;
    gap: 12px;
  }
}
</style>
