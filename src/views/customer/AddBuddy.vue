<template>
  <BaseListPage
    :filters="filters"
    :columns="columns"
    :actions="actions"
    :tabs="tabs"
    :data="filteredData"
    show-index
    show-action
    :action-width="200"
    @tab-change="handleTabChange"
  >
    <template #addStatus="{ row }">
      <el-tag :type="statusType(row.addStatus)">{{ row.addStatus }}</el-tag>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
      <el-button type="warning" link size="small" @click="handleEdit(row)">编辑</el-button>
      <el-button type="danger" link size="small" @click="handleDelete(row)">删除</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="detailVisible" title="添加详情" width="640px">
    <el-descriptions :column="2" border>
      <el-descriptions-item label="会员手机号">{{ currentItem?.customerPhone }}</el-descriptions-item>
      <el-descriptions-item label="会员姓名">{{ currentItem?.customerName }}</el-descriptions-item>
      <el-descriptions-item label="导购姓名">{{ currentItem?.guideName }}</el-descriptions-item>
      <el-descriptions-item label="导购手机号">{{ currentItem?.guidePhone }}</el-descriptions-item>
      <el-descriptions-item label="添加状态">
        <el-tag :type="currentItem ? statusType(currentItem.addStatus) : undefined">{{ currentItem?.addStatus }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="添加时间">{{ currentItem?.addTime || '-' }}</el-descriptions-item>
    </el-descriptions>
    <template #footer>
      <el-button @click="detailVisible = false">关闭</el-button>
    </template>
  </el-dialog>

  <el-dialog v-model="formVisible" :title="isEdit ? '编辑添加任务' : '新建添加任务'" width="700px">
    <el-form :model="form" label-width="120px">
      <el-form-item label="* 会员手机号" required>
        <el-input v-model="form.customerPhone" placeholder="请输入会员手机号" maxlength="11" />
      </el-form-item>
      <el-form-item label="会员姓名">
        <el-input v-model="form.customerName" placeholder="请输入会员姓名" maxlength="20" />
      </el-form-item>
      <el-form-item label="* 分配导购" required>
        <el-button type="primary" @click="showGuideSelect = true">选择导购</el-button>
        <div v-if="selectedGuide" class="selected-info">
          <el-tag>{{ selectedGuide.name }} - {{ selectedGuide.phone }}</el-tag>
        </div>
        <div v-else class="empty-tip">请选择分配导购</div>
      </el-form-item>
      <el-form-item label="备注">
        <el-input v-model="form.remark" type="textarea" placeholder="请输入备注信息" :rows="3" maxlength="200" show-word-limit />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="formVisible = false">取消</el-button>
      <el-button type="primary" @click="handleSubmit">确定</el-button>
    </template>
  </el-dialog>

  <el-dialog v-model="showGuideSelect" title="选择导购" width="600px">
    <el-form :model="guideFilter" inline>
      <el-form-item label="导购姓名">
        <el-input v-model="guideFilter.name" placeholder="请输入导购姓名" style="width: 150px" />
      </el-form-item>
      <el-form-item label="所属门店">
        <el-select v-model="guideFilter.store" placeholder="请选择" style="width: 150px">
          <el-option label="瑞幸咖啡" value="瑞幸咖啡" />
          <el-option label="麦当劳" value="麦当劳" />
          <el-option label="罗森" value="罗森" />
          <el-option label="永和大王" value="永和大王" />
          <el-option label="海底捞火锅" value="海底捞火锅" />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="filterGuide">筛选</el-button>
        <el-button @click="resetGuideFilter">重置</el-button>
      </el-form-item>
    </el-form>
    <el-table :data="filteredGuideList" border size="small" style="margin-top: 15px">
      <el-table-column type="radio" width="55" />
      <el-table-column prop="name" label="导购姓名" width="100" />
      <el-table-column prop="phone" label="手机号" width="130" />
      <el-table-column prop="store" label="所属门店" min-width="150" />
      <el-table-column prop="customerCount" label="当前会员数" width="110" align="center" />
    </el-table>
    <template #footer>
      <el-button @click="showGuideSelect = false">取消</el-button>
      <el-button type="primary" @click="confirmGuideSelect">确定</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'

const filters = [
  { prop: 'customerPhone', label: '会员手机号', type: 'input' as const },
  { prop: 'guidePhone', label: '导购手机号', type: 'input' as const },
  { prop: 'guideName', label: '导购姓名', type: 'input' as const },
]

const columns = [
  { prop: 'customerPhone', label: '会员手机号', width: 140 },
  { prop: 'customerName', label: '会员姓名', width: 120 },
  { prop: 'guideName', label: '导购姓名', width: 120 },
  { prop: 'guidePhone', label: '导购手机号', width: 140 },
  { prop: 'addStatus', label: '添加状态', width: 110, align: 'center' as const, slot: 'addStatus' },
  { prop: 'addTime', label: '添加时间', width: 170 },
]

const tabs = [
  { name: 'all', label: '全部' },
  { name: 'pending', label: '待添加' },
  { name: 'added', label: '已添加' },
  { name: 'expired', label: '已过期' },
]

const actions = [
  { label: '新建添加任务', type: 'primary' as const, onClick: handleCreate },
  { label: '导入会员', type: 'success' as const, onClick: handleImport },
]

const activeTab = ref('all')

interface AddBuddyItem {
  customerPhone: string
  customerName: string
  guideName: string
  guidePhone: string
  addStatus: string
  addTime: string
}

const tableData = ref<AddBuddyItem[]>([
  { customerPhone: '13900139001', customerName: '林小红', guideName: '张伟', guidePhone: '13800138001', addStatus: '已添加', addTime: '2026-07-23 10:25:30' },
  { customerPhone: '13900139002', customerName: '陈志强', guideName: '李娜', guidePhone: '13800138002', addStatus: '待添加', addTime: '' },
  { customerPhone: '13900139003', customerName: '黄丽萍', guideName: '张伟', guidePhone: '13800138001', addStatus: '已添加', addTime: '2026-07-22 15:18:45' },
  { customerPhone: '13900139004', customerName: '王晓明', guideName: '王芳', guidePhone: '13800138003', addStatus: '已过期', addTime: '' },
  { customerPhone: '13900139005', customerName: '赵敏', guideName: '刘强', guidePhone: '13800138004', addStatus: '已添加', addTime: '2026-07-21 11:30:22' },
  { customerPhone: '13900139006', customerName: '周建华', guideName: '李娜', guidePhone: '13800138002', addStatus: '待添加', addTime: '' },
  { customerPhone: '13900139007', customerName: '吴美玲', guideName: '陈静', guidePhone: '13800138005', addStatus: '已添加', addTime: '2026-07-20 16:45:18' },
  { customerPhone: '13900139008', customerName: '郑文斌', guideName: '王芳', guidePhone: '13800138003', addStatus: '已过期', addTime: '' },
])

const filteredData = computed(() => {
  let list = tableData.value
  if (activeTab.value !== 'all') {
    const statusMap: Record<string, string> = {
      pending: '待添加',
      added: '已添加',
      expired: '已过期',
    }
    list = list.filter(item => item.addStatus === statusMap[activeTab.value])
  }
  return list
})

function statusType(status: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' {
  if (status === '已添加') return 'success'
  if (status === '待添加') return 'warning'
  return 'info'
}

function handleTabChange(val: string) {
  activeTab.value = val
}

const detailVisible = ref(false)
const currentItem = ref<AddBuddyItem>()

function handleView(row: AddBuddyItem) {
  currentItem.value = row
  detailVisible.value = true
}

function handleEdit(row: AddBuddyItem) {
  isEdit.value = true
  currentItem.value = row
  form.customerPhone = row.customerPhone
  form.customerName = row.customerName
  form.remark = ''
  selectedGuide.value = { name: row.guideName, phone: row.guidePhone }
  formVisible.value = true
}

function handleDelete(row: AddBuddyItem) {
  ElMessageBox.confirm(`确认删除会员【${row.customerName}】的添加记录吗?`, '提示', { type: 'warning' })
    .then(() => {
      tableData.value = tableData.value.filter(item => item.customerPhone !== row.customerPhone)
      ElMessage.success('删除成功')
    })
    .catch(() => {})
}

const formVisible = ref(false)
const isEdit = ref(false)
const showGuideSelect = ref(false)

const form = reactive({
  customerPhone: '',
  customerName: '',
  remark: '',
})

const selectedGuide = ref<any>(null)

const guideFilter = reactive({ name: '', store: '' })
const guideList = ref([
  { name: '张伟', phone: '13800138001', store: '瑞幸咖啡', customerCount: 156 },
  { name: '李娜', phone: '13800138002', store: '麦当劳', customerCount: 203 },
  { name: '王芳', phone: '13800138003', store: '罗森', customerCount: 89 },
  { name: '刘强', phone: '13800138004', store: '永和大王', customerCount: 278 },
  { name: '陈静', phone: '13800138005', store: '海底捞火锅', customerCount: 145 },
])

const filteredGuideList = computed(() => {
  let list = guideList.value
  if (guideFilter.name) list = list.filter(g => g.name.includes(guideFilter.name))
  if (guideFilter.store) list = list.filter(g => g.store === guideFilter.store)
  return list
})

function handleCreate() {
  isEdit.value = false
  form.customerPhone = ''
  form.customerName = ''
  form.remark = ''
  selectedGuide.value = null
  formVisible.value = true
}

function handleSubmit() {
  if (!form.customerPhone.trim()) {
    ElMessage.warning('请输入会员手机号')
    return
  }
  if (!selectedGuide.value) {
    ElMessage.warning('请选择分配导购')
    return
  }
  if (isEdit.value) {
    const index = tableData.value.findIndex(item => item.customerPhone === currentItem.value?.customerPhone)
    if (index !== -1) {
      tableData.value[index].customerPhone = form.customerPhone
      tableData.value[index].customerName = form.customerName
      tableData.value[index].guideName = selectedGuide.value.name
      tableData.value[index].guidePhone = selectedGuide.value.phone
    }
    ElMessage.success('编辑成功')
  } else {
    tableData.value.unshift({
      customerPhone: form.customerPhone,
      customerName: form.customerName || '未命名',
      guideName: selectedGuide.value.name,
      guidePhone: selectedGuide.value.phone,
      addStatus: '待添加',
      addTime: '',
    })
    ElMessage.success('创建成功')
  }
  formVisible.value = false
}

function filterGuide() {
  ElMessage.success('筛选成功')
}

function resetGuideFilter() {
  guideFilter.name = ''
  guideFilter.store = ''
}

function confirmGuideSelect() {
  showGuideSelect.value = false
}

function handleImport() {
  ElMessage.success('导入会员功能已触发')
}

function handleExport() {
  ElMessage.success('正在导出添加记录数据')
}
</script>

<style scoped>
.selected-info {
  margin-top: 10px;
}
.empty-tip {
  margin-top: 10px;
  color: #999;
}
</style>
