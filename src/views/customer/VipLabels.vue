<template>
  <BaseListPage
    :filters="filters"
    :columns="columns"
    :actions="actions"
    :data="tableData"
    show-index
    show-action
    :action-width="220"
  >
    <template #type="{ row }">
      <el-tag :type="typeTagType(row.type)" size="small">{{ row.type }}</el-tag>
    </template>
    <template #status="{ row }">
      <el-tag :type="row.status === 1 ? 'success' : 'danger'">{{ row.status === 1 ? '启用' : '禁用' }}</el-tag>
    </template>
    <template #action="{ row }">
      <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
      <el-button type="warning" link size="small" @click="handleEdit(row)">编辑</el-button>
      <el-button :type="row.status === 1 ? 'info' : 'success'" link size="small" @click="handleToggleStatus(row)">
        {{ row.status === 1 ? '禁用' : '启用' }}
      </el-button>
      <el-button type="danger" link size="small" @click="handleDelete(row)">删除</el-button>
    </template>
  </BaseListPage>

  <el-dialog v-model="detailVisible" title="标签详情" width="640px">
    <el-descriptions v-if="currentRow" :column="2" border>
      <el-descriptions-item label="标签名称">{{ currentRow.name }}</el-descriptions-item>
      <el-descriptions-item label="标签类型">
        <el-tag :type="typeTagType(currentRow.type)" size="small">{{ currentRow.type }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="标签编码">{{ currentRow.code }}</el-descriptions-item>
      <el-descriptions-item label="使用次数">{{ currentRow.useCount }}</el-descriptions-item>
      <el-descriptions-item label="会员数量">{{ currentRow.memberCount }}</el-descriptions-item>
      <el-descriptions-item label="状态">
        <el-tag :type="currentRow.status === 1 ? 'success' : 'danger'">{{ currentRow.status === 1 ? '启用' : '禁用' }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="创建人">{{ currentRow.creator }}</el-descriptions-item>
      <el-descriptions-item label="创建时间">{{ currentRow.createTime }}</el-descriptions-item>
      <el-descriptions-item label="标签说明" :span="2">{{ currentRow.remark }}</el-descriptions-item>
    </el-descriptions>
    <template #footer>
      <el-button @click="detailVisible = false">关闭</el-button>
    </template>
  </el-dialog>

  <el-dialog v-model="formVisible" :title="isEdit ? '编辑标签' : '新增标签'" width="560px">
    <el-form :model="form" label-width="120px" :rules="rules" ref="formRef">
      <el-form-item label="标签名称" prop="name">
        <el-input v-model="form.name" placeholder="请输入标签名称" maxlength="20" show-word-limit />
      </el-form-item>
      <el-form-item label="标签编码" prop="code">
        <el-input v-model="form.code" placeholder="请输入标签编码" />
      </el-form-item>
      <el-form-item label="标签类型" prop="type">
        <el-select v-model="form.type" placeholder="请选择标签类型" style="width: 100%">
          <el-option label="消费偏好" value="消费偏好" />
          <el-option label="会员等级" value="会员等级" />
          <el-option label="活跃度" value="活跃度" />
          <el-option label="地域分布" value="地域分布" />
          <el-option label="会员价值" value="会员价值" />
          <el-option label="消费能力" value="消费能力" />
          <el-option label="兴趣爱好" value="兴趣爱好" />
        </el-select>
      </el-form-item>
      <el-form-item label="标签颜色">
        <el-color-picker v-model="form.color" />
      </el-form-item>
      <el-form-item label="状态">
        <el-radio-group v-model="form.status">
          <el-radio :value="1">启用</el-radio>
          <el-radio :value="0">禁用</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="标签说明">
        <el-input v-model="form.remark" type="textarea" :rows="3" placeholder="请输入标签说明" maxlength="200" show-word-limit />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="formVisible = false">取消</el-button>
      <el-button type="primary" @click="handleSubmit">确定</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'

const filters = [
  { prop: 'name', label: '标签名称', type: 'input' as const },
  { prop: 'code', label: '标签编码', type: 'input' as const },
  { prop: 'type', label: '标签类型', type: 'select' as const, options: [{ label: '全部', value: '' }, { label: '消费偏好', value: '消费偏好' }, { label: '会员等级', value: '会员等级' }, { label: '活跃度', value: '活跃度' }, { label: '地域分布', value: '地域分布' }, { label: '会员价值', value: '会员价值' }, { label: '消费能力', value: '消费能力' }, { label: '兴趣爱好', value: '兴趣爱好' }] },
  { prop: 'status', label: '状态', type: 'select' as const, options: [{ label: '全部', value: '' }, { label: '启用', value: '1' }, { label: '禁用', value: '0' }] },
  { prop: 'creator', label: '创建人', type: 'input' as const },
]

const columns = [
  { prop: 'name', label: '标签名称', minWidth: 140 },
  { prop: 'code', label: '标签编码', width: 130 },
  { prop: 'type', label: '标签类型', width: 120, align: 'center' as const, slot: 'type' },
  { prop: 'useCount', label: '使用次数', width: 110, align: 'center' as const },
  { prop: 'memberCount', label: '会员数量', width: 110, align: 'center' as const },
  { prop: 'status', label: '状态', width: 90, align: 'center' as const, slot: 'status' },
  { prop: 'creator', label: '创建人', width: 100 },
  { prop: 'createTime', label: '创建时间', width: 170 },
]

const actions = [
  { label: '新增标签', type: 'primary' as const, onClick: handleCreate },
  { label: '批量启用', type: 'success' as const, onClick: () => ElMessage.success('批量启用成功') },
  { label: '批量禁用', type: 'warning' as const, onClick: () => ElMessage.warning('批量禁用成功') },
  { label: '导出', type: 'success' as const, onClick: () => ElMessage.success('正在导出标签数据') },
]

interface VipLabelsItem {
  id: number
  name: string
  code: string
  type: string
  color: string
  useCount: number
  memberCount: number
  status: number
  creator: string
  createTime: string
  remark: string
}

const tableData = ref<VipLabelsItem[]>([
  { id: 1, name: '高消费会员', code: 'HIGH_VALUE_01', type: '会员价值', color: '#409EFF', useCount: 1256, memberCount: 3580, status: 1, creator: '张伟', createTime: '2026-06-01 09:00:00', remark: '年度消费金额超过5万元的高价值会员' },
  { id: 2, name: '美妆爱好者', code: 'BEAUTY_01', type: '消费偏好', color: '#E6A23C', useCount: 892, memberCount: 2150, status: 1, creator: '李娜', createTime: '2026-06-10 10:30:00', remark: '近三个月购买美妆类商品3次以上的会员' },
  { id: 3, name: '高频活跃', code: 'ACTIVE_HIGH', type: '活跃度', color: '#F56C6C', useCount: 1568, memberCount: 4230, status: 1, creator: '王芳', createTime: '2026-05-15 14:00:00', remark: '近30天访问次数超过10次的活跃会员' },
  { id: 4, name: '钻石会员', code: 'LEVEL_DIAMOND', type: '会员等级', color: '#909399', useCount: 325, memberCount: 680, status: 1, creator: '张伟', createTime: '2026-06-15 11:20:00', remark: '钻石等级会员专属标签' },
  { id: 5, name: '深圳地区', code: 'AREA_SZ', type: '地域分布', color: '#67C23A', useCount: 2340, memberCount: 8560, status: 1, creator: '刘强', createTime: '2026-05-20 09:00:00', remark: '深圳市常住会员' },
  { id: 6, name: '母婴达人', code: 'MOM_BABY', type: '兴趣爱好', color: '#F56C6C', useCount: 456, memberCount: 1230, status: 0, creator: '陈静', createTime: '2026-06-20 15:30:00', remark: '近半年购买母婴类商品5次以上' },
  { id: 7, name: '中产消费', code: 'MID_CONSUME', type: '消费能力', color: '#E6A23C', useCount: 789, memberCount: 2450, status: 1, creator: '李娜', createTime: '2026-07-01 10:15:00', remark: '月均消费500-2000元的中产阶级会员' },
  { id: 8, name: '沉睡会员', code: 'SLEEP_01', type: '活跃度', color: '#909399', useCount: 2100, memberCount: 6780, status: 1, creator: '王芳', createTime: '2026-05-25 14:20:00', remark: '超过90天未消费的沉睡会员' },
])

const detailVisible = ref(false)
const currentRow = ref<VipLabelsItem>()

const formVisible = ref(false)
const isEdit = ref(false)
const formRef = ref<FormInstance>()

const form = reactive({
  name: '',
  code: '',
  type: '',
  color: '#409EFF',
  status: 1,
  remark: '',
})

const rules: FormRules = {
  name: [{ required: true, message: '请输入标签名称', trigger: 'blur' }],
  code: [{ required: true, message: '请输入标签编码', trigger: 'blur' }],
  type: [{ required: true, message: '请选择标签类型', trigger: 'change' }],
}

function typeTagType(type: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' {
  const types: Record<string, 'primary' | 'success' | 'info' | 'warning' | 'danger'> = {
    '消费偏好': 'success',
    '会员等级': 'warning',
    '活跃度': 'danger',
    '地域分布': 'info',
    '会员价值': 'primary',
    '消费能力': 'warning',
    '兴趣爱好': 'danger',
  }
  return types[type] || 'info'
}

function handleView(row: VipLabelsItem) {
  currentRow.value = row
  detailVisible.value = true
}

function handleCreate() {
  isEdit.value = false
  form.name = ''
  form.code = ''
  form.type = ''
  form.color = '#409EFF'
  form.status = 1
  form.remark = ''
  formVisible.value = true
}

function handleEdit(row: VipLabelsItem) {
  isEdit.value = true
  form.name = row.name
  form.code = row.code
  form.type = row.type
  form.color = row.color
  form.status = row.status
  form.remark = row.remark
  currentRow.value = row
  formVisible.value = true
}

function handleToggleStatus(row: VipLabelsItem) {
  const action = row.status === 1 ? '禁用' : '启用'
  ElMessageBox.confirm(`确认${action}标签【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      row.status = row.status === 1 ? 0 : 1
      ElMessage.success(`${action}成功`)
    })
    .catch(() => {})
}

function handleDelete(row: VipLabelsItem) {
  ElMessageBox.confirm(`确认删除标签【${row.name}】吗?删除后不可恢复`, '提示', { type: 'warning' })
    .then(() => {
      tableData.value = tableData.value.filter(item => item.id !== row.id)
      ElMessage.success('删除成功')
    })
    .catch(() => {})
}

function handleSubmit() {
  formRef.value?.validate((valid) => {
    if (valid) {
      if (isEdit.value && currentRow.value) {
        const index = tableData.value.findIndex(item => item.id === currentRow.value?.id)
        if (index !== -1) {
          tableData.value[index] = {
            ...tableData.value[index],
            name: form.name,
            code: form.code,
            type: form.type,
            color: form.color,
            status: form.status,
            remark: form.remark,
          }
        }
        ElMessage.success('编辑成功')
      } else {
        const newId = Math.max(...tableData.value.map(i => i.id)) + 1
        tableData.value.unshift({
          id: newId,
          name: form.name,
          code: form.code,
          type: form.type,
          color: form.color,
          useCount: 0,
          memberCount: 0,
          status: form.status,
          creator: '当前用户',
          createTime: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
          remark: form.remark,
        })
        ElMessage.success('创建成功')
      }
      formVisible.value = false
    }
  })
}
</script>
