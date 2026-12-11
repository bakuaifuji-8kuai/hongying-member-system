<template>
  <div class="page-container">
    <!-- 列表页 -->
    <div v-if="!showCreatePage" class="list-page">
      <BaseListPage
        :filters="filters"
        :columns="columns"
        :actions="actions"
        :data="tableData"
        show-index
        show-action
        :action-width="220"
      >
        <template #content="{ row }">
          <el-tooltip :content="row.content" placement="top" :show-after="300">
            <span class="text-ellipsis">{{ row.content }}</span>
          </el-tooltip>
        </template>
        <template #status="{ row }">
          <el-tag :type="row.status === 1 ? 'success' : 'danger'">{{ row.status === 1 ? '启用' : '禁用' }}</el-tag>
        </template>
        <template #action="{ row }">
          <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
          <el-button type="warning" link size="small" @click="handleEdit(row)">编辑</el-button>
          <el-button :type="row.status === 1 ? 'danger' : 'success'" link size="small" @click="handleToggleStatus(row)">{{ row.status === 1 ? '禁用' : '启用' }}</el-button>
          <el-button type="danger" link size="small" @click="handleDelete(row)">删除</el-button>
        </template>
      </BaseListPage>

      <el-dialog v-model="detailVisible" title="素材详情" width="600px">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="素材标题" :span="2">{{ currentRow?.title }}</el-descriptions-item>
          <el-descriptions-item label="适用群">{{ currentRow?.group }}</el-descriptions-item>
          <el-descriptions-item label="新消息通知">
            <el-tag :type="currentRow?.notify ? 'success' : 'info'">{{ currentRow?.notify ? '开启' : '关闭' }}</el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="状态">
            <el-tag :type="currentRow?.status === 1 ? 'success' : 'danger'">{{ currentRow?.status === 1 ? '启用' : '禁用' }}</el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="素材内容" :span="2">{{ currentRow?.content }}</el-descriptions-item>
          <el-descriptions-item label="创建时间" :span="2">{{ currentRow?.createTime }}</el-descriptions-item>
        </el-descriptions>
        <template #footer>
          <el-button @click="detailVisible = false">关闭</el-button>
        </template>
      </el-dialog>
    </div>

    <!-- 新建/编辑独立页面 -->
    <div v-else class="create-page">
      <el-page-header icon="ArrowLeft" :content="isEdit ? '编辑素材' : '新建素材'" class="page-header" @back="handleBack" />

      <!-- 基本设置 -->
      <div class="form-section">
        <div class="section-title">基本设置</div>
        <el-form :model="form" label-width="120px" label-position="right">
          <el-form-item label="素材标题" required>
            <el-input v-model="form.title" placeholder="请输入素材标题，限50个字" maxlength="50" show-word-limit style="width: 400px" />
          </el-form-item>
          <el-form-item label="新素材通知">
            <el-switch v-model="form.notify" active-text="开启" inactive-text="关闭" />
            <span class="form-tip">开启后有新消息会通知群主</span>
          </el-form-item>
          <el-form-item label="适用群" required>
            <el-select v-model="form.group" placeholder="请选择适用群" style="width: 400px">
              <el-option label="全部会员群" value="全部会员群" />
              <el-option label="瑞幸咖啡会员福利群" value="瑞幸咖啡会员福利群" />
              <el-option label="麦当劳活动群" value="麦当劳活动群" />
              <el-option label="罗森VIP会员群" value="罗森VIP会员群" />
              <el-option label="永和大王促销福利群" value="永和大王促销福利群" />
              <el-option label="海底捞火锅新品体验群" value="海底捞火锅新品体验群" />
            </el-select>
          </el-form-item>
        </el-form>
      </div>

      <!-- 设置欢迎语 -->
      <div class="form-section">
        <div class="section-title">设置欢迎语</div>
        <div class="welcome-editor">
          <!-- 左侧编辑区 -->
          <div class="editor-area">
            <div class="editor-tip">请至少填写一条内容</div>
            <div class="message-list">
              <div v-for="(item, index) in welcomeMessages" :key="index" class="message-edit-item">
                <div class="item-header">
                  <div class="item-title">
                    <el-select v-model="item.type" size="small" style="width: 110px; margin-right: 12px" @change="handleTypeChange(index)">
                      <el-option label="文本" value="text" />
                      <el-option label="图片" value="image" />
                      <el-option label="链接" value="link" />
                      <el-option label="文件" value="file" />
                      <el-option label="视频" value="video" />
                      <el-option label="小程序" value="miniprogram" />
                    </el-select>
                    <span>内容 {{ index + 1 }}</span>
                  </div>
                  <el-button type="danger" link size="small" @click="removeMessage(index)" v-if="welcomeMessages.length > 1">删除</el-button>
                </div>

                <!-- 文本类型 -->
                <div v-if="item.type === 'text'">
                  <el-input
                    v-model="item.content"
                    type="textarea"
                    :rows="4"
                    placeholder="请输入欢迎语文本内容"
                    maxlength="500"
                    show-word-limit
                  />
                  <div class="insert-buttons">
                    <el-button type="primary" link size="small" @click="insertNickname(index)">插入会员昵称</el-button>
                    <el-button type="primary" link size="small" @click="insertMaterialText(index)">插入素材库文本</el-button>
                  </div>
                </div>

                <!-- 图片类型 -->
                <div v-else-if="item.type === 'image'" class="type-upload">
                  <el-upload
                    class="upload-demo"
                    :auto-upload="false"
                    :show-file-list="false"
                    :on-change="(file) => handleUploadChange(file, index, 'image')"
                    accept="image/*"
                  >
                    <div v-if="item.imageUrl" class="upload-preview image">
                      <el-image :src="item.imageUrl" fit="cover" style="width: 100%; height: 100%" />
                      <div class="upload-mask">
                        <el-icon class="mask-icon"><Refresh /></el-icon>
                        <span>重新上传</span>
                      </div>
                    </div>
                    <div v-else class="upload-placeholder">
                      <el-icon class="upload-icon"><Plus /></el-icon>
                      <div>点击上传图片</div>
                      <div class="upload-tip">支持 jpg、png、gif 格式</div>
                    </div>
                  </el-upload>
                  <el-input v-if="item.imageUrl" v-model="item.description" placeholder="请输入图片描述（选填）" style="margin-top: 10px; max-width: 300px;" />
                </div>

                <!-- 链接类型 -->
                <div v-else-if="item.type === 'link'" class="link-form">
                  <el-form-item label="链接标题" label-width="90px" required>
                    <el-input v-model="item.linkTitle" placeholder="请输入链接标题" maxlength="50" show-word-limit style="width: 400px" />
                  </el-form-item>
                  <el-form-item label="链接地址" label-width="90px" required>
                    <el-input v-model="item.linkUrl" placeholder="请输入链接地址，以 http:// 或 https:// 开头" style="width: 400px" />
                  </el-form-item>
                  <el-form-item label="封面图片" label-width="90px">
                    <el-upload
                      class="upload-demo-inline"
                      :auto-upload="false"
                      :show-file-list="false"
                      :on-change="(file) => handleUploadChange(file, index, 'linkImage')"
                      accept="image/*"
                    >
                      <div v-if="item.linkImage" class="upload-preview small">
                        <el-image :src="item.linkImage" fit="cover" style="width: 100%; height: 100%" />
                      </div>
                      <div v-else class="upload-placeholder small">
                        <el-icon class="upload-icon"><Plus /></el-icon>
                      </div>
                    </el-upload>
                  </el-form-item>
                </div>

                <!-- 文件类型 -->
                <div v-else-if="item.type === 'file'" class="type-upload">
                  <el-upload
                    class="upload-demo"
                    :auto-upload="false"
                    :show-file-list="false"
                    :on-change="(file) => handleFileUpload(file, index)"
                  >
                    <div v-if="item.fileName" class="file-card">
                      <div class="file-icon">
                        <el-icon><Document /></el-icon>
                      </div>
                      <div class="file-info">
                        <div class="file-name">{{ item.fileName }}</div>
                        <div class="file-size">{{ item.fileSize }}</div>
                      </div>
                      <el-button type="danger" link size="small" @click.stop="removeFile(index)">移除</el-button>
                    </div>
                    <div v-else class="upload-placeholder">
                      <el-icon class="upload-icon"><Upload /></el-icon>
                      <div>点击上传文件</div>
                      <div class="upload-tip">支持 pdf、doc、docx、xls、xlsx、ppt、pptx 格式，大小不超过 20MB</div>
                    </div>
                  </el-upload>
                </div>

                <!-- 视频类型 -->
                <div v-else-if="item.type === 'video'" class="type-upload">
                  <el-upload
                    class="upload-demo"
                    :auto-upload="false"
                    :show-file-list="false"
                    :on-change="(file) => handleVideoUpload(file, index)"
                    accept="video/*"
                  >
                    <div v-if="item.videoUrl" class="video-preview">
                      <video :src="item.videoUrl" style="width: 300px; max-height: 200px" controls />
                      <el-button type="danger" link size="small" style="margin-top: 8px" @click.stop="removeVideo(index)">移除视频</el-button>
                    </div>
                    <div v-else class="upload-placeholder">
                      <el-icon class="upload-icon"><VideoPlay /></el-icon>
                      <div>点击上传视频</div>
                      <div class="upload-tip">支持 mp4、mov 格式，大小不超过 100MB</div>
                    </div>
                  </el-upload>
                </div>

                <!-- 小程序类型 -->
                <div v-else-if="item.type === 'miniprogram'" class="miniprogram-form">
                  <el-form-item label="小程序标题" label-width="100px" required>
                    <el-input v-model="item.mpTitle" placeholder="请输入小程序标题" maxlength="30" show-word-limit style="width: 400px" />
                  </el-form-item>
                  <el-form-item label="AppID" label-width="100px" required>
                    <el-input v-model="item.mpAppId" placeholder="请输入小程序 AppID" style="width: 400px" />
                  </el-form-item>
                  <el-form-item label="小程序路径" label-width="100px" required>
                    <el-input v-model="item.mpPath" placeholder="例如：pages/index/index" style="width: 400px" />
                  </el-form-item>
                  <el-form-item label="封面图片" label-width="100px">
                    <el-upload
                      class="upload-demo-inline"
                      :auto-upload="false"
                      :show-file-list="false"
                      :on-change="(file) => handleUploadChange(file, index, 'mpImage')"
                      accept="image/*"
                    >
                      <div v-if="item.mpImage" class="upload-preview small">
                        <el-image :src="item.mpImage" fit="cover" style="width: 100%; height: 100%" />
                      </div>
                      <div v-else class="upload-placeholder small">
                        <el-icon class="upload-icon"><Plus /></el-icon>
                      </div>
                    </el-upload>
                    <span class="form-tip" style="margin-left: 12px">建议尺寸 5:4，不超过 2MB</span>
                  </el-form-item>
                </div>
              </div>
            </div>

            <div class="add-buttons">
              <el-button size="small" @click="addMessage('text')">+ 内容</el-button>
              <el-button size="small" @click="addMessage('image')">+ 图片</el-button>
              <el-button size="small" @click="addMessage('link')">+ 链接</el-button>
              <el-button size="small" @click="addMessage('file')">+ 文件</el-button>
              <el-button size="small" @click="addMessage('video')">+ 视频</el-button>
              <el-button size="small" @click="addMessage('miniprogram')">+ 小程序</el-button>
            </div>
          </div>

          <!-- 右侧手机预览 -->
          <div class="phone-preview-wrapper">
            <div class="preview-label">手机预览</div>
            <div class="phone-preview">
              <div class="phone-header">
                <span class="time">09:41</span>
                <div class="status-icons">
                  <el-icon><Connection /></el-icon>
                  <span style="font-size: 12px">🔋</span>
                </div>
              </div>
              <div class="phone-content">
                <div class="chat-header">群聊</div>
                <div class="chat-title">{{ form.group || '未选择群聊' }}</div>
                <div class="message-area">
                  <div v-for="(item, index) in welcomeMessages" :key="index" class="message-item">
                    <!-- 文本 -->
                    <div v-if="item.type === 'text'" class="message-bubble">
                      {{ item.content || '（请输入文本内容）' }}
                    </div>
                    <!-- 图片 -->
                    <div v-else-if="item.type === 'image'" class="message-image">
                      <div v-if="item.imageUrl">
                        <el-image :src="item.imageUrl" fit="cover" style="width: 140px; height: 140px" />
                      </div>
                      <div v-else class="placeholder-message">[图片]</div>
                      <div v-if="item.description" class="message-desc">{{ item.description }}</div>
                    </div>
                    <!-- 链接 -->
                    <div v-else-if="item.type === 'link'" class="message-link">
                      <div class="link-cover">
                        <el-image v-if="item.linkImage" :src="item.linkImage" fit="cover" style="width: 100%; height: 100%" />
                        <div v-else class="default-cover">
                          <el-icon><Link /></el-icon>
                        </div>
                      </div>
                      <div class="link-content">
                        <div class="link-title">{{ item.linkTitle || '（请输入链接标题）' }}</div>
                        <div class="link-url">{{ item.linkUrl || '链接地址' }}</div>
                      </div>
                    </div>
                    <!-- 文件 -->
                    <div v-else-if="item.type === 'file'" class="message-file">
                      <div class="file-icon-box">
                        <el-icon><Document /></el-icon>
                      </div>
                      <div class="file-content">
                        <div class="file-name">{{ item.fileName || '（请上传文件）' }}</div>
                        <div class="file-size-info">{{ item.fileSize || '文件大小' }}</div>
                      </div>
                    </div>
                    <!-- 视频 -->
                    <div v-else-if="item.type === 'video'" class="message-video">
                      <div v-if="item.videoUrl" class="video-box">
                        <video :src="item.videoUrl" style="width: 180px; max-height: 140px" />
                      </div>
                      <div v-else class="placeholder-message">[视频]</div>
                    </div>
                    <!-- 小程序 -->
                    <div v-else-if="item.type === 'miniprogram'" class="message-miniprogram">
                      <div class="mp-header">
                        <div class="mp-badge">小程序</div>
                      </div>
                      <div class="mp-body">
                        <div class="mp-image">
                          <el-image v-if="item.mpImage" :src="item.mpImage" fit="cover" style="width: 100%; height: 100%" />
                          <div v-else class="default-mp">
                            <el-icon><Cpu /></el-icon>
                          </div>
                        </div>
                        <div class="mp-title">{{ item.mpTitle || '（请输入小程序标题）' }}</div>
                      </div>
                      <div class="mp-footer">
                        <el-icon><Promotion /></el-icon>
                        <span>泓盈小程序</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 底部操作按钮 -->
      <div class="form-footer">
        <el-button @click="handleBack">取消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  Connection,
  Plus,
  Refresh,
  Upload,
  Document,
  VideoPlay,
  Link,
  Cpu,
  Promotion,
} from '@element-plus/icons-vue'
import BaseListPage from '@/components/BaseListPage.vue'

// ================= 列表页 =================
const filters = [
  { prop: 'title', label: '素材标题', type: 'input' as const },
  { prop: 'group', label: '适用群', type: 'select' as const, options: [
    { label: '全部', value: '' },
    { label: '全部会员群', value: '全部会员群' },
    { label: '瑞幸咖啡会员福利群', value: '瑞幸咖啡会员福利群' },
    { label: '麦当劳活动群', value: '麦当劳活动群' },
    { label: '罗森VIP会员群', value: '罗森VIP会员群' },
    { label: '永和大王促销福利群', value: '永和大王促销福利群' },
  ] },
  { prop: 'status', label: '状态', type: 'select' as const, options: [
    { label: '全部', value: '' },
    { label: '启用', value: 1 },
    { label: '禁用', value: 0 },
  ] },
  { prop: 'date', label: '创建日期', type: 'daterange' as const },
]

const columns = [
  { prop: 'title', label: '素材标题', minWidth: 180 },
  { prop: 'content', label: '素材内容', minWidth: 260, slot: 'content' },
  { prop: 'group', label: '适用群', width: 200 },
  { prop: 'status', label: '状态', width: 90, align: 'center' as const, slot: 'status' },
  { prop: 'createTime', label: '创建时间', width: 170 },
]

const actions = [
  { label: '新建素材', type: 'primary' as const, onClick: handleCreate },
  { label: '导出', type: 'success' as const, onClick: handleExport },
]

interface GroupWelcomeItem {
  title: string
  content: string
  group: string
  status: number
  createTime: string
  notify?: boolean
}

const tableData = ref<GroupWelcomeItem[]>([
  { title: '入群欢迎语', content: '欢迎加入泓盈会员福利群！群内不定期发放优惠券、举办专属活动，敬请关注。', group: '瑞幸咖啡会员福利群', status: 1, createTime: '2026-06-15 10:20:30', notify: true },
  { title: '活动推广素材', content: '本周六洋湖水街-麦当劳将举办会员专场活动，全场8折，欢迎到店参与。', group: '麦当劳活动群', status: 1, createTime: '2026-06-18 11:30:45', notify: false },
  { title: '新品发布素材', content: '泓盈秋季新品已到店，欢迎群内会员优先到店选购，专享9折优惠。', group: '罗森VIP会员群', status: 1, createTime: '2026-06-22 09:15:20', notify: true },
  { title: '节日问候素材', content: '中秋佳节，泓盈祝您阖家团圆！凭群内消息到店可领取精美礼品一份。', group: '全部会员群', status: 1, createTime: '2026-07-01 14:25:18', notify: true },
  { title: '积分提醒素材', content: '您的会员积分即将过期，请尽快到泓盈小程序兑换礼品或优惠券。', group: '永和大王促销福利群', status: 0, createTime: '2026-07-05 16:40:55', notify: false },
])

const detailVisible = ref(false)
const currentRow = ref<GroupWelcomeItem>()

function handleView(row: GroupWelcomeItem) {
  currentRow.value = row
  detailVisible.value = true
}

function handleToggleStatus(row: GroupWelcomeItem) {
  const action = row.status === 1 ? '禁用' : '启用'
  ElMessageBox.confirm(`确认${action}素材【${row.title}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      row.status = row.status === 1 ? 0 : 1
      ElMessage.success(`${action}成功`)
    })
    .catch(() => {})
}

function handleDelete(row: GroupWelcomeItem) {
  ElMessageBox.confirm(`确认删除素材【${row.title}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      tableData.value = tableData.value.filter(item => item.title !== row.title)
      ElMessage.success('删除成功')
    })
    .catch(() => {})
}

function handleExport() {
  ElMessage.success('正在导出群欢迎语素材数据')
}

// ================= 新建/编辑独立页面 =================
const showCreatePage = ref(false)
const isEdit = ref(false)

const form = reactive({
  title: '',
  notify: false,
  group: '',
})

type MessageType = 'text' | 'image' | 'link' | 'file' | 'video' | 'miniprogram'

interface WelcomeMessage {
  type: MessageType
  // 通用
  content: string
  description: string
  // 图片
  imageUrl: string
  // 链接
  linkTitle: string
  linkUrl: string
  linkImage: string
  // 文件
  fileName: string
  fileSize: string
  // 视频
  videoUrl: string
  // 小程序
  mpTitle: string
  mpAppId: string
  mpPath: string
  mpImage: string
}

function createEmptyMessage(type: MessageType): WelcomeMessage {
  return {
    type,
    content: '',
    description: '',
    imageUrl: '',
    linkTitle: '',
    linkUrl: '',
    linkImage: '',
    fileName: '',
    fileSize: '',
    videoUrl: '',
    mpTitle: '',
    mpAppId: '',
    mpPath: '',
    mpImage: '',
  }
}

const welcomeMessages = ref<WelcomeMessage[]>([createEmptyMessage('text')])

function handleBack() {
  showCreatePage.value = false
}

function handleCreate() {
  isEdit.value = false
  resetForm()
  showCreatePage.value = true
}

function handleEdit(row: GroupWelcomeItem) {
  isEdit.value = true
  currentRow.value = row
  resetForm()
  form.title = row.title
  form.group = row.group
  form.notify = row.notify ?? false
  // 尝试将内容回填为一条文本消息
  welcomeMessages.value = [
    {
      ...createEmptyMessage('text'),
      content: row.content,
    },
  ]
  showCreatePage.value = true
}

function resetForm() {
  form.title = ''
  form.notify = false
  form.group = ''
  welcomeMessages.value = [createEmptyMessage('text')]
}

function addMessage(type: MessageType) {
  welcomeMessages.value.push(createEmptyMessage(type))
}

function removeMessage(index: number) {
  if (welcomeMessages.value.length <= 1) {
    ElMessage.warning('至少需要保留一条内容')
    return
  }
  welcomeMessages.value.splice(index, 1)
}

function handleTypeChange(index: number) {
  // 类型变化时不清除已有数据，保持用户可能的输入
}

function insertNickname(index: number) {
  if (welcomeMessages.value[index].type === 'text') {
    welcomeMessages.value[index].content += '{{会员昵称}}'
    ElMessage.success('已插入会员昵称变量')
  } else {
    ElMessage.warning('仅文本类型支持插入变量')
  }
}

function insertMaterialText(index: number) {
  if (welcomeMessages.value[index].type === 'text') {
    welcomeMessages.value[index].content += '【插入素材库文本】'
    ElMessage.success('已插入素材库文本占位')
  } else {
    ElMessage.warning('仅文本类型支持插入素材库文本')
  }
}

function handleUploadChange(file: any, index: number, field: string) {
  const reader = new FileReader()
  reader.onload = (e: any) => {
    if (field === 'image') {
      welcomeMessages.value[index].imageUrl = e.target.result
    } else if (field === 'linkImage') {
      welcomeMessages.value[index].linkImage = e.target.result
    } else if (field === 'mpImage') {
      welcomeMessages.value[index].mpImage = e.target.result
    }
  }
  reader.readAsDataURL(file.raw)
}

function handleFileUpload(file: any, index: number) {
  const size = file.size
  let sizeStr = ''
  if (size < 1024) sizeStr = size + ' B'
  else if (size < 1024 * 1024) sizeStr = (size / 1024).toFixed(2) + ' KB'
  else sizeStr = (size / 1024 / 1024).toFixed(2) + ' MB'

  welcomeMessages.value[index].fileName = file.name
  welcomeMessages.value[index].fileSize = sizeStr
}

function removeFile(index: number) {
  welcomeMessages.value[index].fileName = ''
  welcomeMessages.value[index].fileSize = ''
}

function handleVideoUpload(file: any, index: number) {
  const reader = new FileReader()
  reader.onload = (e: any) => {
    welcomeMessages.value[index].videoUrl = e.target.result
  }
  reader.readAsDataURL(file.raw)
}

function removeVideo(index: number) {
  welcomeMessages.value[index].videoUrl = ''
}

function handleSave() {
  if (!form.title.trim()) {
    ElMessage.warning('请输入素材标题')
    return
  }
  if (!form.group) {
    ElMessage.warning('请选择适用群')
    return
  }
  // 校验每条内容
  const hasValid = welcomeMessages.value.some((item, idx) => {
    if (item.type === 'text') return item.content.trim() !== ''
    if (item.type === 'image') return !!item.imageUrl
    if (item.type === 'link') return item.linkTitle.trim() !== '' && item.linkUrl.trim() !== ''
    if (item.type === 'file') return !!item.fileName
    if (item.type === 'video') return !!item.videoUrl
    if (item.type === 'miniprogram') return item.mpTitle.trim() !== '' && item.mpAppId.trim() !== '' && item.mpPath.trim() !== ''
    return false
  })
  if (!hasValid) {
    ElMessage.warning('请至少填写一条有效内容')
    return
  }

  // 汇总文本内容用于列表展示
  const summaryText = welcomeMessages.value
    .filter(m => m.type === 'text')
    .map(m => m.content)
    .join(' ') || welcomeMessages.value
    .map(m => {
      if (m.type === 'image') return '[图片]' + (m.description || '')
      if (m.type === 'link') return `[链接]${m.linkTitle}`
      if (m.type === 'file') return `[文件]${m.fileName}`
      if (m.type === 'video') return '[视频]'
      if (m.type === 'miniprogram') return `[小程序]${m.mpTitle}`
      return ''
    })
    .filter(Boolean)
    .join('；')

  if (isEdit.value) {
    const index = tableData.value.findIndex(item => item.title === currentRow.value?.title)
    if (index !== -1) {
      tableData.value[index].title = form.title
      tableData.value[index].content = summaryText
      tableData.value[index].group = form.group
      tableData.value[index].notify = form.notify
    }
    ElMessage.success('编辑成功')
  } else {
    tableData.value.unshift({
      title: form.title,
      content: summaryText,
      group: form.group,
      status: 1,
      createTime: new Date().toLocaleString('zh-CN'),
      notify: form.notify,
    })
    ElMessage.success('创建成功')
  }
  showCreatePage.value = false
}
</script>

<style scoped lang="scss">
.page-container {
  padding: 20px;
  min-height: 100vh;
  background: #f5f7fa;
}

.text-ellipsis {
  display: inline-block;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  vertical-align: middle;
}

// ===== 独立页面样式 =====
.create-page {
  background: #f5f7fa;
  min-height: calc(100vh - 100px);
  margin: -20px;
  padding: 20px 0;
}

.page-header {
  background: #fff;
  padding: 16px 24px;
  margin-bottom: 16px;
}

.form-section {
  background: #fff;
  margin: 16px 24px;
  border-radius: 4px;
  padding: 24px;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 20px;
  padding-bottom: 12px;
  border-bottom: 1px solid #ebeef5;
}

.form-tip {
  margin-left: 12px;
  color: #909399;
  font-size: 12px;
}

.welcome-editor {
  display: flex;
  gap: 24px;
  align-items: flex-start;
}

// ===== 左侧编辑区 =====
.editor-area {
  flex: 1;
  min-width: 0;

  .editor-tip {
    color: #909399;
    font-size: 12px;
    margin-bottom: 16px;
  }

  .message-list {
    margin-bottom: 16px;
  }

  .message-edit-item {
    background: #fafafa;
    padding: 16px;
    border-radius: 6px;
    margin-bottom: 16px;
    border: 1px solid #ebeef5;

    .item-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 12px;
      font-size: 13px;
      color: #606266;

      .item-title {
        display: flex;
        align-items: center;
        font-weight: 500;
      }
    }

    .insert-buttons {
      display: flex;
      gap: 16px;
      margin-top: 8px;
    }

    .type-upload {
      .upload-placeholder {
        width: 220px;
        height: 180px;
        border: 1px dashed #dcdfe6;
        border-radius: 6px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        cursor: pointer;
        background: #fff;
        transition: border-color 0.3s;

        &:hover {
          border-color: #409eff;
        }

        &.small {
          width: 80px;
          height: 80px;
        }

        .upload-icon {
          font-size: 28px;
          color: #c0c4cc;
          margin-bottom: 8px;
        }

        > div {
          color: #606266;
          font-size: 13px;
        }

        .upload-tip {
          font-size: 12px;
          color: #909399;
          margin-top: 6px;
        }
      }

      .upload-preview {
        width: 220px;
        height: 180px;
        border-radius: 6px;
        overflow: hidden;
        position: relative;
        cursor: pointer;

        &.small {
          width: 80px;
          height: 80px;
          border: 1px solid #ebeef5;
        }

        .upload-mask {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          color: #fff;
          font-size: 13px;
          opacity: 0;
          transition: opacity 0.3s;

          .mask-icon {
            font-size: 24px;
            margin-bottom: 6px;
          }
        }

        &:hover .upload-mask {
          opacity: 1;
        }
      }

      .file-card {
        display: flex;
        align-items: center;
        padding: 12px 16px;
        background: #fff;
        border: 1px solid #ebeef5;
        border-radius: 6px;
        max-width: 420px;

        .file-icon {
          width: 44px;
          height: 44px;
          background: #ecf5ff;
          border-radius: 6px;
          display: flex;
          justify-content: center;
          align-items: center;
          color: #409eff;
          font-size: 22px;
          margin-right: 12px;
        }

        .file-info {
          flex: 1;
          min-width: 0;

          .file-name {
            font-size: 14px;
            color: #303133;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }

          .file-size {
            font-size: 12px;
            color: #909399;
            margin-top: 2px;
          }
        }
      }
    }

    .link-form {
      .link-title {
        margin-bottom: 12px;
      }
    }

    .miniprogram-form {
      :deep(.el-form-item) {
        margin-bottom: 16px;
      }
    }
  }

  .add-buttons {
    margin-bottom: 12px;
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
  }
}

.upload-demo-inline {
  display: inline-block;
  vertical-align: middle;
}

.video-preview {
  max-width: 320px;
}

// ===== 右侧预览 =====
.phone-preview-wrapper {
  width: 340px;
  min-width: 340px;

  .preview-label {
    text-align: center;
    font-size: 13px;
    color: #606266;
    margin-bottom: 10px;
    font-weight: 500;
  }
}

.phone-preview {
  background: #f5f7fa;
  border: 1px solid #e4e7ed;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);

  .phone-header {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: #fff;
    padding: 10px 16px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 13px;

    .status-icons {
      display: flex;
      gap: 4px;
      align-items: center;
    }
  }

  .phone-content {
    background: #ededed;
    min-height: 500px;

    .chat-header {
      background: #ededed;
      padding: 10px;
      text-align: center;
      color: #000;
      font-size: 14px;
      font-weight: 500;
    }

    .chat-title {
      background: #fff;
      padding: 12px;
      text-align: center;
      font-size: 13px;
      color: #333;
      border-bottom: 1px solid #ebeef5;
    }

    .message-area {
      padding: 16px;
      min-height: 400px;
    }

    .message-item {
      margin-bottom: 14px;
    }

    .message-bubble {
      background: #fff;
      padding: 10px 12px;
      border-radius: 8px;
      max-width: 230px;
      font-size: 13px;
      line-height: 1.5;
      word-break: break-all;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
    }

    .message-image {
      max-width: 160px;

      .message-desc {
        margin-top: 4px;
        font-size: 12px;
        color: #606266;
      }
    }

    .placeholder-message {
      background: #fff;
      padding: 14px 16px;
      border-radius: 8px;
      max-width: 180px;
      font-size: 13px;
      color: #909399;
      text-align: center;
    }

    .message-link {
      max-width: 240px;
      background: #fff;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);

      .link-cover {
        width: 100%;
        height: 110px;
        background: #f5f7fa;
        overflow: hidden;

        .default-cover {
          width: 100%;
          height: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 36px;
          color: #c0c4cc;
        }
      }

      .link-content {
        padding: 10px 12px;

        .link-title {
          font-size: 13px;
          color: #303133;
          line-height: 1.4;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .link-url {
          font-size: 11px;
          color: #909399;
          margin-top: 4px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
      }
    }

    .message-file {
      max-width: 240px;
      background: #fff;
      border-radius: 8px;
      padding: 12px;
      display: flex;
      align-items: center;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);

      .file-icon-box {
        width: 40px;
        height: 40px;
        background: #ecf5ff;
        border-radius: 6px;
        display: flex;
        justify-content: center;
        align-items: center;
        color: #409eff;
        font-size: 20px;
        margin-right: 10px;
      }

      .file-content {
        flex: 1;
        min-width: 0;

        .file-name {
          font-size: 13px;
          color: #303133;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .file-size-info {
          font-size: 11px;
          color: #909399;
          margin-top: 2px;
        }
      }
    }

    .message-video {
      max-width: 200px;

      .video-box {
        border-radius: 8px;
        overflow: hidden;
      }
    }

    .message-miniprogram {
      max-width: 240px;
      background: #fff;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);

      .mp-header {
        padding: 8px 12px 0;

        .mp-badge {
          display: inline-block;
          padding: 2px 8px;
          background: #f2f6ec;
          color: #7cb305;
          font-size: 11px;
          border-radius: 4px;
        }
      }

      .mp-body {
        padding: 8px 12px 10px;

        .mp-image {
          width: 100%;
          height: 120px;
          background: #f5f7fa;
          border-radius: 6px;
          overflow: hidden;
          margin-bottom: 8px;

          .default-mp {
            width: 100%;
            height: 100%;
            display: flex;
            justify-content: center;
            align-items: center;
            font-size: 36px;
            color: #c0c4cc;
          }
        }

        .mp-title {
          font-size: 14px;
          color: #303133;
          font-weight: 500;
          line-height: 1.4;
        }
      }

      .mp-footer {
        padding: 8px 12px;
        border-top: 1px solid #f5f5f5;
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 11px;
        color: #909399;
      }
    }
  }
}

// ===== 底部按钮 =====
.form-footer {
  background: #fff;
  padding: 16px 24px;
  margin: 16px 24px;
  border-radius: 4px;
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  position: sticky;
  bottom: 0;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.04);
  z-index: 10;
}
</style>
