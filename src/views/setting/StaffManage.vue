<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" :model="filterForm">
        <el-form-item label="员工姓名">
          <el-input v-model="filterForm.name" placeholder="请输入员工姓名" clearable style="width: 180px" />
        </el-form-item>
        <el-form-item label="工号">
          <el-input v-model="filterForm.jobNo" placeholder="请输入工号" clearable style="width: 160px" />
        </el-form-item>
        <el-form-item label="手机号">
          <el-input v-model="filterForm.phone" placeholder="请输入手机号" clearable style="width: 160px" />
        </el-form-item>
        <el-form-item label="部门">
          <el-select v-model="filterForm.dept" placeholder="请选择部门" clearable style="width: 160px">
            <el-option v-for="d in deptOptions" :key="d" :label="d" :value="d" />
          </el-select>
        </el-form-item>
        <el-form-item label="岗位">
          <el-select v-model="filterForm.position" placeholder="请选择岗位" clearable style="width: 160px">
            <el-option v-for="p in positionOptions" :key="p" :label="p" :value="p" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="filterForm.status" placeholder="请选择状态" clearable style="width: 140px">
            <el-option label="启用" value="启用" />
            <el-option label="停用" value="停用" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">
            <el-icon><Search /></el-icon>筛选
          </el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <div class="table-container">
      <div class="action-bar">
        <el-button type="primary" @click="handleAdd">
          <el-icon><Plus /></el-icon>新增员工
        </el-button>
        <el-button @click="handleExport">
          <el-icon><Download /></el-icon>导出
        </el-button>
      </div>
      <el-table :data="filteredData" border stripe style="width: 100%">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column label="员工信息" min-width="180">
          <template #default="{ row }">
            <div class="staff-info-cell">
              <el-avatar :size="40" :src="row.avatar">{{ row.name.slice(0, 1) }}</el-avatar>
              <div class="staff-text">
                <div class="staff-name">{{ row.name }}</div>
                <div class="staff-sub">工号：{{ row.jobNo }}</div>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="phone" label="手机号" width="130" align="center" />
        <el-table-column prop="store" label="所属门店" min-width="140" />
        <el-table-column prop="dept" label="部门" width="130" />
        <el-table-column prop="position" label="岗位" width="120" />
        <el-table-column prop="role" label="角色" width="130">
          <template #default="{ row }">
            <el-tag v-if="row.role" size="small" type="primary" effect="light">{{ row.role }}</el-tag>
            <span v-else>-</span>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="170" />
        <el-table-column prop="status" label="状态" width="90" align="center">
          <template #default="{ row }">
            <el-tag :type="row.status === '启用' ? 'success' : 'danger'" size="small">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="300" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row as StaffItem)">查看</el-button>
            <el-button type="warning" link size="small" @click="handleEdit(row as StaffItem)">编辑</el-button>
            <el-button type="info" link size="small" @click="handleResetPwd(row as StaffItem)">重置密码</el-button>
            <el-button :type="row.status === '启用' ? 'danger' : 'success'" link size="small" @click="handleToggleStatus(row as StaffItem)">
              {{ row.status === '启用' ? '停用' : '启用' }}
            </el-button>
            <el-button type="danger" link size="small" @click="handleDelete(row as StaffItem)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <el-dialog v-model="formVisible" :title="isEdit ? '编辑员工' : '新增员工'" width="640px">
      <el-form ref="formRef" :model="formData" :rules="formRules" label-width="100px">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="员工姓名" prop="name">
              <el-input v-model="formData.name" placeholder="请输入员工姓名" maxlength="20" show-word-limit />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="工号" prop="jobNo">
              <el-input v-model="formData.jobNo" placeholder="请输入工号" maxlength="20" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="手机号" prop="phone">
              <el-input v-model="formData.phone" placeholder="请输入11位手机号" maxlength="11" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="性别">
              <el-radio-group v-model="formData.gender">
                <el-radio value="男">男</el-radio>
                <el-radio value="女">女</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="所属门店" prop="store">
              <el-select v-model="formData.store" placeholder="请选择门店" style="width: 100%" filterable>
                <el-option v-for="s in storeOptions" :key="s" :label="s" :value="s" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="部门" prop="dept">
              <el-select v-model="formData.dept" placeholder="请选择部门" style="width: 100%">
                <el-option v-for="d in deptOptions" :key="d" :label="d" :value="d" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="岗位" prop="position">
              <el-select v-model="formData.position" placeholder="请选择岗位" style="width: 100%">
                <el-option v-for="p in positionOptions" :key="p" :label="p" :value="p" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="角色">
              <el-select v-model="formData.role" placeholder="请选择角色" style="width: 100%" clearable>
                <el-option v-for="r in roleOptions" :key="r" :label="r" :value="r" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="入职日期">
              <el-date-picker v-model="formData.entryDate" type="date" placeholder="请选择入职日期" style="width: 100%" value-format="YYYY-MM-DD" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="状态">
              <el-radio-group v-model="formData.status">
                <el-radio value="启用">启用</el-radio>
                <el-radio value="停用">停用</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="邮箱">
          <el-input v-model="formData.email" placeholder="请输入邮箱地址" />
        </el-form-item>
        <el-form-item label="头像">
          <el-upload :auto-upload="false" :show-file-list="false" :on-change="handleAvatarChange" accept="image/*" class="avatar-uploader">
            <div v-if="formData.avatar" class="avatar-preview">
              <el-image :src="formData.avatar" fit="cover" style="width: 100%; height: 100%" />
            </div>
            <div v-else class="avatar-placeholder">
              <el-icon :size="28"><Plus /></el-icon>
              <div>上传头像</div>
            </div>
          </el-upload>
        </el-form-item>
        <el-form-item label="备注">
          <el-input v-model="formData.remark" type="textarea" :rows="2" placeholder="请输入备注信息" maxlength="200" show-word-limit />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="formVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">保存</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="detailVisible" title="员工详情" width="600px">
      <div class="staff-detail-header">
        <el-avatar :size="72" :src="currentRow?.avatar">{{ currentRow?.name?.slice(0, 1) }}</el-avatar>
        <div class="detail-header-info">
          <div class="detail-name">{{ currentRow?.name }}
            <el-tag :type="currentRow?.status === '启用' ? 'success' : 'danger'" size="small" style="margin-left: 8px">{{ currentRow?.status }}</el-tag>
          </div>
          <div class="detail-sub">工号：{{ currentRow?.jobNo }} · {{ currentRow?.gender }} · {{ currentRow?.position }}</div>
        </div>
      </div>
      <el-descriptions :column="2" border style="margin-top: 20px">
        <el-descriptions-item label="手机号">{{ currentRow?.phone }}</el-descriptions-item>
        <el-descriptions-item label="邮箱">{{ currentRow?.email || '-' }}</el-descriptions-item>
        <el-descriptions-item label="所属门店">{{ currentRow?.store }}</el-descriptions-item>
        <el-descriptions-item label="部门">{{ currentRow?.dept }}</el-descriptions-item>
        <el-descriptions-item label="岗位">{{ currentRow?.position }}</el-descriptions-item>
        <el-descriptions-item label="角色">{{ currentRow?.role || '-' }}</el-descriptions-item>
        <el-descriptions-item label="入职日期">{{ currentRow?.entryDate || '-' }}</el-descriptions-item>
        <el-descriptions-item label="创建时间">{{ currentRow?.createTime }}</el-descriptions-item>
        <el-descriptions-item label="备注" :span="2">{{ currentRow?.remark || '-' }}</el-descriptions-item>
      </el-descriptions>
      <template #footer>
        <el-button @click="detailVisible = false">关闭</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="pwdVisible" title="重置密码" width="420px">
      <el-form ref="pwdFormRef" :model="pwdForm" :rules="pwdRules" label-width="100px">
        <el-form-item label="员工姓名">
          <span>{{ currentRow?.name }}</span>
        </el-form-item>
        <el-form-item label="新密码" prop="newPassword">
          <el-input v-model="pwdForm.newPassword" type="password" placeholder="请输入新密码" show-password maxlength="20" />
        </el-form-item>
        <el-form-item label="确认密码" prop="confirmPassword">
          <el-input v-model="pwdForm.confirmPassword" type="password" placeholder="请再次输入新密码" show-password maxlength="20" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="pwdVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmitPwd">确认重置</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox, FormInstance, FormRules } from 'element-plus'
import { Search, Plus, Download } from '@element-plus/icons-vue'

interface StaffItem {
  id: number
  name: string
  jobNo: string
  phone: string
  gender: string
  store: string
  dept: string
  position: string
  role: string
  avatar: string
  email: string
  entryDate: string
  status: string
  createTime: string
  remark: string
}

const filterForm = reactive({ name: '', jobNo: '', phone: '', dept: '', position: '', status: '' })

const deptOptions = ['总经办', '运营部', '市场部', '财务部', '人力资源部', '客服部', '门店销售', '仓储物流', 'IT技术部']
const positionOptions = ['总经理', '运营经理', '店长', '导购员', '收银员', '客服专员', '市场专员', '财务主管', '会计', '人事专员', 'IT工程师']
const storeOptions = ['洋湖水街店', '洋湖水街-百货总店', '洋湖水街万象城店', '天心阁古玩城万达广场店', '洋湖水街社区店', '洋湖水街机场店', '洋湖水街科技园店']
const roleOptions = ['超级管理员', '运营经理', '门店店长', '普通员工', '财务专员', '客服主管', '数据分析师', '只读角色']

const tableData = ref<StaffItem[]>([
  { id: 1, name: '张伟', jobNo: 'EM0001', phone: '13800138001', gender: '男', store: '洋湖水街店', dept: '门店销售', position: '店长', role: '门店店长', avatar: '', email: 'zhangwei@hongying.cn', entryDate: '2023-03-15', status: '启用', createTime: '2025-06-01 09:00:00', remark: '金牌店长，多次获销冠团队' },
  { id: 2, name: '李娜', jobNo: 'EM0002', phone: '13800138002', gender: '女', store: '洋湖水街店', dept: '门店销售', position: '导购员', role: '普通员工', avatar: '', email: 'lina@hongying.cn', entryDate: '2023-06-20', status: '启用', createTime: '2025-06-02 10:15:00', remark: '' },
  { id: 3, name: '王芳', jobNo: 'EM0003', phone: '13800138003', gender: '女', store: '洋湖水街-百货总店', dept: '门店销售', position: '店长', role: '门店店长', avatar: '', email: 'wangfang@hongying.cn', entryDate: '2022-09-10', status: '启用', createTime: '2025-06-03 08:30:00', remark: '' },
  { id: 4, name: '刘强', jobNo: 'EM0004', phone: '13800138004', gender: '男', store: '洋湖水街万象城店', dept: '门店销售', position: '导购员', role: '普通员工', avatar: '', email: 'liuqiang@hongying.cn', entryDate: '2024-01-05', status: '启用', createTime: '2025-06-05 14:20:00', remark: '' },
  { id: 5, name: '陈静', jobNo: 'EM0005', phone: '13800138005', gender: '女', store: '天心阁古玩城万达广场店', dept: '门店销售', position: '收银员', role: '普通员工', avatar: '', email: 'chenjing@hongying.cn', entryDate: '2024-02-18', status: '启用', createTime: '2025-06-08 11:00:00', remark: '' },
  { id: 6, name: '赵磊', jobNo: 'EM0006', phone: '13800138006', gender: '男', store: '洋湖水街社区店', dept: '门店销售', position: '导购员', role: '普通员工', avatar: '', email: 'zhaolei@hongying.cn', entryDate: '2024-03-22', status: '停用', createTime: '2025-06-10 16:45:00', remark: '离职待岗' },
  { id: 7, name: '孙敏', jobNo: 'EM0007', phone: '13800138007', gender: '女', store: '洋湖水街机场店', dept: '门店销售', position: '店长', role: '门店店长', avatar: '', email: 'sunmin@hongying.cn', entryDate: '2022-11-08', status: '启用', createTime: '2025-06-12 09:30:00', remark: '' },
  { id: 8, name: '周明', jobNo: 'EM0008', phone: '13800138008', gender: '男', store: '洋湖水街科技园店', dept: '门店销售', position: '导购员', role: '普通员工', avatar: '', email: 'zhouming@hongying.cn', entryDate: '2024-05-10', status: '启用', createTime: '2025-06-15 13:15:00', remark: '' },
  { id: 9, name: '吴慧', jobNo: 'EM0009', phone: '13800138009', gender: '女', store: '洋湖水街店', dept: '运营部', position: '运营经理', role: '运营经理', avatar: '', email: 'wuhui@hongying.cn', entryDate: '2021-08-01', status: '启用', createTime: '2025-06-18 10:00:00', remark: '负责全部门店运营管理' },
  { id: 10, name: '郑浩', jobNo: 'EM0010', phone: '13800138010', gender: '男', store: '洋湖水街-百货总店', dept: '财务部', position: '会计', role: '财务专员', avatar: '', email: 'zhenghao@hongying.cn', entryDate: '2022-04-15', status: '启用', createTime: '2025-06-20 15:30:00', remark: '' },
  { id: 11, name: '黄丽', jobNo: 'EM0011', phone: '13800138011', gender: '女', store: '洋湖水街万象城店', dept: '客服部', position: '客服专员', role: '客服主管', avatar: '', email: 'huangli@hongying.cn', entryDate: '2023-09-01', status: '启用', createTime: '2025-06-22 08:45:00', remark: '' },
  { id: 12, name: '何强', jobNo: 'EM0012', phone: '13800138012', gender: '男', store: '洋湖水街科技园店', dept: 'IT技术部', position: 'IT工程师', role: '超级管理员', avatar: '', email: 'heqiang@hongying.cn', entryDate: '2023-01-10', status: '启用', createTime: '2025-06-25 11:20:00', remark: '系统管理员' },
])

const filteredData = computed(() => {
  let list = tableData.value
  if (filterForm.name) list = list.filter(i => i.name.includes(filterForm.name))
  if (filterForm.jobNo) list = list.filter(i => i.jobNo.toLowerCase().includes(filterForm.jobNo.toLowerCase()))
  if (filterForm.phone) list = list.filter(i => i.phone.includes(filterForm.phone))
  if (filterForm.dept) list = list.filter(i => i.dept === filterForm.dept)
  if (filterForm.position) list = list.filter(i => i.position === filterForm.position)
  if (filterForm.status) list = list.filter(i => i.status === filterForm.status)
  return list
})

const formVisible = ref(false)
const detailVisible = ref(false)
const pwdVisible = ref(false)
const isEdit = ref(false)
const formRef = ref<FormInstance>()
const pwdFormRef = ref<FormInstance>()
const currentRow = ref<StaffItem>()

const formData = reactive({
  name: '',
  jobNo: '',
  phone: '',
  gender: '男',
  store: '',
  dept: '',
  position: '',
  role: '',
  avatar: '',
  email: '',
  entryDate: '',
  status: '启用',
  remark: '',
})

const formRules: FormRules = {
  name: [{ required: true, message: '请输入员工姓名', trigger: 'blur' }],
  jobNo: [{ required: true, message: '请输入工号', trigger: 'blur' }],
  phone: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的11位手机号', trigger: 'blur' },
  ],
  store: [{ required: true, message: '请选择所属门店', trigger: 'change' }],
  dept: [{ required: true, message: '请选择部门', trigger: 'change' }],
  position: [{ required: true, message: '请选择岗位', trigger: 'change' }],
}

const pwdForm = reactive({
  newPassword: '',
  confirmPassword: '',
})

const pwdRules: FormRules = {
  newPassword: [
    { required: true, message: '请输入新密码', trigger: 'blur' },
    { min: 6, max: 20, message: '密码长度为6-20位', trigger: 'blur' },
  ],
  confirmPassword: [
    { required: true, message: '请再次输入新密码', trigger: 'blur' },
    {
      validator: (_rule: any, value: string, callback: any) => {
        if (value !== pwdForm.newPassword) {
          callback(new Error('两次输入的密码不一致'))
        } else {
          callback()
        }
      },
      trigger: 'blur',
    },
  ],
}

function handleSearch() { ElMessage.success('筛选成功') }
function handleReset() {
  filterForm.name = ''
  filterForm.jobNo = ''
  filterForm.phone = ''
  filterForm.dept = ''
  filterForm.position = ''
  filterForm.status = ''
}

function handleAdd() {
  isEdit.value = false
  Object.assign(formData, {
    name: '',
    jobNo: '',
    phone: '',
    gender: '男',
    store: '',
    dept: '',
    position: '',
    role: '',
    avatar: '',
    email: '',
    entryDate: '',
    status: '启用',
    remark: '',
  })
  formVisible.value = true
}

function handleView(row: StaffItem) {
  currentRow.value = row
  detailVisible.value = true
}

function handleEdit(row: StaffItem) {
  isEdit.value = true
  currentRow.value = row
  Object.assign(formData, {
    name: row.name,
    jobNo: row.jobNo,
    phone: row.phone,
    gender: row.gender,
    store: row.store,
    dept: row.dept,
    position: row.position,
    role: row.role,
    avatar: row.avatar,
    email: row.email,
    entryDate: row.entryDate,
    status: row.status,
    remark: row.remark,
  })
  formVisible.value = true
}

function handleAvatarChange(file: any) {
  const reader = new FileReader()
  reader.onload = (e: any) => { formData.avatar = e.target.result }
  reader.readAsDataURL(file.raw)
}

function handleSubmit() {
  formRef.value?.validate((valid) => {
    if (valid) {
      if (isEdit.value && currentRow.value) {
        const idx = tableData.value.findIndex(i => i.id === currentRow.value!.id)
        if (idx > -1) {
          tableData.value[idx] = { ...tableData.value[idx], ...formData }
        }
        ElMessage.success('编辑成功')
      } else {
        tableData.value.unshift({
          id: Date.now(),
          ...formData,
          createTime: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
        })
        ElMessage.success('新增成功')
      }
      formVisible.value = false
    }
  })
}

function handleToggleStatus(row: StaffItem) {
  const action = row.status === '启用' ? '停用' : '启用'
  ElMessageBox.confirm(`确认${action}员工【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      row.status = row.status === '启用' ? '停用' : '启用'
      ElMessage.success(`${action}成功`)
    })
    .catch(() => {})
}

function handleResetPwd(row: StaffItem) {
  currentRow.value = row
  pwdForm.newPassword = ''
  pwdForm.confirmPassword = ''
  pwdVisible.value = true
}

function handleSubmitPwd() {
  pwdFormRef.value?.validate((valid) => {
    if (valid) {
      ElMessage.success(`员工【${currentRow.value?.name}】密码重置成功`)
      pwdVisible.value = false
    }
  })
}

function handleDelete(row: StaffItem) {
  ElMessageBox.confirm(`确认删除员工【${row.name}】吗?此操作不可恢复`, '提示', { type: 'warning' })
    .then(() => {
      const index = tableData.value.findIndex(i => i.id === row.id)
      if (index > -1) {
        tableData.value.splice(index, 1)
        ElMessage.success('删除成功')
      }
    })
    .catch(() => {})
}

function handleExport() {
  const headers = '员工姓名,工号,手机号,性别,所属门店,部门,岗位,角色,入职日期,状态,创建时间,邮箱\n'
  const content = filteredData.value.map(row =>
    `${row.name},${row.jobNo},${row.phone},${row.gender},${row.store},${row.dept},${row.position},${row.role || ''},${row.entryDate || ''},${row.status},${row.createTime},${row.email || ''}`
  ).join('\n')
  const blob = new Blob(['\uFEFF' + headers + content], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = `员工列表_${new Date().toISOString().slice(0, 10)}.csv`
  link.click()
  ElMessage.success('导出成功')
}
</script>

<style scoped lang="scss">
.page-container {
  padding: 16px 20px;
}

.filter-bar {
  background: #fff;
  padding: 16px 20px 0;
  border-radius: 4px;
  margin-bottom: 16px;
}

.table-container {
  background: #fff;
  padding: 16px 20px 20px;
  border-radius: 4px;
}

.action-bar {
  margin-bottom: 16px;
  display: flex;
  gap: 10px;
}

.staff-info-cell {
  display: flex;
  align-items: center;
  gap: 10px;

  .staff-text {
    .staff-name {
      font-size: 14px;
      font-weight: 500;
      color: #303133;
      line-height: 1.3;
    }
    .staff-sub {
      font-size: 12px;
      color: #909399;
      margin-top: 4px;
    }
  }
}

.staff-detail-header {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 8px 0;

  .detail-header-info {
    .detail-name {
      font-size: 18px;
      font-weight: 600;
      color: #303133;
      margin-bottom: 8px;
    }
    .detail-sub {
      font-size: 13px;
      color: #909399;
    }
  }
}

.avatar-uploader {
  :deep(.el-upload) {
    display: block;
  }
}

.avatar-preview {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  overflow: hidden;
  border: 1px solid #ebeef5;
  position: relative;
  cursor: pointer;

  &:hover {
    border-color: #409eff;
  }
}

.avatar-placeholder {
  width: 80px;
  height: 80px;
  border: 1px dashed #dcdfe6;
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #909399;
  font-size: 12px;
  transition: border-color 0.3s;

  &:hover {
    border-color: #409eff;
    color: #409eff;
  }

  > div {
    margin-top: 4px;
  }
}
</style>
