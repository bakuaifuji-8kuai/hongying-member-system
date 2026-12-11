<template>
  <div class="page-container">
    <BaseListPage
      ref="listRef"
      :filters="filters"
      :columns="columns"
      :data="tableData"
      show-index
      show-action
      :action-width="420"
      :show-pagination="true"
    >
      <template #action-bar>
        <el-button type="primary" @click="handleAdd">
          <el-icon><component :is="'Plus'" /></el-icon>新增广告
        </el-button>
      </template>
      <template #image="{ row }">
        <el-image v-if="row.images && row.images.length" :src="row.images[0]" style="width: 60px; height: 60px" fit="cover" />
        <el-image v-else :src="row.image" style="width: 60px; height: 60px" fit="cover" />
      </template>
      <template #status="{ row }">
        <el-tag :type="getStatusType(row.status)" size="small">{{ row.status }}</el-tag>
      </template>
      <template #action="{ row, index }">
        <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
        <el-button v-if="row.status === '待发布'" type="success" link size="small" @click="handlePublish(row as any)">发布</el-button>
        <el-button v-if="row.status === '待发布' || row.status === '未开始'" type="warning" link size="small" @click="handleEdit(row as any)">编辑</el-button>
        <el-button v-if="row.status === '进行中'" type="warning" link size="small" @click="handleEdit(row as any)">紧急修改</el-button>
        <el-button v-if="row.status !== '已结束'" type="danger" link size="small" @click="handleEnd(row as any)">结束</el-button>
        <el-button v-if="row.status === '待发布' || row.status === '未开始'" type="danger" link size="small" @click="handleDelete(index)">删除</el-button>
        <el-button type="info" link size="small" @click="handleCopy(row as any)">复制</el-button>
        <el-button type="info" link size="small" @click="handleLog(row as any)">操作日志</el-button>
      </template>
    </BaseListPage>

    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑弹窗广告' : '新增弹窗广告'" width="640px" :close-on-click-modal="false">
      <el-form :model="form" label-width="110px" :rules="rules" ref="formRef">
        <el-form-item label="广告名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入广告名称" maxlength="20" show-word-limit />
        </el-form-item>
        <el-form-item label="投放时间" prop="timeRange">
          <el-date-picker v-model="form.timeRange" type="datetimerange" range-separator="至" start-placeholder="开始时间" end-placeholder="结束时间" value-format="YYYY-MM-DD HH:mm:ss" style="width: 100%" />
        </el-form-item>
        <el-form-item label="广告图片" prop="images">
          <div class="upload-wrap">
            <el-upload
              v-model:file-list="form.images"
              list-type="picture-card"
              :auto-upload="false"
              :on-preview="handleImagePreview"
              :on-remove="handleImageRemove"
              :on-change="handleImageChange"
              :limit="10"
              accept="image/jpeg,image/png,image/gif"
              class="ad-uploader"
            >
              <el-icon><component :is="'Plus'" /></el-icon>
            </el-upload>
            <div class="upload-tip">
              支持上传多张图片，超过一张时将自动轮播。点击图片可预览，拖拽可调整顺序。<br />
              建议上传 3:4 比例图片，尺寸 600×800 像素，支持 jpg/jpeg/png/gif 格式，最多 10 张。
            </div>
          </div>
        </el-form-item>
        <el-form-item label="跳转链接" prop="link">
          <el-select v-model="form.linkType" placeholder="请选择跳转类型" style="width: 100%" @change="handleLinkTypeChange">
            <el-option label="门店子页面" value="门店子页面" />
            <el-option label="商品详情" value="商品详情" />
            <el-option label="功能模块" value="功能模块" />
            <el-option label="商城分类" value="商城分类" />
            <el-option label="营销活动" value="营销活动" />
            <el-option label="直播间" value="直播间" />
            <el-option label="店铺首页" value="店铺首页" />
            <el-option label="会员群二维码" value="会员群二维码" />
          </el-select>
          <el-input v-model="form.link" placeholder="请输入跳转链接地址" style="margin-top: 8px" />
        </el-form-item>
        <el-form-item label="投放页面" prop="targetPage">
          <div class="page-selector">
            <div
              v-for="page in memberPages"
              :key="page.value"
              class="page-chip"
              :class="{ active: form.targetPage === page.value }"
              @click="form.targetPage = page.value"
            >
              <el-icon v-if="page.icon"><component :is="page.icon" /></el-icon>
              <span>{{ page.label }}</span>
            </div>
          </div>
          <div style="color: #909399; font-size: 12px; margin-top: 4px">选择会员中心小程序的投放页面，弹窗广告将在该页面展示</div>
        </el-form-item>
        <el-form-item label="投放门店" prop="targetStore">
          <el-select v-model="form.targetStore" placeholder="请选择投放门店" style="width: 100%">
            <el-option label="全部门店" value="全部门店" />
            <el-option label="泓盈商场(坂田店)" value="泓盈商场(坂田店)" />
            <el-option label="泓盈商场(常兴店)" value="泓盈商场(常兴店)" />
            <el-option label="掇刀购物广场" value="掇刀购物广场" />
            <el-option label="青森店" value="青森店" />
          </el-select>
        </el-form-item>
        <el-form-item label="投放对象" prop="targetAudiences">
          <el-checkbox-group v-model="form.targetAudiences">
            <el-checkbox label="会员">会员</el-checkbox>
            <el-checkbox label="非会员">非会员</el-checkbox>
          </el-checkbox-group>
          <div style="color: #909399; font-size: 12px">非会员：指未登录的用户；同一投放页面、同一时间范围内、同一门店、同一投放对象只能存在一个待发布/未开始/进行中状态的广告</div>
        </el-form-item>
        <el-form-item label="出现频次" prop="frequency">
          <el-radio-group v-model="form.frequency">
            <el-radio label="每次进入页面都出现">每次进入页面都出现</el-radio>
            <el-radio label="仅首次访问出现，之后不再">仅首次访问出现，之后不再</el-radio>
            <el-radio label="每日首次出现（每天最多1次）">每日首次出现（每天最多1次）</el-radio>
            <el-radio label="自定义频次">自定义频次</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item v-if="form.frequency === '自定义频次'" label="自定义规则" prop="customDaily">
          <el-input-number v-model="form.customDaily" :min="1" :max="10" :controls="false" style="width: 100px" />
          <span style="margin: 0 8px">次/天，活动期间最多</span>
          <el-input-number v-model="form.customTotal" :min="1" :max="50" :controls="false" style="width: 100px" />
          <span style="margin-left: 8px">次</span>
        </el-form-item>
        <el-form-item label="状态">
          <el-radio-group v-model="form.status">
            <el-radio label="待发布">待发布</el-radio>
            <el-radio label="未开始">未开始</el-radio>
            <el-radio label="进行中">进行中</el-radio>
            <el-radio label="已结束">已结束</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="detailVisible" title="广告详情" width="560px">
      <el-descriptions :column="1" border>
        <el-descriptions-item label="广告名称">{{ currentRow?.name }}</el-descriptions-item>
        <el-descriptions-item label="广告图片">
          <div v-if="detailImages.length" class="detail-images">
            <el-image
              v-for="(img, idx) in detailImages"
              :key="idx"
              :src="img"
              :preview-src-list="detailImages"
              :initial-index="idx"
              style="width: 80px; height: 80px; margin-right: 8px"
              fit="cover"
            />
          </div>
          <el-image v-else :src="currentRow?.image" style="width: 80px; height: 80px" fit="cover" />
        </el-descriptions-item>
        <el-descriptions-item label="投放时间">{{ currentRow?.timeRange?.join(' 至 ') }}</el-descriptions-item>
        <el-descriptions-item label="投放页面">{{ currentRow?.targetPage }}</el-descriptions-item>
        <el-descriptions-item label="投放门店">{{ currentRow?.targetStore }}</el-descriptions-item>
        <el-descriptions-item label="跳转链接">{{ currentRow?.link }}</el-descriptions-item>
        <el-descriptions-item label="投放对象">{{ currentRow?.targetAudience }}</el-descriptions-item>
        <el-descriptions-item label="出现频次">{{ currentRow?.frequency }}</el-descriptions-item>
        <el-descriptions-item label="弹窗广告状态">
          <el-tag :type="getStatusType(currentRow?.status || '')" size="small">{{ currentRow?.status }}</el-tag>
        </el-descriptions-item>
      </el-descriptions>
      <template #footer>
        <el-button @click="detailVisible = false">关闭</el-button>
      </template>
    </el-dialog>

    <!-- 图片预览 -->
    <el-image-viewer
      v-if="previewVisible"
      :url-list="previewList"
      :initial-index="previewIndex"
      @close="previewVisible = false"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import {
  Plus, HomeFilled, ShoppingBag, User, Van, Tickets, Bell,
} from '@element-plus/icons-vue'
import BaseListPage from '@/components/BaseListPage.vue'
import type { FilterOption, TableColumn } from '@/components/BaseListPage.vue'

const listRef = ref()
const formRef = ref<FormInstance>()

const filters: FilterOption[] = [
  { prop: 'name', label: '广告名称', type: 'input' },
  { prop: 'targetStore', label: '投放门店', type: 'input' },
  { prop: 'status', label: '弹窗广告状态', type: 'select', options: [
    { label: '待发布', value: '待发布' },
    { label: '未开始', value: '未开始' },
    { label: '进行中', value: '进行中' },
    { label: '已结束', value: '已结束' },
  ]},
]

const columns: TableColumn[] = [
  { prop: 'name', label: '广告名称', minWidth: 160 },
  { prop: 'image', label: '广告图片', width: 100, align: 'center', slot: 'image' },
  { prop: 'targetStore', label: '投放门店', width: 140, align: 'center' },
  { prop: 'link', label: '跳转链接', minWidth: 180 },
  { prop: 'targetPage', label: '投放页面', width: 120, align: 'center' },
  { prop: 'targetAudience', label: '投放对象', width: 120, align: 'center' },
  { prop: 'frequency', label: '出现频次', width: 120, align: 'center' },
  { prop: 'timeRange', label: '投放时间', width: 320 },
  { prop: 'status', label: '弹窗广告状态', width: 110, align: 'center', slot: 'status' },
]

interface UploadFile {
  name: string
  url: string
  raw?: File
}

interface PopupAdItem {
  name: string
  images?: string[]
  image: string
  link: string
  targetPage: string
  targetStore: string
  targetAudience: string
  frequency: string
  timeRange: string[]
  status: string
}

const memberPages = [
  { label: '首页', value: '首页', icon: 'HomeFilled' },
  { label: '金币商城', value: '金币商城', icon: 'ShoppingBag' },
  { label: '停车缴费', value: '停车缴费', icon: 'Van' },
  { label: '领券中心', value: '领券中心', icon: 'Tickets' },
  { label: '消息通知', value: '消息通知', icon: 'Bell' },
  { label: '我的', value: '我的', icon: 'User' },
]

const placeholderImg = 'https://via.placeholder.com/60x60/409EFF/FFFFFF?text=AD'

const tableData = ref<PopupAdItem[]>([
  { name: '新人专享礼包', image: placeholderImg, images: ['https://images.unsplash.com/photo-1519558260268-cde7c183a482?w=400'], link: '/pages/coupon/new', targetPage: '首页', targetStore: '全部门店', targetAudience: '全部用户', frequency: '仅首次访问出现，之后不再', timeRange: ['2026-07-01 00:00:00', '2026-07-31 23:59:59'], status: '待发布' },
  { name: '会员日大促', image: placeholderImg, images: ['https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400'], link: '/pages/activity/vip', targetPage: '首页', targetStore: '泓盈商场(坂田店)', targetAudience: '会员', frequency: '每日首次出现（每天最多1次）', timeRange: ['2026-07-20 00:00:00', '2026-07-26 23:59:59'], status: '未开始' },
  { name: '夏季清仓', image: placeholderImg, images: ['https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400'], link: '/pages/activity/sale', targetPage: '金币商城', targetStore: '泓盈商场(常兴店)', targetAudience: '非会员', frequency: '自定义频次', timeRange: ['2026-07-15 00:00:00', '2026-08-15 23:59:59'], status: '进行中' },
  { name: '积分兑换提醒', image: placeholderImg, images: ['https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?w=400'], link: '/pages/point/index', targetPage: '我的', targetStore: '全部门店', targetAudience: '会员', frequency: '仅首次访问出现，之后不再', timeRange: ['2026-07-24 00:00:00', '2026-07-30 23:59:59'], status: '已结束' },
  { name: '领券提醒', image: placeholderImg, images: ['https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400'], link: '/pages/coupon/center', targetPage: '领券中心', targetStore: '掇刀购物广场', targetAudience: '会员、非会员', frequency: '每日首次出现（每天最多1次）', timeRange: ['2026-07-22 00:00:00', '2026-07-28 23:59:59'], status: '待发布' },
])

const dialogVisible = ref(false)
const detailVisible = ref(false)
const isEdit = ref(false)
const editIndex = ref(-1)
const currentRow = ref<PopupAdItem>()

const form = reactive({
  name: '',
  images: [] as UploadFile[],
  link: '',
  linkType: '',
  targetPage: '',
  targetStore: '',
  targetAudiences: [] as string[],
  frequency: '每日首次出现（每天最多1次）',
  customDaily: 3,
  customTotal: 10,
  timeRange: [] as string[],
  status: '待发布',
})

const rules: FormRules = {
  name: [{ required: true, message: '请输入广告名称', trigger: 'blur' }],
  images: [{ required: true, message: '请上传至少一张广告图片', trigger: 'change' }],
  link: [{ required: true, message: '请填写跳转链接', trigger: 'blur' }],
  targetPage: [{ required: true, message: '请选择投放页面', trigger: 'change' }],
  targetStore: [{ required: true, message: '请选择投放门店', trigger: 'change' }],
}

// 图片预览
const previewVisible = ref(false)
const previewList = ref<string[]>([])
const previewIndex = ref(0)

const detailImages = computed(() => {
  if (currentRow.value?.images?.length) {
    return currentRow.value.images
  }
  return currentRow.value?.image ? [currentRow.value.image] : []
})

function getStatusType(status: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' {
  const map: Record<string, 'primary' | 'success' | 'info' | 'warning' | 'danger'> = {
    '待发布': 'info',
    '未开始': 'warning',
    '进行中': 'success',
    '已结束': 'danger',
  }
  return map[status] || 'info'
}

function getImageUrls(): string[] {
  return form.images.map((f) => f.url || f.name)
}

function handleImageChange(file: any, fileList: any) {
  if (file.raw) {
    const reader = new FileReader()
    reader.onload = (e) => {
      file.url = e.target?.result as string
    }
    reader.readAsDataURL(file.raw)
  }
}

function handleImagePreview(file: any) {
  const urls = getImageUrls()
  const idx = form.images.findIndex((f: any) => f.uid === file.uid)
  previewList.value = urls.length ? urls : [file.url]
  previewIndex.value = idx >= 0 ? idx : 0
  previewVisible.value = true
}

function handleImageRemove(file: any, fileList: any) {
  form.images = [...fileList]
}

function handleImageSort(from: number, to: number) {
  const arr = [...form.images]
  const [moved] = arr.splice(from, 1)
  arr.splice(to, 0, moved)
  form.images = arr
}

function handleLinkTypeChange() {
  if (form.linkType === '会员群二维码') {
    form.link = '会员群二维码'
  } else if (form.linkType === '直播间') {
    form.link = '/pages/live/index'
  }
}

function resetForm() {
  form.name = ''
  form.images = []
  form.link = ''
  form.linkType = ''
  form.targetPage = ''
  form.targetStore = ''
  form.targetAudiences = []
  form.frequency = '仅首次访问出现，之后不再'
  form.timeRange = []
  form.status = '待发布'
}

function handleAdd() {
  isEdit.value = false
  editIndex.value = -1
  resetForm()
  dialogVisible.value = true
}

function handleView(row: any) {
  currentRow.value = row as PopupAdItem
  detailVisible.value = true
}

function handleEdit(row: any) {
  const item = row as PopupAdItem
  isEdit.value = true
  editIndex.value = tableData.value.indexOf(item)
  form.name = item.name
  form.images = (item.images || [item.image]).map((url, i) => ({
    name: `image-${i}`,
    url,
  }))
  form.link = item.link
  form.linkType = ''
  form.targetPage = item.targetPage
  form.targetStore = item.targetStore
  form.targetAudiences = item.targetAudience.split('、').filter((s: string) => s.trim())
  form.frequency = item.frequency
  form.timeRange = item.timeRange
  form.status = item.status
  dialogVisible.value = true
}

function handleSave() {
  if (!form.name || !form.link || !form.targetPage || !form.targetStore) {
    ElMessage.warning('请填写完整信息')
    return
  }
  if (!form.images.length) {
    ElMessage.warning('请至少上传一张广告图片')
    return
  }
  const audienceStr = form.targetAudiences.join('、')
  const imageUrls = getImageUrls()
  const primaryImage = imageUrls[0] || placeholderImg

  if (isEdit.value && editIndex.value >= 0) {
    const item = tableData.value[editIndex.value]
    item.name = form.name
    item.images = imageUrls
    item.image = primaryImage
    item.link = form.link
    item.targetPage = form.targetPage
    item.targetStore = form.targetStore
    item.targetAudience = audienceStr
    item.frequency = form.frequency
    item.timeRange = form.timeRange
    item.status = form.status
    ElMessage.success('编辑成功')
  } else {
    tableData.value.unshift({
      name: form.name,
      images: imageUrls,
      image: primaryImage,
      link: form.link,
      targetPage: form.targetPage,
      targetStore: form.targetStore,
      targetAudience: audienceStr,
      frequency: form.frequency,
      timeRange: form.timeRange,
      status: form.status,
    })
    ElMessage.success('新建成功')
  }
  dialogVisible.value = false
  listRef.value?.loadData()
}

function handlePublish(row: any) {
  ElMessageBox.confirm('确认发布该广告吗？', '提示', { type: 'warning' })
    .then(() => {
      ;(row as PopupAdItem).status = '未开始'
      ElMessage.success('发布成功')
      listRef.value?.loadData()
    })
    .catch(() => {})
}

function handleEnd(row: any) {
  ElMessageBox.confirm('确认结束该广告吗？', '提示', { type: 'warning' })
    .then(() => {
      ;(row as PopupAdItem).status = '已结束'
      ElMessage.success('已结束')
      listRef.value?.loadData()
    })
    .catch(() => {})
}

function handleCopy(row: any) {
  const item = row as PopupAdItem
  tableData.value.unshift({
    ...item,
    name: item.name + '_副本',
    status: '待发布',
  })
  ElMessage.success('复制成功')
  listRef.value?.loadData()
}

function handleLog(row: any) {
  ElMessage.info(`查看【${(row as PopupAdItem).name}】操作日志`)
}

function handleDelete(index: number) {
  ElMessageBox.confirm('确认删除该广告吗？', '提示', { type: 'warning' })
    .then(() => {
      tableData.value.splice(index, 1)
      ElMessage.success('删除成功')
      listRef.value?.loadData()
    })
    .catch(() => {})
}
</script>

<style scoped lang="scss">
.upload-wrap {
  width: 100%;
}

.ad-uploader {
  :deep(.el-upload--picture-card) {
    width: 90px;
    height: 90px;
    line-height: 90px;
  }
  :deep(.el-upload-list--picture-card .el-upload-list__item) {
    width: 90px;
    height: 90px;
  }
  :deep(.el-upload-list--picture-card .el-upload-list__item .el-icon-close) {
    top: 6px;
    right: 6px;
  }
}

.upload-tip {
  color: #909399;
  font-size: 12px;
  margin-top: 8px;
  line-height: 1.6;
}

.page-selector {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.page-chip {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 8px 16px;
  border: 2px solid #e4e7ed;
  border-radius: 20px;
  cursor: pointer;
  transition: all 0.25s ease;
  font-size: 14px;
  background: #f8fafc;
  color: #606266;

  &:hover {
    border-color: #8b5cf6;
    color: #6366f1;
    background: #f5f3ff;
  }

  &.active {
    border-color: transparent;
    background: linear-gradient(135deg, #6366f1, #8b5cf6);
    color: #fff;
    box-shadow: 0 4px 12px rgba(99, 102, 241, 0.35);
    font-weight: 600;
  }

  .el-icon {
    font-size: 16px;
  }
}

.detail-images {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
</style>
