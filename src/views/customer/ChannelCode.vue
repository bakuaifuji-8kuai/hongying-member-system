<template>
  <div class="page-container">
    <div v-if="!showCreatePage" class="list-page">
      <div class="filter-bar">
        <el-form :inline="true" class="filter-form">
          <el-form-item label="活码名称">
            <el-input v-model="filterCodeName" placeholder="请输入" clearable style="width: 160px" />
          </el-form-item>
          <el-form-item label="员工姓名">
            <el-input v-model="filterStaffName" placeholder="请输入" clearable style="width: 140px" />
          </el-form-item>
          <el-form-item label="员工手机号">
            <el-input v-model="filterStaffPhone" placeholder="请输入" clearable style="width: 140px" />
          </el-form-item>
          <el-form-item label="创建时间">
            <el-date-picker
              v-model="filterDateRange"
              type="daterange"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              value-format="YYYY-MM-DD"
              style="width: 260px"
            />
          </el-form-item>
          <el-form-item label="活码类型">
            <el-select v-model="filterCodeType" placeholder="全部" clearable style="width: 120px">
              <el-option label="全部" value="" />
              <el-option label="单人活码" value="单人活码" />
              <el-option label="多人活码" value="多人活码" />
              <el-option label="批量单人活码" value="批量单人活码" />
            </el-select>
          </el-form-item>
          <el-form-item label="员工类型">
            <el-select v-model="filterStaffType" placeholder="全部" clearable style="width: 120px">
              <el-option label="全部" value="" />
              <el-option label="自营员工" value="自营员工" />
              <el-option label="店铺员工" value="店铺员工" />
            </el-select>
          </el-form-item>
          <el-form-item label="状态">
            <el-select v-model="filterStatus" placeholder="全部" clearable style="width: 100px">
              <el-option label="全部" value="" />
              <el-option label="启用" value="1" />
              <el-option label="禁用" value="0" />
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleFilter">筛选</el-button>
            <el-button @click="handleReset">重置</el-button>
          </el-form-item>
        </el-form>
      </div>

      <div class="action-bar">
        <el-button type="primary" @click="handleCreate">新建活码</el-button>
        <el-button type="warning" disabled @click="handleBatchEdit">批量修改</el-button>
        <el-button type="success" disabled @click="handleBatchDownload">批量下载</el-button>
      </div>

      <div class="export-bar">
        <div class="export-right">
          <el-link type="primary" @click="handleViewExportHistory">查看导出历史</el-link>
          <el-button type="primary" style="margin-left: 16px" @click="handleExport">导出</el-button>
        </div>
      </div>

      <el-table :data="filteredTableData" border stripe @selection-change="handleSelectionChange">
        <el-table-column type="selection" width="55" />
        <el-table-column label="序号" type="index" width="60" align="center" />
        <el-table-column prop="codeName" label="活码名称" min-width="180" />
        <el-table-column prop="staffName" label="员工姓名" width="120" />
        <el-table-column prop="staffPhone" label="员工手机号" width="140" />
        <el-table-column prop="createTime" label="创建时间" width="170" />
        <el-table-column prop="codeType" label="活码类型" width="120" />
        <el-table-column prop="status" label="状态" width="90" align="center">
          <template #default="{ row }">
            <el-tag :type="(row as ChannelCodeItem).status === 1 ? 'success' : 'danger'">{{ (row as ChannelCodeItem).status === 1 ? '启用' : '禁用' }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="staffType" label="员工类型" width="110" />
        <el-table-column label="操作" width="260" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row as ChannelCodeItem)">查看</el-button>
            <el-button type="warning" link size="small" @click="handleEdit(row as ChannelCodeItem)">编辑</el-button>
            <el-button :type="(row as ChannelCodeItem).status === 1 ? 'danger' : 'success'" link size="small" @click="handleToggleStatus(row as ChannelCodeItem)">{{ (row as ChannelCodeItem).status === 1 ? '禁用' : '启用' }}</el-button>
            <el-button type="success" link size="small" @click="handleDownload(row as ChannelCodeItem)">下载活码</el-button>
            <el-button type="danger" link size="small" @click="handleDelete(row as ChannelCodeItem)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination-wrapper">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :total="total"
          :page-sizes="[10, 20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          background
        />
      </div>
    </div>

    <div v-else class="create-page">
      <el-page-header icon="ArrowLeft" :content="isEdit ? '编辑活码' : '新建活码'" class="page-header" @back="handleBack" />

      <div class="form-section">
        <div class="section-title">基础信息</div>
        <el-form :model="form" label-width="130px" label-position="right">
          <el-form-item label="活码名称" required>
            <el-input v-model="form.codeName" placeholder="请输入活码名称，限30个字" maxlength="30" show-word-limit style="width: 400px" />
          </el-form-item>
          <el-form-item label="活码类型" required>
            <el-radio-group v-model="form.codeType">
              <el-radio label="单人活码">单人活码</el-radio>
              <el-radio label="多人活码">多人活码</el-radio>
              <el-radio label="批量单人活码">批量单人活码</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="适用员工" required>
            <div class="staff-group">
              <div class="staff-row">
                <span class="staff-label">员工主业态：</span>
                <el-radio-group v-model="form.mainBusiness">
                  <el-radio label="购百">购百</el-radio>
                  <el-radio label="超市">超市</el-radio>
                </el-radio-group>
              </div>
              <div class="staff-row">
                <span class="staff-label">员工类型：</span>
                <el-radio-group v-model="form.staffType">
                  <el-radio label="自营员工">自营员工</el-radio>
                  <el-radio label="店铺员工">店铺员工</el-radio>
                </el-radio-group>
              </div>
              <div class="staff-row">
                <span class="staff-label">员工范围：</span>
                <el-radio-group v-model="form.staffScope">
                  <el-radio label="全部">全部</el-radio>
                  <el-radio label="指定">指定</el-radio>
                </el-radio-group>
                <el-button v-if="form.staffScope === '指定'" type="primary" link style="margin-left: 16px" @click="showStaffSelectDialog = true">选择员工</el-button>
              </div>
              <div v-if="form.staffScope === '指定' && selectedStaff.length" class="selected-tags">
                <el-tag v-for="staff in selectedStaff" :key="staff.phone" closable @close="removeStaff(staff)" style="margin-right: 8px; margin-bottom: 4px">
                  {{ staff.name }} - {{ staff.phone }}
                </el-tag>
              </div>
            </div>
          </el-form-item>
          <el-form-item label="依次分配">
            <el-switch v-model="form.inOrderAssign" />
            <span class="form-tip">开启后，会员扫码依次分配给员工</span>
          </el-form-item>
          <el-form-item label="备用员工">
            <el-button type="primary" link @click="showBackupStaffDialog = true">选择员工</el-button>
            <div v-if="backupStaff.length" class="selected-tags" style="margin-top: 8px">
              <el-tag v-for="staff in backupStaff" :key="staff.phone" closable @close="removeBackupStaff(staff)" style="margin-right: 8px; margin-bottom: 4px">
                {{ staff.name }} - {{ staff.phone }}
              </el-tag>
            </div>
            <span v-if="!backupStaff.length" class="form-tip">主员工不可用时分派给备用员工</span>
          </el-form-item>
          <el-form-item label="自动添加">
            <el-switch v-model="form.autoAdd" />
            <span class="form-tip">开启后，自动通过会员好友申请</span>
          </el-form-item>
          <el-form-item label="会员标签">
            <el-button type="primary" link @click="showTagSelectDialog = true">选择标签</el-button>
            <div v-if="selectedTags.length" class="selected-tags" style="margin-top: 8px">
              <el-tag v-for="tag in selectedTags" :key="tag.id" closable @close="removeTag(tag)" style="margin-right: 8px; margin-bottom: 4px">
                {{ tag.name }}
              </el-tag>
            </div>
            <span v-if="!selectedTags.length" class="form-tip">添加后自动为扫码会员打上标签</span>
          </el-form-item>
          <el-form-item label="会员备注">
            <el-input v-model="form.customerRemark" placeholder="请输入会员备注信息" style="width: 400px" />
          </el-form-item>
        </el-form>
      </div>

      <div class="form-section">
        <div class="section-title">欢迎语配置</div>
        <el-form label-width="130px" label-position="right">
          <el-form-item label="欢迎语类型">
            <el-radio-group v-model="welcomeType">
              <el-radio label="channel">渠道欢迎语</el-radio>
              <el-radio label="default">默认欢迎语</el-radio>
              <el-radio label="none">不设置欢迎语</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-form>
        <div v-if="welcomeType === 'channel'" class="welcome-editor">
          <div class="phone-preview">
            <div class="phone-header">
              <span class="time">09:41</span>
              <div class="status-icons">
                <el-icon><Connection /></el-icon>
                <span style="font-size: 12px">🔋</span>
              </div>
            </div>
            <div class="phone-content">
              <div class="chat-header">消息</div>
              <div class="chat-title">客服系统</div>
              <div class="message-area">
                <div v-for="(item, index) in welcomeMessages" :key="index" class="message-item">
                  <div v-if="item.type === 'text'" class="message-bubble">{{ item.content }}</div>
                  <div v-else-if="item.type === 'image'" class="message-image">
                    <el-image :src="item.content" fit="cover" style="width: 120px; height: 120px" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="editor-area">
            <div class="editor-tip">请至少填写一条内容</div>
            <div class="message-list">
              <div v-for="(item, index) in welcomeMessages" :key="index" class="message-edit-item">
                <div class="item-header">
                  <span>内容 {{ index + 1 }}</span>
                  <el-button type="danger" link size="small" @click="removeWelcomeMessage(index)">删除</el-button>
                </div>
                <el-input v-if="item.type === 'text'" v-model="item.content" type="textarea" :rows="3" placeholder="请输入欢迎语文本" />
                <div v-else-if="item.type === 'image'" class="image-uploader">
                  <el-upload
                    class="avatar-uploader"
                    :show-file-list="false"
                    :on-success="(res: any) => handleImageSuccess(res, index)"
                  >
                    <img v-if="item.content" :src="item.content" class="avatar" />
                    <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
                  </el-upload>
                </div>
              </div>
            </div>
            <div class="add-buttons">
              <el-button size="small" @click="addWelcomeMessage('text')">+ 内容</el-button>
              <el-button size="small" @click="addWelcomeMessage('image')">+ 图片</el-button>
              <el-button size="small">+ 链接</el-button>
              <el-button size="small">+ 文件</el-button>
              <el-button size="small">+ 视频</el-button>
              <el-button size="small">+ 小程序</el-button>
            </div>
            <div class="insert-buttons">
              <el-button type="primary" link size="small" @click="insertNickname">插入会员昵称</el-button>
              <el-button type="primary" link size="small" @click="insertMaterial">插入素材库文本</el-button>
            </div>
          </div>
        </div>
      </div>

      <div class="form-footer">
        <el-button @click="handleBack">取消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
      </div>
    </div>

    <el-dialog v-model="detailVisible" title="活码详情" width="640px">
      <el-descriptions :column="2" border>
        <el-descriptions-item label="活码名称">{{ currentRow?.codeName }}</el-descriptions-item>
        <el-descriptions-item label="活码类型">{{ currentRow?.codeType }}</el-descriptions-item>
        <el-descriptions-item label="员工姓名">{{ currentRow?.staffName }}</el-descriptions-item>
        <el-descriptions-item label="员工手机号">{{ currentRow?.staffPhone }}</el-descriptions-item>
        <el-descriptions-item label="创建时间">{{ currentRow?.createTime }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="currentRow?.status === 1 ? 'success' : 'danger'">{{ currentRow?.status === 1 ? '启用' : '禁用' }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="员工类型">{{ currentRow?.staffType }}</el-descriptions-item>
        <el-descriptions-item label="添加会员数">{{ currentRow?.customerCount }}</el-descriptions-item>
      </el-descriptions>
      <template #footer>
        <el-button @click="detailVisible = false">关闭</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="showStaffSelectDialog" title="选择员工" width="700px">
      <el-form :model="staffFilter" inline>
        <el-form-item label="员工姓名">
          <el-input v-model="staffFilter.name" placeholder="请输入员工姓名" style="width: 150px" />
        </el-form-item>
        <el-form-item label="员工手机号">
          <el-input v-model="staffFilter.phone" placeholder="请输入手机号" style="width: 150px" />
        </el-form-item>
        <el-form-item label="员工类型">
          <el-select v-model="staffFilter.type" placeholder="请选择" style="width: 120px">
            <el-option label="全部" value="" />
            <el-option label="自营员工" value="自营员工" />
            <el-option label="店铺员工" value="店铺员工" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="filterStaffList">筛选</el-button>
          <el-button @click="resetStaffFilter">重置</el-button>
        </el-form-item>
      </el-form>
      <el-table :data="filteredStaffList" border size="small" style="margin-top: 15px" ref="staffTableRef" @selection-change="handleStaffSelectionChange">
        <el-table-column type="selection" width="55" />
        <el-table-column prop="name" label="员工姓名" width="100" />
        <el-table-column prop="phone" label="手机号" width="130" />
        <el-table-column prop="type" label="员工类型" width="100" />
        <el-table-column prop="store" label="所属门店" min-width="150" />
      </el-table>
      <template #footer>
        <el-button @click="showStaffSelectDialog = false">取消</el-button>
        <el-button type="primary" @click="confirmStaffSelect">确定</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="showBackupStaffDialog" title="选择备用员工" width="700px">
      <el-form :model="backupStaffFilter" inline>
        <el-form-item label="员工姓名">
          <el-input v-model="backupStaffFilter.name" placeholder="请输入员工姓名" style="width: 150px" />
        </el-form-item>
        <el-form-item label="员工类型">
          <el-select v-model="backupStaffFilter.type" placeholder="请选择" style="width: 120px">
            <el-option label="全部" value="" />
            <el-option label="自营员工" value="自营员工" />
            <el-option label="店铺员工" value="店铺员工" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="filterBackupStaffList">筛选</el-button>
          <el-button @click="resetBackupStaffFilter">重置</el-button>
        </el-form-item>
      </el-form>
      <el-table :data="filteredBackupStaffList" border size="small" style="margin-top: 15px" @selection-change="handleBackupStaffSelectionChange">
        <el-table-column type="selection" width="55" />
        <el-table-column prop="name" label="员工姓名" width="100" />
        <el-table-column prop="phone" label="手机号" width="130" />
        <el-table-column prop="type" label="员工类型" width="100" />
        <el-table-column prop="store" label="所属门店" min-width="150" />
      </el-table>
      <template #footer>
        <el-button @click="showBackupStaffDialog = false">取消</el-button>
        <el-button type="primary" @click="confirmBackupStaffSelect">确定</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="showTagSelectDialog" title="选择会员标签" width="500px">
      <div class="tag-list">
        <el-tag
          v-for="tag in allTags"
          :key="tag.id"
          :type="isTagSelected(tag) ? 'primary' : 'info'"
          :effect="isTagSelected(tag) ? 'dark' : 'plain'"
          class="tag-item"
          @click="toggleTag(tag)"
          style="cursor: pointer; margin-right: 8px; margin-bottom: 8px"
        >
          {{ tag.name }}
        </el-tag>
      </div>
      <template #footer>
        <el-button @click="showTagSelectDialog = false">取消</el-button>
        <el-button type="primary" @click="confirmTagSelect">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Connection, Plus } from '@element-plus/icons-vue'

const showCreatePage = ref(false)
const isEdit = ref(false)

const filterCodeName = ref('')
const filterStaffName = ref('')
const filterStaffPhone = ref('')
const filterDateRange = ref<any[]>([])
const filterCodeType = ref('')
const filterStaffType = ref('')
const filterStatus = ref('')

const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(15)

interface ChannelCodeItem {
  id: number
  codeName: string
  codeType: string
  staffName: string
  staffPhone: string
  staffType: string
  customerCount: number
  status: number
  createTime: string
}

const tableData = ref<ChannelCodeItem[]>([
  { id: 1, codeName: '瑞幸咖啡咨询活码', codeType: '单人活码', staffName: '张伟', staffPhone: '13800138001', staffType: '自营员工', customerCount: 156, status: 1, createTime: '2026-06-15 10:20:30' },
  { id: 2, codeName: '麦当劳导购活码', codeType: '多人活码', staffName: '李娜', staffPhone: '13800138002', staffType: '店铺员工', customerCount: 234, status: 1, createTime: '2026-06-18 11:30:45' },
  { id: 3, codeName: '罗森客服活码', codeType: '单人活码', staffName: '王芳', staffPhone: '13800138003', staffType: '自营员工', customerCount: 89, status: 1, createTime: '2026-06-22 09:15:20' },
  { id: 4, codeName: '永和大王活动活码', codeType: '多人活码', staffName: '刘强', staffPhone: '13800138004', staffType: '店铺员工', customerCount: 312, status: 1, createTime: '2026-07-01 14:25:18' },
  { id: 5, codeName: '海底捞火锅会员活码', codeType: '单人活码', staffName: '陈静', staffPhone: '13800138005', staffType: '自营员工', customerCount: 178, status: 0, createTime: '2026-07-05 16:40:55' },
  { id: 6, codeName: '促销活动活码', codeType: '批量单人活码', staffName: '赵磊', staffPhone: '13800138006', staffType: '店铺员工', customerCount: 425, status: 1, createTime: '2026-07-10 13:55:12' },
  { id: 7, codeName: '新品推广活码', codeType: '单人活码', staffName: '孙丽', staffPhone: '13800138007', staffType: '自营员工', customerCount: 67, status: 1, createTime: '2026-07-15 15:20:33' },
  { id: 8, codeName: '售后服务活码', codeType: '多人活码', staffName: '周强', staffPhone: '13800138008', staffType: '店铺员工', customerCount: 145, status: 1, createTime: '2026-07-18 09:45:08' },
])

const selectedRows = ref<ChannelCodeItem[]>([])

const filteredTableData = computed(() => {
  let list = tableData.value
  if (filterCodeName.value) list = list.filter(item => item.codeName.includes(filterCodeName.value))
  if (filterStaffName.value) list = list.filter(item => item.staffName.includes(filterStaffName.value))
  if (filterStaffPhone.value) list = list.filter(item => item.staffPhone.includes(filterStaffPhone.value))
  if (filterCodeType.value) list = list.filter(item => item.codeType === filterCodeType.value)
  if (filterStaffType.value) list = list.filter(item => item.staffType === filterStaffType.value)
  if (filterStatus.value) list = list.filter(item => String(item.status) === filterStatus.value)
  if (filterDateRange.value && filterDateRange.value.length === 2) {
    const [start, end] = filterDateRange.value
    list = list.filter(item => {
      const t = item.createTime.slice(0, 10)
      return t >= start && t <= end
    })
  }
  return list
})

const detailVisible = ref(false)
const currentRow = ref<ChannelCodeItem>()

const form = reactive({
  codeName: '',
  codeType: '单人活码',
  mainBusiness: '购百',
  staffType: '自营员工',
  staffScope: '全部',
  inOrderAssign: false,
  autoAdd: false,
  customerRemark: '',
})

const selectedStaff = ref<any[]>([])
const backupStaff = ref<any[]>([])
const selectedTags = ref<{ id: number; name: string }[]>([])
const welcomeType = ref('channel')
const welcomeMessages = ref<{ type: string; content: string }[]>([
  { type: 'text', content: '' },
])

const showStaffSelectDialog = ref(false)
const showBackupStaffDialog = ref(false)
const showTagSelectDialog = ref(false)

const staffTableRef = ref<any>(null)

const staffFilter = reactive({ name: '', phone: '', type: '' })
const backupStaffFilter = reactive({ name: '', type: '' })
const tempStaffSelection = ref<any[]>([])
const tempBackupStaffSelection = ref<any[]>([])

const staffList = ref([
  { name: '张伟', phone: '13800138001', type: '自营员工', store: '洋湖水街-瑞幸咖啡' },
  { name: '李娜', phone: '13800138002', type: '店铺员工', store: '洋湖水街-麦当劳' },
  { name: '王芳', phone: '13800138003', type: '自营员工', store: '洋湖水街-罗森' },
  { name: '刘强', phone: '13800138004', type: '店铺员工', store: '洋湖水街(永和大王)' },
  { name: '陈静', phone: '13800138005', type: '自营员工', store: '洋湖水街(海底捞火锅)' },
  { name: '赵磊', phone: '13800138006', type: '店铺员工', store: '洋湖水街-喜茶' },
  { name: '孙丽', phone: '13800138007', type: '自营员工', store: '洋湖水街-小龙坎老火锅' },
  { name: '周强', phone: '13800138008', type: '店铺员工', store: '洋湖水街-奈雪的茶' },
])

const filteredStaffList = computed(() => {
  let list = staffList.value
  if (staffFilter.name) list = list.filter(s => s.name.includes(staffFilter.name))
  if (staffFilter.phone) list = list.filter(s => s.phone.includes(staffFilter.phone))
  if (staffFilter.type) list = list.filter(s => s.type === staffFilter.type)
  return list
})

const filteredBackupStaffList = computed(() => {
  let list = staffList.value
  if (backupStaffFilter.name) list = list.filter(s => s.name.includes(backupStaffFilter.name))
  if (backupStaffFilter.type) list = list.filter(s => s.type === backupStaffFilter.type)
  return list
})

const allTags = ref([
  { id: 1, name: '新会员' },
  { id: 2, name: 'VIP会员' },
  { id: 3, name: '高价值会员' },
  { id: 4, name: '潜在会员' },
  { id: 5, name: '沉睡会员' },
  { id: 6, name: '活动会员' },
  { id: 7, name: '会员会员' },
  { id: 8, name: '复购会员' },
])

function handleFilter() {
  ElMessage.success('筛选成功')
}

function handleReset() {
  filterCodeName.value = ''
  filterStaffName.value = ''
  filterStaffPhone.value = ''
  filterDateRange.value = []
  filterCodeType.value = ''
  filterStaffType.value = ''
  filterStatus.value = ''
}

function handleSelectionChange(rows: ChannelCodeItem[]) {
  selectedRows.value = rows
}

function handleCreate() {
  isEdit.value = false
  resetForm()
  showCreatePage.value = true
}

function handleBatchEdit() {
  if (selectedRows.value.length === 0) {
    ElMessage.warning('请先选择要修改的活码')
    return
  }
  ElMessage.success(`正在批量修改 ${selectedRows.value.length} 条活码数据`)
}

function handleBatchDownload() {
  if (selectedRows.value.length === 0) {
    ElMessage.warning('请先选择要下载的活码')
    return
  }
  ElMessage.success(`正在批量下载 ${selectedRows.value.length} 个活码`)
}

function handleViewExportHistory() {
  ElMessage.success('查看导出历史功能已触发')
}

function handleExport() {
  ElMessage.success('正在导出渠道活码数据')
}

function handleView(row: ChannelCodeItem) {
  currentRow.value = row
  detailVisible.value = true
}

function handleEdit(row: ChannelCodeItem) {
  isEdit.value = true
  currentRow.value = row
  resetForm()
  form.codeName = row.codeName
  form.codeType = row.codeType
  form.staffType = row.staffType
  selectedStaff.value = [{ name: row.staffName, phone: row.staffPhone, type: row.staffType, store: '' }]
  showCreatePage.value = true
}

function handleDownload(row: ChannelCodeItem) {
  ElMessage.success(`正在下载活码：${row.codeName}`)
}

function handleToggleStatus(row: ChannelCodeItem) {
  const action = row.status === 1 ? '禁用' : '启用'
  ElMessageBox.confirm(`确认${action}活码【${row.codeName}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      row.status = row.status === 1 ? 0 : 1
      ElMessage.success(`${action}成功`)
    })
    .catch(() => {})
}

function handleDelete(row: ChannelCodeItem) {
  ElMessageBox.confirm(`确认删除活码【${row.codeName}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      tableData.value = tableData.value.filter(item => item.id !== row.id)
      ElMessage.success('删除成功')
    })
    .catch(() => {})
}

function handleBack() {
  showCreatePage.value = false
}

function resetForm() {
  form.codeName = ''
  form.codeType = '单人活码'
  form.mainBusiness = '购百'
  form.staffType = '自营员工'
  form.staffScope = '全部'
  form.inOrderAssign = false
  form.autoAdd = false
  form.customerRemark = ''
  selectedStaff.value = []
  backupStaff.value = []
  selectedTags.value = []
  welcomeType.value = 'channel'
  welcomeMessages.value = [{ type: 'text', content: '' }]
}

function handleSave() {
  if (!form.codeName.trim()) {
    ElMessage.warning('请输入活码名称')
    return
  }
  if (!form.codeType) {
    ElMessage.warning('请选择活码类型')
    return
  }
  if (form.staffScope === '指定' && selectedStaff.value.length === 0) {
    ElMessage.warning('请选择适用员工')
    return
  }
  if (isEdit.value && currentRow.value) {
    const index = tableData.value.findIndex(item => item.id === currentRow.value?.id)
    if (index !== -1) {
      tableData.value[index].codeName = form.codeName
      tableData.value[index].codeType = form.codeType
      tableData.value[index].staffType = form.staffType
      if (selectedStaff.value.length > 0) {
        tableData.value[index].staffName = selectedStaff.value[0].name
        tableData.value[index].staffPhone = selectedStaff.value[0].phone
      }
    }
    ElMessage.success('编辑成功')
  } else {
    tableData.value.unshift({
      id: Date.now(),
      codeName: form.codeName,
      codeType: form.codeType,
      staffName: selectedStaff.value.length > 0 ? selectedStaff.value[0].name : '系统分配',
      staffPhone: selectedStaff.value.length > 0 ? selectedStaff.value[0].phone : '-',
      staffType: form.staffType,
      customerCount: 0,
      status: 1,
      createTime: new Date().toLocaleString('zh-CN'),
    })
    ElMessage.success('创建成功')
  }
  showCreatePage.value = false
}

function removeStaff(staff: any) {
  const index = selectedStaff.value.findIndex(item => item.phone === staff.phone)
  if (index !== -1) selectedStaff.value.splice(index, 1)
}

function removeBackupStaff(staff: any) {
  const index = backupStaff.value.findIndex(item => item.phone === staff.phone)
  if (index !== -1) backupStaff.value.splice(index, 1)
}

function filterStaffList() { ElMessage.success('筛选成功') }
function resetStaffFilter() { staffFilter.name = ''; staffFilter.phone = ''; staffFilter.type = '' }
function handleStaffSelectionChange(rows: any[]) { tempStaffSelection.value = rows }
function confirmStaffSelect() {
  selectedStaff.value = [...tempStaffSelection.value]
  showStaffSelectDialog.value = false
}

function filterBackupStaffList() { ElMessage.success('筛选成功') }
function resetBackupStaffFilter() { backupStaffFilter.name = ''; backupStaffFilter.type = '' }
function handleBackupStaffSelectionChange(rows: any[]) { tempBackupStaffSelection.value = rows }
function confirmBackupStaffSelect() {
  backupStaff.value = [...tempBackupStaffSelection.value]
  showBackupStaffDialog.value = false
}

function isTagSelected(tag: { id: number; name: string }) {
  return selectedTags.value.some(t => t.id === tag.id)
}

function toggleTag(tag: { id: number; name: string }) {
  const index = selectedTags.value.findIndex(t => t.id === tag.id)
  if (index !== -1) {
    selectedTags.value.splice(index, 1)
  } else {
    selectedTags.value.push(tag)
  }
}

function removeTag(tag: { id: number; name: string }) {
  const index = selectedTags.value.findIndex(t => t.id === tag.id)
  if (index !== -1) selectedTags.value.splice(index, 1)
}

function confirmTagSelect() {
  showTagSelectDialog.value = false
}

function addWelcomeMessage(type: string) {
  welcomeMessages.value.push({ type, content: '' })
}

function removeWelcomeMessage(index: number) {
  if (welcomeMessages.value.length <= 1) {
    ElMessage.warning('至少保留一条内容')
    return
  }
  welcomeMessages.value.splice(index, 1)
}

function handleImageSuccess(res: any, index: number) {
  welcomeMessages.value[index].content = URL.createObjectURL(new Blob())
}

function insertNickname() {
  const lastIndex = welcomeMessages.value.length - 1
  if (welcomeMessages.value[lastIndex]?.type === 'text') {
    welcomeMessages.value[lastIndex].content += '{{会员昵称}}'
  }
  ElMessage.success('已插入会员昵称')
}

function insertMaterial() {
  ElMessage.success('打开素材库选择文本')
}
</script>

<style scoped lang="scss">
.page-container {
  padding: 20px;
}

.filter-bar {
  background: #fff;
  padding: 16px 16px 0;
  margin-bottom: 16px;
  border-radius: 4px;
}

.action-bar {
  margin-bottom: 16px;
}

.export-bar {
  margin-bottom: 16px;
  display: flex;
  justify-content: flex-end;
}

.export-right {
  display: flex;
  align-items: center;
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

.staff-group {
  .staff-row {
    margin-bottom: 12px;
    display: flex;
    align-items: center;

    .staff-label {
      width: 100px;
      color: #606266;
    }
  }
}

.selected-tags {
  margin-top: 4px;
}

.form-tip {
  margin-left: 12px;
  color: #909399;
  font-size: 12px;
}

.welcome-editor {
  display: flex;
  gap: 24px;
}

.phone-preview {
  width: 320px;
  min-width: 320px;
  background: #f5f7fa;
  border: 1px solid #e4e7ed;
  border-radius: 8px;
  overflow: hidden;

  .phone-header {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: #fff;
    padding: 8px 12px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 12px;

    .status-icons {
      display: flex;
      gap: 4px;
    }
  }

  .phone-content {
    background: #ededed;
    min-height: 400px;

    .chat-header {
      background: #ededed;
      padding: 8px;
      text-align: center;
      color: #000;
      font-size: 14px;
    }

    .chat-title {
      background: #fff;
      padding: 10px;
      text-align: center;
      font-size: 12px;
      color: #333;
      border-bottom: 1px solid #ebeef5;
    }

    .message-area {
      padding: 12px;
      min-height: 300px;
    }

    .message-item {
      margin-bottom: 12px;
    }

    .message-bubble {
      background: #fff;
      padding: 10px 12px;
      border-radius: 8px;
      max-width: 220px;
      font-size: 13px;
      line-height: 1.5;
      word-break: break-all;
    }

    .message-image {
      max-width: 150px;
    }
  }
}

.editor-area {
  flex: 1;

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
    padding: 12px;
    border-radius: 4px;
    margin-bottom: 12px;

    .item-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 8px;
      font-size: 13px;
      color: #606266;
    }
  }

  .add-buttons {
    margin-bottom: 12px;
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
  }

  .insert-buttons {
    display: flex;
    gap: 16px;
  }
}

.avatar-uploader {
  :deep(.el-upload) {
    border: 1px dashed #d9d9d9;
    border-radius: 6px;
    cursor: pointer;
    position: relative;
    overflow: hidden;
    transition: border-color 0.3s;

    &:hover {
      border-color: #409eff;
    }
  }
}

.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 120px;
  height: 120px;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
}

.avatar {
  width: 120px;
  height: 120px;
  display: block;
  object-fit: cover;
}

.tag-list {
  padding: 12px;
  min-height: 200px;
}

.tag-item {
  padding: 8px 12px;
  font-size: 14px;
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
}
</style>
