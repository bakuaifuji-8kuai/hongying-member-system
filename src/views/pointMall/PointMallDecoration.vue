<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" class="filter-form">
        <el-form-item label="装修名称">
          <el-input v-model="filterName" placeholder="请输入装修名称" style="width: 180px" clearable @keyup.enter="handleSearch" />
        </el-form-item>
        <el-form-item label="装修状态">
          <el-select v-model="filterStatus" placeholder="全部" style="width: 120px" clearable>
            <el-option label="全部" value="" />
            <el-option label="草稿" value="草稿" />
            <el-option label="装修中" value="装修中" />
            <el-option label="已发布" value="已发布" />
            <el-option label="已下线" value="已下线" />
          </el-select>
        </el-form-item>
        <el-form-item label="创建时间">
          <el-date-picker
            v-model="filterCreateTime"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            style="width: 260px"
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">筛选</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <el-tabs v-model="activeTab" class="content-tabs">
      <el-tab-pane label="全部" name="all" />
      <el-tab-pane label="草稿" name="草稿" />
      <el-tab-pane label="装修中" name="装修中" />
      <el-tab-pane label="已发布" name="已发布" />
      <el-tab-pane label="已下线" name="已下线" />
    </el-tabs>

    <div class="action-bar">
      <el-button type="primary" @click="openCreateDialog">
        <el-icon><Plus /></el-icon>新建装修
      </el-button>
      <el-button type="success" @click="handleExport">
        <el-icon><Download /></el-icon>导出
      </el-button>
    </div>

    <div class="table-container">
      <el-table :data="pagedData" v-loading="loading" stripe>
        <el-table-column prop="name" label="装修名称" min-width="160" show-overflow-tooltip />
        <el-table-column prop="version" label="版本号" width="90" align="center" />
        <el-table-column prop="status" label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)" size="small">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="预览" width="80" align="center">
          <template #default="{ row }">
            <el-image :src="row.preview" style="width: 40px; height: 56px" fit="cover" :preview-src-list="[row.preview]" />
          </template>
        </el-table-column>
        <el-table-column prop="creator" label="创建人" width="100" />
        <el-table-column prop="createTime" label="创建时间" width="170" />
        <el-table-column label="操作" width="280" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="openViewDialog(row)">查看</el-button>
            <el-button type="warning" link size="small" @click="openEditDialog(row)">编辑</el-button>
            <el-button type="success" link size="small" @click="openDecorateDialog(row)">装修</el-button>
            <el-dropdown @command="(cmd: string) => handleCommand(cmd, row)">
              <el-button type="info" link size="small">更多<el-icon class="el-icon--right"><ArrowDown /></el-icon></el-button>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item v-if="row.status === '草稿' || row.status === '装修中'" command="publish">发布</el-dropdown-item>
                  <el-dropdown-item v-if="row.status === '已发布'" command="offline">下线</el-dropdown-item>
                  <el-dropdown-item command="copy">复制</el-dropdown-item>
                  <el-dropdown-item command="delete" divided>删除</el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <div class="pagination-container">
      <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :page-sizes="[10, 20, 50]"
        :total="filteredData.length"
        layout="total, sizes, prev, pager, next, jumper"
        background
      />
    </div>

    <!-- 新建/编辑装修弹窗 -->
    <el-dialog v-model="formDialogVisible" :title="formDialogTitle" width="520px" :close-on-click-modal="false" @close="resetForm">
      <el-form ref="formRef" :model="formData" :rules="formRules" label-width="100px">
        <el-form-item label="装修名称" prop="name">
          <el-input v-model="formData.name" placeholder="请输入装修名称" maxlength="30" show-word-limit />
        </el-form-item>
        <el-form-item label="模板类型" prop="templateType" v-if="formMode === 'create'">
          <el-select v-model="formData.templateType" placeholder="请选择模板类型" style="width: 100%">
            <el-option label="默认模板" value="default" />
            <el-option label="活动模板" value="activity" />
            <el-option label="节日模板" value="festival" />
            <el-option label="简约模板" value="simple" />
          </el-select>
        </el-form-item>
        <el-form-item label="装修状态" prop="status">
          <el-select v-model="formData.status" placeholder="请选择状态" style="width: 100%">
            <el-option label="草稿" value="草稿" />
            <el-option label="装修中" value="装修中" />
            <el-option label="已发布" value="已发布" />
            <el-option label="已下线" value="已下线" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="formDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleFormSubmit">确定</el-button>
      </template>
    </el-dialog>

    <!-- 查看弹窗 -->
    <el-dialog v-model="viewDialogVisible" title="装修预览" width="420px">
      <div class="view-dialog-content" v-if="viewData">
        <div class="view-preview">
          <img :src="viewData.preview" alt="预览" />
        </div>
        <el-descriptions :column="1" border size="small" class="view-desc">
          <el-descriptions-item label="装修名称">{{ viewData.name }}</el-descriptions-item>
          <el-descriptions-item label="版本号">{{ viewData.version }}</el-descriptions-item>
          <el-descriptions-item label="状态">
            <el-tag :type="getStatusType(viewData.status)" size="small">{{ viewData.status }}</el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="模板类型">{{ getTemplateLabel(viewData.templateType) }}</el-descriptions-item>
          <el-descriptions-item label="创建人">{{ viewData.creator }}</el-descriptions-item>
          <el-descriptions-item label="创建时间">{{ viewData.createTime }}</el-descriptions-item>
        </el-descriptions>
        <div class="view-components" v-if="viewData.components && viewData.components.length">
          <div class="view-section-title">页面组件 ({{ viewData.components.length }})</div>
          <div class="view-component-list">
            <div v-for="(comp, idx) in viewData.components" :key="comp.id" class="view-component-item">
              <span class="comp-index">{{ idx + 1 }}</span>
              <span class="comp-name">{{ getComponentLabel(comp.type) }}</span>
            </div>
          </div>
        </div>
      </div>
      <template #footer>
        <el-button @click="viewDialogVisible = false">关闭</el-button>
      </template>
    </el-dialog>

    <!-- 装修编辑器弹窗 -->
    <el-dialog v-model="editorDialogVisible" :title="editorTitle" width="1200px" top="5vh" :close-on-click-modal="false" class="editor-dialog">
      <div class="editor-layout" v-if="editorData">
        <!-- 左侧组件面板 -->
        <div class="editor-left">
          <div class="panel-title">组件面板</div>
          <div class="component-list">
            <div
              v-for="comp in componentList"
              :key="comp.type"
              class="component-item"
              draggable="true"
              @dragstart="handleDragStart($event, comp.type)"
              @dragend="handleDragEnd"
            >
              <el-icon class="comp-icon"><component :is="comp.icon" /></el-icon>
              <span>{{ comp.label }}</span>
            </div>
          </div>
          <div class="panel-tip">拖拽组件到右侧画布</div>
        </div>

        <!-- 中间画布区域 -->
        <div class="editor-center">
          <div class="canvas-header">
            <span>页面预览</span>
            <el-button type="primary" size="small" @click="previewEditor" :icon="View">预览效果</el-button>
          </div>
          <div
            class="canvas-area"
            @dragover.prevent
            @drop="handleDrop"
          >
            <div
              v-if="editorData.components.length === 0"
              class="canvas-empty"
            >
              <el-icon :size="48"><Plus /></el-icon>
              <p>从左侧拖拽组件到此处</p>
            </div>
            <div
              v-for="(comp, index) in editorData.components"
              :key="comp.id"
              class="canvas-component"
              :class="{ active: selectedComponentId === comp.id }"
              @click.stop="selectComponent(comp.id)"
              @dragover.prevent
              @drop.stop="handleDropOnComponent($event, index)"
            >
              <div class="component-toolbar">
                <el-icon class="drag-icon" title="拖拽排序" @click.stop><Rank /></el-icon>
                <el-icon class="delete-icon" title="删除" @click.stop="removeComponent(index)"><Delete /></el-icon>
              </div>
              <div class="component-body">
                <component-renderer :comp="comp" />
              </div>
            </div>
          </div>
        </div>

        <!-- 右侧属性面板 -->
        <div class="editor-right">
          <div class="panel-title">属性配置</div>
          <div v-if="selectedComponent" class="property-panel">
            <div class="property-title">{{ getComponentLabel(selectedComponent.type) }}</div>
            <div class="property-item" v-if="selectedComponent.type === 'banner'">
              <label>Banner 图片</label>
              <div class="banner-list">
                <div v-for="(img, i) in selectedComponent.props.images" :key="i" class="banner-upload-item">
                  <el-image :src="img" fit="cover" class="banner-preview" />
                  <el-icon class="banner-del" @click="removeBannerImage(i)"><Close /></el-icon>
                </div>
                <el-button size="small" @click="addBannerImage">+ 添加</el-button>
              </div>
            </div>
            <div class="property-item" v-else-if="selectedComponent.type === 'productGroup'">
              <label>分组标题</label>
              <el-input v-model="selectedComponent.props.title" placeholder="请输入分组标题" />
            </div>
            <div class="property-item" v-else-if="selectedComponent.type === 'couponZone'">
              <label>专区名称</label>
              <el-input v-model="selectedComponent.props.title" placeholder="请输入专区名称" />
              <label>显示数量</label>
              <el-input-number v-model="selectedComponent.props.count" :min="1" :max="10" />
            </div>
            <div class="property-item" v-else-if="selectedComponent.type === 'parkingTicketZone'">
              <label>专区名称</label>
              <el-input v-model="selectedComponent.props.title" placeholder="请输入专区名称" />
            </div>
            <div class="property-item" v-else-if="selectedComponent.type === 'activityEntry'">
              <label>入口名称</label>
              <el-input v-model="selectedComponent.props.title" placeholder="请输入入口名称" />
              <label>跳转链接</label>
              <el-input v-model="selectedComponent.props.link" placeholder="请输入跳转链接" />
            </div>
            <div class="property-item" v-else-if="selectedComponent.type === 'announcement'">
              <label>公告内容</label>
              <el-input v-model="selectedComponent.props.content" type="textarea" :rows="3" placeholder="请输入公告内容" />
            </div>
            <div class="property-item" v-else-if="selectedComponent.type === 'pointsRank'">
              <label>榜单标题</label>
              <el-input v-model="selectedComponent.props.title" placeholder="请输入榜单标题" />
              <label>显示人数</label>
              <el-input-number v-model="selectedComponent.props.count" :min="3" :max="20" />
            </div>
          </div>
          <div v-else class="property-empty">
            <el-icon :size="36"><InfoFilled /></el-icon>
            <p>请选择画布中的组件</p>
          </div>
        </div>
      </div>
      <template #footer>
        <el-button :icon="Monitor" @click="openQrDialog">预览二维码</el-button>
        <el-button @click="editorDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleEditorSave">保存装修</el-button>
      </template>
    </el-dialog>

    <!-- 编辑器预览弹窗 -->
    <el-dialog v-model="previewDialogVisible" title="页面预览" width="380px" align-center>
      <div class="preview-container" v-if="editorData">
        <div class="preview-phone">
          <div class="phone-screen">
            <div v-for="comp in editorData.components" :key="comp.id" class="preview-comp">
              <component-renderer :comp="comp" preview />
            </div>
            <div v-if="editorData.components.length === 0" class="preview-empty">暂无组件</div>
          </div>
        </div>
      </div>
      <template #footer>
        <el-button @click="previewDialogVisible = false">关闭</el-button>
      </template>
    </el-dialog>

    <!-- 预览二维码弹窗 -->
    <el-dialog
      v-model="qrDialogVisible"
      title="页面预览 · 二维码与短链"
      width="480px"
      :close-on-click-modal="false"
    >
      <div class="qr-dialog-content" style="text-align: center; padding: 16px 0;">
        <div v-if="qrLoading" style="color: #909399; padding: 40px 0;">
          <el-icon class="is-loading" :size="24"><Loading /></el-icon>
          <span style="margin-left: 8px;">生成二维码中...</span>
        </div>
        <template v-else>
          <div class="qr-code-wrap" style="display: inline-block; padding: 12px; border: 1px solid #ebeef5; border-radius: 8px; margin-bottom: 16px;">
            <canvas ref="qrCanvasRef"></canvas>
          </div>
          <div style="font-size: 14px; color: #606266; margin-bottom: 12px;">
            积分商城装修预览
          </div>
          <div class="short-url-block" style="margin-bottom: 12px;">
            <div style="font-size: 12px; color: #909399; margin-bottom: 4px;">短链接</div>
            <div style="display: flex; gap: 8px; align-items: center; justify-content: center;">
              <el-input v-model="qrShortUrl" readonly size="small" style="max-width: 280px;" />
              <el-button size="small" :icon="DocumentCopy" @click="copyText(qrShortUrl)">复制</el-button>
            </div>
          </div>
          <div class="full-url-block">
            <div style="font-size: 12px; color: #909399; margin-bottom: 4px;">完整链接</div>
            <div style="font-size: 12px; color: #606266; word-break: break-all; max-height: 48px; overflow: auto;">
              {{ qrFullUrl }}
            </div>
          </div>
        </template>
      </div>
      <template #footer>
        <el-button @click="qrDialogVisible = false">关闭</el-button>
        <el-button type="primary" :icon="View" @click="openInNewTab">在新标签打开</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, reactive, onMounted, watch, h, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  Plus, Download, ArrowDown, View, Rank, Delete, Close, InfoFilled,
  Picture, Goods, Tickets, Van, Promotion, Bell, Trophy,
  Monitor, Loading, DocumentCopy,
} from '@element-plus/icons-vue'
import QRCode from 'qrcode'

/* ============ 类型定义 ============ */
interface DecorationComponent {
  id: string
  type: string
  props: Record<string, any>
}

interface DecorationItem {
  id: number
  name: string
  version: string
  status: string
  templateType: string
  preview: string
  creator: string
  createTime: string
  components: DecorationComponent[]
}

type FormMode = 'create' | 'edit'

/* ============ 常量 ============ */
const STORAGE_KEY = 'point_mall_decorations'
const router = useRouter()
const TEMPLATE_LABELS: Record<string, string> = {
  default: '默认模板',
  activity: '活动模板',
  festival: '节日模板',
  simple: '简约模板',
}

/* ============ 组件配置 ============ */
const componentList = [
  { type: 'banner', label: 'Banner轮播', icon: Picture },
  { type: 'productGroup', label: '商品分组', icon: Goods },
  { type: 'couponZone', label: '优惠券专区', icon: Tickets },
  { type: 'parkingTicketZone', label: '停车券专区', icon: Van },
  { type: 'activityEntry', label: '活动入口', icon: Promotion },
  { type: 'announcement', label: '公告栏', icon: Bell },
  { type: 'pointsRank', label: '积分排行榜', icon: Trophy },
]

function getComponentLabel(type: string) {
  const found = componentList.find(c => c.type === type)
  return found ? found.label : type
}

/* ============ localStorage 持久化 ============ */
function loadFromStorage(): DecorationItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const data = JSON.parse(raw)
      if (Array.isArray(data)) return data
    }
  } catch {}
  return getDefaultData()
}

function saveToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tableData.value))
}

function getDefaultData(): DecorationItem[] {
  return [
    {
      id: 1, name: '积分商城首页装修 V2.0', version: 'V2.0', status: '已发布',
      templateType: 'default', preview: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=积分商城首页装修预览图&image_size=portrait_4_3',
      creator: 'admin', createTime: '2026-07-01 10:30',
      components: [
        { id: 'c1', type: 'banner', props: { images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=banner1&image_size=landscape_16_9'] } },
        { id: 'c2', type: 'productGroup', props: { title: '热门兑换' } },
        { id: 'c3', type: 'announcement', props: { content: '欢迎来到积分商城' } },
      ],
    },
    {
      id: 2, name: '积分商城活动专区', version: 'V1.2', status: '已发布',
      templateType: 'activity', preview: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=积分商城活动专区预览&image_size=portrait_4_3',
      creator: '张三', createTime: '2026-06-15 14:20',
      components: [
        { id: 'c1', type: 'activityEntry', props: { title: '夏日特惠', link: '/activity/summer' } },
        { id: 'c2', type: 'couponZone', props: { title: '限时优惠券', count: 5 } },
      ],
    },
    {
      id: 3, name: '积分商城优惠券专区', version: 'V1.0', status: '装修中',
      templateType: 'activity', preview: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=积分商城优惠券专区&image_size=portrait_4_3',
      creator: '李四', createTime: '2026-07-20 09:15',
      components: [
        { id: 'c1', type: 'couponZone', props: { title: '超值券包', count: 3 } },
      ],
    },
    {
      id: 4, name: '积分商城默认模板', version: 'V3.0', status: '草稿',
      templateType: 'simple', preview: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=积分商城默认模板&image_size=portrait_4_3',
      creator: 'admin', createTime: '2026-07-25 16:40',
      components: [],
    },
    {
      id: 5, name: '积分商城停车券专区', version: 'V1.0', status: '已下线',
      templateType: 'default', preview: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=积分商城停车券专区&image_size=portrait_4_3',
      creator: '王五', createTime: '2026-05-10 11:00',
      components: [
        { id: 'c1', type: 'parkingTicketZone', props: { title: '停车缴费' } },
        { id: 'c2', type: 'pointsRank', props: { title: '停车积分榜', count: 10 } },
      ],
    },
  ]
}

/* ============ 状态 ============ */
const loading = ref(false)
const currentPage = ref(1)
const pageSize = ref(10)

const filterName = ref('')
const filterStatus = ref('')
const filterCreateTime = ref('')
const activeTab = ref('all')

const tableData = ref<DecorationItem[]>([])

/* ============ 筛选 & 分页 ============ */
const filteredData = computed(() => {
  let data = tableData.value
  if (activeTab.value !== 'all') {
    data = data.filter(i => i.status === activeTab.value)
  }
  if (filterName.value) {
    data = data.filter(i => i.name.includes(filterName.value))
  }
  if (filterStatus.value) {
    data = data.filter(i => i.status === filterStatus.value)
  }
  if (filterCreateTime.value && filterCreateTime.value.length === 2) {
    const [start, end] = filterCreateTime.value
    data = data.filter(i => {
      const t = i.createTime.slice(0, 10)
      return t >= start && t <= end
    })
  }
  return data
})

const pagedData = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  return filteredData.value.slice(start, start + pageSize.value)
})

watch([filterName, filterStatus, filterCreateTime, activeTab], () => {
  currentPage.value = 1
})

/* ============ 工具方法 ============ */
function getStatusType(status: string) {
  const map: Record<string, string> = { '草稿': 'info', '装修中': 'warning', '已发布': 'success', '已下线': 'danger' }
  return map[status] || 'info'
}

function getTemplateLabel(type: string) {
  return TEMPLATE_LABELS[type] || type
}

function handleSearch() {
  currentPage.value = 1
  loading.value = true
  setTimeout(() => loading.value = false, 300)
}

function handleReset() {
  filterName.value = ''
  filterStatus.value = ''
  filterCreateTime.value = ''
  activeTab.value = 'all'
  currentPage.value = 1
}

function handleExport() {
  ElMessage.success('正在导出')
}

/* ============ 表单（新建/编辑） ============ */
const formDialogVisible = ref(false)
const formMode = ref<FormMode>('create')
const formRef = ref()
const formData = reactive({
  id: 0,
  name: '',
  templateType: 'default',
  status: '草稿',
})
const formDialogTitle = computed(() => (formMode.value === 'create' ? '新建装修' : '编辑装修'))
const formRules = {
  name: [{ required: true, message: '请输入装修名称', trigger: 'blur' }],
  templateType: [{ required: true, message: '请选择模板类型', trigger: 'change' }],
  status: [{ required: true, message: '请选择状态', trigger: 'change' }],
}

function openCreateDialog() {
  router.push('/point-mall/editor?mode=create')
}

function openEditDialog(row: DecorationItem) {
  formMode.value = 'edit'
  Object.assign(formData, { id: row.id, name: row.name, templateType: row.templateType, status: row.status })
  formDialogVisible.value = true
}

function resetForm() {
  formRef.value?.resetFields()
}

function handleFormSubmit() {
  formRef.value?.validate((valid: boolean) => {
    if (!valid) return
    if (formMode.value === 'create') {
      const id = Date.now()
      const newItem: DecorationItem = {
        id,
        name: formData.name,
        version: 'V1.0',
        status: formData.status,
        templateType: formData.templateType,
        preview: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=' + encodeURIComponent(formData.name) + '&image_size=portrait_4_3',
        creator: '当前用户',
        createTime: new Date().toLocaleString(),
        components: [],
      }
      tableData.value.unshift(newItem)
      saveToStorage()
      ElMessage.success('新建成功')
    } else {
      const item = tableData.value.find(i => i.id === formData.id)
      if (item) {
        item.name = formData.name
        item.status = formData.status
        saveToStorage()
        ElMessage.success('编辑成功')
      }
    }
    formDialogVisible.value = false
  })
}

/* ============ 查看弹窗 ============ */
const viewDialogVisible = ref(false)
const viewData = ref<DecorationItem | null>(null)

function openViewDialog(row: DecorationItem) {
  viewData.value = row
  viewDialogVisible.value = true
}

/* ============ 装修编辑器 ============ */
const editorDialogVisible = ref(false)
const editorMode = ref<'create' | 'edit'>('create')
const editorData = ref<DecorationItem | null>(null)
const editorTitle = computed(() => {
  if (!editorData.value) return ''
  return editorMode.value === 'create' ? `装修设计 - ${editorData.value.name}` : `装修编辑 - ${editorData.value.name}`
})
const selectedComponentId = ref<string | null>(null)
const selectedComponent = computed(() => {
  if (!editorData.value || !selectedComponentId.value) return null
  return editorData.value.components.find(c => c.id === selectedComponentId.value) || null
})
const previewDialogVisible = ref(false)
let dragType = ''

// === 二维码弹窗状态 ===
const MOCK_SERVER_BASE = 'http://localhost:8080'
const qrDialogVisible = ref(false)
const qrLoading = ref(false)
const qrShortUrl = ref('')
const qrFullUrl = ref('')
const qrCanvasRef = ref<HTMLCanvasElement | null>(null)

const qrFullUrlComputed = computed(() => `${window.location.protocol}//${window.location.host}:5175/#/points`)

async function openQrDialog() {
  qrDialogVisible.value = true
  qrLoading.value = true
  qrFullUrl.value = qrFullUrlComputed.value

  try {
    const resp = await fetch(`${MOCK_SERVER_BASE}/v1/tools/shorten`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ originalUrl: qrFullUrlComputed.value, scene: 'pointmall-page' }),
    })
    const json = await resp.json()
    qrShortUrl.value = json?.data?.shortUrl || qrFullUrlComputed.value

    await nextTick()
    if (qrCanvasRef.value) {
      qrCanvasRef.value.width = 220
      qrCanvasRef.value.height = 220
      await QRCode.toCanvas(qrCanvasRef.value, qrShortUrl.value, {
        width: 220, margin: 2, color: { dark: '#1E293B', light: '#FFFFFF' },
      })
    }
  } catch (e) {
    console.warn('[PointMallDecoration] 生成短链/二维码失败，使用完整链接', e)
    qrShortUrl.value = qrFullUrlComputed.value
    await nextTick()
    if (qrCanvasRef.value) {
      qrCanvasRef.value.width = 220
      qrCanvasRef.value.height = 220
      await QRCode.toCanvas(qrCanvasRef.value, qrShortUrl.value, {
        width: 220, margin: 2, color: { dark: '#1E293B', light: '#FFFFFF' },
      })
    }
  } finally {
    qrLoading.value = false
  }
}

function openInNewTab() {
  window.open(qrFullUrl.value, '_blank')
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    ElMessage.success('已复制到剪贴板')
  } catch {
    const ta = document.createElement('textarea')
    ta.value = text; document.body.appendChild(ta); ta.select()
    try { document.execCommand('copy'); ElMessage.success('已复制到剪贴板') }
    catch { ElMessage.error('复制失败，请手动复制') }
    document.body.removeChild(ta)
  }
}


function openDecorateDialog(row: DecorationItem) {
  router.push(`/point-mall/editor?mode=edit&id=${row.id}`)
}

function handleDragStart(e: DragEvent, type: string) {
  dragType = type
  e.dataTransfer?.setData('text/plain', type)
}

function handleDragEnd() {
  dragType = ''
}

function getDefaultProps(type: string): Record<string, any> {
  switch (type) {
    case 'banner':
      return { images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=banner1&image_size=landscape_16_9'] }
    case 'productGroup':
      return { title: '精选商品' }
    case 'couponZone':
      return { title: '优惠券专区', count: 5 }
    case 'parkingTicketZone':
      return { title: '停车缴费' }
    case 'activityEntry':
      return { title: '活动入口', link: '/activity' }
    case 'announcement':
      return { content: '欢迎来到积分商城' }
    case 'pointsRank':
      return { title: '积分排行榜', count: 10 }
    default:
      return {}
  }
}

function handleDrop(e: DragEvent) {
  if (!dragType || !editorData.value) return
  const newComp: DecorationComponent = {
    id: 'comp_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
    type: dragType,
    props: getDefaultProps(dragType),
  }
  editorData.value.components.push(newComp)
  selectedComponentId.value = newComp.id
  dragType = ''
}

function handleDropOnComponent(_e: DragEvent, index: number) {
  if (!dragType || !editorData.value) return
  const newComp: DecorationComponent = {
    id: 'comp_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
    type: dragType,
    props: getDefaultProps(dragType),
  }
  editorData.value.components.splice(index, 0, newComp)
  selectedComponentId.value = newComp.id
  dragType = ''
}

function selectComponent(id: string) {
  selectedComponentId.value = id
}

function removeComponent(index: number) {
  if (!editorData.value) return
  const removed = editorData.value.components.splice(index, 1)[0]
  if (selectedComponentId.value === removed.id) {
    selectedComponentId.value = null
  }
}

function addBannerImage() {
  if (!selectedComponent.value) return
  const comp = selectedComponent.value
  comp.props.images.push('https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=banner' + Date.now() + '&image_size=landscape_16_9')
}

function removeBannerImage(index: number) {
  if (!selectedComponent.value) return
  selectedComponent.value.props.images.splice(index, 1)
}

function previewEditor() {
  previewDialogVisible.value = true
}

function handleEditorSave() {
  if (!editorData.value) return
  const data = editorData.value
  const item = tableData.value.find(i => i.id === data.id)
  if (item) {
    item.components = data.components
    item.status = '装修中'
    saveToStorage()
    ElMessage.success('装修保存成功')
  }
  editorDialogVisible.value = false
}

/* ============ 操作命令 ============ */
function handleCommand(cmd: string, row: DecorationItem) {
  if (cmd === 'publish') {
    ElMessageBox.confirm(`确认发布【${row.name}】吗?`, '提示', { type: 'warning' })
      .then(async () => {
        row.status = '已发布'
        saveToStorage()
        // 同步到 mock-server（小程序从此读装修数据）
        try {
          const token = localStorage.getItem('lw_admin_token') || 'mock_admin_token'
          await fetch(MOCK_SERVER_BASE + '/v1/decoration/publish', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token },
            body: JSON.stringify({ pageType: 'pointMall', pageData: { name: row.name, components: row.components, biz: 'pointMall' } }),
          })
          ElMessage.success('发布成功！会员小程序积分商城刷新即可看到装修效果')
        } catch (e) {
          ElMessage.warning('本地已保存，但 mock-server 同步失败：' + (e as Error).message)
        }
      }).catch(() => {})
  } else if (cmd === 'offline') {
    ElMessageBox.confirm(`确认下线【${row.name}】吗?`, '提示', { type: 'warning' })
      .then(() => {
        row.status = '已下线'
        saveToStorage()
        ElMessage.success('已下线')
      }).catch(() => {})
  } else if (cmd === 'copy') {
    const newItem: DecorationItem = {
      ...JSON.parse(JSON.stringify(row)),
      id: Date.now(),
      name: `${row.name}_副本`,
      version: 'V1.0',
      status: '草稿',
      createTime: new Date().toLocaleString(),
      components: JSON.parse(JSON.stringify(row.components || [])),
    }
    tableData.value.unshift(newItem)
    saveToStorage()
    ElMessage.success('复制成功')
  } else if (cmd === 'delete') {
    ElMessageBox.confirm(`确认删除【${row.name}】吗?`, '提示', { type: 'warning' })
      .then(() => {
        tableData.value = tableData.value.filter(i => i.id !== row.id)
        if (currentPage.value > Math.ceil(filteredData.value.length / pageSize.value)) {
          currentPage.value = Math.ceil(filteredData.value.length / pageSize.value) || 1
        }
        saveToStorage()
        ElMessage.success('删除成功')
      }).catch(() => {})
  }
}

/* ============ 组件渲染 ============ */
const ComponentRenderer = {
  name: 'ComponentRenderer',
  props: {
    comp: { type: Object as () => DecorationComponent, required: true },
    preview: { type: Boolean, default: false },
  },
  setup(props: { comp: DecorationComponent; preview?: boolean }) {
    return () => {
      const { comp, preview } = props
      const p = comp.props
      const padding = preview ? '10px' : '12px'
      const fontSize = preview ? '12px' : '13px'
      switch (comp.type) {
        case 'banner':
          return h('div', { style: { background: '#f5f7fa', padding, borderRadius: '6px' } }, [
            h('div', { style: { fontSize, fontWeight: 500, color: '#606266', marginBottom: '6px' } }, 'Banner 轮播'),
            h('div', { style: { display: 'flex', gap: '6px', overflow: 'hidden' } },
              (p.images || []).map((img: string, i: number) =>
                h('img', { key: i, src: img, style: { width: '80px', height: '48px', objectFit: 'cover', borderRadius: '4px' } })
              )
            ),
          ])
        case 'productGroup':
          return h('div', { style: { background: '#fff', padding, borderRadius: '6px', border: '1px solid #ebeef5' } }, [
            h('div', { style: { fontSize, fontWeight: 600, color: '#303133' } }, p.title || '商品分组'),
            h('div', { style: { display: 'flex', gap: '6px', marginTop: '8px' } }, [
              ...[1, 2, 3, 4].map(i =>
                h('div', { key: i, style: { flex: 1, background: '#f5f7fa', borderRadius: '4px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', color: '#909399' } }, '商品' + i)
              ),
            ]),
          ])
        case 'couponZone':
          return h('div', { style: { background: '#fef0f0', padding, borderRadius: '6px' } }, [
            h('div', { style: { fontSize, fontWeight: 600, color: '#f56c6c' } }, p.title || '优惠券专区'),
            h('div', { style: { display: 'flex', gap: '6px', marginTop: '8px' } },
              Array.from({ length: Math.min(p.count || 3, 5) }).map((_, i) =>
                h('div', { key: i, style: { background: '#fff', borderRadius: '4px', padding: '6px 8px', fontSize: '11px', color: '#f56c6c', flex: 1, textAlign: 'center' } }, `券${i + 1}`)
              )
            ),
          ])
        case 'parkingTicketZone':
          return h('div', { style: { background: '#ecf5ff', padding, borderRadius: '6px' } }, [
            h('div', { style: { fontSize, fontWeight: 600, color: '#409eff' } }, p.title || '停车券专区'),
            h('div', { style: { marginTop: '6px', fontSize: '11px', color: '#909399' } }, '停车缴费抵扣'),
          ])
        case 'activityEntry':
          return h('div', { style: { background: '#fdf6ec', padding, borderRadius: '6px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' } }, [
            h('div', [
              h('div', { style: { fontSize, fontWeight: 600, color: '#e6a23c' } }, p.title || '活动入口'),
              h('div', { style: { fontSize: '11px', color: '#909399', marginTop: '4px' } }, p.link || ''),
            ]),
            h('span', { style: { color: '#e6a23c', fontSize: '12px' } }, '立即前往 →'),
          ])
        case 'announcement':
          return h('div', { style: { background: '#f0f9eb', padding, borderRadius: '6px', display: 'flex', alignItems: 'center', gap: '6px' } }, [
            h('span', { style: { fontSize: '14px' } }, '📢'),
            h('span', { style: { fontSize, color: '#606266', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, p.content || '公告内容'),
          ])
        case 'pointsRank':
          return h('div', { style: { background: '#f4f4f5', padding, borderRadius: '6px' } }, [
            h('div', { style: { fontSize, fontWeight: 600, color: '#303133' } }, p.title || '积分排行榜'),
            h('div', { style: { marginTop: '8px' } },
              Array.from({ length: Math.min(p.count || 5, 5) }).map((_, i) =>
                h('div', { key: i, style: { display: 'flex', justifyContent: 'space-between', padding: '3px 0', fontSize: '11px', color: '#606266' } }, [
                  h('span', null, `${i + 1}. 用户${String.fromCharCode(65 + i)}`),
                  h('span', { style: { color: '#f56c6c' } }, `${(10000 - i * 500)}分`),
                ])
              )
            ),
          ])
        default:
          return h('div', null, getComponentLabel(comp.type))
      }
    }
  },
}

/* ============ 初始化 ============ */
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

/* ============ 查看弹窗 ============ */
.view-dialog-content {
  .view-preview {
    text-align: center;
    margin-bottom: 16px;
    img {
      width: 120px;
      height: 160px;
      object-fit: cover;
      border-radius: 6px;
      border: 1px solid #ebeef5;
    }
  }
  .view-desc { margin-bottom: 16px; }
  .view-section-title {
    font-size: 13px;
    color: #606266;
    font-weight: 600;
    margin-bottom: 8px;
  }
  .view-component-list {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .view-component-item {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 10px;
    background: #f5f7fa;
    border-radius: 4px;
    font-size: 13px;
    color: #606266;
    .comp-index {
      width: 22px;
      height: 22px;
      background: #409eff;
      color: #fff;
      border-radius: 50%;
      font-size: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }
}

/* ============ 装修编辑器 ============ */
.editor-dialog {
  :deep(.el-dialog__body) { padding: 0; }
}
.editor-layout {
  display: flex;
  height: 560px;
  background: #f5f7fa;
}
.editor-left,
.editor-right {
  width: 240px;
  background: #fff;
  padding: 16px;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
}
.panel-title {
  font-size: 14px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid #ebeef5;
}
.component-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
}
.component-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  background: #f5f7fa;
  border: 1px solid #ebeef5;
  border-radius: 6px;
  cursor: grab;
  transition: all 0.2s;
  font-size: 13px;
  color: #606266;
  &:hover {
    background: #ecf5ff;
    border-color: #409eff;
    color: #409eff;
  }
  .comp-icon { font-size: 16px; }
}
.panel-tip {
  margin-top: 12px;
  padding: 8px;
  background: #fdf6ec;
  border-radius: 4px;
  font-size: 12px;
  color: #e6a23c;
  text-align: center;
}
.editor-center {
  flex: 1;
  display: flex;
  flex-direction: column;
  background: #f0f2f5;
}
.canvas-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 16px;
  background: #fff;
  border-bottom: 1px solid #ebeef5;
  font-size: 14px;
  font-weight: 600;
  color: #303133;
}
.canvas-area {
  flex: 1;
  padding: 16px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.canvas-empty {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #c0c4cc;
  p { margin-top: 12px; font-size: 14px; }
}
.canvas-component {
  background: #fff;
  border: 2px solid transparent;
  border-radius: 6px;
  padding: 8px;
  position: relative;
  cursor: pointer;
  transition: border-color 0.2s;
  &.active {
    border-color: #409eff;
  }
  &:hover {
    border-color: #a0cfff;
  }
}
.component-toolbar {
  position: absolute;
  top: 6px;
  right: 6px;
  display: flex;
  gap: 4px;
  opacity: 0;
  transition: opacity 0.2s;
}
.canvas-component:hover .component-toolbar,
.canvas-component.active .component-toolbar {
  opacity: 1;
}
.drag-icon,
.delete-icon {
  width: 22px;
  height: 22px;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  background: rgba(0, 0, 0, 0.5);
  color: #fff;
  font-size: 12px;
  &:hover { background: #f56c6c; }
}
.component-body { padding-top: 4px; }

/* ============ 属性面板 ============ */
.property-panel {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.property-title {
  font-size: 13px;
  font-weight: 600;
  color: #303133;
  padding-bottom: 6px;
  border-bottom: 1px solid #ebeef5;
}
.property-item {
  display: flex;
  flex-direction: column;
  gap: 6px;
  label {
    font-size: 12px;
    color: #909399;
  }
}
.banner-list {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.banner-upload-item {
  position: relative;
  width: 72px;
  height: 44px;
}
.banner-preview {
  width: 100%;
  height: 100%;
  border-radius: 4px;
  border: 1px solid #ebeef5;
}
.banner-del {
  position: absolute;
  top: -6px;
  right: -6px;
  width: 18px;
  height: 18px;
  background: #f56c6c;
  color: #fff;
  border-radius: 50%;
  font-size: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.property-empty {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #c0c4cc;
  p { margin-top: 8px; font-size: 13px; }
}

/* ============ 预览弹窗 ============ */
.preview-container {
  display: flex;
  justify-content: center;
}
.preview-phone {
  width: 320px;
  height: 520px;
  border: 4px solid #303133;
  border-radius: 20px;
  overflow: hidden;
  background: #f5f7fa;
}
.phone-screen {
  width: 100%;
  height: 100%;
  overflow-y: auto;
  padding: 12px;
}
.preview-comp {
  margin-bottom: 10px;
}
.preview-empty {
  text-align: center;
  color: #c0c4cc;
  padding-top: 100px;
  font-size: 14px;
}
</style>
