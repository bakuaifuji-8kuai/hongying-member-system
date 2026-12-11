<template>
  <div class="page-container">
    <!-- 列表页 -->
    <div v-if="!showCreatePage" class="list-page">
      <div class="list-layout">
        <!-- 左侧分组侧边栏 -->
        <div class="sidebar">
          <div class="sidebar-header">
            <el-button type="primary" @click="handleCreateGroup" class="create-group-btn">
              <el-icon><Plus /></el-icon>
              <span>新建分组</span>
            </el-button>
          </div>
          <div class="sidebar-content">
            <div class="group-list">
              <div
                v-for="(group, index) in groupList"
                :key="index"
                :class="['group-item', { active: selectedGroup === group.name }]"
                @click="handleSelectGroup(group.name)"
              >
                <el-icon class="group-icon"><Folder /></el-icon>
                <span class="group-name">{{ group.name }}</span>
                <span class="group-count">{{ group.count }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 右侧主内容区 -->
        <div class="main-content">
          <div class="filter-bar">
            <el-form :inline="true" class="filter-form">
              <el-form-item label="话术标题">
                <el-input v-model="filterTitle" placeholder="请输入话术标题" clearable style="width: 200px" />
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="handleFilter">筛选</el-button>
                <el-button @click="handleReset">重置</el-button>
              </el-form-item>
            </el-form>
            <div class="action-bar">
              <el-button type="primary" @click="handleCreate">新建话术</el-button>
            </div>
          </div>

          <div class="table-wrapper">
            <el-table :data="filteredTableData" border stripe>
              <el-table-column type="index" label="序号" width="60" align="center" />
              <el-table-column prop="title" label="话术标题" min-width="180" />
              <el-table-column label="话术内容" min-width="320">
                <template #default="{ row }">
                  <div class="content-cell">
                    <div v-for="(item, idx) in row.contents" :key="idx" class="content-item">
                      <el-tag size="small" :type="getContentTypeTag(item.type) as any" effect="light" class="content-type-tag">
                        {{ getContentTypeLabel(item.type) }}
                      </el-tag>
                      <span class="content-text">{{ item.content || '(空)' }}</span>
                    </div>
                  </div>
                </template>
              </el-table-column>
              <el-table-column prop="createTime" label="创建时间" width="170" />
              <el-table-column label="操作" width="200" fixed="right" align="center">
                <template #default="{ row }">
                  <el-button type="primary" link size="small" @click="handleView(row as TalkSkillItem)">查看</el-button>
                  <el-button type="warning" link size="small" @click="handleEdit(row as TalkSkillItem)">编辑</el-button>
                  <el-button type="danger" link size="small" @click="handleDelete(row as TalkSkillItem)">删除</el-button>
                </template>
              </el-table-column>
            </el-table>
          </div>

          <div class="pagination-wrapper">
            <el-pagination
              v-model:current-page="currentPage"
              v-model:page-size="pageSize"
              :total="filteredTableData.length"
              :page-sizes="[10, 20, 50, 100]"
              layout="total, sizes, prev, pager, next, jumper"
              background
            />
          </div>
        </div>
      </div>
    </div>

    <!-- 新建/编辑页面 -->
    <div v-else class="create-page">
      <el-page-header icon="ArrowLeft" :content="isEdit ? '编辑话术' : '新建话术'" class="page-header" @back="handleBack" />

      <!-- 基本设置 -->
      <div class="form-section">
        <div class="section-title">基本设置</div>
        <el-form :model="form" label-width="110px" label-position="right">
          <el-form-item label="话术分组" required>
            <div class="group-select-wrapper">
              <el-select v-model="form.group" placeholder="请选择分组" style="width: 300px">
                <el-option v-for="g in groupList" :key="g.name" :label="g.name" :value="g.name" />
              </el-select>
              <div class="group-actions">
                <el-button size="small" @click="handleRefreshGroups">
                  <el-icon><Refresh /></el-icon>
                  <span>刷新分组</span>
                </el-button>
                <el-button type="primary" size="small" @click="handleCreateGroupInline">
                  <el-icon><Plus /></el-icon>
                  <span>新建分组</span>
                </el-button>
              </div>
            </div>
          </el-form-item>
          <el-form-item label="话术标题" required>
            <el-input
              v-model="form.title"
              placeholder="请输入话术标题，限20字"
              maxlength="20"
              show-word-limit
              style="width: 400px"
            />
          </el-form-item>
        </el-form>
      </div>

      <!-- 话术内容 -->
      <div class="form-section">
        <div class="section-title">
          <span>话术内容</span>
          <el-button type="primary" link size="small" class="copy-btn" @click="handleCopyAll">
            <el-icon><DocumentCopy /></el-icon>
            <span>复制话术内容</span>
          </el-button>
        </div>
        <div class="section-tip">支持添加多条内容，默认1条，最多9条</div>

        <div class="content-list">
          <div
            v-for="(item, index) in form.contents"
            :key="index"
            class="content-edit-item"
          >
            <div class="item-header">
              <div class="item-title-row">
                <span class="item-title">内容 {{ index + 1 }}</span>
                <el-select v-model="item.type" size="small" style="width: 120px" @change="handleContentTypeChange(index)">
                  <el-option label="文本" value="text" />
                  <el-option label="图片" value="image" />
                  <el-option label="链接" value="link" />
                  <el-option label="文件" value="file" />
                  <el-option label="视频" value="video" />
                  <el-option label="小程序" value="miniapp" />
                </el-select>
              </div>
              <el-button
                v-if="form.contents.length > 1"
                type="danger"
                link
                size="small"
                @click="handleRemoveContent(index)"
              >
                <el-icon><Delete /></el-icon>
                <span>删除</span>
              </el-button>
            </div>
            <div class="item-body">
              <template v-if="item.type === 'text'">
                <el-input
                  v-model="item.content"
                  type="textarea"
                  :rows="4"
                  placeholder="请输入文本内容"
                  maxlength="1000"
                  show-word-limit
                />
              </template>
              <template v-else-if="item.type === 'image'">
                <div class="upload-area">
                  <div v-if="item.content" class="upload-preview">
                    <el-image :src="item.content" fit="cover" style="width: 160px; height: 160px" />
                    <el-button type="danger" link size="small" @click="item.content = ''">移除图片</el-button>
                  </div>
                  <el-upload
                    v-else
                    action="#"
                    :show-file-list="false"
                    :auto-upload="false"
                    :on-change="(file) => handleImageUpload(file, index)"
                    accept="image/*"
                  >
                    <div class="upload-placeholder">
                      <el-icon :size="40" color="#c0c4cc"><Plus /></el-icon>
                      <div class="upload-text">点击上传图片</div>
                      <div class="upload-hint">支持JPG/PNG/GIF格式</div>
                    </div>
                  </el-upload>
                </div>
                <el-input v-model="item.desc" placeholder="图片描述（可选）" style="margin-top: 12px" />
              </template>
              <template v-else-if="item.type === 'link'">
                <div class="link-form">
                  <el-input v-model="item.title" placeholder="链接标题" style="margin-bottom: 12px" />
                  <el-input v-model="item.content" placeholder="请输入链接URL，如https://example.com" />
                  <el-input v-model="item.desc" placeholder="链接描述（可选）" style="margin-top: 12px" />
                </div>
              </template>
              <template v-else-if="item.type === 'file'">
                <div class="upload-area">
                  <div v-if="item.content" class="file-info">
                    <el-icon :size="32" color="#409eff"><Document /></el-icon>
                    <span class="file-name">{{ item.content }}</span>
                    <el-button type="danger" link size="small" @click="item.content = ''">移除文件</el-button>
                  </div>
                  <el-upload
                    v-else
                    action="#"
                    :show-file-list="false"
                    :auto-upload="false"
                    :on-change="(file) => handleFileUpload(file, index)"
                  >
                    <div class="upload-placeholder">
                      <el-icon :size="40" color="#c0c4cc"><Folder /></el-icon>
                      <div class="upload-text">点击上传文件</div>
                      <div class="upload-hint">支持PDF/Word/Excel等格式</div>
                    </div>
                  </el-upload>
                </div>
              </template>
              <template v-else-if="item.type === 'video'">
                <div class="upload-area">
                  <div v-if="item.content" class="file-info">
                    <el-icon :size="32" color="#e6a23c"><VideoPlay /></el-icon>
                    <span class="file-name">{{ item.content }}</span>
                    <el-button type="danger" link size="small" @click="item.content = ''">移除视频</el-button>
                  </div>
                  <el-upload
                    v-else
                    action="#"
                    :show-file-list="false"
                    :auto-upload="false"
                    :on-change="(file) => handleVideoUpload(file, index)"
                    accept="video/*"
                  >
                    <div class="upload-placeholder">
                      <el-icon :size="40" color="#c0c4cc"><VideoPlay /></el-icon>
                      <div class="upload-text">点击上传视频</div>
                      <div class="upload-hint">支持MP4/MOV等格式</div>
                    </div>
                  </el-upload>
                </div>
                <el-input v-model="item.desc" placeholder="视频描述（可选）" style="margin-top: 12px" />
              </template>
              <template v-else-if="item.type === 'miniapp'">
                <div class="miniapp-form">
                  <el-input v-model="item.title" placeholder="小程序标题" style="margin-bottom: 12px" />
                  <el-input v-model="item.content" placeholder="小程序AppID" style="margin-bottom: 12px" />
                  <el-input v-model="item.path" placeholder="小程序页面路径，如pages/index/index" style="margin-bottom: 12px" />
                  <div class="upload-area" style="margin-top: 12px">
                    <div v-if="item.thumb" class="upload-preview">
                      <el-image :src="item.thumb" fit="cover" style="width: 120px; height: 120px" />
                      <el-button type="danger" link size="small" @click="item.thumb = ''">移除封面</el-button>
                    </div>
                    <el-upload
                      v-else
                      action="#"
                      :show-file-list="false"
                      :auto-upload="false"
                      :on-change="(file) => handleThumbUpload(file, index)"
                      accept="image/*"
                    >
                      <div class="upload-placeholder" style="padding: 20px">
                        <el-icon :size="28" color="#c0c4cc"><Picture /></el-icon>
                        <div class="upload-text" style="font-size: 12px">上传小程序封面</div>
                      </div>
                    </el-upload>
                  </div>
                </div>
              </template>
            </div>
          </div>
        </div>

        <div v-if="form.contents.length < 9" class="add-buttons">
          <el-button size="small" @click="handleAddContent('text')">
            <el-icon><Plus /></el-icon>
            <span>内容</span>
          </el-button>
          <el-button size="small" @click="handleAddContent('image')">
            <el-icon><Picture /></el-icon>
            <span>图片</span>
          </el-button>
          <el-button size="small" @click="handleAddContent('link')">
            <el-icon><Link /></el-icon>
            <span>链接</span>
          </el-button>
          <el-button size="small" @click="handleAddContent('file')">
            <el-icon><Document /></el-icon>
            <span>文件</span>
          </el-button>
          <el-button size="small" @click="handleAddContent('video')">
            <el-icon><VideoPlay /></el-icon>
            <span>视频</span>
          </el-button>
          <el-button size="small" @click="handleAddContent('miniapp')">
            <el-icon><Grid /></el-icon>
            <span>小程序</span>
          </el-button>
        </div>
      </div>

      <!-- 底部操作按钮 -->
      <div class="form-footer">
        <el-button @click="handleBack">取消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
      </div>
    </div>

    <!-- 新建分组弹窗 -->
    <el-dialog v-model="groupVisible" title="新建分组" width="420px">
      <el-form :model="groupForm" label-width="80px">
        <el-form-item label="分组名称" required>
          <el-input v-model="groupForm.name" placeholder="请输入分组名称" maxlength="20" show-word-limit />
        </el-form-item>
        <el-form-item label="分组描述">
          <el-input v-model="groupForm.desc" type="textarea" :rows="2" placeholder="请输入分组描述（可选）" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="groupVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSaveGroup">确定</el-button>
      </template>
    </el-dialog>

    <!-- 查看详情弹窗 -->
    <el-dialog v-model="detailVisible" title="话术详情" width="700px">
      <el-descriptions :column="1" border v-if="currentRow">
        <el-descriptions-item label="话术标题">{{ currentRow.title }}</el-descriptions-item>
        <el-descriptions-item label="话术分组">
          <el-tag type="info">{{ currentRow.group }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="创建时间">{{ currentRow.createTime }}</el-descriptions-item>
        <el-descriptions-item label="话术内容">
          <div class="detail-contents">
            <div v-for="(item, idx) in currentRow.contents" :key="idx" class="detail-content-item">
              <div class="detail-content-header">
                <el-tag size="small" :type="getContentTypeTag(item.type) as any" effect="light">
                  {{ getContentTypeLabel(item.type) }}
                </el-tag>
                <span>内容 {{ idx + 1 }}</span>
              </div>
              <div class="detail-content-body">
                <template v-if="item.type === 'text'">
                  <div class="text-content">{{ item.content }}</div>
                </template>
                <template v-else-if="item.type === 'image'">
                  <div class="image-content">
                    <el-image v-if="item.content" :src="item.content" fit="cover" style="width: 200px; height: 200px" />
                    <div v-if="item.desc" class="content-desc">{{ item.desc }}</div>
                  </div>
                </template>
                <template v-else-if="item.type === 'link'">
                  <div class="link-content">
                    <div v-if="item.title" class="link-title">{{ item.title }}</div>
                    <el-link :href="item.content" type="primary" target="_blank">{{ item.content }}</el-link>
                    <div v-if="item.desc" class="content-desc">{{ item.desc }}</div>
                  </div>
                </template>
                <template v-else-if="item.type === 'file'">
                  <div class="file-content">
                    <el-icon :size="24" color="#409eff"><Document /></el-icon>
                    <span>{{ item.content }}</span>
                  </div>
                </template>
                <template v-else-if="item.type === 'video'">
                  <div class="video-content">
                    <el-icon :size="24" color="#e6a23c"><VideoPlay /></el-icon>
                    <span>{{ item.content }}</span>
                  </div>
                </template>
                <template v-else-if="item.type === 'miniapp'">
                  <div class="miniapp-content">
                    <el-image v-if="item.thumb" :src="item.thumb" fit="cover" style="width: 120px; height: 120px" />
                    <div class="miniapp-info">
                      <div v-if="item.title" class="miniapp-title">{{ item.title }}</div>
                      <div class="miniapp-appid">AppID: {{ item.content }}</div>
                      <div v-if="item.path" class="miniapp-path">路径: {{ item.path }}</div>
                    </div>
                  </div>
                </template>
              </div>
            </div>
          </div>
        </el-descriptions-item>
      </el-descriptions>
      <template #footer>
        <el-button @click="detailVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  Plus,
  Folder,
  Refresh,
  DocumentCopy,
  Delete,
  Document,
  VideoPlay,
  Picture,
  Link,
  Grid,
  ArrowLeft,
} from '@element-plus/icons-vue'

interface ContentItem {
  type: 'text' | 'image' | 'link' | 'file' | 'video' | 'miniapp'
  content: string
  title?: string
  desc?: string
  path?: string
  thumb?: string
}

interface TalkSkillItem {
  id: number
  title: string
  group: string
  contents: ContentItem[]
  createTime: string
}

interface GroupItem {
  name: string
  count: number
  desc?: string
}

const showCreatePage = ref(false)
const isEdit = ref(false)

const selectedGroup = ref('')
const filterTitle = ref('')
const currentPage = ref(1)
const pageSize = ref(10)

const groupList = ref<GroupItem[]>([
  { name: '全部', count: 0, desc: '' },
  { name: '内部应用', count: 3, desc: '内部使用话术' },
  { name: '开场白', count: 8, desc: '会员首次接触' },
  { name: '产品介绍', count: 12, desc: '产品介绍类话术' },
  { name: '异议处理', count: 6, desc: '会员异议处理' },
  { name: '促单话术', count: 5, desc: '促进成交话术' },
  { name: '售后服务', count: 4, desc: '售后会员服务' },
])

const tableData = ref<TalkSkillItem[]>([
  {
    id: 1,
    title: '新会员首次接触话术',
    group: '开场白',
    contents: [
      { type: 'text', content: '您好，我是洋湖水街的专属导购张伟，很高兴为您服务！有任何购物需求都可以随时联系我。' },
      { type: 'image', content: 'https://placehold.co/300x300', desc: '商场门店照片' },
    ],
    createTime: '2026-06-15 10:20:30',
  },
  {
    id: 2,
    title: '会员推荐话术',
    group: '产品介绍',
    contents: [
      { type: 'text', content: '现在办理泓盈会员卡，可享受全场9折优惠、生日双倍积分等多重福利，办理非常简单，我帮您操作。' },
      { type: 'link', title: '立即办理', content: 'https://www.hongying.cn/member', desc: '点击链接即可在线办理' },
    ],
    createTime: '2026-06-18 11:30:45',
  },
  {
    id: 3,
    title: '价格异议处理',
    group: '异议处理',
    contents: [
      { type: 'text', content: '理解您的顾虑，我们的价格虽然不是最低，但商品品质和售后服务都有保障，而且会员还有专属优惠。' },
    ],
    createTime: '2026-06-22 09:15:20',
  },
  {
    id: 4,
    title: '促销活动推荐',
    group: '促单话术',
    contents: [
      { type: 'text', content: '本周五到周日，洋湖水街瑞幸咖啡有会员专场活动，全场低至5折，非常适合您选购。' },
      { type: 'miniapp', title: '泓盈小程序', content: 'wx1234567890abcdef', path: 'pages/activity/index', thumb: 'https://placehold.co/200x200' },
    ],
    createTime: '2026-07-01 14:25:18',
  },
  {
    id: 5,
    title: '退换货处理话术',
    group: '售后服务',
    contents: [
      { type: 'text', content: '非常抱歉给您带来不便，请在7天内携带商品和小票到店，我们将为您办理退换货手续。' },
      { type: 'file', content: '退换货政策说明.pdf' },
    ],
    createTime: '2026-07-05 16:40:55',
  },
  {
    id: 6,
    title: '老会员关怀话术',
    group: '开场白',
    contents: [
      { type: 'text', content: '您好，好久不见！泓盈上新了秋季商品，按照您之前的偏好，为您推荐几款，欢迎到店试穿。' },
    ],
    createTime: '2026-07-10 13:55:12',
  },
  {
    id: 7,
    title: '员工内部激励话术',
    group: '内部应用',
    contents: [
      { type: 'text', content: '本周销售目标冲刺！完成目标的团队将获得额外奖励，大家加油！' },
      { type: 'video', content: '销售培训视频.mp4', desc: '新员工入职培训' },
    ],
    createTime: '2026-07-12 09:00:00',
  },
  {
    id: 8,
    title: '积分兑换提醒',
    group: '促单话术',
    contents: [
      { type: 'text', content: '您的会员积分即将在年底过期，建议您尽快到泓盈小程序兑换优惠券或精美礼品，不要浪费哦。' },
    ],
    createTime: '2026-07-15 15:20:33',
  },
])

const groupVisible = ref(false)
const groupForm = reactive({ name: '', desc: '' })

const detailVisible = ref(false)
const currentRow = ref<TalkSkillItem>()

const form = reactive({
  group: '',
  title: '',
  contents: [] as ContentItem[],
})

const filteredTableData = computed(() => {
  return tableData.value.filter((item) => {
    const groupMatch = !selectedGroup.value || selectedGroup.value === '全部' || item.group === selectedGroup.value
    const titleMatch = !filterTitle.value || item.title.includes(filterTitle.value)
    return groupMatch && titleMatch
  })
})

function updateGroupCounts() {
  groupList.value.forEach((g) => {
    if (g.name === '全部') {
      g.count = tableData.value.length
    } else {
      g.count = tableData.value.filter((item) => item.group === g.name).length
    }
  })
}

updateGroupCounts()

function getContentTypeLabel(type: string): string {
  const map: Record<string, string> = {
    text: '文本',
    image: '图片',
    link: '链接',
    file: '文件',
    video: '视频',
    miniapp: '小程序',
  }
  return map[type] || type
}

function getContentTypeTag(type: string): string {
  const map: Record<string, string> = {
    text: '',
    image: 'success',
    link: 'warning',
    file: 'info',
    video: 'danger',
    miniapp: 'primary',
  }
  return map[type] || ''
}

function handleSelectGroup(name: string) {
  selectedGroup.value = name
}

function handleFilter() {
  ElMessage.success('筛选成功')
}

function handleReset() {
  filterTitle.value = ''
  selectedGroup.value = '全部'
}

function handleCreate() {
  isEdit.value = false
  form.group = ''
  form.title = ''
  form.contents = [{ type: 'text', content: '' }]
  showCreatePage.value = true
}

function handleView(row: TalkSkillItem) {
  currentRow.value = row
  detailVisible.value = true
}

function handleEdit(row: TalkSkillItem) {
  isEdit.value = true
  currentRow.value = row
  form.group = row.group
  form.title = row.title
  form.contents = JSON.parse(JSON.stringify(row.contents))
  showCreatePage.value = true
}

function handleDelete(row: TalkSkillItem) {
  ElMessageBox.confirm(`确认删除话术【${row.title}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      tableData.value = tableData.value.filter((item) => item.id !== row.id)
      updateGroupCounts()
      ElMessage.success('删除成功')
    })
    .catch(() => {})
}

function handleCreateGroup() {
  groupForm.name = ''
  groupForm.desc = ''
  groupVisible.value = true
}

function handleCreateGroupInline() {
  groupForm.name = ''
  groupForm.desc = ''
  groupVisible.value = true
}

function handleRefreshGroups() {
  ElMessage.success('分组列表已刷新')
}

function handleSaveGroup() {
  if (!groupForm.name.trim()) {
    ElMessage.warning('请输入分组名称')
    return
  }
  if (groupList.value.some((g) => g.name === groupForm.name)) {
    ElMessage.warning('分组名称已存在')
    return
  }
  groupList.value.push({ name: groupForm.name, count: 0, desc: groupForm.desc })
  groupVisible.value = false
  ElMessage.success('分组创建成功')
}

function handleBack() {
  showCreatePage.value = false
}

function handleSave() {
  if (!form.group) {
    ElMessage.warning('请选择话术分组')
    return
  }
  if (!form.title.trim()) {
    ElMessage.warning('请填写话术标题')
    return
  }
  if (form.contents.length === 0) {
    ElMessage.warning('请至少添加一条话术内容')
    return
  }
  const hasEmptyContent = form.contents.some((item) => {
    if (item.type === 'text') return !item.content.trim()
    return !item.content
  })
  if (hasEmptyContent) {
    ElMessage.warning('请完善所有话术内容')
    return
  }

  if (isEdit.value && currentRow.value) {
    const item = tableData.value.find((i) => i.id === currentRow.value?.id)
    if (item) {
      item.title = form.title
      item.group = form.group
      item.contents = JSON.parse(JSON.stringify(form.contents))
    }
    ElMessage.success('修改成功')
  } else {
    tableData.value.unshift({
      id: Date.now(),
      title: form.title,
      group: form.group,
      contents: JSON.parse(JSON.stringify(form.contents)),
      createTime: new Date().toLocaleString('zh-CN'),
    })
    ElMessage.success('创建成功')
  }
  updateGroupCounts()
  showCreatePage.value = false
}

function handleAddContent(type: ContentItem['type']) {
  if (form.contents.length >= 9) {
    ElMessage.warning('最多添加9条内容')
    return
  }
  form.contents.push({ type, content: '' })
}

function handleRemoveContent(index: number) {
  if (form.contents.length <= 1) {
    ElMessage.warning('至少保留一条内容')
    return
  }
  form.contents.splice(index, 1)
}

function handleContentTypeChange(index: number) {
  form.contents[index].content = ''
  form.contents[index].title = ''
  form.contents[index].desc = ''
  form.contents[index].path = ''
  form.contents[index].thumb = ''
}

function handleImageUpload(file: any, index: number) {
  const url = URL.createObjectURL(file.raw)
  form.contents[index].content = url
}

function handleFileUpload(file: any, index: number) {
  form.contents[index].content = file.name
}

function handleVideoUpload(file: any, index: number) {
  form.contents[index].content = file.name
}

function handleThumbUpload(file: any, index: number) {
  const url = URL.createObjectURL(file.raw)
  form.contents[index].thumb = url
}

function handleCopyAll() {
  const texts = form.contents
    .map((item, idx) => {
      let text = `【内容${idx + 1}】${getContentTypeLabel(item.type)}`
      if (item.type === 'text') text += `\n${item.content}`
      else if (item.type === 'link') {
        if (item.title) text += `\n标题：${item.title}`
        text += `\n链接：${item.content}`
        if (item.desc) text += `\n描述：${item.desc}`
      } else if (item.type === 'miniapp') {
        if (item.title) text += `\n标题：${item.title}`
        text += `\nAppID：${item.content}`
        if (item.path) text += `\n路径：${item.path}`
      } else {
        text += `\n${item.content}`
      }
      return text
    })
    .join('\n\n')
  const fullText = `【话术标题】${form.title}\n【话术分组】${form.group}\n\n${texts}`
  navigator.clipboard?.writeText(fullText)
  ElMessage.success('话术内容已复制到剪贴板')
}
</script>

<style scoped lang="scss">
.page-container {
  padding: 20px;
  min-height: 100%;
  background: #f5f7fa;
}

.list-page {
  background: #f5f7fa;
}

.list-layout {
  display: flex;
  gap: 16px;
  align-items: flex-start;
}

.sidebar {
  width: 240px;
  min-width: 240px;
  background: #fff;
  border-radius: 4px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  max-height: calc(100vh - 140px);
  position: sticky;
  top: 20px;
}

.sidebar-header {
  padding: 16px;
  border-bottom: 1px solid #ebeef5;

  .create-group-btn {
    width: 100%;
  }
}

.sidebar-content {
  flex: 1;
  overflow-y: auto;
  padding: 8px 0;
}

.group-list {
  padding: 0;
}

.group-item {
  display: flex;
  align-items: center;
  padding: 10px 16px;
  cursor: pointer;
  transition: all 0.2s;
  position: relative;

  &:hover {
    background: #f5f7fa;
  }

  &.active {
    background: #ecf5ff;
    color: #409eff;

    &::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      width: 3px;
      background: #409eff;
    }
  }

  .group-icon {
    margin-right: 8px;
    font-size: 16px;
  }

  .group-name {
    flex: 1;
    font-size: 14px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .group-count {
    font-size: 12px;
    color: #909399;
    background: #f0f2f5;
    padding: 2px 8px;
    border-radius: 10px;
    margin-left: 8px;
  }

  &.active .group-count {
    background: #d9ecff;
    color: #409eff;
  }
}

.main-content {
  flex: 1;
  min-width: 0;
}

.filter-bar {
  background: #fff;
  padding: 16px 16px 0;
  border-radius: 4px;
  margin-bottom: 16px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 12px;

  .filter-form {
    margin: 0;
  }

  .action-bar {
    padding-bottom: 16px;
  }
}

.table-wrapper {
  background: #fff;
  padding: 16px;
  border-radius: 4px;
}

.content-cell {
  display: flex;
  flex-direction: column;
  gap: 6px;

  .content-item {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;

    .content-type-tag {
      flex-shrink: 0;
    }

    .content-text {
      flex: 1;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      color: #606266;
    }
  }
}

.pagination-wrapper {
  margin-top: 16px;
  display: flex;
  justify-content: flex-end;
}

.create-page {
  background: #f5f7fa;
  min-height: calc(100vh - 100px);
}

.page-header {
  background: #fff;
  padding: 16px 24px;
  margin-bottom: 16px;
  border-radius: 4px;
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
  margin-bottom: 8px;
  padding-bottom: 12px;
  border-bottom: 1px solid #ebeef5;
  display: flex;
  justify-content: space-between;
  align-items: center;

  .copy-btn {
    font-weight: normal;
    font-size: 13px;
  }
}

.section-tip {
  color: #909399;
  font-size: 12px;
  margin-bottom: 20px;
}

.group-select-wrapper {
  display: flex;
  align-items: center;
  gap: 12px;

  .group-actions {
    display: flex;
    gap: 8px;
  }
}

.content-list {
  margin-bottom: 20px;
}

.content-edit-item {
  background: #fafafa;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  padding: 16px;
  margin-bottom: 16px;

  .item-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;

    .item-title-row {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .item-title {
      font-size: 14px;
      font-weight: 500;
      color: #303133;
    }
  }

  .item-body {
    background: #fff;
    padding: 12px;
    border-radius: 4px;
  }
}

.upload-area {
  .upload-preview {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
  }

  .upload-placeholder {
    width: 100%;
    border: 1px dashed #dcdfe6;
    border-radius: 4px;
    padding: 30px;
    text-align: center;
    cursor: pointer;
    transition: all 0.3s;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;

    &:hover {
      border-color: #409eff;
      background: #f5f7fa;
    }

    .upload-text {
      font-size: 14px;
      color: #606266;
    }

    .upload-hint {
      font-size: 12px;
      color: #909399;
    }
  }

  .file-info {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px;
    background: #f5f7fa;
    border-radius: 4px;

    .file-name {
      flex: 1;
      color: #303133;
      font-size: 14px;
    }
  }
}

.link-form,
.miniapp-form {
  display: flex;
  flex-direction: column;
}

.add-buttons {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  padding-top: 8px;
}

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
  z-index: 10;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.04);
}

.detail-contents {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.detail-content-item {
  border: 1px solid #ebeef5;
  border-radius: 4px;
  overflow: hidden;

  .detail-content-header {
    background: #f5f7fa;
    padding: 8px 12px;
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
    color: #606266;
  }

  .detail-content-body {
    padding: 12px;

    .text-content {
      white-space: pre-wrap;
      line-height: 1.6;
      color: #303133;
    }

    .content-desc {
      margin-top: 8px;
      font-size: 13px;
      color: #909399;
    }

    .image-content {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .link-content {
      display: flex;
      flex-direction: column;
      gap: 4px;

      .link-title {
        font-weight: 500;
        color: #303133;
      }
    }

    .file-content {
      display: flex;
      align-items: center;
      gap: 8px;
      color: #409eff;
    }

    .video-content {
      display: flex;
      align-items: center;
      gap: 8px;
      color: #e6a23c;
    }

    .miniapp-content {
      display: flex;
      gap: 16px;
      align-items: flex-start;

      .miniapp-info {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 4px;
        font-size: 13px;

        .miniapp-title {
          font-weight: 500;
          font-size: 14px;
          color: #303133;
        }

        .miniapp-appid,
        .miniapp-path {
          color: #606266;
          font-family: monospace;
        }
      }
    }
  }
}
</style>
