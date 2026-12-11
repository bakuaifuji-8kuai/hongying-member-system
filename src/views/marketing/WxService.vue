<template>
  <div class="page-container">
    <!-- 页面标题和说明 -->
    <div class="page-header">
      <div class="header-title">
        <h2>微信客服</h2>
        <p class="desc">管理微信客服账号，设置服务时间、分配规则，查看会员咨询记录</p>
      </div>
      <div class="header-actions">
        <el-button type="primary" @click="handleAdd">
          <el-icon><component :is="'Plus'" /></el-icon>添加客服
        </el-button>
        <el-button @click="handleSettings">
          <el-icon><component :is="'Setting'" /></el-icon>客服设置
        </el-button>
      </div>
    </div>

    <!-- 统计卡片 -->
    <el-row :gutter="16" class="stats-row">
      <el-col :span="4">
        <el-card class="stat-card" shadow="hover">
          <div class="stat-content">
            <div class="stat-value">{{ serviceStats.totalService }}</div>
            <div class="stat-label">客服总数</div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="4">
        <el-card class="stat-card" shadow="hover">
          <div class="stat-content">
            <div class="stat-value" style="color: #67c23a">{{ serviceStats.onlineCount }}</div>
            <div class="stat-label">在线客服</div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="4">
        <el-card class="stat-card" shadow="hover">
          <div class="stat-content">
            <div class="stat-value" style="color: #e6a23c">{{ serviceStats.servingCount }}</div>
            <div class="stat-label">服务中</div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="4">
        <el-card class="stat-card" shadow="hover">
          <div class="stat-content">
            <div class="stat-value" style="color: #409eff">{{ serviceStats.pendingCount }}</div>
            <div class="stat-label">排队中</div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="4">
        <el-card class="stat-card" shadow="hover">
          <div class="stat-content">
            <div class="stat-value" style="color: #f56c6c">{{ serviceStats.offlineCount }}</div>
            <div class="stat-label">离线客服</div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="4">
        <el-card class="stat-card" shadow="hover">
          <div class="stat-content">
            <div class="stat-value">{{ serviceStats.todayService }}</div>
            <div class="stat-label">今日服务量</div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- Tab 切换 -->
    <el-card class="tab-card" shadow="never">
      <el-tabs v-model="activeTab" type="border-card">
        <!-- 客服管理 -->
        <el-tab-pane label="客服管理" name="agents">
          <div class="filter-bar">
            <el-form :inline="true" :model="filterForm">
              <el-form-item label="客服名称">
                <el-input v-model="filterForm.name" placeholder="请输入客服名称" clearable style="width: 200px" />
              </el-form-item>
              <el-form-item label="工号">
                <el-input v-model="filterForm.employeeNo" placeholder="请输入工号" clearable style="width: 150px" />
              </el-form-item>
              <el-form-item label="状态">
                <el-select v-model="filterForm.status" placeholder="全部状态" clearable style="width: 120px">
                  <el-option label="在线" value="在线" />
                  <el-option label="忙碌" value="忙碌" />
                  <el-option label="离线" value="离线" />
                </el-select>
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="handleSearch">筛选</el-button>
                <el-button @click="handleReset">重置</el-button>
              </el-form-item>
            </el-form>
          </div>

          <el-table :data="filteredAgents" border stripe style="width: 100%">
            <el-table-column prop="name" label="客服名称" width="120">
              <template #default="{ row }">
                <div class="agent-info">
                  <el-avatar :size="32" :style="{ backgroundColor: row.avatarColor }">
                    {{ row.name.charAt(0) }}
                  </el-avatar>
                  <span>{{ row.name }}</span>
                </div>
              </template>
            </el-table-column>
            <el-table-column prop="employeeNo" label="工号" width="100" />
            <el-table-column label="状态" width="100" align="center">
              <template #default="{ row }">
                <el-tag :type="getStatusType(row.status)" size="small">
                  <span class="status-dot" :class="row.status"></span>
                  {{ row.status }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="servedCount" label="累计服务" width="100" align="center" />
            <el-table-column prop="todayCount" label="今日服务" width="100" align="center" />
            <el-table-column prop="onlineHours" label="在线时长(h)" width="110" align="center" />
            <el-table-column prop="rating" label="评分" width="100" align="center">
              <template #default="{ row }">
                <el-rate v-model="row.rating" disabled size="small" />
              </template>
            </el-table-column>
            <el-table-column prop="maxService" label="最大服务数" width="100" align="center" />
            <el-table-column label="操作" width="280" align="center" fixed="right">
              <template #default="{ row }">
                <el-button type="primary" link size="small" @click="handleViewSession(row)">会话</el-button>
                <el-button type="success" link size="small" @click="handleView(row)">详情</el-button>
                <el-button type="warning" link size="small" @click="handleEdit(row)">编辑</el-button>
                <el-button type="danger" link size="small" @click="handleDelete(row)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>

          <div class="pagination-container">
            <el-pagination
              v-model:current-page="currentPage"
              v-model:page-size="pageSize"
              :page-sizes="[10, 20, 50, 100]"
              :total="filteredAgents.length"
              layout="total, sizes, prev, pager, next, jumper"
              background
            />
          </div>
        </el-tab-pane>

        <!-- 实时会话 -->
        <el-tab-pane label="实时会话" name="sessions">
          <div class="session-list">
            <div class="session-tabs">
              <el-radio-group v-model="sessionFilter" size="large">
                <el-radio-button value="all">全部会话</el-radio-button>
                <el-radio-button value="waiting">排队中 ({{ waitingSessions.length }})</el-radio-button>
                <el-radio-button value="serving">服务中 ({{ servingSessions.length }})</el-radio-button>
              </el-radio-group>
            </div>
            <el-table :data="filteredSessions" border stripe>
              <el-table-column prop="sessionId" label="会话ID" width="180" />
              <el-table-column prop="customerName" label="会员" width="120">
                <template #default="{ row }">
                  <div class="customer-info">
                    <el-avatar :size="28" style="background-color: #909399">{{ row.customerName.charAt(0) }}</el-avatar>
                    <div>
                      <div>{{ row.customerName }}</div>
                      <div class="sub-text">{{ row.phone }}</div>
                    </div>
                  </div>
                </template>
              </el-table-column>
              <el-table-column prop="lastMessage" label="最后消息" min-width="200" show-overflow-tooltip />
              <el-table-column prop="status" label="状态" width="100" align="center">
                <template #default="{ row }">
                  <el-tag :type="row.status === 'waiting' ? 'warning' : 'success'" size="small">
                    {{ row.status === 'waiting' ? '排队中' : '服务中' }}
                  </el-tag>
                </template>
              </el-table-column>
              <el-table-column prop="waitingTime" label="等待/服务时长" width="120" align="center" />
              <el-table-column prop="agent" label="服务客服" width="100" />
              <el-table-column label="操作" width="120" align="center">
                <template #default="{ row }">
                  <el-button type="primary" link size="small" @click="handleAssign(row)">指派</el-button>
                  <el-button type="danger" link size="small" @click="handleEnd(row)">结束</el-button>
                </template>
              </el-table-column>
            </el-table>
          </div>
        </el-tab-pane>

        <!-- 快捷回复 -->
        <el-tab-pane label="快捷回复" name="quick-replies">
          <div class="quick-replies-container">
            <div class="reply-categories">
              <div class="category-header">
                <h4>分类管理</h4>
                <el-button type="primary" size="small" @click="handleAddCategory">+ 新增分类</el-button>
              </div>
              <div class="category-list">
                <div 
                  v-for="cat in replyCategories" 
                  :key="cat.id"
                  class="category-item"
                  :class="{ active: currentCategory === cat.id }"
                  @click="currentCategory = cat.id"
                >
                  <span>{{ cat.name }}</span>
                  <el-badge :value="getReplyCount(cat.id)" />
                </div>
              </div>
            </div>
            <div class="reply-content">
              <div class="content-header">
                <el-input v-model="searchReply" placeholder="搜索快捷回复内容" clearable style="width: 300px" />
                <div>
                  <el-button type="primary" @click="handleAddReply">+ 新增回复</el-button>
                </div>
              </div>
              <el-table :data="filteredReplies" border>
                <el-table-column prop="content" label="回复内容" min-width="400" show-overflow-tooltip />
                <el-table-column prop="usageCount" label="使用次数" width="100" align="center" />
                <el-table-column prop="sort" label="排序" width="80" align="center" />
                <el-table-column label="操作" width="150" align="center">
                  <template #default="{ row }">
                    <el-button type="primary" link size="small" @click="handleEditReply(row)">编辑</el-button>
                    <el-button type="danger" link size="small" @click="handleDeleteReply(row)">删除</el-button>
                  </template>
                </el-table-column>
              </el-table>
            </div>
          </div>
        </el-tab-pane>
      </el-tabs>
    </el-card>

    <!-- 添加/编辑客服对话框 -->
    <el-dialog v-model="formVisible" :title="isEdit ? '编辑客服' : '添加客服'" width="600px" :close-on-click-modal="false">
      <el-form :model="form" :rules="rules" ref="formRef" label-width="120px">
        <el-divider content-position="left">基本信息</el-divider>
        <el-form-item label="* 客服名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入客服姓名" maxlength="20" />
        </el-form-item>
        <el-form-item label="* 工号" prop="employeeNo">
          <el-input v-model="form.employeeNo" placeholder="请输入工号" maxlength="10" />
        </el-form-item>
        <el-form-item label="角色">
          <el-select v-model="form.role" style="width: 100%">
            <el-option label="普通客服" value="agent" />
            <el-option label="客服主管" value="supervisor" />
            <el-option label="机器人客服" value="bot" />
          </el-select>
        </el-form-item>

        <el-divider content-position="left">服务设置</el-divider>
        <el-form-item label="初始状态">
          <el-radio-group v-model="form.status">
            <el-radio value="在线">在线</el-radio>
            <el-radio value="离线">离线</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="最大服务数">
          <el-input-number v-model="form.maxService" :min="1" :max="50" />
          <span style="margin-left: 8px">人</span>
        </el-form-item>
        <el-form-item label="服务部门">
          <el-select v-model="form.department" style="width: 100%">
            <el-option label="客服部" value="客服部" />
            <el-option label="运营部" value="运营部" />
            <el-option label="技术支持部" value="技术支持部" />
            <el-option label="售后服务部" value="售后服务部" />
          </el-select>
        </el-form-item>
        <el-form-item label="在线时长(小时)">
          <el-input-number v-model="form.onlineHours" :min="0" :max="24" />
        </el-form-item>

        <el-divider content-position="left">服务时间设置</el-divider>
        <el-form-item label="工作日时间">
          <el-time-picker v-model="form.workStart" placeholder="开始时间" style="width: 140px" />
          <span style="margin: 0 10px">至</span>
          <el-time-picker v-model="form.workEnd" placeholder="结束时间" style="width: 140px" />
        </el-form-item>
        <el-form-item label="周末时间">
          <el-time-picker v-model="form.weekendStart" placeholder="开始时间" style="width: 140px" />
          <span style="margin: 0 10px">至</span>
          <el-time-picker v-model="form.weekendEnd" placeholder="结束时间" style="width: 140px" />
        </el-form-item>
        <el-form-item label="休息时段">
          <el-input v-model="form.breakTime" placeholder="如：12:00-13:30" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="formVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">{{ isEdit ? '保存' : '添加' }}</el-button>
      </template>
    </el-dialog>

    <!-- 客服详情对话框 -->
    <el-dialog v-model="detailVisible" title="客服详情" width="700px">
      <el-descriptions v-if="currentAgent" :column="2" border>
        <el-descriptions-item label="客服名称">{{ currentAgent.name }}</el-descriptions-item>
        <el-descriptions-item label="工号">{{ currentAgent.employeeNo }}</el-descriptions-item>
        <el-descriptions-item label="角色">{{ currentAgent.role }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="getStatusType(currentAgent.status)">{{ currentAgent.status }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="所在部门">{{ currentAgent.department }}</el-descriptions-item>
        <el-descriptions-item label="评分">
          <el-rate v-model="currentAgent.rating" disabled />
        </el-descriptions-item>
        <el-descriptions-item label="累计服务">{{ currentAgent.servedCount }} 人次</el-descriptions-item>
        <el-descriptions-item label="今日服务">{{ currentAgent.todayCount }} 人次</el-descriptions-item>
        <el-descriptions-item label="在线时长">{{ currentAgent.onlineHours }} 小时</el-descriptions-item>
        <el-descriptions-item label="最大服务数">{{ currentAgent.maxService }} 人</el-descriptions-item>
        <el-descriptions-item label="服务时间" :span="2">{{ currentAgent.workStart }} - {{ currentAgent.workEnd }}</el-descriptions-item>
      </el-descriptions>

      <el-divider content-position="left">客服工作统计</el-divider>
      <div class="agent-stats">
        <div class="stat-item">
          <div class="stat-icon" style="background: #e1f3d8; color: #52c41a">📊</div>
          <div class="stat-info">
            <div class="stat-value">98.5%</div>
            <div class="stat-label">服务满意度</div>
          </div>
        </div>
        <div class="stat-item">
          <div class="stat-icon" style="background: #d6e4ff; color: #1890ff">⏱️</div>
          <div class="stat-info">
            <div class="stat-value">30秒</div>
            <div class="stat-label">平均响应时间</div>
          </div>
        </div>
        <div class="stat-item">
          <div class="stat-icon" style="background: #fff1f0; color: #ff4d4f">✅</div>
          <div class="stat-info">
            <div class="stat-value">5分钟</div>
            <div class="stat-label">平均服务时长</div>
          </div>
        </div>
        <div class="stat-item">
          <div class="stat-icon" style="background: #fffbe6; color: #faad14">📈</div>
          <div class="stat-info">
            <div class="stat-value">120%</div>
            <div class="stat-label">完成率</div>
          </div>
        </div>
      </div>

      <template #footer>
        <el-button @click="detailVisible = false">关闭</el-button>
        <el-button type="primary" @click="handleViewHistory(currentAgent)">查看历史会话</el-button>
      </template>
    </el-dialog>

    <!-- 客服设置对话框 -->
    <el-dialog v-model="settingsVisible" title="客服设置" width="600px">
      <el-form :model="settingsForm" label-width="140px">
        <el-divider content-position="left">基础设置</el-divider>
        <el-form-item label="接入客服方式">
          <el-radio-group v-model="settingsForm.accessType">
            <el-radio value="wechat">微信客服</el-radio>
            <el-radio value="phone">电话客服</el-radio>
            <el-radio value="both">同时接入</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="分配规则">
          <el-select v-model="settingsForm.assignRule" style="width: 100%">
            <el-option label="轮询分配" value="round_robin" />
            <el-option label="负载均衡" value="least_load" />
            <el-option label="指定客服" value="manual" />
            <el-option label="技能组优先" value="skill_group" />
          </el-select>
        </el-form-item>
        <el-form-item label="客服上限">
          <el-input-number v-model="settingsForm.maxAgents" :min="1" :max="100" />
          <span style="margin-left: 8px">人</span>
        </el-form-item>

        <el-divider content-position="left">离线设置</el-divider>
        <el-form-item label="离线留言">
          <el-switch v-model="settingsForm.offlineMessage" />
          <span style="margin-left: 8px">允许会员在客服离线时留言</span>
        </el-form-item>
        <el-form-item label="留言通知">
          <el-switch v-model="settingsForm.notifyOnOffline" />
          <span style="margin-left: 8px">新留言通知客服</span>
        </el-form-item>
        <el-form-item label="离线自动回复">
          <el-input v-model="settingsForm.offlineReply" type="textarea" :rows="3" placeholder="客服离线时的自动回复内容" />
        </el-form-item>

        <el-divider content-position="left">质量监控</el-divider>
        <el-form-item label="会话质检">
          <el-switch v-model="settingsForm.qualityCheck" />
        </el-form-item>
        <el-form-item label="敏感词过滤">
          <el-switch v-model="settingsForm.sensitiveWord" />
        </el-form-item>
        <el-form-item label="超时提醒(分钟)">
          <el-input-number v-model="settingsForm.timeout" :min="1" :max="60" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="settingsVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSaveSettings">保存设置</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus'
import { Plus, Setting } from '@element-plus/icons-vue'

// 客服列表
interface AgentItem {
  id: string
  name: string
  employeeNo: string
  role: string
  status: string
  department: string
  rating: number
  servedCount: number
  todayCount: number
  onlineHours: number
  maxService: number
  workStart: string
  workEnd: string
  avatarColor: string
}

const agentColors = ['#409eff', '#67c23a', '#e6a23c', '#f56c6c', '#909399', '#531dab', '#13c2c2', '#eb2f96']

const agents = ref<AgentItem[]>([
  { id: '1', name: '林小红', employeeNo: 'KH001', role: 'agent', status: '在线', department: '客服部', rating: 5, servedCount: 1286, todayCount: 26, onlineHours: 8, maxService: 10, workStart: '09:00', workEnd: '18:00', avatarColor: agentColors[0] },
  { id: '2', name: '陈志强', employeeNo: 'KH002', role: 'agent', status: '服务中', department: '客服部', rating: 5, servedCount: 985, todayCount: 18, onlineHours: 6, maxService: 10, workStart: '09:00', workEnd: '18:00', avatarColor: agentColors[1] },
  { id: '3', name: '黄丽萍', employeeNo: 'KH003', role: 'agent', status: '忙碌', department: '运营部', rating: 4, servedCount: 768, todayCount: 12, onlineHours: 4, maxService: 8, workStart: '10:00', workEnd: '19:00', avatarColor: agentColors[2] },
  { id: '4', name: '王晓明', employeeNo: 'KH004', role: 'supervisor', status: '在线', department: '客服部', rating: 5, servedCount: 1568, todayCount: 32, onlineHours: 9, maxService: 15, workStart: '09:00', workEnd: '20:00', avatarColor: agentColors[3] },
  { id: '5', name: '赵敏', employeeNo: 'KH005', role: 'agent', status: '离线', department: '售后服务部', rating: 4, servedCount: 652, todayCount: 0, onlineHours: 0, maxService: 10, workStart: '09:00', workEnd: '18:00', avatarColor: agentColors[4] },
  { id: '6', name: '系统机器人', employeeNo: 'BOT001', role: 'bot', status: '在线', department: '技术支持部', rating: 4, servedCount: 5280, todayCount: 156, onlineHours: 24, maxService: 100, workStart: '00:00', workEnd: '23:59', avatarColor: agentColors[5] },
])

// 统计数据
const serviceStats = computed(() => {
  const list = agents.value
  return {
    totalService: list.length,
    onlineCount: list.filter(a => a.status === '在线').length,
    servingCount: list.filter(a => a.status === '服务中' || a.status === '忙碌').length,
    pendingCount: 3, // 排队中的会员数
    offlineCount: list.filter(a => a.status === '离线').length,
    todayService: list.reduce((s, a) => s + a.todayCount, 0)
  }
})

// Tab 相关
const activeTab = ref('agents')
const currentPage = ref(1)
const pageSize = ref(10)

// 筛选
const filterForm = reactive({
  name: '',
  employeeNo: '',
  status: ''
})

const filteredAgents = computed(() => {
  let list = agents.value
  if (filterForm.name) list = list.filter(i => i.name.includes(filterForm.name))
  if (filterForm.employeeNo) list = list.filter(i => i.employeeNo.includes(filterForm.employeeNo))
  if (filterForm.status) list = list.filter(i => i.status === filterForm.status)
  return list
})

function handleSearch() {
  ElMessage.success('筛选成功')
}
function handleReset() {
  filterForm.name = ''
  filterForm.employeeNo = ''
  filterForm.status = ''
  ElMessage.success('已重置')
}

// 会话数据
interface SessionItem {
  sessionId: string
  customerName: string
  phone: string
  lastMessage: string
  status: string
  waitingTime: string
  agent: string
}

const waitingSessions = ref<SessionItem[]>([
  { sessionId: 'S20260801001', customerName: '张小明', phone: '138****1234', lastMessage: '请问商品详情页的尺寸大小能调整吗？', status: 'waiting', waitingTime: '2分钟', agent: '-' },
  { sessionId: 'S20260801002', customerName: '李华', phone: '139****5678', lastMessage: '我想咨询一下退货流程', status: 'waiting', waitingTime: '5分钟', agent: '-' },
  { sessionId: 'S20260801003', customerName: '王芳', phone: '137****9012', lastMessage: '优惠券使用规则是什么？', status: 'waiting', waitingTime: '1分钟', agent: '-' },
])

const servingSessions = ref<SessionItem[]>([
  { sessionId: 'S20260801004', customerName: '刘强', phone: '136****3456', lastMessage: '谢谢您的帮助！', status: 'serving', waitingTime: '15分钟', agent: '林小红' },
  { sessionId: 'S20260801005', customerName: '陈静', phone: '135****7890', lastMessage: '请问优惠券怎么领取？', status: 'serving', waitingTime: '8分钟', agent: '陈志强' },
])

const sessionFilter = ref('all')
const filteredSessions = computed(() => {
  if (sessionFilter.value === 'waiting') return waitingSessions.value
  if (sessionFilter.value === 'serving') return servingSessions.value
  return [...waitingSessions.value, ...servingSessions.value]
})

function handleAssign(row: SessionItem) {
  ElMessageBox.prompt('请选择要指派的客服', '指派客服', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    inputType: 'select',
    inputOptions: agents.value.filter(a => a.status === '在线').map(a => ({ value: a.id, label: `${a.name} (${a.employeeNo})` }))
  }).then(() => {
    ElMessage.success('指派成功')
  }).catch(() => {})
}

function handleEnd(row: SessionItem) {
  ElMessageBox.confirm(`确认结束与【${row.customerName}】的会话吗？`, '提示', { type: 'warning' })
    .then(() => ElMessage.success('会话已结束'))
    .catch(() => {})
}

// 快捷回复
interface ReplyCategory { id: string; name: string }
interface ReplyItem { id: string; categoryId: string; content: string; usageCount: number; sort: number }

const replyCategories = ref<ReplyCategory[]>([
  { id: 'c1', name: '通用问候' },
  { id: 'c2', name: '商品咨询' },
  { id: 'c3', name: '售后服务' },
  { id: 'c4', name: '活动咨询' },
])

const currentCategory = ref('c1')
const searchReply = ref('')

const replies = ref<ReplyItem[]>([
  { id: 'r1', categoryId: 'c1', content: '您好！很高兴为您服务，请问有什么可以帮您的？', usageCount: 1256, sort: 1 },
  { id: 'r2', categoryId: 'c1', content: '感谢您的咨询，祝您购物愉快！', usageCount: 856, sort: 2 },
  { id: 'r3', categoryId: 'c2', content: '这款商品详情页支持自定义尺寸，您可以在商品管理中进行设置。', usageCount: 458, sort: 1 },
  { id: 'r4', categoryId: 'c2', content: '我们提供7天无理由退换货服务，商品需保持完好状态。', usageCount: 325, sort: 2 },
  { id: 'r5', categoryId: 'c3', content: '您的退货申请已提交，我们将在3个工作日内处理完成。', usageCount: 256, sort: 1 },
  { id: 'r6', categoryId: 'c4', content: '目前我们正在进行中秋活动，满199减50，欢迎参与！', usageCount: 189, sort: 1 },
])

const getReplyCount = (categoryId: string) => replies.value.filter(r => r.categoryId === categoryId).length

const filteredReplies = computed(() => {
  let list = replies.value.filter(r => r.categoryId === currentCategory.value)
  if (searchReply.value) list = list.filter(r => r.content.includes(searchReply.value))
  return list.sort((a, b) => a.sort - b.sort)
})

function handleAddCategory() {
  ElMessageBox.prompt('请输入分类名称', '新增分类')
    .then(({ value }) => {
      if (value) {
        replyCategories.value.push({ id: 'c' + Date.now(), name: value })
        ElMessage.success('分类添加成功')
      }
    }).catch(() => {})
}

function handleAddReply() {
  ElMessageBox.prompt('请输入回复内容', '新增快捷回复', {
    inputPattern: /.+/,
    inputErrorMessage: '回复内容不能为空'
  }).then(({ value }) => {
    if (value) {
      const maxSort = replies.value.filter(r => r.categoryId === currentCategory.value).reduce((m, r) => Math.max(m, r.sort), 0)
      replies.value.push({
        id: 'r' + Date.now(),
        categoryId: currentCategory.value,
        content: value,
        usageCount: 0,
        sort: maxSort + 1
      })
      ElMessage.success('添加成功')
    }
  }).catch(() => {})
}

function handleEditReply(row: ReplyItem) {
  ElMessageBox.prompt('修改回复内容', '编辑回复', {
    inputValue: row.content
  }).then(({ value }) => {
    if (value) {
      row.content = value
      ElMessage.success('修改成功')
    }
  }).catch(() => {})
}

function handleDeleteReply(row: ReplyItem) {
  ElMessageBox.confirm('确认删除这条快捷回复吗？', '提示', { type: 'warning' })
    .then(() => {
      replies.value = replies.value.filter(r => r.id !== row.id)
      ElMessage.success('删除成功')
    }).catch(() => {})
}

// 表单
const formVisible = ref(false)
const settingsVisible = ref(false)
const isEdit = ref(false)
const formRef = ref<FormInstance>()
const detailVisible = ref(false)
const currentAgent = ref<AgentItem | null>(null)

const form = reactive({
  name: '',
  employeeNo: '',
  role: 'agent',
  status: '在线',
  department: '客服部',
  maxService: 10,
  onlineHours: 8,
  workStart: '09:00',
  workEnd: '18:00',
  weekendStart: '',
  weekendEnd: '',
  breakTime: '12:00-13:00'
})

const rules: FormRules = {
  name: [{ required: true, message: '请输入客服名称', trigger: 'blur' }],
  employeeNo: [{ required: true, message: '请输入工号', trigger: 'blur' }],
}

const settingsForm = reactive({
  accessType: 'wechat',
  assignRule: 'round_robin',
  maxAgents: 50,
  offlineMessage: true,
  notifyOnOffline: true,
  offlineReply: '您好，客服现在不在线，请留下您的联系方式，我们会尽快与您联系。',
  qualityCheck: true,
  sensitiveWord: true,
  timeout: 5
})

function getStatusType(status: string): 'success' | 'warning' | 'info' {
  const map: Record<string, 'success' | 'warning' | 'info'> = {
    '在线': 'success',
    '服务中': 'success',
    '忙碌': 'warning',
    '离线': 'info'
  }
  return map[status] || 'info'
}

function handleAdd() {
  isEdit.value = false
  Object.assign(form, {
    name: '', employeeNo: '', role: 'agent', status: '在线',
    department: '客服部', maxService: 10, onlineHours: 8,
    workStart: '09:00', workEnd: '18:00',
    weekendStart: '', weekendEnd: '', breakTime: '12:00-13:00'
  })
  formVisible.value = true
}

function handleSettings() {
  settingsVisible.value = true
}

function handleViewSession(row: AgentItem) {
  ElMessage.info(`查看【${row.name}】的会话记录`)
}

function handleView(row: AgentItem) {
  currentAgent.value = row
  detailVisible.value = true
}

function handleViewHistory(row: AgentItem | null) {
  if (row) {
    ElMessage.info(`查看【${row.name}】的历史会话`)
  }
}

function handleEdit(row: AgentItem) {
  isEdit.value = true
  Object.assign(form, {
    name: row.name, employeeNo: row.employeeNo, role: row.role,
    status: row.status, department: row.department, maxService: row.maxService,
    onlineHours: row.onlineHours, workStart: row.workStart, workEnd: row.workEnd
  })
  formVisible.value = true
}

function handleDelete(row: AgentItem) {
  ElMessageBox.confirm(`确认删除客服【${row.name}】吗？`, '提示', { type: 'warning' })
    .then(() => {
      agents.value = agents.value.filter(i => i.id !== row.id)
      ElMessage.success('删除成功')
    }).catch(() => {})
}

async function handleSubmit() {
  try {
    await formRef.value?.validate()
  } catch {
    ElMessage.warning('请完善表单信息')
    return
  }

  if (isEdit.value) {
    const index = agents.value.findIndex(a => a.employeeNo === form.employeeNo)
    if (index !== -1) {
      agents.value[index] = { 
        ...agents.value[index],
        name: form.name,
        role: form.role,
        status: form.status,
        department: form.department,
        maxService: form.maxService,
        onlineHours: form.onlineHours,
        workStart: form.workStart,
        workEnd: form.workEnd
      }
      ElMessage.success('编辑成功')
    }
  } else {
    agents.value.unshift({
      id: String(Date.now()),
      name: form.name,
      employeeNo: form.employeeNo,
      role: form.role,
      status: form.status,
      department: form.department,
      rating: 5,
      servedCount: 0,
      todayCount: 0,
      onlineHours: form.onlineHours,
      maxService: form.maxService,
      workStart: form.workStart,
      workEnd: form.workEnd,
      avatarColor: agentColors[Math.floor(Math.random() * agentColors.length)]
    })
    ElMessage.success('添加成功')
  }
  formVisible.value = false
}

function handleSaveSettings() {
  ElMessage.success('设置保存成功')
  settingsVisible.value = false
}
</script>

<style scoped lang="scss">
.page-container {
  padding: 20px;
  background: #f5f7fa;
  min-height: calc(100vh - 140px);
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
  
  .header-title {
    h2 {
      margin: 0 0 8px;
      color: #303133;
    }
    .desc {
      color: #909399;
      font-size: 14px;
      margin: 0;
    }
  }
  
  .header-actions {
    display: flex;
    gap: 10px;
  }
}

.stats-row {
  margin-bottom: 16px;
  
  .stat-card {
    .stat-content {
      text-align: center;
      
      .stat-value {
        font-size: 28px;
        font-weight: bold;
        color: #303133;
      }
      .stat-label {
        margin-top: 8px;
        color: #909399;
        font-size: 14px;
      }
    }
  }
}

.tab-card {
  :deep(.el-tabs__content) {
    padding: 0;
  }
}

.filter-bar {
  padding: 16px 20px;
  background: #fff;
  border-bottom: 1px solid #e4e7ed;
}

.agent-info {
  display: flex;
  align-items: center;
  gap: 8px;
}

.status-dot {
  display: inline-block;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  margin-right: 4px;
  
  &.在线 { background: #67c23a; }
  &.服务中, &.忙碌 { background: #e6a23c; }
  &.离线 { background: #909399; }
}

.pagination-container {
  margin-top: 16px;
  display: flex;
  justify-content: flex-end;
}

// 会话列表
.session-list {
  .session-tabs {
    margin-bottom: 16px;
  }
}

.customer-info {
  display: flex;
  align-items: center;
  gap: 8px;
  
  .sub-text {
    font-size: 12px;
    color: #909399;
  }
}

// 快捷回复
.quick-replies-container {
  display: flex;
  min-height: 400px;
  
  .reply-categories {
    width: 200px;
    border-right: 1px solid #e4e7ed;
    padding: 16px;
    
    .category-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 12px;
      
      h4 {
        margin: 0;
      }
    }
    
    .category-list {
      .category-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 10px 12px;
        margin-bottom: 4px;
        border-radius: 4px;
        cursor: pointer;
        transition: all 0.3s;
        
        &:hover {
          background: #f5f7fa;
        }
        
        &.active {
          background: #ecf5ff;
          color: #409eff;
        }
      }
    }
  }
  
  .reply-content {
    flex: 1;
    padding: 16px;
    
    .content-header {
      display: flex;
      justify-content: space-between;
      margin-bottom: 16px;
    }
  }
}

// 客服统计
.agent-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin: 16px 0;
  
  .stat-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 16px;
    background: #f5f7fa;
    border-radius: 8px;
    
    .stat-icon {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
    }
    
    .stat-info {
      .stat-value {
        font-size: 20px;
        font-weight: bold;
        color: #303133;
      }
      .stat-label {
        font-size: 12px;
        color: #909399;
      }
    }
  }
}
</style>
