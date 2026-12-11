<template>
  <div class="building-unit-manage">
    <div class="page-header">
      <div class="page-header-left">
        <h2 class="page-title">商业体铺位管理</h2>
        <p class="page-desc">管理商业体内的楼栋、楼层及铺位信息，支持多级结构和店铺绑定操作</p>
      </div>
      <div class="page-header-right">
        <span class="header-label">选择商业体</span>
        <el-select
          v-model="selectedComplexId"
          placeholder="选择商业体"
          size="large"
          style="width: 260px"
        >
          <el-option
            v-for="c in complexStoreList"
            :key="c.id"
            :label="c.name"
            :value="c.id"
          >
            <div class="complex-option">
              <span class="complex-name">{{ c.name }}</span>
              <span class="complex-code">{{ c.code }}</span>
              <span class="complex-addr">{{ c.address }}</span>
            </div>
          </el-option>
        </el-select>
      </div>
    </div>

    <div class="page-body">
      <div class="sidebar">
        <div class="sidebar-header">
          <el-input
            v-model="treeSearch"
            placeholder="搜索节点"
            :prefix-icon="Search"
            clearable
            size="default"
          />
        </div>
        <div class="sidebar-stats">
          <div class="stat-item">
            <span class="stat-value">{{ stats.totalBuildings }}</span>
            <span class="stat-label">楼栋</span>
          </div>
          <div class="stat-item">
            <span class="stat-value">{{ stats.totalFloors }}</span>
            <span class="stat-label">楼层</span>
          </div>
          <div class="stat-item">
            <span class="stat-value">{{ stats.totalShops }}</span>
            <span class="stat-label">铺位</span>
          </div>
          <div class="stat-item highlight">
            <span class="stat-value">{{ stats.occupancyRate }}%</span>
            <span class="stat-label">出租率</span>
          </div>
        </div>
        <el-tree
          ref="treeRef"
          :data="treeData"
          node-key="id"
          :props="{ label: 'label', children: 'children' }"
          :expand-on-click-node="false"
          default-expand-all
          highlight-current
          :filter-node-method="filterNode"
          @node-click="handleNodeClick"
        >
          <template #default="{ node, data }">
            <span class="tree-node" :class="{ 'is-active': currentNode?.id === data.id }">
              <span class="tree-node-icon">
                <component :is="getIcon(data.level)" />
              </span>
              <span class="tree-node-label">{{ data.label }}</span>
              <span class="tree-node-badge">{{ data.count }}</span>
            </span>
          </template>
        </el-tree>
      </div>

      <div class="main-content">
        <div class="breadcrumb-bar">
          <el-breadcrumb separator="/">
            <el-breadcrumb-item
              v-for="(item, idx) in breadcrumbs"
              :key="idx"
              :class="{ 'is-clickable': idx < breadcrumbs.length - 1 }"
              @click="idx < breadcrumbs.length - 1 && navigateTo(idx)"
            >{{ item.label }}</el-breadcrumb-item>
          </el-breadcrumb>
          <div class="breadcrumb-actions">
            <el-button
              v-if="currentLevel === 'complex'"
              type="primary"
              :icon="Plus"
              size="small"
              @click="handleAddBuilding"
            >新增楼栋</el-button>
            <el-button
              v-else-if="currentLevel === 'building'"
              type="primary"
              :icon="Plus"
              size="small"
              @click="handleAddFloor"
            >新增楼层</el-button>
            <template v-else-if="currentLevel === 'floor'">
              <el-button
                type="primary"
                :icon="Plus"
                size="small"
                @click="handleAddUnit"
              >新增铺位</el-button>
              <el-button
                type="success"
                :icon="Upload"
                size="small"
                @click="handleImport"
              >批量导入</el-button>
            </template>
          </div>
        </div>

        <div class="filter-bar">
          <el-select
            v-model="filters.status"
            placeholder="状态"
            clearable
            size="default"
            style="width: 120px"
          >
            <el-option label="启用" value="启用" />
            <el-option label="禁用" value="禁用" />
          </el-select>
          <el-select
            v-if="currentLevel === 'floor'"
            v-model="filters.occupancyStatus"
            placeholder="入驻状态"
            clearable
            size="default"
            style="width: 140px"
          >
            <el-option label="空铺" value="vacant" />
            <el-option label="已入驻" value="occupied" />
            <el-option label="预留" value="reserved" />
            <el-option label="维修中" value="maintenance" />
          </el-select>
          <el-input
            v-model="filters.keyword"
            placeholder="编号/名称搜索"
            clearable
            :prefix-icon="Search"
            size="default"
            style="width: 200px"
          />
          <el-button type="primary" size="default" @click="handleSearch">查询</el-button>
          <el-button size="default" @click="handleResetFilter">重置</el-button>
        </div>

        <div class="table-wrapper">
          <el-table
            v-if="currentLevel === 'complex'"
            :data="buildingList"
            border
            stripe
            style="width: 100%"
          >
            <el-table-column prop="code" label="楼栋编号" width="120" align="center" />
            <el-table-column prop="name" label="楼栋名称" min-width="140" />
            <el-table-column prop="areaName" label="所属区域" width="140" />
            <el-table-column prop="totalFloors" label="楼层数" width="100" align="center" />
            <el-table-column prop="totalArea" label="总面积(㎡)" width="120" align="center" />
            <el-table-column label="状态" width="100" align="center">
              <template #default="{ row }">
                <el-tag :type="row.status === '启用' ? 'success' : 'info'" size="small">{{ row.status }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="280" fixed="right" align="center">
              <template #default="{ row, $index }">
                <el-button type="primary" link size="small" @click="selectBuilding(row)">进入</el-button>
                <el-button type="warning" link size="small" @click="handleEditBuilding(row)">编辑</el-button>
                <el-button :type="row.status === '启用' ? 'danger' : 'success'" link size="small" @click="handleToggleBuilding(row)">
                  {{ row.status === '启用' ? '禁用' : '启用' }}
                </el-button>
                <el-button type="danger" link size="small" @click="handleDeleteBuilding(row, $index)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>

          <el-table
            v-else-if="currentLevel === 'building'"
            :data="floorList"
            border
            stripe
            style="width: 100%"
          >
            <el-table-column prop="code" label="楼层编号" width="120" align="center" />
            <el-table-column prop="name" label="楼层名称" min-width="140" />
            <el-table-column prop="level" label="楼层" width="80" align="center">
              <template #default="{ row }">{{ row.level }}F</template>
            </el-table-column>
            <el-table-column prop="height" label="层高(m)" width="100" align="center" />
            <el-table-column prop="totalArea" label="总面积(㎡)" width="120" align="center" />
            <el-table-column label="铺位数" width="100" align="center">
              <template #default="{ row }">{{ row.shops?.length || 0 }}</template>
            </el-table-column>
            <el-table-column label="状态" width="100" align="center">
              <template #default="{ row }">
                <el-tag :type="row.status === '启用' ? 'success' : 'info'" size="small">{{ row.status }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="280" fixed="right" align="center">
              <template #default="{ row, $index }">
                <el-button type="primary" link size="small" @click="selectFloor(row)">进入</el-button>
                <el-button type="warning" link size="small" @click="handleEditFloor(row)">编辑</el-button>
                <el-button :type="row.status === '启用' ? 'danger' : 'success'" link size="small" @click="handleToggleFloor(row)">
                  {{ row.status === '启用' ? '禁用' : '启用' }}
                </el-button>
                <el-button type="danger" link size="small" @click="handleDeleteFloor(row, $index)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>

          <el-table
            v-else-if="currentLevel === 'floor'"
            :data="unitList"
            border
            stripe
            style="width: 100%"
          >
            <el-table-column prop="code" label="铺位编号" width="140" align="center" />
            <el-table-column prop="name" label="铺位名称" min-width="160" />
            <el-table-column prop="area" label="面积(㎡)" width="100" align="center" />
            <el-table-column label="所属商户" min-width="140">
              <template #default="{ row }">
                <span v-if="row.merchantName" class="merchant-name">{{ row.merchantName }}</span>
                <span v-else class="text-muted">-</span>
              </template>
            </el-table-column>
            <el-table-column label="入驻店铺" min-width="140">
              <template #default="{ row }">
                <span v-if="row.storeName" class="store-name">{{ row.storeName }}</span>
                <span v-else class="text-muted">-</span>
              </template>
            </el-table-column>
            <el-table-column prop="storeCategory" label="业态分类" width="120" align="center">
              <template #default="{ row }">{{ row.storeCategory || '-' }}</template>
            </el-table-column>
            <el-table-column label="租赁状态" width="100" align="center">
              <template #default="{ row }">
                <el-tag
                  :type="statusTagType(row.status)"
                  size="small"
                >{{ statusLabel(row.status) }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="rentAmount" label="租金(元/月)" width="120" align="center">
              <template #default="{ row }">
                <span v-if="row.rentAmount">¥{{ row.rentAmount.toLocaleString() }}</span>
                <span v-else class="text-muted">-</span>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="360" fixed="right" align="center">
              <template #default="{ row, $index }">
                <el-button type="primary" link size="small" @click="handleViewUnit(row)">详情</el-button>
                <el-button type="warning" link size="small" @click="handleEditUnit(row)">编辑</el-button>
                <el-button
                  :type="row.status === 'occupied' ? 'warning' : 'success'"
                  link
                  size="small"
                  @click="handleBindStore(row)"
                >{{ row.status === 'occupied' ? '解绑' : '绑定' }}</el-button>
                <el-button type="info" link size="small" @click="handleViewHistory(row)">历史</el-button>
                <el-button type="danger" link size="small" @click="handleDeleteUnit(row, $index)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>

          <div v-else class="unit-detail-container">
            <div class="detail-section">
              <div class="detail-header">
                <h3>{{ currentUnit?.name }}</h3>
                <el-tag :type="statusTagType(currentUnit?.status)" size="large">
                  {{ statusLabel(currentUnit?.status) }}
                </el-tag>
              </div>
              <el-descriptions :column="3" border>
                <el-descriptions-item label="铺位编号">{{ currentUnit?.code }}</el-descriptions-item>
                <el-descriptions-item label="使用面积">{{ currentUnit?.area }} ㎡</el-descriptions-item>
                <el-descriptions-item label="月租金">
                  <span v-if="currentUnit?.rentAmount">¥{{ currentUnit?.rentAmount?.toLocaleString() }}</span>
                  <span v-else>-</span>
                </el-descriptions-item>
                <el-descriptions-item label="是否已入驻">
                  <el-tag :type="currentUnit?.status === 'occupied' ? 'success' : 'info'" size="small">
                    {{ currentUnit?.status === 'occupied' ? '已入驻' : '空置' }}
                  </el-tag>
                </el-descriptions-item>
                <el-descriptions-item label="店铺名称">
                  {{ currentUnit?.storeName || '-' }}
                </el-descriptions-item>
                <el-descriptions-item label="业态分类">
                  {{ currentUnit?.storeCategory || '-' }}
                </el-descriptions-item>
                <el-descriptions-item label="门面宽度">{{ currentUnit?.doorWidth }} m</el-descriptions-item>
                <el-descriptions-item label="橱窗面积">{{ currentUnit?.windowArea }} ㎡</el-descriptions-item>
                <el-descriptions-item label="朝向">{{ orientationLabel(currentUnit?.orientation) }}</el-descriptions-item>
                <el-descriptions-item label="格局">
                  <el-tag size="small">{{ layoutLabel(currentUnit?.layoutType) }}</el-tag>
                </el-descriptions-item>
                <el-descriptions-item label="层高" :span="2">{{ currentFloor?.height }} m</el-descriptions-item>
                <el-descriptions-item label="配套设施">
                  <el-tag v-for="f in currentUnit?.facilities" :key="f" size="small" class="mr-1">{{ f }}</el-tag>
                  <span v-if="!currentUnit?.facilities?.length">-</span>
                </el-descriptions-item>
              </el-descriptions>
            </div>
            <div class="detail-actions">
              <el-button type="primary" :icon="Edit" @click="handleEditUnit(currentUnit!)">编辑铺位</el-button>
              <el-button
                :type="currentUnit?.status === 'occupied' ? 'warning' : 'success'"
                :icon="Link"
                @click="handleBindStore(currentUnit!)"
              >{{ currentUnit?.status === 'occupied' ? '解绑店铺' : '绑定店铺' }}</el-button>
              <el-button type="info" :icon="Clock" @click="handleViewHistory(currentUnit!)">查看入驻历史</el-button>
              <el-button type="danger" :icon="Delete" @click="handleDeleteUnit(currentUnit!, -1)">删除铺位</el-button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <BuildingForm
      v-model="buildingFormVisible"
      :data="editingBuilding"
      @submit="onBuildingSubmit"
    />

    <FloorForm
      v-model="floorFormVisible"
      :data="editingFloor"
      @submit="onFloorSubmit"
    />

    <UnitForm
      v-model="unitFormVisible"
      :data="editingUnit"
      @submit="onUnitSubmit"
    />

    <UnitBindDialog
      v-model="bindDialogVisible"
      :unit="currentBindUnit"
      @submit="onBindSubmit"
    />

    <OccupancyHistory
      v-model="historyDialogVisible"
      :unit="currentHistoryUnit"
    />

    <el-dialog
      v-model="importDialogVisible"
      title="批量导入铺位"
      width="480px"
      :close-on-click-modal="false"
    >
      <el-upload
        drag
        action="#"
        :auto-upload="false"
        :on-change="handleFileChange"
        :on-exceed="handleExceed"
        :file-list="importFileList"
        accept=".xlsx,.xls,.csv"
      >
        <el-icon class="el-icon--upload"><upload-filled /></el-icon>
        <div class="el-upload__text">将文件拖到此处，或<em>点击上传</em></div>
        <template #tip>
          <div class="el-upload__tip">支持 xlsx/xls/csv 格式，请先下载模板填写</div>
        </template>
      </el-upload>
      <template #footer>
        <el-button @click="importDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmImport">确认导入</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, watch } from 'vue'
import {
  Search,
  Plus,
  Upload,
  Edit,
  Delete,
  Link,
  Clock,
  OfficeBuilding,
  Grid,
  Location,
  Key,
  UploadFilled,
} from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  commercialComplexList,
  initialCommercialComplex,
  getStats,
  type CommercialComplex,
  type Building,
  type Floor,
  type ShopUnit,
  type Stats,
} from '@/views/store/data/buildingUnitData'
import BuildingForm from './components/BuildingForm.vue'
import FloorForm from './components/FloorForm.vue'
import UnitForm from './components/UnitForm.vue'
import UnitBindDialog from './components/UnitBindDialog.vue'
import OccupancyHistory from './components/OccupancyHistory.vue'
import type { TreeNode, Level } from './components/treeTypes'

interface BreadcrumbItem {
  label: string
  level: Level
  id?: string
}

const complexStoreList = ref<CommercialComplex[]>(
  JSON.parse(JSON.stringify(commercialComplexList))
)

const selectedComplexId = ref<string>(complexStoreList.value[0].id)

const complexData = ref<CommercialComplex>(
  JSON.parse(JSON.stringify(complexStoreList.value[0]))
)

watch(selectedComplexId, (newId) => {
  const found = complexStoreList.value.find(c => c.id === newId)
  if (found) {
    complexData.value = JSON.parse(JSON.stringify(found))
    currentLevel.value = 'complex'
    currentNode.value = null
    currentBuildingId.value = null
    currentFloorId.value = null
    currentUnitId.value = null
    treeSearch.value = ''
    appliedFilters.status = ''
    appliedFilters.occupancyStatus = ''
    appliedFilters.keyword = ''
    filters.status = ''
    filters.occupancyStatus = ''
    filters.keyword = ''
  }
})

watch(complexData, (val) => {
  const idx = complexStoreList.value.findIndex(c => c.id === val.id)
  if (idx !== -1) {
    complexStoreList.value[idx] = JSON.parse(JSON.stringify(val))
  }
}, { deep: true })

const treeRef = ref()
const treeSearch = ref('')

const stats = computed<Stats>(() => getStats(complexData.value))

const currentLevel = ref<Level>('complex')
const currentNode = ref<TreeNode | null>(null)
const currentBuildingId = ref<string | null>(null)
const currentFloorId = ref<string | null>(null)
const currentUnitId = ref<string | null>(null)

const breadcrumbs = computed<BreadcrumbItem[]>(() => {
  const items: BreadcrumbItem[] = [{ label: complexData.value.name, level: 'complex', id: complexData.value.id }]
  if (currentLevel.value === 'building' && currentBuildingId.value) {
    const b = complexData.value.buildings.find(b => b.id === currentBuildingId.value)
    if (b) items.push({ label: b.name, level: 'building', id: b.id })
  }
  if (currentLevel.value === 'floor' && currentBuildingId.value && currentFloorId.value) {
    const b = complexData.value.buildings.find(b => b.id === currentBuildingId.value)
    const f = b?.floors.find(f => f.id === currentFloorId.value)
    if (b) items.push({ label: b.name, level: 'building', id: b.id })
    if (f) items.push({ label: f.name, level: 'floor', id: f.id })
  }
  if (currentLevel.value === 'unit' && currentBuildingId.value && currentFloorId.value && currentUnitId.value) {
    const b = complexData.value.buildings.find(b => b.id === currentBuildingId.value)
    const f = b?.floors.find(f => f.id === currentFloorId.value)
    const u = f?.shops.find(u => u.id === currentUnitId.value)
    if (b) items.push({ label: b.name, level: 'building', id: b.id })
    if (f) items.push({ label: f.name, level: 'floor', id: f.id })
    if (u) items.push({ label: u.name, level: 'unit', id: u.id })
  }
  return items
})

const filters = reactive({
  status: '',
  occupancyStatus: '',
  keyword: '',
})

const appliedFilters = reactive({
  status: '',
  occupancyStatus: '',
  keyword: '',
})

const treeData = computed<TreeNode[]>(() => {
  const complex = complexData.value
  const totalShops = complex.buildings.reduce((sum, b) =>
    sum + b.floors.reduce((s, f) => s + f.shops.length, 0), 0)
  const buildings: TreeNode[] = complex.buildings.map(b => ({
    id: b.id,
    label: b.name,
    level: 'building',
    count: b.floors.length,
    children: b.floors.map(f => ({
      id: f.id,
      label: f.name,
      level: 'floor',
      count: f.shops.length,
    })),
  }))
  return [{
    id: complex.id,
    label: complex.name,
    level: 'complex',
    count: totalShops,
    children: buildings,
  }]
})

watch(treeSearch, (val) => {
  treeRef.value?.filter(val)
})

function filterNode(value: string, data: TreeNode) {
  if (!value) return true
  return data.label.includes(value)
}

function getIcon(level: Level) {
  switch (level) {
    case 'complex': return OfficeBuilding
    case 'building': return Grid
    case 'floor': return Location
    case 'unit': return Key
    default: return OfficeBuilding
  }
}

function handleNodeClick(data: TreeNode) {
  currentNode.value = data
  currentLevel.value = data.level
  switch (data.level) {
    case 'complex':
      currentBuildingId.value = null
      currentFloorId.value = null
      currentUnitId.value = null
      break
    case 'building':
      currentBuildingId.value = data.id
      currentFloorId.value = null
      currentUnitId.value = null
      break
    case 'floor': {
      let foundBuildingId: string | null = null
      for (const b of complexData.value.buildings) {
        if (b.floors.some(f => f.id === data.id)) {
          foundBuildingId = b.id
          break
        }
      }
      currentBuildingId.value = foundBuildingId
      currentFloorId.value = data.id
      currentUnitId.value = null
      break
    }
  }
  applyFilters()
}

function navigateTo(index: number) {
  const target = breadcrumbs.value[index]
  switch (target.level) {
    case 'complex':
      currentLevel.value = 'complex'
      currentBuildingId.value = null
      currentFloorId.value = null
      currentUnitId.value = null
      break
    case 'building':
      currentLevel.value = 'building'
      currentBuildingId.value = target.id || null
      currentFloorId.value = null
      currentUnitId.value = null
      break
    case 'floor':
      currentLevel.value = 'floor'
      currentFloorId.value = target.id || null
      currentUnitId.value = null
      break
  }
  currentNode.value = null
  applyFilters()
}

const currentBuilding = computed(() =>
  complexData.value.buildings.find(b => b.id === currentBuildingId.value)
)
const currentFloor = computed(() =>
  currentBuilding.value?.floors.find(f => f.id === currentFloorId.value)
)
const currentUnit = computed(() =>
  currentFloor.value?.shops.find(u => u.id === currentUnitId.value)
)

const buildingList = computed(() => {
  let list = complexData.value.buildings.map((b, idx) => ({
    ...b,
    status: (b as any).status || '启用',
    sort: idx,
  }))
  if (appliedFilters.keyword) {
    const kw = appliedFilters.keyword.toLowerCase()
    list = list.filter(b =>
      b.code.toLowerCase().includes(kw) || b.name.toLowerCase().includes(kw)
    )
  }
  return list
})

const floorList = computed(() => {
  if (!currentBuilding.value) return []
  let list = currentBuilding.value.floors.map((f, idx) => ({
    ...f,
    status: (f as any).status || '启用',
    sort: idx,
  }))
  if (appliedFilters.keyword) {
    const kw = appliedFilters.keyword.toLowerCase()
    list = list.filter(f =>
      f.code.toLowerCase().includes(kw) || f.name.toLowerCase().includes(kw)
    )
  }
  return list
})

const unitList = computed(() => {
  if (!currentFloor.value) return []
  let list = currentFloor.value.shops.map((u, idx) => ({
    ...u,
    sort: idx,
  }))
  if (appliedFilters.occupancyStatus) {
    list = list.filter(u => u.status === appliedFilters.occupancyStatus)
  }
  if (appliedFilters.keyword) {
    const kw = appliedFilters.keyword.toLowerCase()
    list = list.filter(u =>
      u.code.toLowerCase().includes(kw) || u.name.toLowerCase().includes(kw)
    )
  }
  return list
})

function statusTagType(status: string) {
  switch (status) {
    case 'occupied': return 'success'
    case 'vacant': return 'info'
    case 'reserved': return 'warning'
    case 'maintenance': return 'danger'
    default: return 'info'
  }
}

function statusLabel(status: string) {
  switch (status) {
    case 'occupied': return '已入驻'
    case 'vacant': return '空铺'
    case 'reserved': return '预留'
    case 'maintenance': return '维修中'
    default: return status
  }
}

function orientationLabel(orientation?: string) {
  const map = { east: '东', west: '西', south: '南', north: '北' }
  return map[orientation || ''] || '-'
}

function layoutLabel(layoutType?: string) {
  const map = { open: '开放式', closed: '封闭式', 'semi-open': '半开放式' }
  return map[layoutType || ''] || '-'
}

function handleSearch() {
  appliedFilters.status = filters.status
  appliedFilters.occupancyStatus = filters.occupancyStatus
  appliedFilters.keyword = filters.keyword
}

function handleResetFilter() {
  filters.status = ''
  filters.occupancyStatus = ''
  filters.keyword = ''
  appliedFilters.status = ''
  appliedFilters.occupancyStatus = ''
  appliedFilters.keyword = ''
}

function applyFilters() {
  handleResetFilter()
}

function selectBuilding(row: Building) {
  currentLevel.value = 'building'
  currentBuildingId.value = row.id
  currentFloorId.value = null
  currentUnitId.value = null
  currentNode.value = {
    id: row.id,
    label: row.name,
    level: 'building',
    count: row.floors.length,
  }
  handleResetFilter()
}

function selectFloor(row: Floor) {
  currentLevel.value = 'floor'
  currentFloorId.value = row.id
  currentUnitId.value = null
  currentNode.value = {
    id: row.id,
    label: row.name,
    level: 'floor',
    count: row.shops.length,
  }
  handleResetFilter()
}

function handleViewUnit(row: ShopUnit) {
  currentLevel.value = 'unit'
  currentUnitId.value = row.id
  currentNode.value = {
    id: row.id,
    label: row.name,
    level: 'unit',
    count: 0,
  }
  handleResetFilter()
}

// --- Building Form ---
const buildingFormVisible = ref(false)
const editingBuilding = ref<any>(null)

function handleAddBuilding() {
  editingBuilding.value = null
  buildingFormVisible.value = true
}

function handleEditBuilding(row: Building) {
  editingBuilding.value = {
    id: row.id,
    name: row.name,
    code: row.code,
    sort: (row as any).sort || 0,
    status: (row as any).status || '启用',
    remark: (row as any).remark || '',
  }
  buildingFormVisible.value = true
}

function onBuildingSubmit(data: any) {
  if (data.id) {
    const idx = complexData.value.buildings.findIndex(b => b.id === data.id)
    if (idx >= 0) {
      complexData.value.buildings[idx] = {
        ...complexData.value.buildings[idx],
        name: data.name,
        code: data.code,
        areaId: data.areaId || '',
        areaName: data.areaName || '',
      } as Building
      ElMessage.success('编辑成功')
    }
  } else {
    const newId = `hwsc-b-${Date.now()}`
    complexData.value.buildings.push({
      id: newId,
      name: data.name,
      code: data.code,
      areaId: data.areaId || '',
      areaName: data.areaName || '',
      totalFloors: 0,
      totalArea: 0,
      floors: [],
    })
    ElMessage.success('新增成功')
  }
  buildingFormVisible.value = false
}

function handleToggleBuilding(row: any) {
  const action = row.status === '启用' ? '禁用' : '启用'
  ElMessageBox.confirm(`确认${action}楼栋【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      row.status = action
      ElMessage.success(`${action}成功`)
    })
    .catch(() => {})
}

function handleDeleteBuilding(row: Building, index: number) {
  if (row.floors && row.floors.length > 0) {
    ElMessage.warning('该楼栋下存在楼层，请先删除楼层')
    return
  }
  ElMessageBox.confirm(`确认删除楼栋【${row.name}】吗？`, '提示', { type: 'warning' })
    .then(() => {
      complexData.value.buildings.splice(index, 1)
      ElMessage.success('删除成功')
    })
    .catch(() => {})
}

// --- Floor Form ---
const floorFormVisible = ref(false)
const editingFloor = ref<any>(null)

function handleAddFloor() {
  if (!currentBuildingId.value) return
  editingFloor.value = null
  floorFormVisible.value = true
}

function handleEditFloor(row: Floor) {
  editingFloor.value = {
    id: row.id,
    name: row.name,
    code: row.name,
    sort: (row as any).sort || 0,
    status: (row as any).status || '启用',
    remark: (row as any).remark || '',
  }
  floorFormVisible.value = true
}

function onFloorSubmit(data: any) {
  if (!currentBuilding.value) return
  if (data.id) {
    const idx = currentBuilding.value.floors.findIndex(f => f.id === data.id)
    if (idx >= 0) {
      currentBuilding.value.floors[idx] = {
        ...currentBuilding.value.floors[idx],
        name: data.name,
      } as Floor
      ElMessage.success('编辑成功')
    }
  } else {
    const newId = `${currentBuilding.value.id}-f-${Date.now()}`
    currentBuilding.value.floors.push({
      id: newId,
      name: data.name,
      level: currentBuilding.value.floors.length + 1,
      height: 5.0,
      totalArea: 0,
      shops: [],
    })
    ElMessage.success('新增成功')
  }
  floorFormVisible.value = false
}

function handleToggleFloor(row: any) {
  const action = row.status === '启用' ? '禁用' : '启用'
  ElMessageBox.confirm(`确认${action}楼层【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      row.status = action
      ElMessage.success(`${action}成功`)
    })
    .catch(() => {})
}

function handleDeleteFloor(row: Floor, index: number) {
  if (row.shops && row.shops.length > 0) {
    ElMessage.warning('该楼层下存在铺位，请先删除铺位')
    return
  }
  ElMessageBox.confirm(`确认删除楼层【${row.name}】吗？`, '提示', { type: 'warning' })
    .then(() => {
      currentBuilding.value?.floors.splice(index, 1)
      ElMessage.success('删除成功')
    })
    .catch(() => {})
}

// --- Unit Form ---
const unitFormVisible = ref(false)
const editingUnit = ref<any>(null)

function handleAddUnit() {
  if (!currentFloorId.value) return
  editingUnit.value = null
  unitFormVisible.value = true
}

function handleEditUnit(row: ShopUnit) {
  editingUnit.value = {
    id: row.id,
    code: row.code,
    area: row.area,
    sort: (row as any).sort || 0,
    status: '启用',
    remark: '',
  }
  unitFormVisible.value = true
}

function onUnitSubmit(data: any) {
  if (!currentFloor.value) return
  if (data.id) {
    const idx = currentFloor.value.shops.findIndex(u => u.id === data.id)
    if (idx >= 0) {
      currentFloor.value.shops[idx] = {
        ...currentFloor.value.shops[idx],
        code: data.code,
        area: data.area,
      }
      ElMessage.success('编辑成功')
    }
  } else {
    const newId = `${currentFloor.value.id}-s-${Date.now()}`
    const newCode = `${currentFloor.value?.shops[0]?.code.split('-')[0] || ''}-NEW-${String(currentFloor.value.shops.length + 1).padStart(2, '0')}`
    currentFloor.value.shops.push({
      id: newId,
      name: `新增铺位 ${currentFloor.value.shops.length + 1}`,
      code: data.code || newCode,
      area: data.area || 50,
      status: 'vacant',
      storeId: null,
      storeName: null,
      storeCategory: null,
      rentAmount: 0,
      layoutType: 'open',
      doorWidth: 3,
      windowArea: 10,
      orientation: 'south',
      facilities: [],
      occupancyHistory: [],
    })
    ElMessage.success('新增成功')
  }
  unitFormVisible.value = false
}

function handleDeleteUnit(row: ShopUnit, index: number) {
  if (row.status === 'occupied') {
    ElMessage.warning('该铺位已绑定店铺，请先解绑店铺')
    return
  }
  ElMessageBox.confirm(`确认删除铺位【${row.name}】吗？`, '提示', { type: 'warning' })
    .then(() => {
      if (index >= 0 && currentFloor.value) {
        currentFloor.value.shops.splice(index, 1)
      }
      if (currentLevel.value === 'unit') {
        currentLevel.value = 'floor'
        currentUnitId.value = null
        currentNode.value = null
      }
      ElMessage.success('删除成功')
    })
    .catch(() => {})
}

// --- Bind Dialog ---
const bindDialogVisible = ref(false)
const currentBindUnit = ref<ShopUnit | null>(null)

function handleBindStore(row: ShopUnit) {
  currentBindUnit.value = row
  bindDialogVisible.value = true
}

function onBindSubmit(data: { storeId: string | null; storeName: string | null; storeCategory: string | null; rentAmount: number }) {
  if (!currentBindUnit.value || !currentFloor.value) return
  const idx = currentFloor.value.shops.findIndex(u => u.id === currentBindUnit.value!.id)
  if (idx < 0) return
  const unit = currentFloor.value.shops[idx]
  if (data.storeId) {
    unit.status = 'occupied'
    unit.storeId = data.storeId
    unit.storeName = data.storeName
    unit.storeCategory = data.storeCategory
    unit.rentAmount = data.rentAmount
    if (!unit.occupancyHistory) unit.occupancyHistory = []
    unit.occupancyHistory.push({
      id: `oh-${unit.id}-${Date.now()}`,
      storeName: data.storeName || '',
      storeCategory: data.storeCategory || '',
      startDate: new Date().toISOString().slice(0, 10),
      endDate: null,
      status: 'current',
      rentAmount: data.rentAmount,
    })
  } else {
    unit.status = 'vacant'
    unit.storeId = null
    unit.storeName = null
    unit.storeCategory = null
    unit.rentAmount = 0
    if (unit.occupancyHistory && unit.occupancyHistory.length > 0) {
      const current = unit.occupancyHistory.find(h => h.status === 'current')
      if (current) {
        current.status = 'expired'
        current.endDate = new Date().toISOString().slice(0, 10)
      }
    }
  }
  ElMessage.success(data.storeId ? '绑定成功' : '解绑成功')
  bindDialogVisible.value = false
}

// --- Occupancy History ---
const historyDialogVisible = ref(false)
const currentHistoryUnit = ref<ShopUnit | null>(null)

function handleViewHistory(row: ShopUnit) {
  currentHistoryUnit.value = row
  historyDialogVisible.value = true
}

// --- Import ---
const importDialogVisible = ref(false)
const importFileList = ref<any[]>([])

function handleImport() {
  importFileList.value = []
  importDialogVisible.value = true
}

function handleFileChange(file: any) {
  importFileList.value = [file]
}

function handleExceed() {
  ElMessage.warning('只能上传一个文件')
}

function confirmImport() {
  if (importFileList.value.length === 0) {
    ElMessage.warning('请先选择文件')
    return
  }
  ElMessage.success('导入成功（模拟）')
  importDialogVisible.value = false
}
</script>

<style scoped lang="scss">
.building-unit-manage {
  min-height: 100%;
  background: #f8fafc;
  padding: 0;
}

.page-header {
  padding: 0 0 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;

  .page-header-left {
    flex: 1;
  }

  .page-title {
    font-size: 20px;
    font-weight: 600;
    color: #1e293b;
    margin: 0 0 6px;
  }

  .page-desc {
    font-size: 13px;
    color: #94a3b8;
    margin: 0;
  }

  .page-header-right {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    gap: 12px;

    .header-label {
      font-size: 13px;
      color: #64748b;
      font-weight: 500;
    }
  }
}

.complex-option {
  display: flex;
  align-items: center;
  gap: 8px;

  .complex-name {
    font-weight: 600;
  }

  .complex-code {
    color: #64748b;
    font-size: 12px;
    background: #f1f5f9;
    padding: 1px 6px;
    border-radius: 3px;
  }

  .complex-addr {
    color: #94a3b8;
    font-size: 12px;
    margin-left: auto;
  }
}

.page-body {
  display: flex;
  gap: 16px;
  align-items: stretch;
}

.sidebar {
  width: 300px;
  flex-shrink: 0;
  background: #fff;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  display: flex;
  flex-direction: column;
  overflow: hidden;

  .sidebar-header {
    padding: 16px;
    border-bottom: 1px solid #f1f5f9;
  }

  .sidebar-stats {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 8px;
    padding: 12px 16px;
    border-bottom: 1px solid #f1f5f9;

    .stat-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 6px 4px;
      background: #f8fafc;
      border-radius: 8px;

      &.highlight .stat-value {
        color: #6366f1;
      }

      .stat-value {
        font-size: 16px;
        font-weight: 600;
        color: #1e293b;
        line-height: 1.2;
      }

      .stat-label {
        font-size: 11px;
        color: #94a3b8;
        margin-top: 2px;
      }
    }
  }

  :deep(.el-tree) {
    flex: 1;
    overflow-y: auto;
    background: transparent;
    border: none;
    padding: 4px 0;

    .el-tree-node__content {
      height: 34px;
      border-radius: 6px;
      padding-left: 4px !important;
      margin: 1px 4px;
      transition: background 0.15s ease;

      &:hover {
        background: #f1f5f9;
      }
    }

    .el-tree-node.is-current > .el-tree-node__content {
      background: #eef2ff;
    }

    .el-tree-node:focus > .el-tree-node__content {
      background: transparent;
    }

    .el-tree-node__expand-icon {
      font-size: 10px;
      color: #94a3b8;
      padding: 4px;
      margin-right: 2px;

      &:hover {
        color: #475569;
      }
    }

    .el-tree-node__children {
      padding-left: 0 !important;
    }
  }
}

.tree-node {
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 1;
  font-size: 13px;

  &.is-active {
    .tree-node-label {
      color: #4f46e5;
      font-weight: 600;
    }
    .tree-node-badge {
      background: #6366f1;
      color: #fff;
    }
    .tree-node-icon svg {
      color: #6366f1;
    }
  }
}

.tree-node-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 16px;

  svg {
    font-size: 14px;
    color: #64748b;
  }
}

.tree-node-label {
  flex: 1;
  color: #334155;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.tree-node-badge {
  font-size: 11px;
  font-weight: 500;
  color: #64748b;
  background: #f1f5f9;
  border-radius: 10px;
  padding: 1px 8px;
  flex-shrink: 0;
}

.main-content {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.breadcrumb-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #fff;
  border-radius: 12px;
  padding: 14px 20px;
  border: 1px solid #e2e8f0;

  .is-clickable {
    cursor: pointer;
    color: #6366f1;

    &:hover {
      text-decoration: underline;
    }
  }

  .breadcrumb-actions {
    display: flex;
    gap: 8px;
  }
}

.filter-bar {
  display: flex;
  gap: 10px;
  align-items: center;
  background: #fff;
  border-radius: 12px;
  padding: 12px 20px;
  border: 1px solid #e2e8f0;
}

.table-wrapper {
  background: #fff;
  border-radius: 12px;
  padding: 16px 20px;
  border: 1px solid #e2e8f0;
  min-height: 400px;
  flex: 1;

  .store-name {
    color: #1e293b;
    font-weight: 500;
  }

  .text-muted {
    color: #94a3b8;
  }
}

.unit-detail-container {
  display: flex;
  flex-direction: column;
  gap: 20px;

  .detail-section {
    .detail-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 16px;

      h3 {
        font-size: 18px;
        font-weight: 600;
        color: #1e293b;
        margin: 0;
      }
    }
  }

  .detail-actions {
    display: flex;
    gap: 10px;
    padding-top: 16px;
    border-top: 1px solid #f1f5f9;
  }
}

.text-muted {
  color: #94a3b8;
}

.mr-1 {
  margin-right: 4px;
}

:deep(.el-table) {
  --el-table-border-color: #f1f5f9;
  --el-table-header-bg-color: #f8fafc;
  --el-table-header-text-color: #475569;
  border-radius: 8px;
  overflow: hidden;

  th.el-table__cell {
    background-color: #f8fafc !important;
    font-weight: 600;
  }

  td.el-table__cell {
    padding: 12px 0;
  }
}

:deep(.el-tag) {
  font-weight: 500;
}

:deep(.el-breadcrumb__inner) {
  font-weight: 500;
}
</style>