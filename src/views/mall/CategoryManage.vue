<template>
  <div class="decorate-editor">
    <!-- 顶部标题栏 -->
    <div class="editor-header">
      <div class="header-left">
        <span class="page-title">分类管理</span>
        <el-tag type="info" effect="plain" style="margin-left: 12px">优惠券展示分类</el-tag>
      </div>
      <div class="header-right">
        <el-button @click="handlePreview"><el-icon><View /></el-icon>预览</el-button>
        <el-button @click="handleReset"><el-icon><RefreshLeft /></el-icon>重置</el-button>
        <el-button type="primary" @click="handleSave"><el-icon><Check /></el-icon>保存</el-button>
        <el-button type="success" @click="handlePublish"><el-icon><Promotion /></el-icon>立即发布</el-button>
      </div>
    </div>

    <!-- 三栏装修编辑器主体 -->
    <div class="editor-body">
      <!-- 左侧模块库 -->
      <div class="module-library">
        <div class="library-title">模块（拖拽使用）</div>
        <el-input
          v-model="moduleKeyword"
          placeholder="搜索模块"
          prefix-icon="Search"
          clearable
          size="small"
          style="margin: 0 12px 12px; width: calc(100% - 24px)"
        />
        <div class="library-scroll">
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
                <span class="module-name">{{ item.name }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 中间手机预览画布 -->
      <div class="canvas-area">
        <div class="phone-frame">
          <div class="phone-statusbar">
            <span class="status-time">9:41 AM</span>
            <span class="status-icons">
              <span class="battery">100%</span>
              <span>📶</span>
            </span>
          </div>
          <div class="phone-nav">分类管理</div>
          <div
            class="phone-canvas"
            ref="canvasRef"
            @dragover.prevent
            @drop="handleCanvasDrop"
          >
            <div v-if="canvasComponents.length === 0" class="canvas-empty">
              <el-icon size="40" color="#c0c4cc"><Plus /></el-icon>
              <p>将左侧模块拖到此处，或点击模块添加</p>
              <p class="empty-tip">提示：可拖入"展示分类"模块管理优惠券的展示分类</p>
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
              <component-preview :comp="comp" />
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
      <div class="property-panel">
        <div v-if="!selectedComponent" class="panel-empty">
          <el-icon size="32" color="#c0c4cc"><Setting /></el-icon>
          <p>请选择画布中的模块</p>
        </div>
        <template v-else>
          <div class="panel-title">
            <el-icon><component :is="selectedComponent.icon" /></el-icon>
            <span>{{ selectedComponent.name }}</span>
          </div>
          <div class="panel-scroll">
            <el-form label-width="90px" size="small">
              <!-- 展示分类模块专属属性 -->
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
                      <el-form-item v-if="selectedComponent.props.style === 'style1'" label="副标题" :label-width="'60px'" class="sub-form-item">
                        <el-input v-model="cat.subtitle" placeholder="如：精选好券推荐" size="small" />
                      </el-form-item>
                      <el-form-item label="显示样式" :label-width="'60px'" class="sub-form-item">
                        <el-radio-group v-model="cat.displayStyle" size="small">
                          <el-radio-button label="text">文字</el-radio-button>
                          <el-radio-button label="icon">图标</el-radio-button>
                        </el-radio-group>
                      </el-form-item>
                      <el-form-item label="图标" :label-width="'60px'" class="sub-form-item" v-if="cat.displayStyle === 'icon'">
                        <el-input v-model="cat.icon" placeholder="图标URL或类名" size="small" />
                      </el-form-item>
                      <el-form-item label="排序" :label-width="'60px'" class="sub-form-item">
                        <el-input-number v-model="cat.sort" :min="1" :max="999" size="small" />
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

              <!-- 优惠券列表 -->
              <template v-if="selectedComponent.type === 'couponList'">
                <el-form-item label="列表样式">
                  <el-radio-group v-model="selectedComponent.props.style">
                    <el-radio-button label="big">大图</el-radio-button>
                    <el-radio-button label="list">列表</el-radio-button>
                  </el-radio-group>
                </el-form-item>
                <el-form-item label="显示数量">
                  <el-input-number v-model="selectedComponent.props.count" :min="1" :max="20" />
                </el-form-item>
                <el-form-item label="背景颜色">
                  <el-color-picker v-model="selectedComponent.props.bgColor" />
                </el-form-item>
              </template>

              <!-- 搜索栏 -->
              <template v-if="selectedComponent.type === 'searchBar'">
                <el-form-item label="占位文字">
                  <el-input v-model="selectedComponent.props.placeholder" placeholder="搜索优惠券" />
                </el-form-item>
                <el-form-item label="搜索样式">
                  <el-radio-group v-model="selectedComponent.props.style">
                    <el-radio-button label="round">圆角</el-radio-button>
                    <el-radio-button label="square">直角</el-radio-button>
                  </el-radio-group>
                </el-form-item>
              </template>

              <!-- 公告 -->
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
                <el-button type="primary" @click="handlePropertySave">保存</el-button>
              </div>
            </el-form>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, h, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  ArrowRight, ArrowUp, ArrowDown, CopyDocument, Delete, Plus, Setting,
  Search, Picture, Menu, Goods, Ticket, ChatDotRound, Promotion, Folder,
  Check, View, RefreshLeft, Grid, Document, Star, Filter,
} from '@element-plus/icons-vue'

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

interface CategoryConfig {
  name: string
  displayStyle: string
  icon: string
  sort: number
}

interface CanvasComponent {
  uid: number
  type: string
  name: string
  icon: any
  props: Record<string, any>
}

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
      { type: 'filter', name: '筛选器', icon: Filter },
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
        { name: '人气推荐', subtitle: '精选好券推荐', displayStyle: 'text', icon: '', sort: 1 },
        { name: '美食餐饮', subtitle: '美食专属优惠', displayStyle: 'text', icon: '', sort: 2 },
        { name: '美妆护肤', subtitle: '美妆护肤精选', displayStyle: 'icon', icon: '🧴', sort: 3 },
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
    filter: { marginTop: 0, marginBottom: 0, paddingX: 12, bgColor: '#ffffff' },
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

function addCategory() {
  if (!selectedComponent.value) return
  if (selectedComponent.value.props.categories.length >= 5) {
    ElMessage.warning('最多只能添加5个分类')
    return
  }
  const idx = selectedComponent.value.props.categories.length + 1
  selectedComponent.value.props.categories.push({
    name: `分类${idx}`,
    subtitle: '',
    displayStyle: 'text',
    icon: '',
    sort: idx,
  })
}

function removeCategory(idx: number) {
  if (!selectedComponent.value) return
  selectedComponent.value.props.categories.splice(idx, 1)
}

function handlePropertySave() {
  ElMessage.success('属性已保存')
}

function handleSave() {
  ElMessage.success('分类配置已保存')
}

function handlePublish() {
  ElMessage.success('分类配置已发布')
}

function handlePreview() {
  ElMessage.info('预览功能已打开')
}

function handleReset() {
  ElMessageBox.confirm('确定要重置画布吗？所有未保存的修改将丢失', '提示', { type: 'warning' })
    .then(() => {
      loadDefaultData()
      ElMessage.success('已重置')
    })
    .catch(() => {})
}

function loadDefaultData() {
  uidCounter = 0
  canvasComponents.value = []
  selectedUid.value = null
  const def: ModuleDef = { type: 'showCategory', name: '展示分类', icon: Folder }
  const comp: CanvasComponent = {
    uid: ++uidCounter,
    type: def.type,
    name: def.name,
    icon: def.icon,
    props: {
      ...getDefaultProps(def.type),
    },
  }
  canvasComponents.value.push(comp)
}

// 组件预览
const ComponentPreview = {
  name: 'ComponentPreview',
  props: ['comp'],
  setup(props: { comp: CanvasComponent }) {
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
              h('div', { style: { fontSize: '14px', fontWeight: '600', marginBottom: '8px', color: '#333' } }, '展示分类'),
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
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                  },
                }, [
                  cat.displayStyle === 'icon' && cat.icon ? h('span', null, cat.icon) : null,
                  h('div', null, [
                    h('div', null, cat.name),
                    c.props.style === 'style1' && cat.subtitle ? h('div', { style: { fontSize: '11px', color: '#999', fontWeight: '400' } }, cat.subtitle) : null,
                  ]),
                ]),
              )),
              // 占位内容
              h('div', {
                style: {
                  background: '#fafafa',
                  borderRadius: cornerRadius,
                  padding: '24px 16px',
                  textAlign: 'center',
                  color: '#999',
                  fontSize: '12px',
                },
              }, `该分类下展示的优惠券（已设置 ${categories.length} 个分类）`),
            ]),
          ])
        }
        case 'couponList': {
          return h('div', { style }, [
            h('div', { style: { fontSize: '14px', fontWeight: 'bold', marginBottom: '8px', color: '#333' } }, '优惠券列表'),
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
  loadDefaultData()
})
</script>

<style scoped lang="scss">
.decorate-editor {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: #f0f2f5;
}

.editor-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  height: 56px;
  background: #fff;
  border-bottom: 1px solid #e8e8e8;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
  z-index: 10;

  .header-left {
    display: flex;
    align-items: center;
  }

  .header-right {
    display: flex;
    gap: 8px;
  }

  .page-title {
    font-size: 16px;
    font-weight: 600;
    color: #303133;
  }
}

.editor-body {
  display: flex;
  flex: 1;
  overflow: hidden;
}

.module-library {
  width: 220px;
  background: #fff;
  border-right: 1px solid #e8e8e8;
  display: flex;
  flex-direction: column;

  .library-title {
    padding: 12px 16px;
    font-size: 14px;
    font-weight: 600;
    color: #333;
    border-bottom: 1px solid #f0f0f0;
  }

  .library-scroll {
    flex: 1;
    overflow-y: auto;
    padding-bottom: 12px;
  }
}

.module-group {
  .group-header {
    display: flex;
    align-items: center;
    padding: 8px 16px;
    cursor: pointer;
    font-size: 13px;
    font-weight: 500;
    color: #333;
    user-select: none;

    &:hover {
      background: #f5f7fa;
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
      font-size: 12px;
      color: #999;
      background: #f0f0f0;
      border-radius: 10px;
      padding: 0 8px;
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
  border-radius: 6px;
  cursor: grab;
  font-size: 13px;
  color: #555;
  transition: all 0.2s;
  border: 1px solid #f0f0f0;
  background: #fff;
  margin-bottom: 4px;

  &:hover {
    background: #ecf5ff;
    color: #409eff;
    border-color: #409eff;
  }

  &:active {
    cursor: grabbing;
  }

  .module-name {
    flex: 1;
  }
}

.canvas-area {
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

.property-panel {
  width: 340px;
  background: #fff;
  border-left: 1px solid #e8e8e8;
  display: flex;
  flex-direction: column;

  .panel-title {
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
</style>
