<template>
  <div class="group-send-page">
    <!-- 列表页 -->
    <div v-if="pageMode === 'list'">
      <BaseListPage
        :filters="filters"
        :columns="columns"
        :actions="actions"
        :data="tableData"
        show-index
        show-action
        :action-width="200"
      >
        <template #status="{ row }">
          <el-tag :type="statusType((row as any).status)">{{ (row as any).status }}</el-tag>
        </template>
        <template #contentSummary="{ row }">
          <el-tooltip :content="getContentSummary(row as any)" placement="top" :show-after="300">
            <span class="text-ellipsis">{{ getContentSummary(row as any) }}</span>
          </el-tooltip>
        </template>
        <template #action="{ row }">
          <el-button type="primary" link size="small" @click="handleView(row as any)">查看</el-button>
          <el-button v-if="(row as any).status === '待发送'" type="warning" link size="small" @click="handleEdit(row as any)">编辑</el-button>
          <el-button v-if="(row as any).status === '待发送'" type="danger" link size="small" @click="handleCancel(row as any)">取消</el-button>
          <el-button type="success" link size="small" @click="handleDetail(row as any)">详情</el-button>
        </template>
      </BaseListPage>
    </div>

    <!-- 新建/编辑独立页面 -->
    <div v-else class="form-page">
      <div class="page-header">
        <el-button link @click="goBack">
          <el-icon><ArrowLeft /></el-icon>
          返回
        </el-button>
        <h2 class="page-title">{{ isEdit ? '编辑群发' : '新建群发' }}</h2>
      </div>

      <div class="form-body">
        <!-- 区域一：基本设置 -->
        <el-card class="section-card" shadow="never">
          <template #header>
            <div class="card-header">
              <span class="section-title"><span class="section-num">1</span>基本设置</span>
            </div>
          </template>
          <el-form :model="formData" :rules="formRules" ref="formRef" label-width="100px">
            <el-form-item label="群发名称" prop="name">
              <el-input
                v-model="formData.name"
                placeholder="请输入群发名称（不超过50字）"
                maxlength="50"
                show-word-limit
                style="width: 420px"
              />
            </el-form-item>
          </el-form>
        </el-card>

        <!-- 区域二：选择会员群 -->
        <el-card class="section-card" shadow="never">
          <template #header>
            <div class="card-header">
              <span class="section-title"><span class="section-num">2</span>选择会员群</span>
            </div>
          </template>
          <el-form label-width="100px">
            <el-form-item label="发送对象">
              <el-radio-group v-model="formData.sendType">
                <el-radio label="指定会员群">指定会员群</el-radio>
                <el-radio label="所有会员群">所有会员群</el-radio>
              </el-radio-group>
              <span class="estimated-count">
                预计发送群数：<b>{{ estimatedGroupCount }}</b>
              </span>
            </el-form-item>

            <div v-if="formData.sendType === '所有会员群'" class="all-groups-tip">
              <el-alert type="info" :closable="false" show-icon>
                <template #title>
                  将向全部会员群（共 {{ allGroupList.length }} 个）发送消息
                </template>
              </el-alert>
            </div>

            <div v-else class="specified-groups">
              <div class="group-filter-bar">
                <el-form :inline="true" :model="groupFilter">
                  <el-form-item label="群名称">
                    <el-input v-model="groupFilter.name" placeholder="请输入" clearable style="width: 160px" />
                  </el-form-item>
                  <el-form-item label="群主姓名">
                    <el-input v-model="groupFilter.ownerName" placeholder="请输入" clearable style="width: 140px" />
                  </el-form-item>
                  <el-form-item label="群主手机号">
                    <el-input v-model="groupFilter.ownerPhone" placeholder="请输入" clearable style="width: 160px" />
                  </el-form-item>
                  <el-form-item label="归属门店">
                    <el-select v-model="groupFilter.store" placeholder="请选择" clearable style="width: 160px">
                      <el-option v-for="s in storeOptions" :key="s.value" :label="s.label" :value="s.value" />
                    </el-select>
                  </el-form-item>
                  <el-form-item label="归属店铺">
                    <el-select v-model="groupFilter.shop" placeholder="请选择" clearable style="width: 160px">
                      <el-option v-for="s in shopOptions" :key="s.value" :label="s.label" :value="s.value" />
                    </el-select>
                  </el-form-item>
                  <el-form-item>
                    <el-button type="primary" @click="filterGroups">筛选</el-button>
                    <el-button @click="resetGroupFilter">重置</el-button>
                  </el-form-item>
                </el-form>
              </div>

              <div class="selected-tip" v-if="selectedGroups.length">
                已选择 <b>{{ selectedGroups.length }}</b> 个会员群
                <el-button link type="primary" size="small" @click="clearSelectedGroups">清空选择</el-button>
              </div>

              <el-table
                ref="groupTableRef"
                :data="filteredGroupList"
                border
                size="small"
                style="width: 100%"
                height="360"
                @selection-change="handleGroupSelectChange"
              >
                <el-table-column type="selection" width="50" :reserve-selection="true" />
                <el-table-column prop="name" label="群名称" min-width="180" />
                <el-table-column prop="ownerName" label="群主姓名" width="100" align="center" />
                <el-table-column prop="ownerPhone" label="群主手机号" width="140" align="center" />
                <el-table-column prop="store" label="归属门店" width="130" align="center" />
                <el-table-column prop="shop" label="归属店铺" width="130" align="center" />
                <el-table-column prop="memberCount" label="群人数" width="90" align="center" />
              </el-table>

              <div class="pagination-wrap">
                <el-pagination
                  v-model:current-page="groupPage.current"
                  v-model:page-size="groupPage.size"
                  :total="filteredGroupListAll.length"
                  :page-sizes="[5, 10, 20]"
                  layout="total, sizes, prev, pager, next, jumper"
                  small
                />
              </div>
            </div>
          </el-form>
        </el-card>

        <!-- 区域三：群发内容 -->
        <el-card class="section-card" shadow="never">
          <template #header>
            <div class="card-header">
              <span class="section-title"><span class="section-num">3</span>群发内容</span>
              <span class="section-sub">共 {{ contentItems.length }}/9 条内容</span>
            </div>
          </template>

          <div class="content-section">
            <!-- 左侧：手机预览 -->
            <div class="phone-preview">
              <div class="phone-frame">
                <div class="phone-header">
                  <span class="chat-name">{{ previewGroupName }}</span>
                </div>
                <div class="phone-body">
                  <div
                    v-for="(item, idx) in contentItems"
                    :key="idx"
                    class="msg-item"
                  >
                    <div class="msg-avatar">群</div>
                    <div class="msg-bubble-wrap">
                      <div v-if="item.type === 'text'" class="msg-bubble text-bubble">
                        <span v-html="renderPreviewText(item.text)"></span>
                      </div>
                      <div v-else-if="item.type === 'image'" class="msg-bubble img-bubble">
                        <div class="img-placeholder">
                          <el-icon size="40" color="#c0c4cc"><PictureFilled /></el-icon>
                          <span class="img-name">{{ item.fileName || '图片' }}</span>
                        </div>
                      </div>
                      <div v-else-if="item.type === 'link'" class="msg-bubble link-bubble">
                        <div class="link-card">
                          <div class="link-title">{{ item.title || '链接标题' }}</div>
                          <div class="link-desc">{{ item.description || '链接描述' }}</div>
                          <div class="link-url">{{ item.url || 'https://...' }}</div>
                        </div>
                      </div>
                      <div v-else-if="item.type === 'file'" class="msg-bubble file-bubble">
                        <div class="file-card">
                          <el-icon size="32" color="#409eff"><Document /></el-icon>
                          <div class="file-info">
                            <div class="file-name">{{ item.fileName || '文件名.pdf' }}</div>
                            <div class="file-size">{{ item.fileSize || '2.5MB' }}</div>
                          </div>
                        </div>
                      </div>
                      <div v-else-if="item.type === 'video'" class="msg-bubble video-bubble">
                        <div class="video-placeholder">
                          <div class="play-btn">
                            <el-icon size="36" color="#fff"><VideoPlay /></el-icon>
                          </div>
                          <span class="video-name">{{ item.title || '视频标题' }}</span>
                        </div>
                      </div>
                      <div v-else-if="item.type === 'miniprogram'" class="msg-bubble mini-bubble">
                        <div class="mini-card">
                          <div class="mini-header">
                            <el-icon size="18" color="#07c160"><Connection /></el-icon>
                            <span class="mini-label">小程序</span>
                          </div>
                          <div class="mini-title">{{ item.title || '小程序标题' }}</div>
                          <div class="mini-img">
                            <el-icon size="40" color="#c0c4cc"><Grid /></el-icon>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div v-if="!contentItems.length" class="empty-preview">
                    <el-icon size="48" color="#c0c4cc"><ChatDotRound /></el-icon>
                    <span>请在右侧添加群发内容</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- 右侧：内容编辑器 -->
            <div class="content-editor">
              <div class="content-list">
                <div
                  v-for="(item, idx) in contentItems"
                  :key="idx"
                  class="content-item-card"
                  :class="{ active: activeContentIdx === idx }"
                  @click="activeContentIdx = idx"
                >
                  <div class="item-header">
                    <div class="item-type-badge">
                      <el-icon v-if="item.type === 'text'" size="14"><Edit /></el-icon>
                      <el-icon v-else-if="item.type === 'image'" size="14"><PictureFilled /></el-icon>
                      <el-icon v-else-if="item.type === 'link'" size="14"><Link /></el-icon>
                      <el-icon v-else-if="item.type === 'file'" size="14"><Document /></el-icon>
                      <el-icon v-else-if="item.type === 'video'" size="14"><VideoPlay /></el-icon>
                      <el-icon v-else-if="item.type === 'miniprogram'" size="14"><Connection /></el-icon>
                      <span>{{ typeLabelMap[item.type] }}</span>
                    </div>
                    <span class="item-idx">第{{ idx + 1 }}条</span>
                    <div class="item-actions">
                      <el-button
                        v-if="idx > 0"
                        link
                        size="small"
                        @click.stop="moveContent(idx, -1)"
                      >
                        <el-icon><Top /></el-icon>
                      </el-button>
                      <el-button
                        v-if="idx < contentItems.length - 1"
                        link
                        size="small"
                        @click.stop="moveContent(idx, 1)"
                      >
                        <el-icon><Bottom /></el-icon>
                      </el-button>
                      <el-button
                        link
                        type="danger"
                        size="small"
                        @click.stop="removeContent(idx)"
                      >
                        <el-icon><Delete /></el-icon>
                      </el-button>
                    </div>
                  </div>

                  <div class="item-form" v-if="activeContentIdx === idx">
                    <!-- 文本类型 -->
                    <template v-if="item.type === 'text'">
                      <el-form-item label="内容">
                        <el-input
                          v-model="item.text"
                          type="textarea"
                          :rows="6"
                          placeholder="请输入文本内容"
                          maxlength="600"
                          show-word-limit
                        />
                      </el-form-item>
                      <div class="quick-btns">
                        <el-button size="small" @click="insertText('{{群名称}}')">插入群名称</el-button>
                        <el-button size="small" @click="insertText('{{群主昵称}}')">插入群主昵称</el-button>
                        <el-button size="small" @click="openMaterialDialog">插入素材库文本</el-button>
                      </div>
                    </template>

                    <!-- 图片类型 -->
                    <template v-else-if="item.type === 'image'">
                      <el-form-item label="图片名称">
                        <el-input v-model="item.fileName" placeholder="请输入图片名称" />
                      </el-form-item>
                      <el-form-item label="图片">
                        <el-upload
                          class="img-uploader"
                          :auto-upload="false"
                          :show-file-list="false"
                          accept="image/*"
                        >
                          <div class="upload-box">
                            <el-icon size="32" color="#8c939d"><Plus /></el-icon>
                            <span>点击上传图片</span>
                          </div>
                        </el-upload>
                      </el-form-item>
                      <el-form-item label="图片描述">
                        <el-input v-model="item.description" placeholder="请输入图片描述（选填）" />
                      </el-form-item>
                    </template>

                    <!-- 链接类型 -->
                    <template v-else-if="item.type === 'link'">
                      <el-form-item label="链接标题">
                        <el-input v-model="item.title" placeholder="请输入链接标题" />
                      </el-form-item>
                      <el-form-item label="链接描述">
                        <el-input v-model="item.description" placeholder="请输入链接描述" />
                      </el-form-item>
                      <el-form-item label="链接地址">
                        <el-input v-model="item.url" placeholder="https://..." />
                      </el-form-item>
                    </template>

                    <!-- 文件类型 -->
                    <template v-else-if="item.type === 'file'">
                      <el-form-item label="文件名称">
                        <el-input v-model="item.fileName" placeholder="请输入文件名称" />
                      </el-form-item>
                      <el-form-item label="文件大小">
                        <el-input v-model="item.fileSize" placeholder="例如：2.5MB" />
                      </el-form-item>
                      <el-form-item label="选择文件">
                        <el-upload :auto-upload="false" :show-file-list="false">
                          <el-button><el-icon><Upload /></el-icon>选择文件</el-button>
                        </el-upload>
                      </el-form-item>
                    </template>

                    <!-- 视频类型 -->
                    <template v-else-if="item.type === 'video'">
                      <el-form-item label="视频标题">
                        <el-input v-model="item.title" placeholder="请输入视频标题" />
                      </el-form-item>
                      <el-form-item label="视频描述">
                        <el-input v-model="item.description" placeholder="请输入视频描述（选填）" />
                      </el-form-item>
                      <el-form-item label="选择视频">
                        <el-upload :auto-upload="false" :show-file-list="false" accept="video/*">
                          <el-button><el-icon><VideoCamera /></el-icon>选择视频</el-button>
                        </el-upload>
                      </el-form-item>
                    </template>

                    <!-- 小程序类型 -->
                    <template v-else-if="item.type === 'miniprogram'">
                      <el-form-item label="小程序标题">
                        <el-input v-model="item.title" placeholder="请输入小程序卡片标题" />
                      </el-form-item>
                      <el-form-item label="小程序路径">
                        <el-input v-model="item.path" placeholder="pages/index/index" />
                      </el-form-item>
                      <el-form-item label="AppID">
                        <el-input v-model="item.appId" placeholder="请输入小程序AppID" />
                      </el-form-item>
                    </template>
                  </div>

                  <div class="item-preview-tip" v-else>
                    {{ getItemPreview(item) }}
                  </div>
                </div>
              </div>

              <div class="add-content-bar">
                <el-button
                  v-for="t in contentTypes"
                  :key="t.value"
                  :icon="t.icon"
                  :disabled="contentItems.length >= 9"
                  @click="addContent(t.value)"
                >
                  + {{ t.label }}
                </el-button>
              </div>
            </div>
          </div>
        </el-card>

        <!-- 区域四：发送设置 -->
        <el-card class="section-card" shadow="never">
          <template #header>
            <div class="card-header">
              <span class="section-title"><span class="section-num">4</span>发送设置</span>
            </div>
          </template>
          <el-form label-width="100px">
            <el-form-item label="发送方式">
              <el-radio-group v-model="formData.sendTimeType">
                <el-radio label="立即发送">立即发送</el-radio>
                <el-radio label="定时发送">定时发送</el-radio>
              </el-radio-group>
            </el-form-item>
            <el-form-item v-if="formData.sendTimeType === '定时发送'" label="定时时间" prop="sendTime">
              <el-date-picker
                v-model="formData.sendTime"
                type="datetime"
                placeholder="请选择发送时间"
                value-format="YYYY-MM-DD HH:mm:ss"
                style="width: 280px"
              />
            </el-form-item>
            <el-form-item label="预计发送群数">
              <span class="count-num">{{ estimatedGroupCount }}</span> 个会员群
            </el-form-item>
          </el-form>
        </el-card>
      </div>

      <!-- 底部吸底按钮 -->
      <div class="form-footer">
        <el-button @click="goBack" size="large">取消</el-button>
        <el-button type="primary" size="large" @click="handleSubmit">保存</el-button>
      </div>
    </div>

    <!-- 详情弹框 -->
    <el-dialog v-model="detailVisible" title="群发详情" width="720px">
      <div class="detail-wrap" v-if="currentRow">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="群发名称" :span="2">{{ currentRow.name }}</el-descriptions-item>
          <el-descriptions-item label="状态">
            <el-tag :type="statusType(currentRow.status)">{{ currentRow.status }}</el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="创建人">{{ currentRow.creator }}</el-descriptions-item>
          <el-descriptions-item label="发送方式">{{ currentRow.sendType }}</el-descriptions-item>
          <el-descriptions-item label="发送时间">
            {{ currentRow.sendTimeType === '立即发送' ? '立即发送' : currentRow.sendTime }}
          </el-descriptions-item>
          <el-descriptions-item label="发送群数">
            <el-tag type="primary">{{ currentRow.groupCount }}</el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="已送达数">
            <el-tag type="success">{{ currentRow.sentCount }}</el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="创建时间" :span="2">{{ currentRow.createTime }}</el-descriptions-item>
        </el-descriptions>

        <div class="detail-section">
          <div class="detail-section-title">发送对象</div>
          <div class="detail-groups">
            <el-tag v-for="g in (currentRow.groups || [])" :key="g" class="group-tag" closable style="margin: 4px 6px 4px 0">
              {{ g }}
            </el-tag>
            <span v-if="!currentRow.groups?.length" class="empty-text">无</span>
          </div>
        </div>

        <div class="detail-section">
          <div class="detail-section-title">群发内容</div>
          <div class="detail-contents">
            <div v-for="(c, idx) in (currentRow.contents || [])" :key="idx" class="detail-content-item">
              <div class="dc-type">
                <span class="dc-idx">{{ idx + 1 }}</span>
                <el-tag size="small" type="info">{{ typeLabelMap[c.type] }}</el-tag>
              </div>
              <div class="dc-body">
                <div v-if="c.type === 'text'" class="dc-text">{{ c.text }}</div>
                <div v-else-if="c.type === 'image'" class="dc-simple">
                  <b>图片：</b>{{ c.fileName }}
                  <span v-if="c.description">（{{ c.description }}）</span>
                </div>
                <div v-else-if="c.type === 'link'" class="dc-simple">
                  <b>标题：</b>{{ c.title }}<br />
                  <b>描述：</b>{{ c.description }}<br />
                  <b>链接：</b><a :href="c.url" target="_blank">{{ c.url }}</a>
                </div>
                <div v-else-if="c.type === 'file'" class="dc-simple">
                  <b>文件：</b>{{ c.fileName }}（{{ c.fileSize }}）
                </div>
                <div v-else-if="c.type === 'video'" class="dc-simple">
                  <b>视频：</b>{{ c.title }}
                  <span v-if="c.description">（{{ c.description }}）</span>
                </div>
                <div v-else-if="c.type === 'miniprogram'" class="dc-simple">
                  <b>小程序：</b>{{ c.title }}<br />
                  <b>路径：</b>{{ c.path }}
                </div>
              </div>
            </div>
            <div v-if="!currentRow.contents?.length" class="empty-text">无</div>
          </div>
        </div>
      </div>
      <template #footer>
        <el-button @click="detailVisible = false">关闭</el-button>
      </template>
    </el-dialog>

    <!-- 素材库弹框 -->
    <el-dialog v-model="materialVisible" title="素材库 - 选择文本素材" width="560px">
      <el-input v-model="materialSearch" placeholder="搜索素材" style="margin-bottom: 12px" clearable />
      <el-table :data="filteredMaterialList" max-height="360" border size="small">
        <el-table-column prop="name" label="素材名称" min-width="140" />
        <el-table-column prop="content" label="素材内容" min-width="260">
          <template #default="{ row }">
            <span class="text-ellipsis">{{ row.content }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="90" align="center">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="selectMaterial(row)">插入</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox, FormInstance, FormRules } from 'element-plus'
import {
  ArrowLeft, PictureFilled, Document, VideoPlay, Connection,
  Edit, Link, Top, Bottom, Delete, Plus, Upload, VideoCamera,
  ChatDotRound, Grid
} from '@element-plus/icons-vue'
import BaseListPage from '@/components/BaseListPage.vue'

type PageMode = 'list' | 'form'
type ContentType = 'text' | 'image' | 'link' | 'file' | 'video' | 'miniprogram'

interface ContentItem {
  type: ContentType
  text?: string
  fileName?: string
  description?: string
  title?: string
  url?: string
  fileSize?: string
  path?: string
  appId?: string
}

interface GroupSendItem {
  id?: string
  name: string
  status: string
  groupCount: number
  sentCount: number
  creator: string
  createTime: string
  sendType: string
  sendTimeType: string
  sendTime?: string
  groups?: string[]
  contents?: ContentItem[]
  content?: string
}

const pageMode = ref<PageMode>('list')
const isEdit = ref(false)
const formRef = ref<FormInstance>()
const detailVisible = ref(false)
const materialVisible = ref(false)
const materialSearch = ref('')
const currentRow = ref<GroupSendItem>()
const activeContentIdx = ref(0)
const previewGroupName = ref('泓盈VIP会员群')

const filters = [
  { prop: 'name', label: '群发名称', type: 'input' as const },
  { prop: 'creator', label: '创建人', type: 'input' as const },
  { prop: 'status', label: '状态', type: 'select' as const, options: [
    { label: '全部', value: '' },
    { label: '待发送', value: '待发送' },
    { label: '已发送', value: '已发送' },
    { label: '已取消', value: '已取消' },
  ] },
  { prop: 'date', label: '创建日期', type: 'daterange' as const },
]

const columns = [
  { prop: 'name', label: '群发名称', minWidth: 160 },
  { prop: 'contentSummary', label: '群发内容', minWidth: 240, slot: 'contentSummary' },
  { prop: 'groupCount', label: '发送群数', width: 100, align: 'center' as const },
  { prop: 'sentCount', label: '已送达数', width: 100, align: 'center' as const },
  { prop: 'status', label: '状态', width: 100, align: 'center' as const, slot: 'status' },
  { prop: 'createTime', label: '创建时间', width: 170 },
]

const actions = [
  { label: '新建群发', type: 'primary' as const, onClick: () => handleAdd() },
]

const typeLabelMap: Record<ContentType, string> = {
  text: '文本',
  image: '图片',
  link: '链接',
  file: '文件',
  video: '视频',
  miniprogram: '小程序',
}

const contentTypes = [
  { label: '内容', value: 'text' as ContentType, icon: Edit },
  { label: '图片', value: 'image' as ContentType, icon: PictureFilled },
  { label: '链接', value: 'link' as ContentType, icon: Link },
  { label: '文件', value: 'file' as ContentType, icon: Document },
  { label: '视频', value: 'video' as ContentType, icon: VideoCamera },
  { label: '小程序', value: 'miniprogram' as ContentType, icon: Connection },
]

const storeOptions = [
  { label: '深圳CoCo都可茶饮', value: '深圳CoCo都可茶饮' },
  { label: '深圳福田店', value: '深圳福田店' },
  { label: '深圳罗湖店', value: '深圳罗湖店' },
  { label: '广州天河店', value: '广州天河店' },
  { label: '广州越秀店', value: '广州越秀店' },
]

const shopOptions = [
  { label: '南山旗舰店', value: '南山旗舰店' },
  { label: '福田罗森', value: '福田罗森' },
  { label: '罗湖万象城店', value: '罗湖万象城店' },
  { label: '天河城店', value: '天河城店' },
  { label: '越秀北京路店', value: '越秀北京路店' },
]

const materialList = ref([
  { name: '欢迎语模板', content: '欢迎加入{{群名称}}！我是群主{{群主昵称}}，很高兴为您服务。' },
  { name: '促销通知模板', content: '尊敬的会员，泓盈夏季大促火热进行中，全场低至5折，速来抢购！' },
  { name: '会员日提醒', content: '{{群主昵称}}提醒您：本月会员日即将到来，双倍积分等您来拿！' },
  { name: '新品上架通知', content: '亲爱的会员，泓盈秋季新品已上架，欢迎到店选购，群成员专享9折。' },
  { name: '节日祝福', content: '{{群名称}}的朋友们，节日快乐！泓盈为您准备了专属福利，快来领取吧。' },
])

const filteredMaterialList = computed(() => {
  if (!materialSearch.value) return materialList.value
  const kw = materialSearch.value.toLowerCase()
  return materialList.value.filter(
    m => m.name.toLowerCase().includes(kw) || m.content.toLowerCase().includes(kw)
  )
})

const tableData = ref<GroupSendItem[]>([
  {
    id: '1',
    name: '夏季促销群通知',
    content: '尊敬的群成员，泓盈夏季大促即将开始，全场低至5折，更有群专属优惠，敬请期待！',
    contents: [
      { type: 'text', text: '尊敬的群成员，泓盈夏季大促即将开始，全场低至5折！' },
      { type: 'image', fileName: '促销海报.png', description: '夏季大促宣传图' },
    ],
    groups: ['泓盈VIP会员群', '泓盈会员福利群'],
    groupCount: 12,
    sentCount: 11,
    status: '已发送',
    sendType: '指定会员群',
    sendTimeType: '立即发送',
    creator: '张小明',
    createTime: '2026-07-20 10:20:30',
  },
  {
    id: '2',
    name: '新品到货群通知',
    content: '泓盈秋季新品已到店，欢迎到店选购，群成员专享9折优惠。',
    contents: [{ type: 'text', text: '泓盈秋季新品已到店，群成员专享9折优惠。' }],
    groups: ['天心阁古玩城-CoCo都可茶饮群'],
    groupCount: 8,
    sentCount: 0,
    status: '待发送',
    sendType: '指定会员群',
    sendTimeType: '定时发送',
    sendTime: '2026-08-01 09:00:00',
    creator: '李小红',
    createTime: '2026-07-21 14:30:45',
  },
  {
    id: '3',
    name: '会员日群提醒',
    content: '本月会员日为7月25日，群成员可享受双倍积分和专属折扣。',
    contents: [{ type: 'text', text: '本月会员日，双倍积分+专属折扣！' }],
    groups: [],
    groupCount: 15,
    sentCount: 15,
    status: '已发送',
    sendType: '所有会员群',
    sendTimeType: '立即发送',
    creator: '王小华',
    createTime: '2026-07-18 09:15:20',
  },
  {
    id: '4',
    name: '积分到期群提醒',
    content: '群成员请注意，您的会员积分将于年底过期，请尽快兑换。',
    contents: [{ type: 'text', text: '积分到期提醒，请尽快到小程序兑换。' }],
    groups: [],
    groupCount: 10,
    sentCount: 9,
    status: '已发送',
    sendType: '所有会员群',
    sendTimeType: '立即发送',
    creator: '赵小强',
    createTime: '2026-07-15 16:25:18',
  },
  {
    id: '5',
    name: '节日活动群通知',
    content: '七夕佳节，泓盈为您精选浪漫好礼，群成员凭消息到店可领小礼品。',
    contents: [
      { type: 'text', text: '七夕佳节，浪漫好礼等你来！' },
      { type: 'link', title: '七夕活动详情', description: '点击查看活动', url: 'https://example.com/qixi' },
    ],
    groups: ['洋湖水街-瑞幸咖啡群'],
    groupCount: 6,
    sentCount: 0,
    status: '待发送',
    sendType: '指定会员群',
    sendTimeType: '定时发送',
    sendTime: '2026-08-19 08:30:00',
    creator: '陈小梅',
    createTime: '2026-07-22 11:40:55',
  },
  {
    id: '6',
    name: '群专属优惠券',
    content: '群成员专享优惠券已发放，请在7天内到店使用，逾期作废。',
    contents: [{ type: 'text', text: '优惠券已发放，速来使用！' }],
    groups: [],
    groupCount: 0,
    sentCount: 0,
    status: '已取消',
    sendType: '指定会员群',
    sendTimeType: '立即发送',
    creator: '刘小刚',
    createTime: '2026-07-10 09:45:08',
  },
])

const allGroupList = ref([
  { id: 'g1', name: '泓盈VIP会员群', ownerName: '张小明', ownerPhone: '13800138001', store: '深圳CoCo都可茶饮', shop: '南山旗舰店', memberCount: 256 },
  { id: 'g2', name: '泓盈会员福利群', ownerName: '李小红', ownerPhone: '13800138002', store: '深圳福田店', shop: '福田罗森', memberCount: 312 },
  { id: 'g3', name: '天心阁古玩城-CoCo都可茶饮群', ownerName: '王小华', ownerPhone: '13800138003', store: '深圳CoCo都可茶饮', shop: '南山旗舰店', memberCount: 189 },
  { id: 'g4', name: '洋湖水街-海底捞火锅群', ownerName: '赵小强', ownerPhone: '13800138004', store: '深圳福田店', shop: '福田罗森', memberCount: 245 },
  { id: 'g5', name: '洋湖水街-瑞幸咖啡群', ownerName: '陈小梅', ownerPhone: '13800138005', store: '广州天河店', shop: '天河城店', memberCount: 278 },
  { id: 'g6', name: '泓盈广州越秀店群', ownerName: '刘小刚', ownerPhone: '13800138006', store: '广州越秀店', shop: '越秀北京路店', memberCount: 167 },
  { id: 'g7', name: '泓盈罗湖万象城店群', ownerName: '周小丽', ownerPhone: '13800138007', store: '深圳罗湖店', shop: '罗湖万象城店', memberCount: 301 },
  { id: 'g8', name: '泓盈钻石会员群', ownerName: '吴大伟', ownerPhone: '13800138008', store: '深圳CoCo都可茶饮', shop: '南山旗舰店', memberCount: 128 },
  { id: 'g9', name: '泓盈美妆VIP群', ownerName: '郑小美', ownerPhone: '13800138009', store: '深圳福田店', shop: '福田罗森', memberCount: 198 },
  { id: 'g10', name: '泓盈母婴会员群', ownerName: '孙小芳', ownerPhone: '13800138010', store: '广州天河店', shop: '天河城店', memberCount: 221 },
  { id: 'g11', name: '泓盈家电福利群', ownerName: '朱小峰', ownerPhone: '13800138011', store: '深圳罗湖店', shop: '罗湖万象城店', memberCount: 156 },
  { id: 'g12', name: '泓盈服饰会员群', ownerName: '胡小琳', ownerPhone: '13800138012', store: '广州越秀店', shop: '越秀北京路店', memberCount: 234 },
])

const groupFilter = reactive({
  name: '',
  ownerName: '',
  ownerPhone: '',
  store: '',
  shop: '',
})

const groupPage = reactive({
  current: 1,
  size: 5,
})

const selectedGroups = ref<any[]>([])
const groupTableRef = ref()

const filteredGroupListAll = computed(() => {
  return allGroupList.value.filter(g => {
    if (groupFilter.name && !g.name.includes(groupFilter.name)) return false
    if (groupFilter.ownerName && !g.ownerName.includes(groupFilter.ownerName)) return false
    if (groupFilter.ownerPhone && !g.ownerPhone.includes(groupFilter.ownerPhone)) return false
    if (groupFilter.store && g.store !== groupFilter.store) return false
    if (groupFilter.shop && g.shop !== groupFilter.shop) return false
    return true
  })
})

const filteredGroupList = computed(() => {
  const start = (groupPage.current - 1) * groupPage.size
  return filteredGroupListAll.value.slice(start, start + groupPage.size)
})

const formData = reactive({
  name: '',
  sendType: '指定会员群',
  sendTimeType: '立即发送',
  sendTime: '',
})

const formRules: FormRules = {
  name: [
    { required: true, message: '请输入群发名称', trigger: 'blur' },
    { max: 50, message: '群发名称不能超过50个字符', trigger: 'blur' },
  ],
  sendTime: [
    { required: true, message: '请选择发送时间', trigger: 'change' },
  ],
}

const contentItems = ref<ContentItem[]>([])

const estimatedGroupCount = computed(() => {
  if (formData.sendType === '所有会员群') return allGroupList.value.length
  return selectedGroups.value.length
})

function statusType(status: string) {
  if (status === '已发送') return 'success'
  if (status === '待发送') return 'warning'
  return 'info'
}

function getContentSummary(row: GroupSendItem) {
  if (row.content) {
    return row.content.length > 40 ? row.content.slice(0, 40) + '...' : row.content
  }
  if (row.contents?.length) {
    const first = row.contents[0]
    let summary = `[${typeLabelMap[first.type]}] `
    if (first.type === 'text') summary += first.text || ''
    else if (first.fileName) summary += first.fileName
    else if (first.title) summary += first.title
    else summary += typeLabelMap[first.type]
    if (row.contents.length > 1) summary += ` 等${row.contents.length}条`
    return summary.length > 40 ? summary.slice(0, 40) + '...' : summary
  }
  return '-'
}

function renderPreviewText(text?: string) {
  if (!text) return ''
  return text
    .replace(/\{\{群名称\}\}/g, `<span style="color:#409eff">${previewGroupName.value}</span>`)
    .replace(/\{\{群主昵称\}\}/g, '<span style="color:#e6a23c">群主</span>')
    .replace(/\n/g, '<br/>')
}

function getItemPreview(item: ContentItem) {
  if (item.type === 'text') {
    const t = item.text || ''
    return t.length > 30 ? t.slice(0, 30) + '...' : t || '（空文本）'
  }
  if (item.type === 'image') return item.fileName || '（未设置图片）'
  if (item.type === 'link') return item.title || '（未设置链接）'
  if (item.type === 'file') return item.fileName || '（未设置文件）'
  if (item.type === 'video') return item.title || '（未设置视频）'
  if (item.type === 'miniprogram') return item.title || '（未设置小程序）'
  return ''
}

function handleView(row: GroupSendItem) {
  currentRow.value = row
  detailVisible.value = true
}

function handleDetail(row: GroupSendItem) {
  currentRow.value = row
  detailVisible.value = true
}

function handleAdd() {
  isEdit.value = false
  resetForm()
  pageMode.value = 'form'
}

function handleEdit(row: GroupSendItem) {
  isEdit.value = true
  currentRow.value = row
  resetForm()

  formData.name = row.name
  formData.sendType = row.sendType
  formData.sendTimeType = row.sendTimeType
  formData.sendTime = row.sendTime || ''

  if (row.contents?.length) {
    contentItems.value = JSON.parse(JSON.stringify(row.contents))
  } else if (row.content) {
    contentItems.value = [{ type: 'text', text: row.content }]
  }

  if (formData.sendType === '指定会员群' && row.groups?.length) {
    selectedGroups.value = allGroupList.value.filter(g => row.groups!.includes(g.name))
  }

  pageMode.value = 'form'
}

function handleCancel(row: GroupSendItem) {
  ElMessageBox.confirm(`确认取消群发【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      row.status = '已取消'
      ElMessage.success('已取消')
    })
    .catch(() => {})
}

function goBack() {
  pageMode.value = 'list'
}

function resetForm() {
  formData.name = ''
  formData.sendType = '指定会员群'
  formData.sendTimeType = '立即发送'
  formData.sendTime = ''
  contentItems.value = []
  selectedGroups.value = []
  Object.assign(groupFilter, { name: '', ownerName: '', ownerPhone: '', store: '', shop: '' })
  groupPage.current = 1
  activeContentIdx.value = 0
}

function filterGroups() {
  groupPage.current = 1
}

function resetGroupFilter() {
  Object.assign(groupFilter, { name: '', ownerName: '', ownerPhone: '', store: '', shop: '' })
  groupPage.current = 1
}

function handleGroupSelectChange(selection: any[]) {
  selectedGroups.value = selection
}

function clearSelectedGroups() {
  groupTableRef.value?.clearSelection()
  selectedGroups.value = []
}

function addContent(type: ContentType) {
  if (contentItems.value.length >= 9) {
    ElMessage.warning('最多只能添加9条内容')
    return
  }
  const item: ContentItem = { type }
  if (type === 'text') item.text = ''
  contentItems.value.push(item)
  activeContentIdx.value = contentItems.value.length - 1
}

function removeContent(idx: number) {
  contentItems.value.splice(idx, 1)
  if (activeContentIdx.value >= contentItems.value.length) {
    activeContentIdx.value = Math.max(0, contentItems.value.length - 1)
  }
}

function moveContent(idx: number, direction: number) {
  const target = idx + direction
  if (target < 0 || target >= contentItems.value.length) return
  const temp = contentItems.value[idx]
  contentItems.value[idx] = contentItems.value[target]
  contentItems.value[target] = temp
  activeContentIdx.value = target
}

function insertText(text: string) {
  const item = contentItems.value[activeContentIdx.value]
  if (!item || item.type !== 'text') {
    ElMessage.warning('请先选择一条文本类型内容')
    return
  }
  item.text = (item.text || '') + text
}

function openMaterialDialog() {
  const item = contentItems.value[activeContentIdx.value]
  if (!item || item.type !== 'text') {
    ElMessage.warning('请先选择一条文本类型内容')
    return
  }
  materialSearch.value = ''
  materialVisible.value = true
}

function selectMaterial(m: any) {
  const item = contentItems.value[activeContentIdx.value]
  if (item && item.type === 'text') {
    item.text = (item.text || '') + m.content
  }
  materialVisible.value = false
  ElMessage.success('已插入素材')
}

function handleSubmit() {
  if (!contentItems.value.length) {
    ElMessage.error('请至少添加一条群发内容')
    return
  }
  if (formData.sendType === '指定会员群' && !selectedGroups.value.length) {
    ElMessage.error('请选择至少一个会员群')
    return
  }

  formRef.value?.validate((valid) => {
    if (!valid) return

    if (formData.sendTimeType === '定时发送' && !formData.sendTime) {
      ElMessage.error('请选择定时发送时间')
      return
    }

    const firstContent = contentItems.value[0]
    let contentStr = ''
    if (firstContent.type === 'text') contentStr = firstContent.text || ''
    else if (firstContent.fileName) contentStr = firstContent.fileName
    else if (firstContent.title) contentStr = firstContent.title

    if (isEdit.value && currentRow.value) {
      currentRow.value.name = formData.name
      currentRow.value.sendType = formData.sendType
      currentRow.value.sendTimeType = formData.sendTimeType
      currentRow.value.sendTime = formData.sendTime
      currentRow.value.contents = JSON.parse(JSON.stringify(contentItems.value))
      currentRow.value.content = contentStr
      currentRow.value.groupCount = estimatedGroupCount.value
      currentRow.value.groups = formData.sendType === '指定会员群'
        ? selectedGroups.value.map(g => g.name)
        : []
      ElMessage.success('编辑成功')
    } else {
      tableData.value.unshift({
        id: Date.now().toString(),
        name: formData.name,
        content: contentStr,
        contents: JSON.parse(JSON.stringify(contentItems.value)),
        groups: formData.sendType === '指定会员群'
          ? selectedGroups.value.map(g => g.name)
          : [],
        groupCount: estimatedGroupCount.value,
        sentCount: 0,
        status: formData.sendTimeType === '立即发送' ? '已发送' : '待发送',
        sendType: formData.sendType,
        sendTimeType: formData.sendTimeType,
        sendTime: formData.sendTime,
        creator: '当前用户',
        createTime: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
      })
      ElMessage.success('新建成功')
    }
    pageMode.value = 'list'
  })
}

onMounted(() => {
  if (allGroupList.value.length) {
    previewGroupName.value = allGroupList.value[0].name
  }
})
</script>

<style lang="scss" scoped>
.group-send-page {
  min-height: 100%;
  background: #f5f7fa;
}

.page-header {
  display: flex;
  align-items: center;
  padding: 16px 20px;
  background: #fff;
  border-bottom: 1px solid #ebeef5;

  .page-title {
    margin: 0 0 0 12px;
    font-size: 18px;
    font-weight: 600;
    color: #303133;
  }
}

.form-body {
  padding: 16px 20px calc(80px + 16px);
  max-width: 1400px;
  margin: 0 auto;
}

.section-card {
  margin-bottom: 16px;
  border-radius: 6px;

  .card-header {
    display: flex;
    align-items: center;
    justify-content: space-between;

    .section-title {
      font-size: 15px;
      font-weight: 600;
      color: #303133;
      display: flex;
      align-items: center;

      .section-num {
        display: inline-flex;
        width: 22px;
        height: 22px;
        background: #409eff;
        color: #fff;
        border-radius: 50%;
        align-items: center;
        justify-content: center;
        font-size: 13px;
        margin-right: 8px;
      }
    }

    .section-sub {
      color: #909399;
      font-size: 13px;
    }
  }
}

.estimated-count {
  margin-left: 24px;
  color: #606266;
  font-size: 13px;

  b {
    color: #409eff;
    font-size: 15px;
  }
}

.all-groups-tip {
  margin-top: 8px;
}

.specified-groups {
  .group-filter-bar {
    background: #fafafa;
    padding: 12px;
    border-radius: 4px;
    margin-bottom: 12px;
  }

  .selected-tip {
    padding: 8px 12px;
    background: #ecf5ff;
    color: #409eff;
    border-radius: 4px;
    margin-bottom: 12px;
    font-size: 13px;

    b {
      color: #409eff;
      font-weight: 600;
    }
  }

  .pagination-wrap {
    margin-top: 12px;
    display: flex;
    justify-content: flex-end;
  }
}

.content-section {
  display: flex;
  gap: 20px;
  align-items: flex-start;
}

.phone-preview {
  flex-shrink: 0;
  width: 320px;

  .phone-frame {
    background: #fff;
    border: 1px solid #e4e7ed;
    border-radius: 28px;
    padding: 14px;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);

    .phone-header {
      background: #ededed;
      padding: 12px;
      text-align: center;
      border-radius: 10px 10px 0 0;

      .chat-name {
        font-size: 14px;
        font-weight: 600;
        color: #303133;
      }
    }

    .phone-body {
      background: #ededed;
      min-height: 480px;
      max-height: 520px;
      overflow-y: auto;
      padding: 12px;
      border-radius: 0 0 10px 10px;

      .msg-item {
        display: flex;
        align-items: flex-start;
        margin-bottom: 16px;

        .msg-avatar {
          width: 36px;
          height: 36px;
          background: #8c939d;
          color: #fff;
          border-radius: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 13px;
          flex-shrink: 0;
        }

        .msg-bubble-wrap {
          margin-left: 8px;
          max-width: calc(100% - 44px);
        }

        .msg-bubble {
          background: #fff;
          border-radius: 4px;
          padding: 8px 10px;
          font-size: 13px;
          line-height: 1.5;
          color: #303133;
          word-break: break-all;
          position: relative;

          &::before {
            content: '';
            position: absolute;
            left: -5px;
            top: 10px;
            width: 0;
            height: 0;
            border-top: 5px solid transparent;
            border-bottom: 5px solid transparent;
            border-right: 5px solid #fff;
          }
        }

        .img-bubble {
          padding: 4px;

          .img-placeholder {
            width: 160px;
            height: 120px;
            background: #f5f7fa;
            border: 1px dashed #dcdfe6;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            color: #909399;
            font-size: 12px;

            .img-name {
              margin-top: 6px;
              max-width: 140px;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
            }
          }
        }

        .link-bubble {
          .link-card {
            .link-title {
              font-weight: 600;
              color: #303133;
              margin-bottom: 4px;
            }
            .link-desc {
              font-size: 12px;
              color: #909399;
              margin-bottom: 4px;
              display: -webkit-box;
              -webkit-line-clamp: 2;
              -webkit-box-orient: vertical;
              overflow: hidden;
            }
            .link-url {
              font-size: 11px;
              color: #409eff;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
            }
          }
        }

        .file-bubble {
          .file-card {
            display: flex;
            align-items: center;
            padding: 6px 8px;
            background: #f5f7fa;
            border-radius: 4px;
            min-width: 180px;

            .file-info {
              margin-left: 10px;

              .file-name {
                font-size: 13px;
                color: #303133;
                max-width: 120px;
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
              }
              .file-size {
                font-size: 11px;
                color: #909399;
                margin-top: 2px;
              }
            }
          }
        }

        .video-bubble {
          padding: 4px;

          .video-placeholder {
            width: 180px;
            height: 110px;
            background: #000;
            border-radius: 4px;
            position: relative;
            display: flex;
            align-items: center;
            justify-content: center;

            .play-btn {
              background: rgba(255, 255, 255, 0.2);
              width: 56px;
              height: 56px;
              border-radius: 50%;
              display: flex;
              align-items: center;
              justify-content: center;
            }

            .video-name {
              position: absolute;
              bottom: 6px;
              left: 8px;
              right: 8px;
              color: #fff;
              font-size: 12px;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
            }
          }
        }

        .mini-bubble {
          .mini-card {
            padding: 8px;
            background: #f5f7fa;
            border-radius: 4px;
            min-width: 180px;

            .mini-header {
              display: flex;
              align-items: center;
              margin-bottom: 6px;

              .mini-label {
                margin-left: 4px;
                font-size: 12px;
                color: #07c160;
              }
            }

            .mini-title {
              font-size: 13px;
              color: #303133;
              font-weight: 500;
              margin-bottom: 8px;
              display: -webkit-box;
              -webkit-line-clamp: 2;
              -webkit-box-orient: vertical;
              overflow: hidden;
            }

            .mini-img {
              width: 100%;
              height: 80px;
              background: #fff;
              border: 1px dashed #dcdfe6;
              border-radius: 4px;
              display: flex;
              align-items: center;
              justify-content: center;
            }
          }
        }
      }

      .empty-preview {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        height: 360px;
        color: #c0c4cc;
        font-size: 13px;

        span {
          margin-top: 12px;
        }
      }
    }
  }
}

.content-editor {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;

  .content-list {
    max-height: 560px;
    overflow-y: auto;
    padding-right: 4px;
  }

  .content-item-card {
    border: 1px solid #e4e7ed;
    border-radius: 6px;
    margin-bottom: 12px;
    background: #fafafa;
    transition: all 0.2s;

    &.active {
      border-color: #409eff;
      background: #fff;
      box-shadow: 0 2px 8px rgba(64, 158, 255, 0.12);
    }

    .item-header {
      display: flex;
      align-items: center;
      padding: 10px 14px;
      border-bottom: 1px solid #ebeef5;
      background: #fff;
      border-radius: 6px 6px 0 0;

      .item-type-badge {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 2px 8px;
        background: #ecf5ff;
        color: #409eff;
        border-radius: 10px;
        font-size: 12px;
      }

      .item-idx {
        margin-left: 10px;
        font-size: 13px;
        color: #606266;
      }

      .item-actions {
        margin-left: auto;
        display: flex;
        gap: 4px;
      }
    }

    .item-form {
      padding: 14px;

      :deep(.el-form-item) {
        margin-bottom: 12px;
      }

      :deep(.el-form-item__label) {
        width: 80px !important;
        font-size: 13px;
      }

      .quick-btns {
        margin-left: 80px;
        display: flex;
        gap: 8px;
      }

      .img-uploader {
        .upload-box {
          width: 140px;
          height: 100px;
          border: 1px dashed #dcdfe6;
          border-radius: 4px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          color: #8c939d;
          font-size: 12px;
          cursor: pointer;
          transition: all 0.2s;

          &:hover {
            border-color: #409eff;
            color: #409eff;
          }

          span {
            margin-top: 6px;
          }
        }
      }
    }

    .item-preview-tip {
      padding: 12px 14px;
      color: #606266;
      font-size: 13px;
    }
  }

  .add-content-bar {
    margin-top: 4px;
    padding-top: 12px;
    border-top: 1px dashed #e4e7ed;
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
}

.count-num {
  font-size: 18px;
  font-weight: 600;
  color: #409eff;
}

.form-footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 14px 24px;
  background: #fff;
  border-top: 1px solid #ebeef5;
  display: flex;
  justify-content: center;
  gap: 12px;
  z-index: 100;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.04);
}

.detail-wrap {
  .detail-section {
    margin-top: 16px;
    padding: 12px;
    background: #fafafa;
    border-radius: 4px;

    .detail-section-title {
      font-size: 14px;
      font-weight: 600;
      color: #303133;
      margin-bottom: 10px;
      padding-left: 8px;
      border-left: 3px solid #409eff;
    }

    .detail-groups {
      .group-tag {
        padding: 4px 10px;
      }
    }

    .detail-contents {
      .detail-content-item {
        background: #fff;
        border-radius: 4px;
        padding: 10px 12px;
        margin-bottom: 8px;
        border: 1px solid #ebeef5;

        &:last-child {
          margin-bottom: 0;
        }

        .dc-type {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 8px;

          .dc-idx {
            display: inline-flex;
            width: 20px;
            height: 20px;
            background: #409eff;
            color: #fff;
            border-radius: 50%;
            align-items: center;
            justify-content: center;
            font-size: 12px;
          }
        }

        .dc-body {
          padding-left: 28px;
          font-size: 13px;
          color: #606266;
          line-height: 1.6;
        }

        .dc-text {
          white-space: pre-wrap;
        }

        .dc-simple b {
          color: #303133;
          font-weight: 500;
        }
      }
    }

    .empty-text {
      color: #909399;
      font-size: 13px;
    }
  }
}

.text-ellipsis {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
