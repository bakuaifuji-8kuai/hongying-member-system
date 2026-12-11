<template>
  <div class="page-container">
    <div v-if="!showEditPage" class="list-page">
      <BaseListPage
        :filters="filters"
        :columns="columns"
        :actions="actions"
        :tabs="tabs"
        :data="filteredData"
        show-index
        show-action
        :action-width="240"
        @tab-change="handleTabChange"
      >
        <template #status="{ row }">
          <el-tag :type="statusType(row.status)">{{ row.status }}</el-tag>
        </template>
        <template #content="{ row }">
          <el-tooltip :content="row.content" placement="top" :show-after="300">
            <span class="text-ellipsis">{{ row.content }}</span>
          </el-tooltip>
        </template>
        <template #action="{ row }">
          <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
          <el-button v-if="row.status === '待发送'" type="warning" link size="small" @click="handleEdit(row)">编辑</el-button>
          <el-button v-if="row.status === '待发送'" type="danger" link size="small" @click="handleCancel(row)">取消</el-button>
          <el-button type="success" link size="small" @click="handleDetail(row)">详情</el-button>
        </template>
      </BaseListPage>
    </div>

    <div v-else class="edit-page">
      <el-page-header icon="ArrowLeft" :content="isEdit ? '编辑群发' : '新建群发'" class="page-header" @back="handleBack" />

      <div class="form-section">
        <div class="section-title">基本设置</div>
        <el-form :model="form" label-width="120px" label-position="right">
          <el-form-item label="* 群发名称" required>
            <div class="name-input-wrapper">
              <el-input v-model="form.name" placeholder="请输入群发名称" maxlength="50" show-word-limit style="width: 400px" />
              <div class="input-tip">仅供后台查看</div>
            </div>
          </el-form-item>
          <el-form-item label="* 群发类型" required>
            <el-tabs v-model="form.type" class="type-tabs">
              <el-tab-pane label="会员群发" name="customer" />
              <el-tab-pane label="生命周期会员群发" name="lifecycle" />
            </el-tabs>
          </el-form-item>
        </el-form>
      </div>

      <div class="form-section">
        <div class="section-title">选择会员</div>
        <el-form label-width="120px" label-position="right">
          <template v-if="form.type === 'customer'">
            <el-form-item label="* 会员范围" required>
              <el-radio-group v-model="form.customerScope">
                <el-radio label="all">全部会员</el-radio>
                <el-radio label="filter">筛选会员</el-radio>
                <el-radio label="group">指定会员群组</el-radio>
              </el-radio-group>
            </el-form-item>

            <template v-if="form.customerScope === 'filter'">
              <el-form-item label="会员等级">
                <el-checkbox-group v-model="form.filter.levels">
                  <el-checkbox value="普通会员">普通会员</el-checkbox>
                  <el-checkbox value="银卡会员">银卡会员</el-checkbox>
                  <el-checkbox value="金卡会员">金卡会员</el-checkbox>
                  <el-checkbox value="钻石会员">钻石会员</el-checkbox>
                  <el-checkbox value="黑卡会员">黑卡会员</el-checkbox>
                </el-checkbox-group>
              </el-form-item>
              <el-form-item label="会员标签">
                <el-checkbox-group v-model="form.filter.tags">
                  <el-checkbox value="高价值">高价值</el-checkbox>
                  <el-checkbox value="活跃">活跃</el-checkbox>
                  <el-checkbox value="沉睡">沉睡</el-checkbox>
                  <el-checkbox value="新会员">新会员</el-checkbox>
                  <el-checkbox value="流失">流失</el-checkbox>
                </el-checkbox-group>
              </el-form-item>
              <el-form-item label="性别">
                <el-radio-group v-model="form.filter.gender">
                  <el-radio label="">不限</el-radio>
                  <el-radio label="男">男</el-radio>
                  <el-radio label="女">女</el-radio>
                </el-radio-group>
              </el-form-item>
              <el-form-item label="年龄范围">
                <el-input-number v-model="form.filter.ageMin" :min="0" :max="120" placeholder="最小年龄" style="width: 120px" />
                <span style="margin: 0 8px">至</span>
                <el-input-number v-model="form.filter.ageMax" :min="0" :max="120" placeholder="最大年龄" style="width: 120px" />
                <span style="margin-left: 8px; color: #909399; font-size: 12px">岁</span>
              </el-form-item>
              <el-form-item label="最近消费时间">
                <el-select v-model="form.filter.lastConsumeTime" placeholder="请选择" style="width: 200px">
                  <el-option label="不限" value="" />
                  <el-option label="近7天" value="7days" />
                  <el-option label="近30天" value="30days" />
                  <el-option label="近90天" value="90days" />
                  <el-option label="近半年" value="6months" />
                  <el-option label="近一年" value="1year" />
                </el-select>
              </el-form-item>
            </template>

            <el-form-item v-if="form.customerScope === 'group'" label="* 会员群组" required>
              <el-button type="primary" link @click="openGroupDialog">选择会员群组</el-button>
              <div class="selected-tags" style="margin-top: 8px">
                <el-tag
                  v-for="group in selectedGroupList"
                  :key="group.id"
                  closable
                  type="info"
                  style="margin-right: 8px; margin-bottom: 4px"
                  @close="removeGroup(group.id)"
                >
                  {{ group.name }}
                </el-tag>
                <span v-if="selectedGroupList.length === 0" class="empty-tip">请点击上方按钮选择会员群组</span>
              </div>
            </el-form-item>
          </template>

          <template v-else>
            <el-form-item label="* 生命周期阶段" required>
              <el-checkbox-group v-model="form.lifecycleStages">
                <el-checkbox value="入会">入会</el-checkbox>
                <el-checkbox value="首单">首单</el-checkbox>
                <el-checkbox value="复购">复购</el-checkbox>
                <el-checkbox value="沉睡">沉睡</el-checkbox>
                <el-checkbox value="流失">流失</el-checkbox>
              </el-checkbox-group>
            </el-form-item>
          </template>
        </el-form>
      </div>

      <div class="form-section">
        <div class="section-title">群发内容</div>
        <div class="content-editor">
          <div class="phone-preview">
            <div class="phone-header">
              <span class="time">09:41</span>
              <div class="status-icons">
                <span style="font-size: 12px">📶</span>
                <span style="font-size: 12px">🔋</span>
              </div>
            </div>
            <div class="phone-content">
              <div class="chat-header">消息</div>
              <div class="chat-title">客服系统</div>
              <div class="message-area">
                <div v-for="(item, index) in messageList" :key="index" class="message-item">
                  <div v-if="item.type === 'text'" class="message-bubble">
                    <span v-html="formatTextPreview(item.content)"></span>
                  </div>
                  <div v-else-if="item.type === 'image'" class="message-image-wrapper">
                    <div class="image-placeholder">
                      <el-icon :size="40"><Picture /></el-icon>
                      <div class="image-name">{{ item.imageName || '图片' }}</div>
                    </div>
                  </div>
                  <div v-else-if="item.type === 'link'" class="message-link">
                    <div class="link-title">{{ item.linkTitle || '链接标题' }}</div>
                    <div class="link-url">{{ item.linkUrl || 'https://...' }}</div>
                  </div>
                  <div v-else-if="item.type === 'file'" class="message-file">
                    <el-icon :size="32" class="file-icon"><Document /></el-icon>
                    <div class="file-info">
                      <div class="file-name">{{ item.fileName || '文件名称.pdf' }}</div>
                      <div class="file-size">{{ item.fileSize || '1.2MB' }}</div>
                    </div>
                  </div>
                  <div v-else-if="item.type === 'video'" class="message-video">
                    <div class="video-placeholder">
                      <el-icon :size="40"><VideoPlay /></el-icon>
                      <div class="video-name">{{ item.videoName || '视频' }}</div>
                    </div>
                  </div>
                  <div v-else-if="item.type === 'miniprogram'" class="message-miniprogram">
                    <div class="mp-cover">
                      <el-icon :size="24"><Promotion /></el-icon>
                    </div>
                    <div class="mp-info">
                      <div class="mp-title">{{ item.mpTitle || '小程序卡片标题' }}</div>
                      <div class="mp-path">泓盈小程序</div>
                    </div>
                  </div>
                </div>
                <div v-if="messageList.length === 0" class="empty-message">请在右侧添加群发内容</div>
              </div>
            </div>
          </div>

          <div class="editor-area">
            <div class="editor-tip">请至少添加一条群发内容</div>
            <div class="message-list">
              <div v-for="(item, index) in messageList" :key="index" class="message-edit-item">
                <div class="item-header">
                  <div class="item-title-wrapper">
                    <span class="item-index">内容 {{ index + 1 }}</span>
                    <el-select v-model="item.type" size="small" style="width: 120px; margin-left: 12px" @change="handleTypeChange(item)">
                      <el-option label="文本" value="text" />
                      <el-option label="图片" value="image" />
                      <el-option label="链接" value="link" />
                      <el-option label="文件" value="file" />
                      <el-option label="视频" value="video" />
                      <el-option label="小程序" value="miniprogram" />
                    </el-select>
                  </div>
                  <el-button v-if="messageList.length > 1" type="danger" link size="small" @click="removeMessage(index)">删除</el-button>
                </div>
                <div class="item-body">
                  <template v-if="item.type === 'text'">
                    <el-input
                      v-model="item.content"
                      type="textarea"
                      :rows="4"
                      placeholder="请输入文本内容"
                      maxlength="500"
                      show-word-limit
                    />
                    <div class="insert-buttons">
                      <el-button type="primary" link size="small" @click="insertNickname(index)">插入会员昵称</el-button>
                      <el-button type="primary" link size="small" @click="openMaterialDialog(index)">插入素材库文本</el-button>
                    </div>
                  </template>
                  <template v-else-if="item.type === 'image'">
                    <div class="upload-wrapper">
                      <el-upload
                        :auto-upload="false"
                        :show-file-list="false"
                        accept="image/*"
                        @change="(f: any) => handleImageUpload(f, index)"
                      >
                        <div class="upload-trigger">
                          <el-icon :size="32"><Plus /></el-icon>
                          <div class="upload-text">点击上传图片</div>
                          <div class="upload-tip">支持 jpg/png/gif，单张不超过5MB</div>
                        </div>
                      </el-upload>
                      <div v-if="item.imageName" class="upload-preview">
                        <div class="preview-info">
                          <el-icon><Picture /></el-icon>
                          <span class="file-name">{{ item.imageName }}</span>
                        </div>
                        <el-button type="danger" link size="small" @click="clearImage(index)">删除</el-button>
                      </div>
                    </div>
                  </template>
                  <template v-else-if="item.type === 'link'">
                    <el-form label-width="80px" label-position="right">
                      <el-form-item label="链接标题">
                        <el-input v-model="item.linkTitle" placeholder="请输入链接标题" maxlength="50" show-word-limit />
                      </el-form-item>
                      <el-form-item label="链接地址" required>
                        <el-input v-model="item.linkUrl" placeholder="请输入完整URL，如 https://www.example.com" />
                      </el-form-item>
                      <el-form-item label="封面图">
                        <el-upload :auto-upload="false" :show-file-list="false" accept="image/*">
                          <el-button size="small">选择图片</el-button>
                        </el-upload>
                        <span style="margin-left: 8px; color: #909399; font-size: 12px">建议尺寸 1:1，不超过5MB</span>
                      </el-form-item>
                    </el-form>
                  </template>
                  <template v-else-if="item.type === 'file'">
                    <div class="upload-wrapper">
                      <el-upload
                        :auto-upload="false"
                        :show-file-list="false"
                        @change="(f: any) => handleFileUpload(f, index)"
                      >
                        <div class="upload-trigger">
                          <el-icon :size="32"><Document /></el-icon>
                          <div class="upload-text">点击上传文件</div>
                          <div class="upload-tip">支持 pdf/doc/xls/ppt/zip，单个不超过20MB</div>
                        </div>
                      </el-upload>
                      <div v-if="item.fileName" class="upload-preview">
                        <div class="preview-info">
                          <el-icon><Document /></el-icon>
                          <span class="file-name">{{ item.fileName }}</span>
                          <span class="file-size-tip">{{ item.fileSize || '1.2MB' }}</span>
                        </div>
                        <el-button type="danger" link size="small" @click="clearFile(index)">删除</el-button>
                      </div>
                    </div>
                  </template>
                  <template v-else-if="item.type === 'video'">
                    <div class="upload-wrapper">
                      <el-upload
                        :auto-upload="false"
                        :show-file-list="false"
                        accept="video/*"
                        @change="(f: any) => handleVideoUpload(f, index)"
                      >
                        <div class="upload-trigger">
                          <el-icon :size="32"><VideoPlay /></el-icon>
                          <div class="upload-text">点击上传视频</div>
                          <div class="upload-tip">支持 mp4/avi，单个不超过50MB</div>
                        </div>
                      </el-upload>
                      <div v-if="item.videoName" class="upload-preview">
                        <div class="preview-info">
                          <el-icon><VideoPlay /></el-icon>
                          <span class="file-name">{{ item.videoName }}</span>
                          <span class="file-size-tip">{{ item.videoSize || '10MB' }}</span>
                        </div>
                        <el-button type="danger" link size="small" @click="clearVideo(index)">删除</el-button>
                      </div>
                    </div>
                  </template>
                  <template v-else-if="item.type === 'miniprogram'">
                    <el-form label-width="80px" label-position="right">
                      <el-form-item label="小程序ID" required>
                        <el-input v-model="item.mpAppId" placeholder="请输入小程序AppID" />
                      </el-form-item>
                      <el-form-item label="卡片标题" required>
                        <el-input v-model="item.mpTitle" placeholder="请输入卡片标题" maxlength="30" show-word-limit />
                      </el-form-item>
                      <el-form-item label="跳转路径">
                        <el-input v-model="item.mpPath" placeholder="如 pages/index/index" />
                      </el-form-item>
                      <el-form-item label="封面图">
                        <el-upload :auto-upload="false" :show-file-list="false" accept="image/*">
                          <el-button size="small">选择图片</el-button>
                        </el-upload>
                        <span style="margin-left: 8px; color: #909399; font-size: 12px">建议尺寸 5:4，不超过2MB</span>
                      </el-form-item>
                    </el-form>
                  </template>
                </div>
              </div>
            </div>
            <div class="add-buttons">
              <el-button size="small" @click="addMessage('text')">
                <el-icon><Edit /></el-icon> 内容
              </el-button>
              <el-button size="small" @click="addMessage('image')">
                <el-icon><Picture /></el-icon> 图片
              </el-button>
              <el-button size="small" @click="addMessage('link')">
                <el-icon><Link /></el-icon> 链接
              </el-button>
              <el-button size="small" @click="addMessage('file')">
                <el-icon><Document /></el-icon> 文件
              </el-button>
              <el-button size="small" @click="addMessage('video')">
                <el-icon><VideoPlay /></el-icon> 视频
              </el-button>
              <el-button size="small" @click="addMessage('miniprogram')">
                <el-icon><Promotion /></el-icon> 小程序
              </el-button>
            </div>
          </div>
        </div>
      </div>

      <div class="form-section">
        <div class="section-title">发送设置</div>
        <el-form label-width="120px" label-position="right">
          <el-form-item label="* 发送方式" required>
            <el-radio-group v-model="form.sendType">
              <el-radio label="immediate">立即发送</el-radio>
              <el-radio label="scheduled">定时发送</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item v-if="form.sendType === 'scheduled'" label="* 发送时间" required>
            <el-date-picker
              v-model="form.scheduleTime"
              type="datetime"
              placeholder="选择发送时间"
              value-format="YYYY-MM-DD HH:mm:ss"
              style="width: 240px"
            />
          </el-form-item>
          <el-form-item label="预计发送人数">
            <span class="count-highlight">{{ estimateCount }}</span>
            <span style="margin-left: 8px; color: #909399">人（以实际发送时统计为准）</span>
          </el-form-item>
        </el-form>
      </div>

      <div class="form-footer">
        <el-button @click="handleBack">取消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
      </div>
    </div>

    <el-dialog v-model="detailVisible" title="群发详情" width="800px">
      <div v-if="currentRow">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="群发名称" :span="2">{{ currentRow.name }}</el-descriptions-item>
          <el-descriptions-item label="群发类型">
            {{ currentRow.type === 'customer' ? '会员群发' : '生命周期会员群发' }}
          </el-descriptions-item>
          <el-descriptions-item label="状态">
            <el-tag :type="statusType(currentRow.status)">{{ currentRow.status }}</el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="会员范围">
            {{ currentRow.type === 'customer' ? '全部会员' : '入会、首单' }}
          </el-descriptions-item>
          <el-descriptions-item label="发送方式">
            {{ currentRow.sendType === 'immediate' ? '立即发送' : '定时发送' }}
          </el-descriptions-item>
          <el-descriptions-item label="发送时间" v-if="currentRow.sendType === 'scheduled'">
            {{ currentRow.scheduleTime || '-' }}
          </el-descriptions-item>
          <el-descriptions-item label="发送对象数">{{ currentRow.targetCount }}</el-descriptions-item>
          <el-descriptions-item label="已送达数">{{ currentRow.sentCount }}</el-descriptions-item>
          <el-descriptions-item label="创建时间">{{ currentRow.createTime }}</el-descriptions-item>
          <el-descriptions-item label="群发内容" :span="2">
            <div class="detail-content">{{ currentRow.content }}</div>
          </el-descriptions-item>
        </el-descriptions>
      </div>
      <template #footer>
        <el-button @click="detailVisible = false">关闭</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="groupDialogVisible" title="选择会员群组" width="600px">
      <div class="group-list">
        <div
          v-for="group in groupList"
          :key="group.id"
          class="group-item"
          :class="{ 'is-selected': tempSelectedGroupIds.includes(group.id) }"
          @click="toggleGroupSelection(group.id)"
        >
          <el-checkbox :model-value="tempSelectedGroupIds.includes(group.id)" />
          <div class="group-info">
            <div class="group-name">{{ group.name }}</div>
            <div class="group-count">成员数：{{ group.count }} 人</div>
          </div>
        </div>
      </div>
      <template #footer>
        <el-button @click="groupDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmGroupSelection">确定（已选 {{ tempSelectedGroupIds.length }} 个群组）</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="materialDialogVisible" title="素材库文本" width="600px">
      <el-input v-model="materialSearch" placeholder="搜索素材" style="margin-bottom: 16px" clearable />
      <div class="material-list">
        <div
          v-for="(item, index) in filteredMaterialList"
          :key="index"
          class="material-item"
          @click="selectMaterial(item.content)"
        >
          <div class="material-content">{{ item.content }}</div>
          <div class="material-meta">
            <span>{{ item.category }}</span>
            <span>{{ item.useCount }}次使用</span>
          </div>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, nextTick } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  Picture,
  Document,
  VideoPlay,
  Promotion,
  Plus,
  Edit,
  Link,
} from '@element-plus/icons-vue'
import BaseListPage from '@/components/BaseListPage.vue'

const showEditPage = ref(false)
const isEdit = ref(false)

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
  { prop: 'content', label: '群发内容', minWidth: 220, slot: 'content' },
  { prop: 'targetCount', label: '发送对象数', width: 110, align: 'center' as const },
  { prop: 'sentCount', label: '已送达数', width: 100, align: 'center' as const },
  { prop: 'status', label: '状态', width: 100, align: 'center' as const, slot: 'status' },
  { prop: 'createTime', label: '创建时间', width: 170 },
]

const tabs = [
  { name: 'customer', label: '会员群发' },
  { name: 'lifecycle', label: '生命周期会员群发' },
]

const actions = [
  { label: '新建群发', type: 'primary' as const, onClick: handleAdd },
  { label: '导出', type: 'success' as const, onClick: handleExport },
]

const activeTab = ref('customer')

interface SendItem {
  id: number
  type: string
  name: string
  content: string
  targetCount: number
  sentCount: number
  status: string
  createTime: string
  sendType?: string
  scheduleTime?: string
}

const tableData = ref<SendItem[]>([
  { id: 1, type: 'customer', name: '夏季促销活动通知', content: '尊敬的会员，泓盈夏季大促即将开始，全场低至5折，更有会员专属优惠，敬请期待！', targetCount: 1256, sentCount: 1198, status: '已发送', createTime: '2026-07-20 10:20:30', sendType: 'immediate' },
  { id: 2, type: 'customer', name: '新品到货通知', content: '泓盈秋季新品已到店，欢迎到店选购，会员专享9折优惠。', targetCount: 856, sentCount: 0, status: '待发送', createTime: '2026-07-21 14:30:45', sendType: 'scheduled', scheduleTime: '2026-08-01 09:00:00' },
  { id: 3, type: 'customer', name: '会员日活动提醒', content: '本月会员日为7月25日，会员可享受双倍积分和专属折扣。', targetCount: 2156, sentCount: 2103, status: '已发送', createTime: '2026-07-18 09:15:20', sendType: 'immediate' },
  { id: 4, type: 'customer', name: '积分到期提醒', content: '您的会员积分将于年底过期，请尽快到泓盈小程序兑换礼品或优惠券。', targetCount: 3456, sentCount: 3401, status: '已发送', createTime: '2026-07-15 16:25:18', sendType: 'immediate' },
  { id: 5, type: 'lifecycle', name: '新会员入会欢迎', content: '欢迎加入泓盈会员！您将享受会员专属优惠、生日礼遇、积分翻倍等多重福利。', targetCount: 326, sentCount: 318, status: '已发送', createTime: '2026-07-22 11:40:55', sendType: 'immediate' },
  { id: 6, type: 'lifecycle', name: '沉睡会员唤醒', content: '好久不见！泓盈为您准备了专属优惠券，快来选购您喜欢的商品吧。', targetCount: 567, sentCount: 0, status: '待发送', createTime: '2026-07-23 13:55:12', sendType: 'scheduled', scheduleTime: '2026-07-30 10:00:00' },
  { id: 7, type: 'lifecycle', name: '生日祝福推送', content: '祝您生日快乐！泓盈为您送上专属生日礼遇，凭此消息到店可领取生日礼品。', targetCount: 89, sentCount: 85, status: '已发送', createTime: '2026-07-19 15:20:33', sendType: 'immediate' },
  { id: 8, type: 'customer', name: '节日活动通知', content: '七夕佳节，泓盈为您精选浪漫好礼，欢迎到店选购。', targetCount: 0, sentCount: 0, status: '已取消', createTime: '2026-07-10 09:45:08', sendType: 'immediate' },
])

const filteredData = computed(() => {
  return tableData.value.filter(item => item.type === activeTab.value)
})

const detailVisible = ref(false)
const currentRow = ref<SendItem>()

const groupDialogVisible = ref(false)
const materialDialogVisible = ref(false)

interface MessageItem {
  type: string
  content: string
  imageName?: string
  imageUrl?: string
  linkTitle?: string
  linkUrl?: string
  linkCover?: string
  fileName?: string
  fileSize?: string
  videoName?: string
  videoSize?: string
  mpAppId?: string
  mpTitle?: string
  mpPath?: string
  mpCover?: string
}

const messageList = ref<MessageItem[]>([
  { type: 'text', content: '' },
])

interface GroupItem {
  id: number
  name: string
  count: number
}

const selectedGroupList = ref<GroupItem[]>([])
const tempSelectedGroupIds = ref<number[]>([])

const groupList: GroupItem[] = [
  { id: 1, name: '高价值VIP会员', count: 1256 },
  { id: 2, name: '本月新入会会员', count: 568 },
  { id: 3, name: '活跃消费会员', count: 3420 },
  { id: 4, name: '沉睡会员（6个月未消费）', count: 892 },
  { id: 5, name: '美妆爱好者', count: 1680 },
  { id: 6, name: '母婴用品会员', count: 756 },
  { id: 7, name: '珠宝首饰会员', count: 324 },
]

const materialSearch = ref('')
const currentMaterialIndex = ref(0)

const materialList = [
  { content: '尊敬的会员，感谢您一直以来对泓盈的支持与信赖！', category: '通用问候', useCount: 128 },
  { content: '亲爱的会员，泓盈祝您购物愉快，生活美满！', category: '通用问候', useCount: 96 },
  { content: '限时特惠！全场商品低至5折，会员再享额外9折，机会难得，不容错过！', category: '促销活动', useCount: 256 },
  { content: '新品上市！泓盈秋季新品已全面上架，欢迎到店选购。', category: '商品推荐', useCount: 182 },
  { content: '尊敬的会员，您的积分即将过期，请尽快到泓盈小程序兑换您心仪的礼品。', category: '积分提醒', useCount: 312 },
  { content: '泓盈会员日，双倍积分、专属折扣、限量礼品，尽在每月25日！', category: '会员活动', useCount: 145 },
]

const filteredMaterialList = computed(() => {
  if (!materialSearch.value) return materialList
  return materialList.filter(m => m.content.includes(materialSearch.value) || m.category.includes(materialSearch.value))
})

const form = reactive({
  name: '',
  type: 'customer',
  customerScope: 'all',
  filter: {
    levels: [] as string[],
    tags: [] as string[],
    gender: '',
    ageMin: null as number | null,
    ageMax: null as number | null,
    lastConsumeTime: '',
  },
  lifecycleStages: [] as string[],
  sendType: 'immediate',
  scheduleTime: '',
})

const estimateCount = computed(() => {
  if (form.type === 'lifecycle') {
    return form.lifecycleStages.length * 500 + 200
  }
  if (form.customerScope === 'all') return 5280
  if (form.customerScope === 'filter') {
    let count = 5280
    if (form.filter.levels.length > 0) count = Math.floor(count * 0.6)
    if (form.filter.tags.length > 0) count = Math.floor(count * 0.7)
    if (form.filter.gender) count = Math.floor(count * 0.5)
    return count
  }
  return selectedGroupList.value.reduce((sum, g) => sum + g.count, 0)
})

function statusType(status: string) {
  if (status === '已发送') return 'success'
  if (status === '待发送') return 'warning'
  return 'info'
}

function handleTabChange(val: string) {
  activeTab.value = val
}

function formatTextPreview(content: string) {
  if (!content) return '请输入文本内容...'
  return content.replace(/\{会员昵称\}/g, '<span style="color: #409eff">[会员昵称]</span>')
}

function handleAdd() {
  isEdit.value = false
  resetForm()
  showEditPage.value = true
}

function handleView(row: any) {
  currentRow.value = row
  detailVisible.value = true
}

function handleEdit(row: any) {
  isEdit.value = true
  currentRow.value = row
  resetForm()
  form.name = row.name
  form.type = row.type
  messageList.value = [{ type: 'text', content: row.content }]
  showEditPage.value = true
}

function handleCancel(row: any) {
  ElMessageBox.confirm(`确认取消群发【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      row.status = '已取消'
      ElMessage.success('已取消')
    })
    .catch(() => {})
}

function handleDetail(row: any) {
  currentRow.value = row
  detailVisible.value = true
}

function handleExport() {
  ElMessage.success('正在导出群发数据')
}

function handleBack() {
  showEditPage.value = false
}

function resetForm() {
  form.name = ''
  form.type = activeTab.value
  form.customerScope = 'all'
  form.filter.levels = []
  form.filter.tags = []
  form.filter.gender = ''
  form.filter.ageMin = null
  form.filter.ageMax = null
  form.filter.lastConsumeTime = ''
  form.lifecycleStages = []
  form.sendType = 'immediate'
  form.scheduleTime = ''  selectedGroupList.value = []
  messageList.value = [{ type: 'text', content: '' }]
}

function handleSave() {
  if (!form.name.trim()) {
    ElMessage.warning('请输入群发名称')
    return
  }
  if (form.type === 'customer' && form.customerScope === 'group' && selectedGroupList.value.length === 0) {
    ElMessage.warning('请选择会员群组')
    return
  }
  if (form.type === 'lifecycle' && form.lifecycleStages.length === 0) {
    ElMessage.warning('请选择生命周期阶段')
    return
  }
  if (messageList.value.length === 0) {
    ElMessage.warning('请添加群发内容')
    return
  }
  if (form.sendType === 'scheduled' && !form.scheduleTime) {
    ElMessage.warning('请选择定时发送时间')
    return
  }

  const firstTextMsg = messageList.value.find(m => m.type === 'text')
  const contentText = firstTextMsg?.content || '[多媒体消息]'

  if (isEdit.value) {
    const index = tableData.value.findIndex(item => item.id === currentRow.value?.id)
    if (index !== -1) {
      tableData.value[index].name = form.name
      tableData.value[index].content = contentText
    }
    ElMessage.success('编辑成功')
  } else {
    tableData.value.unshift({
      id: Date.now(),
      type: form.type,
      name: form.name,
      content: contentText,
      targetCount: estimateCount.value,
      sentCount: 0,
      status: '待发送',
      createTime: new Date().toLocaleString('zh-CN'),
      sendType: form.sendType,
      scheduleTime: form.sendType === 'scheduled' ? form.scheduleTime : undefined,
    })
    ElMessage.success('创建成功')
  }
  showEditPage.value = false
}

function addMessage(type: string) {
  const item: MessageItem = { type, content: '' }
  messageList.value.push(item)
}

function removeMessage(index: number) {
  if (messageList.value.length <= 1) {
    ElMessage.warning('至少保留一条内容')
    return
  }
  messageList.value.splice(index, 1)
}

function handleTypeChange(item: MessageItem) {
  item.content = ''
}

function insertNickname(index: number) {
  const item = messageList.value[index]
  if (item.type !== 'text') return
  item.content += '{会员昵称}'
}

function openMaterialDialog(index: number) {
  currentMaterialIndex.value = index
  materialSearch.value = ''
  materialDialogVisible.value = true
}

function selectMaterial(content: string) {
  const item = messageList.value[currentMaterialIndex.value]
  if (item.type === 'text') {
    item.content += content
  }
  materialDialogVisible.value = false
  ElMessage.success('已插入素材文本')
}

function handleImageUpload(file: any, index: number) {
  messageList.value[index].imageName = file.name
  ElMessage.success('图片已选择')
}

function clearImage(index: number) {
  messageList.value[index].imageName = ''
  messageList.value[index].imageUrl = ''
}

function handleFileUpload(file: any, index: number) {
  messageList.value[index].fileName = file.name
  messageList.value[index].fileSize = (file.size / 1024 / 1024).toFixed(2) + 'MB'
  ElMessage.success('文件已选择')
}

function clearFile(index: number) {
  messageList.value[index].fileName = ''
  messageList.value[index].fileSize = ''
}

function handleVideoUpload(file: any, index: number) {
  messageList.value[index].videoName = file.name
  messageList.value[index].videoSize = (file.size / 1024 / 1024).toFixed(2) + 'MB'
  ElMessage.success('视频已选择')
}

function clearVideo(index: number) {
  messageList.value[index].videoName = ''
  messageList.value[index].videoSize = ''
}

function openGroupDialog() {
  tempSelectedGroupIds.value = selectedGroupList.value.map(g => g.id)
  groupDialogVisible.value = true
}

function toggleGroupSelection(id: number) {
  const idx = tempSelectedGroupIds.value.indexOf(id)
  if (idx === -1) {
    tempSelectedGroupIds.value.push(id)
  } else {
    tempSelectedGroupIds.value.splice(idx, 1)
  }
}

function confirmGroupSelection() {
  selectedGroupList.value = groupList.filter(g => tempSelectedGroupIds.value.includes(g.id))
  groupDialogVisible.value = false
  ElMessage.success(`已选择 ${selectedGroupList.value.length} 个会员群组`)
}

function removeGroup(id: number) {
  selectedGroupList.value = selectedGroupList.value.filter(g => g.id !== id)
}
</script>

<style scoped lang="scss">
.page-container {
  padding: 20px;
  min-height: 100vh;
  background: #f5f7fa;
}

.list-page {
  min-height: 100%;
}

.text-ellipsis {
  display: inline-block;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  vertical-align: middle;
}

.edit-page {
  background: #f5f7fa;
  min-height: calc(100vh - 80px);
  padding-bottom: 80px;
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
  margin-bottom: 20px;
  padding-bottom: 12px;
  border-bottom: 1px solid #ebeef5;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 2px;
    width: 3px;
    height: 16px;
    background: #409eff;
    border-radius: 2px;
  }
}

.name-input-wrapper {
  display: flex;
  align-items: center;
  gap: 12px;
}

.input-tip {
  font-size: 12px;
  color: #909399;
}

.type-tabs {
  margin-bottom: -18px;
}

.selected-tags {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
}

.empty-tip {
  color: #c0c4cc;
  font-size: 12px;
}

.content-editor {
  display: flex;
  gap: 24px;
  align-items: flex-start;
}

.phone-preview {
  width: 320px;
  min-width: 320px;
  background: #f5f7fa;
  border: 1px solid #e4e7ed;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  position: sticky;
  top: 20px;

  .phone-header {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: #fff;
    padding: 10px 16px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 13px;
    font-weight: 500;

    .status-icons {
      display: flex;
      gap: 6px;
      align-items: center;
    }
  }

  .phone-content {
    background: #ededed;
    min-height: 450px;

    .chat-header {
      background: #ededed;
      padding: 10px;
      text-align: center;
      color: #000;
      font-size: 15px;
      font-weight: 500;
    }

    .chat-title {
      background: #fff;
      padding: 12px;
      text-align: center;
      font-size: 13px;
      color: #606266;
      border-bottom: 1px solid #ebeef5;
    }

    .message-area {
      padding: 16px 12px;
      min-height: 320px;
    }

    .empty-message {
      text-align: center;
      color: #c0c4cc;
      font-size: 12px;
      padding: 40px 0;
    }

    .message-item {
      margin-bottom: 16px;
      display: flex;
      justify-content: flex-start;
    }

    .message-bubble {
      background: #fff;
      padding: 10px 14px;
      border-radius: 10px;
      border-top-left-radius: 2px;
      max-width: 230px;
      font-size: 14px;
      line-height: 1.6;
      word-break: break-all;
      color: #303133;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
    }

    .message-image-wrapper {
      .image-placeholder {
        width: 160px;
        height: 160px;
        background: #fff;
        border-radius: 8px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        color: #909399;
        gap: 8px;

        .image-name {
          font-size: 12px;
          max-width: 140px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
      }
    }

    .message-link {
      max-width: 240px;
      background: #fff;
      border-radius: 8px;
      overflow: hidden;

      .link-title {
        padding: 10px 12px 6px;
        font-size: 14px;
        font-weight: 500;
        color: #303133;
        line-height: 1.4;
      }

      .link-url {
        padding: 0 12px 10px;
        font-size: 12px;
        color: #909399;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    }

    .message-file {
      max-width: 220px;
      background: #fff;
      border-radius: 8px;
      padding: 10px 12px;
      display: flex;
      align-items: center;
      gap: 10px;

      .file-icon {
        color: #409eff;
        flex-shrink: 0;
      }

      .file-info {
        overflow: hidden;

        .file-name {
          font-size: 13px;
          color: #303133;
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

    .message-video {
      .video-placeholder {
        width: 180px;
        height: 120px;
        background: #000;
        border-radius: 8px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        color: #fff;
        gap: 8px;

        .video-name {
          font-size: 12px;
          max-width: 160px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
      }
    }

    .message-miniprogram {
      max-width: 240px;
      background: #fff;
      border-radius: 8px;
      padding: 8px;
      display: flex;
      align-items: center;
      gap: 10px;

      .mp-cover {
        width: 48px;
        height: 48px;
        background: linear-gradient(135deg, #67c23a 0%, #85ce61 100%);
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #fff;
        flex-shrink: 0;
      }

      .mp-info {
        overflow: hidden;

        .mp-title {
          font-size: 13px;
          color: #303133;
          font-weight: 500;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .mp-path {
          font-size: 11px;
          color: #67c23a;
          margin-top: 4px;
        }
      }
    }
  }
}

.editor-area {
  flex: 1;
  min-width: 0;

  .editor-tip {
    color: #e6a23c;
    font-size: 12px;
    margin-bottom: 16px;
    padding: 8px 12px;
    background: #fdf6ec;
    border-radius: 4px;
    border-left: 3px solid #e6a23c;
  }

  .message-list {
    margin-bottom: 16px;
  }

  .message-edit-item {
    background: #fafafa;
    border: 1px solid #ebeef5;
    border-radius: 8px;
    padding: 16px;
    margin-bottom: 16px;

    .item-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;
      padding-bottom: 12px;
      border-bottom: 1px dashed #ebeef5;

      .item-title-wrapper {
        display: flex;
        align-items: center;
      }

      .item-index {
        font-size: 14px;
        font-weight: 600;
        color: #303133;
      }
    }

    .item-body {
      min-height: 100px;
    }

    .insert-buttons {
      margin-top: 12px;
      display: flex;
      gap: 16px;
    }
  }

  .add-buttons {
    margin-bottom: 12px;
    display: flex;
    gap: 10px;
    flex-wrap: wrap;

    .el-button {
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }
  }
}

.upload-wrapper {
  .upload-trigger {
    width: 200px;
    height: 160px;
    border: 2px dashed #dcdfe6;
    border-radius: 8px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    color: #909399;
    transition: all 0.3s;
    background: #fff;

    &:hover {
      border-color: #409eff;
      color: #409eff;
      background: #ecf5ff;
    }

    .upload-text {
      margin-top: 8px;
      font-size: 13px;
    }

    .upload-tip {
      margin-top: 6px;
      font-size: 11px;
      color: #c0c4cc;
      max-width: 180px;
      text-align: center;
    }
  }

  .upload-preview {
    margin-top: 12px;
    padding: 12px 16px;
    background: #fff;
    border: 1px solid #ebeef5;
    border-radius: 6px;
    display: flex;
    justify-content: space-between;
    align-items: center;

    .preview-info {
      display: flex;
      align-items: center;
      gap: 8px;
      color: #606266;

      .file-name {
        font-size: 13px;
      }

      .file-size-tip {
        font-size: 12px;
        color: #909399;
      }
    }
  }
}

.count-highlight {
  font-size: 24px;
  font-weight: 700;
  color: #409eff;
}

.form-footer {
  background: #fff;
  padding: 16px 24px;
  margin: 16px 24px 0;
  border-radius: 4px;
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  position: sticky;
  bottom: 0;
  z-index: 10;
  box-shadow: 0 -4px 12px rgba(0, 0, 0, 0.06);
}

.dialog-filter {
  background: #f5f7fa;
  padding: 16px;
  border-radius: 4px;
  margin-bottom: 16px;
}

.group-list {
  max-height: 400px;
  overflow-y: auto;
  border: 1px solid #ebeef5;
  border-radius: 4px;

  .group-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 14px 16px;
    border-bottom: 1px solid #f2f6fc;
    cursor: pointer;
    transition: background 0.2s;

    &:hover {
      background: #f5f7fa;
    }

    &.is-selected {
      background: #ecf5ff;
    }

    &:last-child {
      border-bottom: none;
    }

    .group-info {
      flex: 1;

      .group-name {
        font-size: 14px;
        color: #303133;
        margin-bottom: 4px;
      }

      .group-count {
        font-size: 12px;
        color: #909399;
      }
    }
  }
}

.material-list {
  max-height: 400px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;

  .material-item {
    padding: 14px 16px;
    border: 1px solid #ebeef5;
    border-radius: 6px;
    cursor: pointer;
    transition: all 0.2s;

    &:hover {
      border-color: #409eff;
      background: #f5faff;
    }

    .material-content {
      font-size: 13px;
      color: #303133;
      line-height: 1.6;
      margin-bottom: 8px;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .material-meta {
      display: flex;
      gap: 16px;
      font-size: 12px;
      color: #909399;
    }
  }
}

.detail-content {
  line-height: 1.6;
  color: #606266;
  white-space: pre-wrap;
}
</style>
