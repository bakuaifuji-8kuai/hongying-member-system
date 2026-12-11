<template>
  <div class="page-container">
    <div class="page-header">
      <div>
        <h2 class="page-title">门店导览</h2>
        <p class="page-subtitle">浏览各商业体门店信息，支持按楼层、业态筛选</p>
      </div>
      <el-button class="guide-config-btn" :icon="Setting" @click="openGuideConfig">⚙️ 导览配置（排序 / 显示隐藏）</el-button>
    </div>

    <!-- 商业体切换 -->
    <div class="commercial-tabs">
      <div
        v-for="c in commercialList"
        :key="c.id"
        class="commercial-tab"
        :class="{ active: currentCommercial === c.id }"
        @click="currentCommercial = c.id"
      >
        <el-icon :size="20"><OfficeBuilding /></el-icon>
        <span>{{ c.name }}</span>
        <span class="tab-store-count">{{ getStoreCount(c.id) }}家门店</span>
      </div>
    </div>

    <!-- 搜索和筛选 -->
    <div class="filter-bar">
      <el-input
        v-model="searchKeyword"
        placeholder="搜索门店名称"
        clearable
        style="width: 240px"
        :prefix-icon="Search"
      />
      <el-select v-model="filterFloor" placeholder="全部楼层" clearable style="width: 140px">
        <el-option label="全部楼层" value="" />
        <el-option v-for="f in floorOptions" :key="f" :label="f" :value="f" />
      </el-select>
      <el-select v-model="filterCategory" placeholder="全部业态" clearable style="width: 160px">
        <el-option label="全部业态" value="" />
        <el-option v-for="c in categoryOptions" :key="c" :label="c" :value="c" />
      </el-select>
      <el-tag :type="viewMode === 'floor' ? 'primary' : 'info'" effect="plain" class="mode-tag" @click="viewMode = 'floor'">按楼层</el-tag>
      <el-tag :type="viewMode === 'category' ? 'primary' : 'info'" effect="plain" class="mode-tag" @click="viewMode = 'category'">按业态</el-tag>
    </div>

    <!-- 视图：按楼层 -->
    <div v-if="viewMode === 'floor'" class="floor-view">
      <div v-for="floor in groupedByFloor" :key="floor.name" class="floor-group">
        <div class="floor-header">
          <span class="floor-title">{{ floor.name }}</span>
          <span class="floor-count">{{ floor.stores.length }} 家门店</span>
        </div>
        <div class="store-grid">
          <div v-for="store in floor.stores" :key="store.id" class="store-card" @click="handleOpenDetail(store)">
            <div class="store-cover" :style="{ background: getCategoryGradient(store.category) }">
              <el-icon :size="32" color="#fff"><component :is="getCategoryIcon(store.category)" /></el-icon>
            </div>
            <div class="store-info">
              <div class="store-name">{{ store.name }}</div>
              <div class="store-meta">
                <el-tag size="small" type="info">{{ store.category }}</el-tag>
                <span class="store-position">{{ store.position }}</span>
              </div>
              <div class="store-hours">
                <el-icon><Clock /></el-icon>
                {{ store.hours }}
              </div>
              <div class="store-rating">
                <el-rate :model-value="store.rating" disabled size="small" />
              </div>
            </div>
            <el-tag v-if="store.isNew" type="success" size="small" effect="dark" class="store-badge">新店</el-tag>
            <el-tag v-if="store.isHot" type="danger" size="small" effect="dark" class="store-badge">热门</el-tag>
          </div>
        </div>
      </div>
    </div>

    <!-- 视图：按业态 -->
    <div v-else class="category-view">
      <div v-for="cat in groupedByCategory" :key="cat.name" class="category-group">
        <div class="category-header" :style="{ borderLeftColor: getCategoryColor(cat.name) }">
          <span class="category-icon" :style="{ background: getCategoryColor(cat.name) }">
            <el-icon :size="18" color="#fff"><component :is="getCategoryIcon(cat.name)" /></el-icon>
          </span>
          <span class="category-title">{{ cat.name }}</span>
          <span class="category-count">{{ cat.stores.length }} 家</span>
        </div>
        <div class="store-grid">
          <div v-for="store in cat.stores" :key="store.id" class="store-card" @click="handleOpenDetail(store)">
            <div class="store-cover" :style="{ background: getCategoryGradient(store.category) }">
              <el-icon :size="32" color="#fff"><component :is="getCategoryIcon(store.category)" /></el-icon>
            </div>
            <div class="store-info">
              <div class="store-name">{{ store.name }}</div>
              <div class="store-meta">
                <span class="store-position">{{ store.floor }} · {{ store.position }}</span>
              </div>
              <div class="store-hours">
                <el-icon><Clock /></el-icon>
                {{ store.hours }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 门店详情弹窗 -->
    <el-dialog v-model="detailVisible" :title="currentStore?.name" width="560px" destroy-on-close>
      <template v-if="currentStore">
        <div class="detail-cover" :style="{ background: getCategoryGradient(currentStore.category) }">
          <el-icon :size="48" color="#fff"><component :is="getCategoryIcon(currentStore.category)" /></el-icon>
        </div>
        <el-descriptions :column="2" border style="margin-top: 16px">
          <el-descriptions-item label="所属商业体">
            {{ currentStore.commercial === 'kaide' ? '洋湖水街' : currentStore.commercial === 'bixiang' ? '天心阁古玩城' : currentStore.commercial }}
          </el-descriptions-item>
          <el-descriptions-item label="业态">{{ currentStore.category }}</el-descriptions-item>
          <el-descriptions-item label="位置">{{ currentStore.floor }} · {{ currentStore.position }}</el-descriptions-item>
          <el-descriptions-item label="人均消费" v-if="currentStore.avgCost">¥{{ currentStore.avgCost }}</el-descriptions-item>
          <el-descriptions-item label="营业时间" :span="2">
            <el-icon style="margin-right: 4px"><Clock /></el-icon>{{ currentStore.hours }}
          </el-descriptions-item>
          <el-descriptions-item label="联系方式">
            <el-icon style="margin-right: 4px"><Phone /></el-icon>{{ currentStore.phone }}
          </el-descriptions-item>
          <el-descriptions-item label="一键拨号" v-if="currentStore.dialNumber">
            <el-button type="primary" size="small" link :href="'tel:' + currentStore.dialNumber">
              <el-icon><Phone /></el-icon> 点击拨打
            </el-button>
          </el-descriptions-item>
          <el-descriptions-item label="评分">
            <el-rate :model-value="currentStore.rating" disabled size="small" />
          </el-descriptions-item>
          <el-descriptions-item label="状态">
            <el-tag :type="currentStore.status === '营业中' ? 'success' : 'info'" size="small">{{ currentStore.status }}</el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="菜品种类" :span="2" v-if="currentStore.cuisines?.length">
            <el-tag v-for="c in currentStore.cuisines" :key="c" size="small" style="margin-right: 4px">{{ c }}</el-tag>
            <span class="dishes-count">共 {{ currentStore.dishesCount || '?' }} 道菜品</span>
          </el-descriptions-item>
          <el-descriptions-item label="门店故事" :span="2" v-if="currentStore.story">
            {{ currentStore.story }}
          </el-descriptions-item>
          <el-descriptions-item label="门店地址" :span="2" v-if="currentStore.storeAddress">
            <el-icon style="margin-right: 4px"><Location /></el-icon>{{ currentStore.storeAddress }}
          </el-descriptions-item>
        </el-descriptions>
        <div class="detail-tags" v-if="currentStore.tags?.length">
          <el-tag v-for="t in currentStore.tags" :key="t" size="small" type="info" style="margin-right: 4px">{{ t }}</el-tag>
        </div>
      </template>
      <template #footer>
        <el-button type="primary" @click="handleGetNav">获取导航</el-button>
        <el-button @click="detailVisible = false">关闭</el-button>
      </template>
    </el-dialog>

    <!-- 门店导览配置抽屉：排序 + 显示隐藏 -->
    <el-drawer v-model="configDrawerVisible" title="门店导览配置（小程序端）" size="640px" destroy-on-close>
      <div class="config-header">
        <span>当前商业体：</span>
        <el-select v-model="configCommercialId" style="width: 180px; margin-left: 8px" @change="loadGuideConfig">
          <el-option v-for="c in commercialList" :key="c.id" :label="c.name" :value="c.id" />
        </el-select>
        <el-button size="small" @click="resetGuideConfig" style="margin-left: auto">恢复默认</el-button>
      </div>
      <div class="config-tip">
        💡 运营在此调整门店在<strong>小程序导览页</strong>的显示顺序和可见性。保存后小程序刷新即可看到变化。
      </div>
      <el-table :data="configStores" border stripe size="small" style="margin-top: 12px">
        <el-table-column label="#" width="50" align="center" type="index" />
        <el-table-column label="门店" min-width="160">
          <template #default="{ row }">
            <div class="config-store-name">{{ getStoreById(row.storeId)?.name || row.storeId }}</div>
            <div class="config-store-meta">
              <el-tag size="small" type="info">{{ getStoreById(row.storeId)?.category }}</el-tag>
              <span class="config-store-floor">{{ getStoreById(row.storeId)?.floor }} · {{ getStoreById(row.storeId)?.position }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="显示" width="80" align="center">
          <template #default="{ row }">
            <el-switch v-model="row.visible" />
          </template>
        </el-table-column>
        <el-table-column label="排序" width="100" align="center">
          <template #default="{ row }">
            <el-input-number v-model="row.sort" :min="1" :max="999" size="small" controls-position="right" style="width: 70px" />
          </template>
        </el-table-column>
        <el-table-column label="Banner" width="80" align="center">
          <template #default="{ row }">
            <el-switch v-model="row.isBanner" />
          </template>
        </el-table-column>
        <el-table-column label="操作" width="110" align="center">
          <template #default="{ $index }">
            <el-button size="small" link :disabled="$index === 0" @click="moveUp($index)">↑</el-button>
            <el-button size="small" link :disabled="$index === configStores.length - 1" @click="moveDown($index)">↓</el-button>
          </template>
        </el-table-column>
      </el-table>
      <template #footer>
        <el-button @click="configDrawerVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSaveConfig">保存并发布</el-button>
      </template>
    </el-drawer>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { ElMessage } from 'element-plus'
import { Search, OfficeBuilding, Clock, Food, ShoppingBag, Coffee, ForkSpoon, Notebook, HomeFilled, Setting, Phone, Location } from '@element-plus/icons-vue'
import { useMockServerStore } from '@/stores/mockServer'
import type { GuideStoreConfig } from '@/stores/mockServer'
import { useOrgStore } from '@/stores/org'

const mockSrv = useMockServerStore()
const orgStore = useOrgStore()

interface Store {
  id: string; name: string; category: string; floor: string; position: string; hours: string
  phone: string; dialNumber?: string; storeAddress?: string;
  avgCost?: number; cuisines?: string[]; dishesCount?: number; story?: string;
  rating: number; status: string;
  isNew: boolean; isHot: boolean
  tags?: string[]; commercial: string
  todayOrders?: number; todayRevenue?: number
}

// 商业体列表 + 门店列表 统一从组织架构 store 读（权威数据源）
const commercialList = computed(() => orgStore.commercialList)
const allStores = computed<Store[]>(() => orgStore.flatStoreList as Store[])

const currentCommercial = ref(commercialList.value[0]?.id || '')
const searchKeyword = ref('')
const filterFloor = ref('')
const filterCategory = ref('')
const viewMode = ref<'floor' | 'category'>('floor')

const currentStores = computed(() => {
  // 直接读 localStorage 绕过 Pinia 响应式时序问题
  const raw = JSON.parse(localStorage.getItem('hw_guide_configs_v1') || '[]')
  const cfgGroup = raw.find((g: any) => g.commercialId === currentCommercial.value)
  let base = allStores.value.filter(s => s.commercial === currentCommercial.value)
  if (cfgGroup?.stores?.length) {
    const map = new Map(cfgGroup.stores.map((c: any) => [c.storeId, c]))
    base = base.filter(s => map.get(s.id)?.visible !== false)
    base.sort((a, b) => {
      const sa = map.get(a.id)?.sort ?? 999
      const sb = map.get(b.id)?.sort ?? 999
      return sa - sb
    })
  }
  return base.filter(s =>
    (!searchKeyword.value || s.name.includes(searchKeyword.value) || s.category.includes(searchKeyword.value)) &&
    (!filterFloor.value || s.floor === filterFloor.value) &&
    (!filterCategory.value || s.category === filterCategory.value)
  )
})

const floorOptions = computed(() => [...new Set(currentStores.value.map(s => s.floor))])
const categoryOptions = computed(() => [...new Set(currentStores.value.map(s => s.category))])

const groupedByFloor = computed(() => {
  const raw = JSON.parse(localStorage.getItem('hw_guide_configs_v1') || '[]')
  const cfgGroup = raw.find((g: any) => g.commercialId === currentCommercial.value)
  const sortMap = cfgGroup?.stores?.length ? new Map(cfgGroup.stores.map((c: any) => [c.storeId, c.sort ?? 999])) : null
  const map = new Map<string, Store[]>()
  currentStores.value.forEach(s => {
    if (!map.has(s.floor)) map.set(s.floor, [])
    map.get(s.floor)!.push(s)
  })
  return [...map.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([name, stores]) => ({
    name,
    stores: sortMap ? [...stores].sort((a, b) => (sortMap.get(a.id) ?? 999) - (sortMap.get(b.id) ?? 999)) : stores,
  }))
})

const groupedByCategory = computed(() => {
  const raw = JSON.parse(localStorage.getItem('hw_guide_configs_v1') || '[]')
  const cfgGroup = raw.find((g: any) => g.commercialId === currentCommercial.value)
  const sortMap = cfgGroup?.stores?.length ? new Map(cfgGroup.stores.map((c: any) => [c.storeId, c.sort ?? 999])) : null
  const map = new Map<string, Store[]>()
  currentStores.value.forEach(s => {
    if (!map.has(s.category)) map.set(s.category, [])
    map.get(s.category)!.push(s)
  })
  return [...map.entries()].map(([name, stores]) => ({
    name,
    stores: sortMap ? [...stores].sort((a, b) => (sortMap.get(a.id) ?? 999) - (sortMap.get(b.id) ?? 999)) : stores,
  }))
})

function getStoreCount(commercialId: string) { return allStores.value.filter(s => s.commercial === commercialId).length }

function getCategoryIcon(cat: string) {
  if (cat.includes('餐饮') || cat.includes('美食')) return ForkSpoon
  if (cat.includes('饮品') || cat.includes('咖啡')) return Coffee
  if (cat.includes('服饰') || cat.includes('鞋包')) return ShoppingBag
  if (cat.includes('书店') || cat.includes('文化')) return Notebook
  if (cat.includes('生活')) return HomeFilled
  if (cat.includes('购物')) return ShoppingBag
  return Food
}

function getCategoryColor(cat: string) {
  if (cat.includes('餐饮')) return '#f56c6c'
  if (cat.includes('饮品')) return '#ff9a2e'
  if (cat.includes('服饰')) return '#409eff'
  if (cat.includes('书店')) return '#67c23a'
  if (cat.includes('生活')) return '#909399'
  return '#6366f1'
}

function getCategoryGradient(cat: string) {
  const c = getCategoryColor(cat)
  return `linear-gradient(135deg, ${c}, ${c}dd)`
}

const detailVisible = ref(false)
const currentStore = ref<Store | null>(null)
function handleOpenDetail(store: Store) { currentStore.value = store; detailVisible.value = true }
function handleGetNav() { ElMessage.success('导航功能开发中...') }

// ========== 门店导览配置 ==========
const configDrawerVisible = ref(false)
const configCommercialId = ref('kaide')
const configStores = ref<GuideStoreConfig[]>([])

function getStoreById(id: string): Store | undefined {
  return allStores.value.find(s => s.id === id)
}

/** 打开配置抽屉 */
function openGuideConfig() {
  configCommercialId.value = currentCommercial.value
  loadGuideConfig()
  configDrawerVisible.value = true
}

/** 从 store 加载某个商业体的导览配置 */
function loadGuideConfig() {
  const cfg = mockSrv.getGuideConfig(configCommercialId.value)
  if (cfg && cfg.stores.length) {
    configStores.value = JSON.parse(JSON.stringify(cfg.stores))
  } else {
    // 没配置过：按楼层默认排序，全部 visible
    const storesOfCommercial = allStores.value
      .filter(s => s.commercial === configCommercialId.value)
      .sort((a, b) => (a.floor + a.position).localeCompare(b.floor + b.position))
    configStores.value = storesOfCommercial.map((s, i) => ({
      storeId: s.id, visible: true, sort: i + 1, isBanner: false,
    }))
  }
}

/** ↑ 上移 */
function moveUp(i: number) {
  if (i <= 0) return
  const arr = configStores.value
  ;[arr[i - 1], arr[i]] = [arr[i], arr[i - 1]]
  arr.forEach((x, idx) => x.sort = idx + 1)
}
/** ↓ 下移 */
function moveDown(i: number) {
  const arr = configStores.value
  if (i >= arr.length - 1) return
  ;[arr[i], arr[i + 1]] = [arr[i + 1], arr[i]]
  arr.forEach((x, idx) => x.sort = idx + 1)
}

/** 保存 */
function handleSaveConfig() {
  // 按 sort 排好再存
  const sorted = [...configStores.value].sort((a, b) => a.sort - b.sort)
  sorted.forEach((x, i) => x.sort = i + 1)
  mockSrv.saveGuideConfig(configCommercialId.value, sorted)
  ElMessage.success('已保存！小程序刷新即可看到新排序 / 显隐效果')
  configDrawerVisible.value = false
}

/** 恢复默认（全部 visible=true，按楼层+位置排序） */
function resetGuideConfig() {
  const storesOfCommercial = allStores.value
      .filter(s => s.commercial === configCommercialId.value)
    .sort((a, b) => (a.floor + a.position).localeCompare(b.floor + b.position))
  configStores.value = storesOfCommercial.map((s, i) => ({
    storeId: s.id, visible: true, sort: i + 1, isBanner: false,
  }))
  ElMessage.info('已恢复默认顺序，记得点"保存并发布"')
}

/** 把当前 stores 应用上 guideConfig 的过滤 + 排序 */
function applyGuideConfigFilter(): Store[] {
  // 显式访问 ref 确保响应式追踪（store 数据变时 computed 重算）
  const allCfg = mockSrv.guideConfigs
  void allCfg
  const cfg = mockSrv.getGuideConfig(currentCommercial.value)
  if (!cfg) return allStores.value.filter(s => s.commercial === currentCommercial.value)
  const map = new Map(cfg.stores.map(c => [c.storeId, c]))
  const filtered = allStores.value
      .filter(s => s.commercial === currentCommercial.value)
    .filter(s => map.get(s.id)?.visible !== false)
  // 按配置 sort 排，没配置的放最后
  filtered.sort((a, b) => {
    const sa = map.get(a.id)?.sort ?? 999
    const sb = map.get(b.id)?.sort ?? 999
    return sa - sb
  })
  return filtered
}
</script>

<style scoped>
.page-container { padding: 20px; background: #f5f7fa; min-height: 100%; }
.page-header { margin-bottom: 16px; }
.page-title { font-size: 20px; font-weight: 600; color: #303133; margin: 0 0 4px; }
.page-subtitle { font-size: 13px; color: #909399; margin: 0; }

.commercial-tabs { display: flex; gap: 12px; margin-bottom: 16px; }
.commercial-tab {
  flex: 1; display: flex; align-items: center; gap: 8px; padding: 14px 20px;
  background: #fff; border-radius: 10px; border: 2px solid transparent; cursor: pointer;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05); transition: all 0.2s;
}
.commercial-tab:hover { border-color: #e2e8f0; }
.commercial-tab.active { border-color: #6366f1; background: linear-gradient(135deg, #f5f3ff, #eef2ff); }
.tab-store-count { margin-left: auto; font-size: 12px; color: #909399; }

.filter-bar { display: flex; gap: 10px; align-items: center; margin-bottom: 16px; background: #fff; padding: 12px 16px; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.05); }
.mode-tag { cursor: pointer; user-select: none; }

.floor-group, .category-group { margin-bottom: 24px; }
.floor-header { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; padding: 8px 12px; background: #fff; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.05); }
.floor-title { font-weight: 600; color: #303133; font-size: 15px; }
.floor-count { margin-left: auto; font-size: 12px; color: #909399; }

.category-header { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; padding: 10px 12px; background: #fff; border-radius: 8px; border-left: 3px solid transparent; box-shadow: 0 1px 3px rgba(0,0,0,0.05); }
.category-icon { width: 36px; height: 36px; border-radius: 8px; display: flex; align-items: center; justify-content: center; }
.category-title { font-weight: 600; color: #303133; }
.category-count { margin-left: auto; font-size: 12px; color: #909399; }

.store-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 14px; }
.store-card {
  position: relative; background: #fff; border-radius: 10px; overflow: hidden; cursor: pointer;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05); transition: all 0.25s;
}
.store-card:hover { transform: translateY(-4px); box-shadow: 0 6px 20px rgba(99,102,241,0.12); }
.store-cover { height: 72px; display: flex; align-items: center; justify-content: center; }
.store-info { padding: 12px; }
.store-name { font-weight: 600; color: #303133; margin-bottom: 6px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.store-meta { display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; }
.store-position { font-size: 12px; color: #909399; }
.store-hours { font-size: 12px; color: #606266; display: flex; align-items: center; gap: 4px; }
.store-rating { margin-top: 6px; display: flex; align-items: center; gap: 4px; }
.rating-count { font-size: 11px; color: #909399; }
.store-badge { position: absolute; top: 8px; right: 8px; }

.detail-cover { height: 120px; border-radius: 8px; display: flex; align-items: center; justify-content: center; }
.detail-tags { margin-top: 12px; }

.page-header { display: flex; align-items: flex-start; justify-content: space-between; }
.guide-config-btn { flex-shrink: 0; }

.config-header { display: flex; align-items: center; padding: 8px 0; border-bottom: 1px solid #f1f5f9; margin-bottom: 4px; }
.config-tip { background: #f5f3ff; border-left: 3px solid #6366f1; padding: 10px 14px; border-radius: 0 6px 6px 0; color: #475569; font-size: 13px; }
.config-store-name { font-weight: 600; color: #303133; }
.config-store-meta { display: flex; align-items: center; gap: 6px; margin-top: 4px; }
.config-store-floor { font-size: 12px; color: #909399; }
</style>
