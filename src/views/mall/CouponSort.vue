<template>
  <div class="coupon-sort-page">
    <!-- 顶部功能简介 -->
    <div class="intro-card">
      <el-alert
        type="info"
        :closable="false"
        show-icon
        title="功能说明"
      >
        <template #default>
          <div class="intro-text">
            可设置门店内的每个展示分类下的置顶优惠券；未置顶的优惠券按发布时间由近到远进行排序。
          </div>
        </template>
      </el-alert>
    </div>

    <!-- 筛选区域 -->
    <div class="filter-bar">
      <el-form :inline="true" :model="filterForm" class="filter-form">
        <el-form-item label="所属区域">
          <el-select v-model="filterForm.area" placeholder="请选择所属区域" clearable style="width: 180px">
            <el-option label="华南区" value="华南区" />
            <el-option label="华北区" value="华北区" />
            <el-option label="华东区" value="华东区" />
            <el-option label="西南区" value="西南区" />
            <el-option label="华中区" value="华中区" />
          </el-select>
        </el-form-item>
        <el-form-item label="门店编码">
          <el-input v-model="filterForm.storeCode" placeholder="请输入门店编码" clearable style="width: 180px" />
        </el-form-item>
        <el-form-item label="购百商城状态">
          <el-select v-model="filterForm.mallStatus" placeholder="请选择" clearable style="width: 160px">
            <el-option label="营业中" value="营业中" />
            <el-option label="暂停营业" value="暂停营业" />
            <el-option label="装修中" value="装修中" />
          </el-select>
        </el-form-item>
        <el-form-item label="超市商城状态">
          <el-select v-model="filterForm.marketStatus" placeholder="请选择" clearable style="width: 160px">
            <el-option label="营业中" value="营业中" />
            <el-option label="暂停营业" value="暂停营业" />
            <el-option label="装修中" value="装修中" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">筛选</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 表格区域 -->
    <div class="table-container">
      <el-table :data="filteredData" border stripe style="width: 100%">
        <el-table-column prop="storeCode" label="门店编码" width="120" align="center" />
        <el-table-column prop="storeName" label="门店名称" min-width="180" />
        <el-table-column prop="area" label="所属区域" width="120" align="center" />
        <el-table-column prop="businessType" label="业态" width="120" align="center">
          <template #default="{ row }">
            <el-tag size="small" :type="getBusinessTagType(row.businessType) as any">{{ row.businessType }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="160" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="openSortEditor(row as any as StoreItem)">券排序设置</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <!-- 底部立即发布 -->
    <div class="bottom-action">
      <el-button type="primary" size="large" @click="handlePublish">
        <el-icon><Promotion /></el-icon>立即发布
      </el-button>
    </div>

    <!-- 券排序设置弹窗 - 三栏装修编辑器 -->
    <el-dialog
      v-model="editorVisible"
      :title="`券排序设置 - ${currentStore?.storeName || ''}`"
      width="95%"
      top="2vh"
      :close-on-click-modal="false"
      class="sort-editor-dialog"
    >
      <div class="sort-editor">
        <!-- 左侧模块库 -->
        <div class="editor-left">
          <div class="panel-header">模块（拖拽使用）</div>
          <div class="module-search">
            <el-input v-model="moduleKeyword" placeholder="搜索模块" prefix-icon="Search" clearable size="small" />
          </div>
          <div class="module-list">
            <div v-for="group in filteredModuleGroups" :key="group.name" class="module-group">
              <div class="group-header" @click="toggleGroup(group)">
                <el-icon class="arrow" :class="{ expanded: group.expanded }"><ArrowRight /></el-icon>
                <span>{{ group.name }}</span>
                <span class="group-count">{{ group.items.length }}</span>
              </div>
              <div v-show="group.expanded" class="group-items">
                <div
                  v-for="item in group.items"
                  :key="item.type"
                  class="module-item"
                  draggable="true"
                  @dragstart="handleModuleDragStart($event, item)"
                  @click="addModuleToCanvas(item)"
                >
                  <el-icon size="18"><component :is="item.icon" /></el-icon>
                  <span>{{ item.name }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 中间手机预览画布 -->
        <div class="editor-center">
          <div class="phone-frame">
            <div class="phone-statusbar">
              <span class="status-time">9:41 AM</span>
              <span class="status-icons">
                <span class="battery">100%</span>
                <span>📶</span>
              </span>
            </div>
            <div class="phone-nav">领券中心</div>
            <div
              class="phone-canvas"
              ref="canvasRef"
              @dragover.prevent
              @drop="handleCanvasDrop"
            >
              <div v-if="canvasComponents.length === 0" class="canvas-empty">
                <el-icon size="40" color="#c0c4cc"><Plus /></el-icon>
                <p>将左侧模块拖到此处，或点击模块添加</p>
                <p class="empty-tip">提示：可拖入"展示分类"模块设置不同分类的置顶优惠券</p>
              </div>
              <div
                v-for="(comp, index) in canvasComponents"
                :key="comp.uid"
                class="canvas-component"
                :class="{ selected: selectedUid === comp.uid }"
                @click.stop="selectComponent(comp.uid)"
                draggable="true"
                @dragstart="handleComponentDragStart($event, index)"
                @dragover.prevent="handleComponentDragOver($event, index)"
                @drop.stop="handleComponentDrop($event, index)"
              >
                <component-preview :comp="comp" :store="currentStore" />
                <div v-if="selectedUid === comp.uid" class="component-toolbar">
                  <el-button-group size="small">
                    <el-button :icon="ArrowUp" :disabled="index === 0" @click.stop="moveUp(index)" />
                    <el-button :icon="ArrowDown" :disabled="index === canvasComponents.length - 1" @click.stop="moveDown(index)" />
                    <el-button :icon="CopyDocument" @click.stop="copyComponent(index)" />
                    <el-button :icon="Delete" type="danger" @click.stop="removeComponent(index)" />
                  </el-button-group>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 右侧属性面板 -->
        <div class="editor-right">
          <div v-if="!selectedComponent" class="panel-empty">
            <el-icon size="32" color="#c0c4cc"><Setting /></el-icon>
            <p>请选择画布中的模块</p>
          </div>
          <template v-else>
            <div class="panel-header">
              <el-icon><component :is="selectedComponent.icon" /></el-icon>
              <span>{{ selectedComponent.name }}</span>
            </div>
            <div class="panel-scroll">
              <el-form label-width="90px" size="small">
                <!-- 展示分类模块的属性 -->
                <template v-if="selectedComponent.type === 'showCategory'">
                  <el-divider content-position="left">分类设置</el-divider>
                  <el-form-item label="模块样式">
                    <el-radio-group v-model="selectedComponent.props.style">
                      <el-radio-button label="style1">样式1</el-radio-button>
                      <el-radio-button label="style2">样式2</el-radio-button>
                    </el-radio-group>
                  </el-form-item>
                  <el-form-item label="展示分类">
                    <div class="category-list-config">
                      <div
                        v-for="(cat, idx) in selectedComponent.props.categories"
                        :key="idx"
                        class="category-item"
                      >
                        <div class="category-row">
                          <span class="category-label">分类{{ idx + 1 }}</span>
                          <el-button text type="danger" size="small" :icon="Delete" @click="removeCategory(idx)" />
                        </div>
                        <el-form-item label="名称" :label-width="'60px'" class="sub-form-item">
                          <el-input v-model="cat.name" placeholder="如：人气推荐" size="small" />
                        </el-form-item>
                        <el-form-item label="显示样式" :label-width="'60px'" class="sub-form-item">
                          <el-radio-group v-model="cat.displayStyle" size="small">
                            <el-radio-button label="text">文字</el-radio-button>
                            <el-radio-button label="icon">图标</el-radio-button>
                          </el-radio-group>
                        </el-form-item>
                        <el-form-item label="置顶券" :label-width="'60px'" class="sub-form-item">
                          <div class="coupon-pick">
                            <el-tag
                              v-for="c in (cat as CategoryConfig).pinnedCoupons"
                              :key="c.id"
                              closable
                              size="small"
                              @close="removePinnedCoupon(idx, c.id)"
                              class="coupon-tag"
                            >
                              {{ c.name }}
                            </el-tag>
                            <el-button type="primary" plain size="small" :icon="Plus" @click="openCouponPicker(idx)">选择置顶券</el-button>
                          </div>
                        </el-form-item>
                        <el-divider v-if="idx < selectedComponent.props.categories.length - 1" />
                      </div>
                      <el-button
                        v-if="selectedComponent.props.categories.length < 5"
                        type="primary"
                        plain
                        size="small"
                        :icon="Plus"
                        @click="addCategory"
                        style="width: 100%; margin-top: 8px"
                      >
                        添加分类（最多5个）
                      </el-button>
                    </div>
                  </el-form-item>

                  <el-divider content-position="left">样式调整</el-divider>
                  <el-form-item label="圆角/直角">
                    <el-radio-group v-model="selectedComponent.props.cornerStyle">
                      <el-radio-button label="round">圆角</el-radio-button>
                      <el-radio-button label="square">直角</el-radio-button>
                    </el-radio-group>
                  </el-form-item>
                  <el-form-item label="页面间距">
                    <el-slider v-model="selectedComponent.props.pagePadding" :min="0" :max="40" show-input />
                  </el-form-item>
                  <el-form-item label="模块间距">
                    <el-slider v-model="selectedComponent.props.moduleGap" :min="0" :max="30" show-input />
                  </el-form-item>
                  <el-form-item label="背景颜色">
                    <el-color-picker v-model="selectedComponent.props.bgColor" />
                  </el-form-item>
                </template>

                <!-- 优惠券列表模块 -->
                <template v-if="selectedComponent.type === 'couponList'">
                  <el-divider content-position="left">优惠券列表</el-divider>
                  <el-form-item label="列表样式">
                    <el-radio-group v-model="selectedComponent.props.style">
                      <el-radio-button label="big">大图</el-radio-button>
                      <el-radio-button label="list">列表</el-radio-button>
                    </el-radio-group>
                  </el-form-item>
                  <el-form-item label="显示数量">
                    <el-input-number v-model="selectedComponent.props.count" :min="1" :max="20" />
                  </el-form-item>
                  <el-form-item label="展示分类">
                    <el-checkbox-group v-model="selectedComponent.props.categoryIds">
                      <el-checkbox
                        v-for="(cat, idx) in availableCategories"
                        :key="cat.id"
                        :label="cat.id"
                      >
                        {{ cat.name }}
                      </el-checkbox>
                    </el-checkbox-group>
                  </el-form-item>
                  <el-form-item label="背景颜色">
                    <el-color-picker v-model="selectedComponent.props.bgColor" />
                  </el-form-item>
                </template>

                <!-- 搜索栏 -->
                <template v-if="selectedComponent.type === 'searchBar'">
                  <el-form-item label="占位文字">
                    <el-input v-model="selectedComponent.props.placeholder" placeholder="输入搜索关键词" />
                  </el-form-item>
                  <el-form-item label="搜索样式">
                    <el-radio-group v-model="selectedComponent.props.style">
                      <el-radio-button label="round">圆角</el-radio-button>
                      <el-radio-button label="square">直角</el-radio-button>
                    </el-radio-group>
                  </el-form-item>
                  <el-form-item label="背景颜色">
                    <el-color-picker v-model="selectedComponent.props.bgColor" />
                  </el-form-item>
                </template>

                <!-- 公告/横幅模块 -->
                <template v-if="selectedComponent.type === 'banner'">
                  <el-form-item label="公告内容">
                    <el-input v-model="selectedComponent.props.text" type="textarea" :rows="2" />
                  </el-form-item>
                  <el-form-item label="背景颜色">
                    <el-color-picker v-model="selectedComponent.props.bgColor" />
                  </el-form-item>
                  <el-form-item label="文字颜色">
                    <el-color-picker v-model="selectedComponent.props.textColor" />
                  </el-form-item>
                </template>

                <el-divider content-position="center">通用设置</el-divider>
                <el-form-item label="上间距">
                  <el-slider v-model="selectedComponent.props.marginTop" :min="0" :max="30" />
                </el-form-item>
                <el-form-item label="下间距">
                  <el-slider v-model="selectedComponent.props.marginBottom" :min="0" :max="30" />
                </el-form-item>
                <el-form-item label="左右边距">
                  <el-slider v-model="selectedComponent.props.paddingX" :min="0" :max="20" />
                </el-form-item>

                <div class="panel-save">
                  <el-button type="primary" @click="handleSaveProperty">保存</el-button>
                </div>
              </el-form>
            </div>
          </template>
        </div>
      </div>

      <template #footer>
        <el-button @click="editorVisible = false">取消</el-button>
        <el-button @click="handleSaveDraft">保存草稿</el-button>
        <el-button type="primary" @click="handleSaveAndPublish">保存并发布</el-button>
      </template>
    </el-dialog>

    <!-- 选择优惠券弹窗 -->
    <el-dialog v-model="couponPickerVisible" title="选择置顶优惠券/优惠券包" width="800px">
      <el-tabs v-model="pickerTab">
        <el-tab-pane label="优惠券" name="coupon">
          <el-form :inline="true" class="picker-filter">
            <el-form-item label="券名称">
              <el-input v-model="couponSearchKey" placeholder="输入券名称" clearable style="width: 140px" />
            </el-form-item>
            <el-form-item label="券编码">
              <el-input v-model="couponFilterCode" placeholder="输入券编码" clearable style="width: 140px" />
            </el-form-item>
            <el-form-item label="券类型">
              <el-select v-model="couponFilterType" placeholder="全部" clearable style="width: 120px">
                <el-option label="满减券" value="满减券" />
                <el-option label="折扣券" value="折扣券" />
                <el-option label="兑换券" value="兑换券" />
              </el-select>
            </el-form-item>
            <el-form-item label="适用业态">
              <el-select v-model="couponFilterBusiness" placeholder="全部" clearable style="width: 120px">
                <el-option label="购物中心" value="购物中心" />
                <el-option label="百货" value="百货" />
                <el-option label="超市" value="超市" />
                <el-option label="便利店" value="便利店" />
              </el-select>
            </el-form-item>
            <el-form-item label="来源">
              <el-select v-model="couponFilterSource" placeholder="全部" clearable style="width: 120px">
                <el-option label="平台" value="平台" />
                <el-option label="店铺" value="店铺" />
              </el-select>
            </el-form-item>
          </el-form>
          <div style="color: #909399; font-size: 12px; margin-bottom: 8px">最多可勾选10张已发布或进行状态的优惠券。来源中，平台是指在购百后台创建的优惠券，店铺是指在店铺后台创建的优惠券。</div>
          <el-table
            :data="filteredAvailableCoupons"
            border
            @selection-change="handlePickerSelection"
            max-height="400"
          >
            <el-table-column type="selection" width="50" />
            <el-table-column prop="code" label="券编码" width="120" align="center" />
            <el-table-column prop="name" label="券名称" min-width="180" />
            <el-table-column prop="type" label="类型" width="100" align="center" />
            <el-table-column prop="businessType" label="适用业态" width="100" align="center" />
            <el-table-column prop="source" label="来源" width="80" align="center" />
            <el-table-column prop="amount" label="面值" width="100" align="center" />
            <el-table-column prop="publishTime" label="发布时间" width="160" />
          </el-table>
        </el-tab-pane>
        <el-tab-pane label="优惠券包" name="couponPackage">
          <el-form :inline="true" class="picker-filter">
            <el-form-item label="券包名称">
              <el-input v-model="packageSearchKey" placeholder="输入券包名称" clearable style="width: 140px" />
            </el-form-item>
            <el-form-item label="券包编码">
              <el-input v-model="packageFilterCode" placeholder="输入券包编码" clearable style="width: 140px" />
            </el-form-item>
            <el-form-item label="领取条件">
              <el-select v-model="packageFilterCondition" placeholder="全部" clearable style="width: 120px">
                <el-option label="免费领取" value="免费领取" />
                <el-option label="积分兑换" value="积分兑换" />
                <el-option label="付费购买" value="付费购买" />
              </el-select>
            </el-form-item>
            <el-form-item label="来源">
              <el-select v-model="packageFilterSource" placeholder="全部" clearable style="width: 120px">
                <el-option label="平台" value="平台" />
                <el-option label="店铺" value="店铺" />
              </el-select>
            </el-form-item>
          </el-form>
          <el-table
            :data="filteredAvailablePackages"
            border
            @selection-change="handlePackagePickerSelection"
            max-height="400"
          >
            <el-table-column type="selection" width="50" />
            <el-table-column prop="code" label="券包编码" width="120" align="center" />
            <el-table-column prop="name" label="券包名称" min-width="180" />
            <el-table-column prop="condition" label="领取条件" width="100" align="center" />
            <el-table-column prop="source" label="来源" width="80" align="center" />
            <el-table-column prop="publishTime" label="发布时间" width="160" />
          </el-table>
        </el-tab-pane>
      </el-tabs>
      <template #footer>
        <el-button @click="couponPickerVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmPickCoupons">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, h, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import {
  ArrowRight, ArrowUp, ArrowDown, CopyDocument, Delete, Plus, Setting,
  Search, Picture, Menu, Goods, Ticket, ChatDotRound, Promotion, Folder,
  Document, Grid, Star,
} from '@element-plus/icons-vue'

interface StoreItem {
  id: number
  storeCode: string
  storeName: string
  area: string
  businessType: string
  mallStatus: string
  marketStatus: string
}

interface CouponInfo {
  id: number
  code: string
  name: string
  type: string
  businessType: string
  source: string
  amount: string
  publishTime: string
}

interface CouponPackageInfo {
  id: number
  code: string
  name: string
  condition: string
  source: string
  publishTime: string
}

interface ModuleDef {
  type: string
  name: string
  icon: any
}

interface ModuleGroup {
  name: string
  expanded: boolean
  items: ModuleDef[]
}

interface CanvasComponent {
  uid: number
  type: string
  name: string
  icon: any
  props: Record<string, any>
}

interface CategoryConfig {
  id?: number
  name: string
  displayStyle: string
  pinnedCoupons: CouponInfo[]
}

// 顶部筛选
const filterForm = reactive({ area: '', storeCode: '', mallStatus: '', marketStatus: '' })

// 门店数据
const tableData = ref<StoreItem[]>([
  { id: 1, storeCode: 'M001', storeName: '掇刀购物广场', area: '华中区', businessType: '购物中心', mallStatus: '营业中', marketStatus: '营业中' },
  { id: 2, storeCode: 'M002', storeName: '泓盈商场(坂田店)', area: '华南区', businessType: '百货', mallStatus: '营业中', marketStatus: '营业中' },
  { id: 3, storeCode: 'M003', storeName: '泓盈商场(常兴店)', area: '华南区', businessType: '购物中心', mallStatus: '营业中', marketStatus: '营业中' },
  { id: 4, storeCode: 'M004', storeName: '青森店', area: '华北区', businessType: '专营店', mallStatus: '装修中', marketStatus: '营业中' },
  { id: 5, storeCode: 'M005', storeName: '中国石油南海湾加油站', area: '华南区', businessType: '便利店', mallStatus: '营业中', marketStatus: '暂停营业' },
  { id: 6, storeCode: 'M006', storeName: '深圳花园格兰云天大酒店', area: '华南区', businessType: '购物中心', mallStatus: '营业中', marketStatus: '营业中' },
  { id: 7, storeCode: 'M007', storeName: '北京朝阳店', area: '华北区', businessType: '超市', mallStatus: '营业中', marketStatus: '营业中' },
])

const filteredData = computed(() => {
  return tableData.value.filter(item => {
    if (filterForm.area && item.area !== filterForm.area) return false
    if (filterForm.storeCode && !item.storeCode.includes(filterForm.storeCode)) return false
    if (filterForm.mallStatus && item.mallStatus !== filterForm.mallStatus) return false
    if (filterForm.marketStatus && item.marketStatus !== filterForm.marketStatus) return false
    return true
  })
})

function getBusinessTagType(type: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' {
  const map: Record<string, 'primary' | 'success' | 'info' | 'warning' | 'danger'> = { '购物中心': 'danger', '百货': 'warning', '超市': 'success', '便利店': 'info', '专营店': 'info' }
  return map[type] || 'info'
}

function handleSearch() {
  // 触发 computed 重新计算（无需操作）
}
function handleReset() {
  filterForm.area = ''
  filterForm.storeCode = ''
  filterForm.mallStatus = ''
  filterForm.marketStatus = ''
}

function handlePublish() {
  ElMessage.success('优惠券排序设置已发布')
}

// 编辑器弹窗
const editorVisible = ref(false)
const currentStore = ref<StoreItem | null>(null)

function openSortEditor(row: StoreItem) {
  currentStore.value = row
  editorVisible.value = true
  loadStoreComponents(row)
}

// 模块库
const moduleKeyword = ref('')
const moduleGroups = reactive<ModuleGroup[]>([
  {
    name: '营销互动类',
    expanded: true,
    items: [
      { type: 'showCategory', name: '展示分类', icon: Folder },
      { type: 'couponList', name: '优惠券列表', icon: Ticket },
      { type: 'banner', name: '公告横幅', icon: ChatDotRound },
    ],
  },
  {
    name: '基础组件',
    expanded: true,
    items: [
      { type: 'searchBar', name: '搜索栏', icon: Search },
      { type: 'banner', name: '图片轮播', icon: Picture },
      { type: 'nav', name: '导航入口', icon: Menu },
    ],
  },
  {
    name: '商品类',
    expanded: false,
    items: [
      { type: 'goods', name: '商品推荐', icon: Goods },
      { type: 'grid', name: '宫格组件', icon: Grid },
    ],
  },
  {
    name: '图文类',
    expanded: false,
    items: [
      { type: 'doc', name: '富文本', icon: Document },
      { type: 'star', name: '收藏', icon: Star },
    ],
  },
])

const filteredModuleGroups = computed(() => {
  if (!moduleKeyword.value) return moduleGroups
  return moduleGroups.map(g => ({
    ...g,
    items: g.items.filter(i => i.name.includes(moduleKeyword.value)),
  })).filter(g => g.items.length > 0)
})

function toggleGroup(group: ModuleGroup) {
  group.expanded = !group.expanded
}

// 画布
let uidCounter = 0
const canvasComponents = ref<CanvasComponent[]>([])
const selectedUid = ref<number | null>(null)
const dragIndex = ref<number | null>(null)
const draggingModule = ref<ModuleDef | null>(null)

const selectedComponent = computed(() => {
  if (selectedUid.value === null) return null
  return canvasComponents.value.find(c => c.uid === selectedUid.value) || null
})

function getDefaultProps(type: string): Record<string, any> {
  const map: Record<string, Record<string, any>> = {
    showCategory: {
      style: 'style1',
      categories: [
        { id: 1, name: '人气推荐', displayStyle: 'text', pinnedCoupons: [] },
        { id: 2, name: '美食餐饮', displayStyle: 'text', pinnedCoupons: [] },
        { id: 3, name: '美妆护肤', displayStyle: 'icon', pinnedCoupons: [] },
      ],
      cornerStyle: 'round',
      pagePadding: 12,
      moduleGap: 12,
      bgColor: '#ffffff',
      marginTop: 0,
      marginBottom: 0,
      paddingX: 12,
    },
    couponList: {
      style: 'big',
      count: 5,
      categoryIds: [],
      bgColor: '#f5f5f5',
      marginTop: 0,
      marginBottom: 0,
      paddingX: 12,
    },
    searchBar: {
      placeholder: '搜索优惠券',
      style: 'round',
      bgColor: '#ffffff',
      marginTop: 0,
      marginBottom: 0,
      paddingX: 12,
    },
    banner: {
      text: '热门优惠券限时领取',
      bgColor: '#fff7e6',
      textColor: '#fa8c16',
      marginTop: 0,
      marginBottom: 0,
      paddingX: 12,
    },
    nav: { style: 'grid', items: [], marginTop: 0, marginBottom: 0, paddingX: 12, bgColor: '#ffffff' },
    goods: { count: 4, layout: 'grid2', marginTop: 0, marginBottom: 0, paddingX: 12, bgColor: '#ffffff' },
    grid: { columns: 4, items: [], marginTop: 0, marginBottom: 0, paddingX: 12, bgColor: '#ffffff' },
    doc: { content: '富文本内容', marginTop: 0, marginBottom: 0, paddingX: 12, bgColor: '#ffffff' },
    star: { marginTop: 0, marginBottom: 0, paddingX: 12, bgColor: '#ffffff' },
  }
  return map[type] || { marginTop: 0, marginBottom: 0, paddingX: 12, bgColor: '#ffffff' }
}

function addModuleToCanvas(item: ModuleDef) {
  const comp: CanvasComponent = {
    uid: ++uidCounter,
    type: item.type,
    name: item.name,
    icon: item.icon,
    props: getDefaultProps(item.type),
  }
  canvasComponents.value.push(comp)
  selectedUid.value = comp.uid
}

function selectComponent(uid: number) {
  selectedUid.value = uid
}

function moveUp(index: number) {
  if (index === 0) return
  const arr = canvasComponents.value
  ;[arr[index], arr[index - 1]] = [arr[index - 1], arr[index]]
}

function moveDown(index: number) {
  const arr = canvasComponents.value
  if (index === arr.length - 1) return
  ;[arr[index], arr[index + 1]] = [arr[index + 1], arr[index]]
}

function copyComponent(index: number) {
  const comp = canvasComponents.value[index]
  const newComp: CanvasComponent = {
    ...comp,
    uid: ++uidCounter,
    props: JSON.parse(JSON.stringify(comp.props)),
  }
  canvasComponents.value.splice(index + 1, 0, newComp)
  selectedUid.value = newComp.uid
}

function removeComponent(index: number) {
  canvasComponents.value.splice(index, 1)
  if (selectedUid.value !== null) {
    const comp = canvasComponents.value.find(c => c.uid === selectedUid.value)
    if (!comp) selectedUid.value = null
  }
}

function handleComponentDragStart(e: DragEvent, index: number) {
  dragIndex.value = index
  if (e.dataTransfer) e.dataTransfer.effectAllowed = 'move'
}

function handleComponentDragOver(e: DragEvent, index: number) {
  if (e.dataTransfer) e.dataTransfer.dropEffect = 'move'
}

function handleComponentDrop(e: DragEvent, targetIndex: number) {
  if (dragIndex.value === null || dragIndex.value === targetIndex) return
  const arr = canvasComponents.value
  const item = arr.splice(dragIndex.value, 1)[0]
  arr.splice(targetIndex, 0, item)
  dragIndex.value = null
}

function handleModuleDragStart(e: DragEvent, item: ModuleDef) {
  draggingModule.value = item
  if (e.dataTransfer) e.dataTransfer.effectAllowed = 'copy'
}

function handleCanvasDrop(e: DragEvent) {
  if (draggingModule.value) {
    addModuleToCanvas(draggingModule.value)
    draggingModule.value = null
  }
}

// 分类配置
const availableCategories = ref<CategoryConfig[]>([
  { id: 1, name: '人气推荐', displayStyle: 'text', pinnedCoupons: [] },
  { id: 2, name: '美食餐饮', displayStyle: 'text', pinnedCoupons: [] },
  { id: 3, name: '美妆护肤', displayStyle: 'icon', pinnedCoupons: [] },
])

function addCategory() {
  if (!selectedComponent.value) return
  if (selectedComponent.value.props.categories.length >= 5) {
    ElMessage.warning('最多只能添加5个分类')
    return
  }
  const newId = Date.now() + Math.floor(Math.random() * 1000)
  selectedComponent.value.props.categories.push({ id: newId, name: '新分类', displayStyle: 'text', pinnedCoupons: [] })
}

function removeCategory(idx: number) {
  if (!selectedComponent.value) return
  selectedComponent.value.props.categories.splice(idx, 1)
}

// 优惠券选择
const couponPickerVisible = ref(false)
const pickerTab = ref('coupon')
const couponSearchKey = ref('')
const couponFilterCode = ref('')
const couponFilterType = ref('')
const couponFilterBusiness = ref('')
const couponFilterSource = ref('')
const pickingCategoryIdx = ref(-1)
const pickingSelection = ref<CouponInfo[]>([])

// 优惠券包选择
const packageSearchKey = ref('')
const packageFilterCode = ref('')
const packageFilterCondition = ref('')
const packageFilterSource = ref('')
const pickingPackageSelection = ref<CouponPackageInfo[]>([])

const allCoupons = ref<CouponInfo[]>([
  { id: 1, code: 'Q001', name: '新人大礼包满100减20', type: '满减券', businessType: '购物中心', source: '平台', amount: '¥20', publishTime: '2026-07-20 10:00' },
  { id: 2, code: 'Q002', name: '全场通用95折', type: '折扣券', businessType: '购物中心', source: '平台', amount: '9.5折', publishTime: '2026-07-21 11:30' },
  { id: 3, code: 'Q003', name: '美妆品类满200减50', type: '满减券', businessType: '百货', source: '平台', amount: '¥50', publishTime: '2026-07-22 09:15' },
  { id: 4, code: 'Q004', name: '食品生鲜满69减10', type: '满减券', businessType: '超市', source: '店铺', amount: '¥10', publishTime: '2026-07-23 14:20' },
  { id: 5, code: 'Q005', name: '会员专享兑换券', type: '兑换券', businessType: '购物中心', source: '平台', amount: '兑换', publishTime: '2026-07-24 10:00' },
  { id: 6, code: 'Q006', name: '夏季清凉8折券', type: '折扣券', businessType: '便利店', source: '店铺', amount: '8折', publishTime: '2026-07-19 16:30' },
  { id: 7, code: 'Q007', name: '生鲜满99减15', type: '满减券', businessType: '超市', source: '店铺', amount: '¥15', publishTime: '2026-07-18 08:45' },
  { id: 8, code: 'Q008', name: '家电以旧换新券', type: '满减券', businessType: '百货', source: '平台', amount: '¥200', publishTime: '2026-07-17 13:10' },
  { id: 9, code: 'Q009', name: '餐饮满50减8', type: '满减券', businessType: '购物中心', source: '店铺', amount: '¥8', publishTime: '2026-07-16 18:20' },
  { id: 10, code: 'Q010', name: '美甲美睫通用券', type: '兑换券', businessType: '百货', source: '店铺', amount: '兑换', publishTime: '2026-07-15 11:00' },
])

const allPackages = ref<CouponPackageInfo[]>([
  { id: 1, code: 'B001', name: '新人专享券包', condition: '免费领取', source: '平台', publishTime: '2026-07-20 10:00' },
  { id: 2, code: 'B002', name: '美妆大礼包', condition: '积分兑换', source: '平台', publishTime: '2026-07-21 11:30' },
  { id: 3, code: 'B003', name: '节日促销券包', condition: '免费领取', source: '店铺', publishTime: '2026-07-22 09:15' },
  { id: 4, code: 'B004', name: '会员尊享礼包', condition: '付费购买', source: '平台', publishTime: '2026-07-23 14:20' },
  { id: 5, code: 'B005', name: '周末特惠券包', condition: '免费领取', source: '店铺', publishTime: '2026-07-24 10:00' },
])

const filteredAvailableCoupons = computed(() => {
  return allCoupons.value.filter(c => {
    if (couponSearchKey.value && !c.name.includes(couponSearchKey.value)) return false
    if (couponFilterCode.value && !c.code.includes(couponFilterCode.value)) return false
    if (couponFilterType.value && c.type !== couponFilterType.value) return false
    if (couponFilterBusiness.value && c.businessType !== couponFilterBusiness.value) return false
    if (couponFilterSource.value && c.source !== couponFilterSource.value) return false
    return true
  })
})

const filteredAvailablePackages = computed(() => {
  return allPackages.value.filter(p => {
    if (packageSearchKey.value && !p.name.includes(packageSearchKey.value)) return false
    if (packageFilterCode.value && !p.code.includes(packageFilterCode.value)) return false
    if (packageFilterCondition.value && p.condition !== packageFilterCondition.value) return false
    if (packageFilterSource.value && p.source !== packageFilterSource.value) return false
    return true
  })
})

function openCouponPicker(categoryIdx: number) {
  pickingCategoryIdx.value = categoryIdx
  pickingSelection.value = []
  pickingPackageSelection.value = []
  pickerTab.value = 'coupon'
  couponPickerVisible.value = true
}

function handlePickerSelection(rows: CouponInfo[]) {
  pickingSelection.value = rows
}

function handlePackagePickerSelection(rows: CouponPackageInfo[]) {
  pickingPackageSelection.value = rows
}

function removePinnedCoupon(categoryIdx: number, couponId: number) {
  if (!selectedComponent.value) return
  const cat = selectedComponent.value.props.categories[categoryIdx] as CategoryConfig
  if (cat) {
    cat.pinnedCoupons = cat.pinnedCoupons.filter((c: CouponInfo) => c.id !== couponId)
  }
}

function confirmPickCoupons() {
  if (pickingSelection.value.length === 0 && pickingPackageSelection.value.length === 0) {
    ElMessage.warning('请至少选择一张优惠券或优惠券包')
    return
  }
  if (pickingSelection.value.length > 10) {
    ElMessage.warning('最多可勾选10张优惠券')
    return
  }
  if (!selectedComponent.value) return
  const cat = selectedComponent.value.props.categories[pickingCategoryIdx.value] as CategoryConfig
  if (cat) {
    cat.pinnedCoupons = [...cat.pinnedCoupons, ...pickingSelection.value]
  }
  couponPickerVisible.value = false
  ElMessage.success('已设置置顶券')
}

function handleSaveProperty() {
  ElMessage.success('属性已保存')
}

function handleSaveDraft() {
  ElMessage.success('草稿已保存')
}

function handleSaveAndPublish() {
  ElMessage.success('券排序设置已保存并发布')
  editorVisible.value = false
}

function loadStoreComponents(store: StoreItem) {
  uidCounter = 0
  canvasComponents.value = []
  selectedUid.value = null
  // 默认添加一个展示分类模块
  const def: ModuleDef = { type: 'showCategory', name: '展示分类', icon: Folder }
  const comp: CanvasComponent = {
    uid: ++uidCounter,
    type: def.type,
    name: def.name,
    icon: def.icon,
    props: {
      ...getDefaultProps(def.type),
      categories: [
        {
          id: 1,
          name: '人气推荐',
          displayStyle: 'text',
          pinnedCoupons: [
            { id: 1, name: '新人大礼包满100减20', type: '满减券', amount: '¥20', publishTime: '2026-07-20 10:00' },
            { id: 2, name: '全场通用95折', type: '折扣券', amount: '9.5折', publishTime: '2026-07-21 11:30' },
          ],
        },
        {
          id: 2,
          name: '美食餐饮',
          displayStyle: 'text',
          pinnedCoupons: [
            { id: 9, name: '餐饮满50减8', type: '满减券', amount: '¥8', publishTime: '2026-07-16 18:20' },
          ],
        },
        {
          id: 3,
          name: '美妆护肤',
          displayStyle: 'icon',
          pinnedCoupons: [
            { id: 3, name: '美妆品类满200减50', type: '满减券', amount: '¥50', publishTime: '2026-07-22 09:15' },
          ],
        },
      ],
    },
  }
  canvasComponents.value.push(comp)
  // eslint-disable-next-line no-console
  console.log('加载门店:', store.storeName)
}

// 组件预览
const ComponentPreview = {
  name: 'ComponentPreview',
  props: ['comp', 'store'],
  setup(props: { comp: CanvasComponent; store: StoreItem | null }) {
    return () => {
      const c = props.comp
      const px = c.props.paddingX || 0
      const bg = c.props.bgColor || '#ffffff'
      const style = {
        paddingLeft: px + 'px',
        paddingRight: px + 'px',
        paddingTop: (c.props.marginTop || 0) + 'px',
        paddingBottom: (c.props.marginBottom || 0) + 'px',
        background: bg,
      }

      switch (c.type) {
        case 'showCategory': {
          const categories = c.props.categories || []
          const cornerRadius = c.props.cornerStyle === 'round' ? '8px' : '0'
          const gap = c.props.moduleGap || 12
          return h('div', { style: { ...style } }, [
            h('div', { style: { padding: `${c.props.pagePadding || 12}px 0` } }, [
              // 标签栏
              h('div', {
                style: {
                  display: 'flex',
                  gap: '12px',
                  borderBottom: '1px solid #f0f0f0',
                  marginBottom: '12px',
                  overflowX: 'auto',
                },
              }, categories.map((cat: CategoryConfig, i: number) =>
                h('div', {
                  key: i,
                  style: {
                    padding: '8px 4px',
                    fontSize: '14px',
                    fontWeight: i === 0 ? '600' : '400',
                    color: i === 0 ? '#409eff' : '#666',
                    borderBottom: i === 0 ? '2px solid #409eff' : '2px solid transparent',
                    whiteSpace: 'nowrap',
                  },
                }, cat.name),
              )),
              // 当前分类下的置顶券
              h('div', {
                style: {
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: gap + 'px',
                },
              }, (categories[0]?.pinnedCoupons || []).map((coupon: CouponInfo, idx: number) =>
                h('div', {
                  key: idx,
                  style: {
                    background: 'linear-gradient(135deg, #ff7875, #ff4d4f)',
                    borderRadius: cornerRadius,
                    padding: '10px',
                    color: '#fff',
                    position: 'relative',
                  },
                }, [
                  h('div', { style: { fontSize: '18px', fontWeight: 'bold' } }, coupon.amount),
                  h('div', { style: { fontSize: '11px', opacity: 0.9, marginTop: '2px' } }, coupon.name),
                  h('div', {
                    style: {
                      position: 'absolute',
                      top: '4px',
                      right: '4px',
                      background: 'rgba(255,255,255,0.3)',
                      padding: '1px 5px',
                      borderRadius: '6px',
                      fontSize: '9px',
                    },
                  }, '置顶'),
                ]),
              )),
              (categories[0]?.pinnedCoupons || []).length === 0
                ? h('div', {
                    style: {
                      gridColumn: '1 / span 2',
                      textAlign: 'center',
                      color: '#999',
                      fontSize: '12px',
                      padding: '20px 0',
                    },
                  }, '该分类下暂无置顶优惠券')
                : null,
            ]),
          ])
        }
        case 'couponList': {
          return h('div', { style }, [
            h('div', { style: { fontSize: '14px', fontWeight: 'bold', marginBottom: '8px', color: '#333' } }, '热门优惠券'),
            h('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' } },
              [1, 2, 3, 4].slice(0, c.props.count || 4).map((i: number) =>
                h('div', {
                  key: i,
                  style: {
                    background: 'linear-gradient(135deg, #ff7875, #ff4d4f)',
                    borderRadius: '6px',
                    padding: '8px',
                    color: '#fff',
                    textAlign: 'center',
                  },
                }, [
                  h('div', { style: { fontSize: '16px', fontWeight: 'bold' } }, '¥20'),
                  h('div', { style: { fontSize: '10px', opacity: 0.9, marginTop: '2px' } }, '满100可用'),
                ]),
              ),
            ),
          ])
        }
        case 'searchBar': {
          return h('div', { style }, [
            h('div', {
              style: {
                background: c.props.style === 'round' ? '#f5f5f5' : '#fff',
                borderRadius: c.props.style === 'round' ? '20px' : '4px',
                padding: '8px 12px',
                textAlign: 'center',
                color: '#999',
                fontSize: '12px',
                border: c.props.style === 'square' ? '1px solid #e8e8e8' : 'none',
              },
            }, `🔍 ${c.props.placeholder}`),
          ])
        }
        case 'banner': {
          return h('div', { style: { ...style, background: c.props.bgColor } }, [
            h('div', {
              style: {
                padding: '8px 0',
                color: c.props.textColor,
                fontSize: '12px',
                textAlign: 'center',
              },
            }, `📢 ${c.props.text}`),
          ])
        }
        default:
          return h('div', {
            style: { padding: '12px', textAlign: 'center', color: '#999', fontSize: '12px', background: '#f9f9f9', borderRadius: '4px' },
          }, `${c.name} 模块预览`)
      }
    }
  },
}

onMounted(() => {
  // 初始化
})
</script>

<style scoped lang="scss">
.coupon-sort-page {
  padding: 16px;
  background: #f5f7fa;
  min-height: 100vh;
}

.intro-card {
  margin-bottom: 12px;
  .intro-text {
    font-size: 13px;
    line-height: 1.6;
    color: #606266;
  }
}

.filter-bar {
  background: #fff;
  padding: 16px 16px 0;
  border-radius: 4px;
  margin-bottom: 12px;
}

.table-container {
  background: #fff;
  padding: 16px;
  border-radius: 4px;
  margin-bottom: 16px;
}

.bottom-action {
  background: #fff;
  padding: 16px;
  border-radius: 4px;
  display: flex;
  justify-content: center;
}

.sort-editor-dialog {
  :deep(.el-dialog__body) {
    padding: 0;
  }
}

.sort-editor {
  display: flex;
  height: 75vh;
  border-top: 1px solid #e6e6e6;
}

.editor-left {
  width: 220px;
  border-right: 1px solid #e6e6e6;
  background: #fafafa;
  display: flex;
  flex-direction: column;

  .panel-header {
    padding: 12px 16px;
    font-size: 14px;
    font-weight: 600;
    color: #333;
    background: #fff;
    border-bottom: 1px solid #e6e6e6;
  }

  .module-search {
    padding: 8px 12px;
    background: #fff;
  }

  .module-list {
    flex: 1;
    overflow-y: auto;
    padding-bottom: 12px;
  }
}

.module-group {
  .group-header {
    display: flex;
    align-items: center;
    padding: 8px 12px;
    cursor: pointer;
    font-size: 13px;
    font-weight: 500;
    color: #333;
    user-select: none;

    &:hover {
      background: #f0f0f0;
    }

    .arrow {
      margin-right: 6px;
      transition: transform 0.2s;
      font-size: 12px;

      &.expanded {
        transform: rotate(90deg);
      }
    }

    .group-count {
      margin-left: auto;
      font-size: 11px;
      color: #999;
      background: #fff;
      border-radius: 10px;
      padding: 0 6px;
    }
  }

  .group-items {
    padding: 4px 8px;
  }
}

.module-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  background: #fff;
  border-radius: 4px;
  cursor: grab;
  font-size: 13px;
  color: #555;
  margin-bottom: 4px;
  transition: all 0.2s;
  border: 1px solid #f0f0f0;

  &:hover {
    background: #ecf5ff;
    color: #409eff;
    border-color: #409eff;
  }

  &:active {
    cursor: grabbing;
  }
}

.editor-center {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 24px;
  overflow-y: auto;
  background: #f0f2f5;
}

.phone-frame {
  width: 375px;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  min-height: 600px;

  .phone-statusbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 8px 16px;
    background: #fff;
    font-size: 12px;
    color: #333;
  }

  .phone-nav {
    height: 44px;
    line-height: 44px;
    text-align: center;
    font-size: 16px;
    font-weight: 600;
    border-bottom: 1px solid #f0f0f0;
  }

  .phone-canvas {
    min-height: 500px;
    background: #f5f5f5;
    position: relative;
  }
}

.canvas-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 16px;
  color: #c0c4cc;

  p {
    margin-top: 8px;
    font-size: 13px;
  }

  .empty-tip {
    font-size: 11px;
    color: #909399;
    margin-top: 4px;
  }
}

.canvas-component {
  position: relative;
  cursor: pointer;
  border: 2px solid transparent;

  &:hover {
    border-color: #a0cfff;
  }

  &.selected {
    border-color: #409eff;
  }

  .component-toolbar {
    position: absolute;
    top: 4px;
    right: 4px;
    z-index: 10;
  }
}

.editor-right {
  width: 340px;
  border-left: 1px solid #e6e6e6;
  background: #fff;
  display: flex;
  flex-direction: column;

  .panel-header {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 12px 16px;
    font-size: 14px;
    font-weight: 600;
    color: #333;
    border-bottom: 1px solid #f0f0f0;
  }

  .panel-scroll {
    flex: 1;
    overflow-y: auto;
    padding: 12px 16px;
  }

  .panel-empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    flex: 1;
    color: #c0c4cc;

    p {
      margin-top: 8px;
      font-size: 13px;
    }
  }

  .panel-save {
    margin-top: 16px;
    padding-top: 12px;
    border-top: 1px solid #f0f0f0;
    text-align: right;
  }
}

.category-list-config {
  width: 100%;
}

.category-item {
  background: #fafafa;
  border: 1px solid #f0f0f0;
  border-radius: 6px;
  padding: 10px;
  margin-bottom: 8px;
}

.category-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;

  .category-label {
    font-size: 13px;
    font-weight: 500;
    color: #409eff;
  }
}

.sub-form-item {
  margin-bottom: 8px;
}

.coupon-pick {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  align-items: center;
  width: 100%;

  .coupon-tag {
    margin-right: 4px;
  }
}

.picker-filter {
  margin-bottom: 12px;
}
</style>
