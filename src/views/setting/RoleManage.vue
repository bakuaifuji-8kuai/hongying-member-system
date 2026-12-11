<template>
  <div class="page-container">
    <div class="filter-bar">
      <el-form :inline="true" :model="filterForm">
        <el-form-item label="角色名称">
          <el-input v-model="filterForm.name" placeholder="请输入角色名称" clearable style="width: 200px" />
        </el-form-item>
        <el-form-item label="角色编码">
          <el-input v-model="filterForm.code" placeholder="请输入角色编码" clearable style="width: 200px" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="filterForm.status" placeholder="请选择状态" clearable style="width: 160px">
            <el-option label="启用" value="启用" />
            <el-option label="停用" value="停用" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">
            <el-icon><component :is="'Search'" /></el-icon>筛选
          </el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <div class="table-container">
      <div class="action-bar">
        <el-button type="primary" @click="handleAdd">
          <el-icon><component :is="'Plus'" /></el-icon>新增角色
        </el-button>
        <el-button @click="handleExport">
          <el-icon><component :is="'Download'" /></el-icon>导出
        </el-button>
      </div>
      <el-table :data="filteredData" border stripe style="width: 100%">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="name" label="角色名称" min-width="150" />
        <el-table-column prop="code" label="角色编码" width="180" />
        <el-table-column prop="permissionCount" label="权限数" width="100" align="center" />
        <el-table-column prop="memberCount" label="成员数" width="100" align="center" />
        <el-table-column prop="sort" label="排序" width="80" align="center" />
        <el-table-column prop="status" label="状态" width="90" align="center">
          <template #default="{ row }">
            <el-tag :type="row.status === '启用' ? 'success' : 'danger'" size="small">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="170" />
        <el-table-column label="操作" width="260" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row as RoleItem)">查看</el-button>
            <el-button type="warning" link size="small" @click="handleEdit(row as RoleItem)">编辑</el-button>
            <el-button type="primary" link size="small" @click="handlePermission(row as RoleItem)">权限配置</el-button>
            <el-button :type="row.status === '启用' ? 'danger' : 'success'" link size="small" @click="handleToggleStatus(row as RoleItem)">
              {{ row.status === '启用' ? '停用' : '启用' }}
            </el-button>
            <el-button type="danger" link size="small" @click="handleDelete(row as RoleItem)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <el-dialog v-model="formVisible" :title="isEdit ? '编辑角色' : '新增角色'" width="560px">
      <el-form ref="formRef" :model="formData" :rules="formRules" label-width="100px">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="角色名称" prop="name">
              <el-input v-model="formData.name" placeholder="请输入角色名称" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="角色编码" prop="code">
              <el-input v-model="formData.code" placeholder="请输入角色编码" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="排序">
              <el-input-number v-model="formData.sort" :min="0" :max="999" style="width: 100%" />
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
        <el-form-item label="数据权限">
          <el-radio-group v-model="formData.dataScope">
            <el-radio value="all">全部数据</el-radio>
            <el-radio value="custom">自定义数据</el-radio>
            <el-radio value="dept">本部门数据</el-radio>
            <el-radio value="deptAndChild">本部门及下级</el-radio>
            <el-radio value="self">仅本人数据</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="角色描述">
          <el-input v-model="formData.description" type="textarea" :rows="3" placeholder="请输入角色描述" />
        </el-form-item>
        <el-form-item label="备注">
          <el-input v-model="formData.remark" type="textarea" :rows="2" placeholder="请输入备注信息" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="formVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">保存</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="detailVisible" title="角色详情" width="600px">
      <el-descriptions :column="2" border>
        <el-descriptions-item label="角色名称">{{ currentRow?.name }}</el-descriptions-item>
        <el-descriptions-item label="角色编码">{{ currentRow?.code }}</el-descriptions-item>
        <el-descriptions-item label="权限数量">{{ currentRow?.permissionCount }} 个</el-descriptions-item>
        <el-descriptions-item label="成员数量">{{ currentRow?.memberCount }} 人</el-descriptions-item>
        <el-descriptions-item label="排序">{{ currentRow?.sort }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="currentRow?.status === '启用' ? 'success' : 'danger'" size="small">{{ currentRow?.status }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="数据权限">
          {{ dataScopeText(currentRow?.dataScope || '') }}
        </el-descriptions-item>
        <el-descriptions-item label="创建时间">{{ currentRow?.createTime }}</el-descriptions-item>
        <el-descriptions-item label="角色描述" :span="2">{{ currentRow?.description || '-' }}</el-descriptions-item>
        <el-descriptions-item label="备注" :span="2">{{ currentRow?.remark || '-' }}</el-descriptions-item>
      </el-descriptions>
      <div class="detail-section">
        <h4 class="section-title">包含权限</h4>
        <div class="permission-tags">
          <el-tag v-for="p in currentRow?.permissionList || []" :key="p" size="small" style="margin-right: 6px; margin-bottom: 6px">{{ p }}</el-tag>
        </div>
      </div>
      <template #footer>
        <el-button @click="detailVisible = false">关闭</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="permissionVisible" title="权限配置" width="700px">
      <div class="permission-toolbar">
        <el-button type="primary" size="small" @click="checkAll">全选</el-button>
        <el-button size="small" @click="uncheckAll">全不选</el-button>
        <span style="margin-left: 12px; color: #606266; font-size: 13px">
          已选权限：<span style="color: #409eff; font-weight: bold">{{ checkedCount }}</span> 个
        </span>
      </div>
      <el-tree
        :data="permissionTree"
        :props="treeProps"
        show-checkbox
        default-expand-all
        ref="treeRef"
        node-key="id"
      />
      <template #footer>
        <el-button @click="permissionVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSavePermission">保存权限</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox, FormInstance, FormRules } from 'element-plus'

interface RoleItem {
  id: number
  name: string
  code: string
  permissionCount: number
  memberCount: number
  sort: number
  status: string
  dataScope: string
  description: string
  remark: string
  createTime: string
  permissionList: string[]
}

const filterForm = reactive({ name: '', code: '', status: '' })

const tableData = ref<RoleItem[]>([
  { id: 1, name: '超级管理员', code: 'ROLE_ADMIN', permissionCount: 156, memberCount: 2, sort: 1, status: '启用', dataScope: 'all', description: '系统超级管理员，拥有全部权限', remark: '系统内置角色，不可删除', createTime: '2025-06-01 09:00:00', permissionList: ['会员管理', '营销管理', '运营管理', '数据统计', '财务管理', '系统设置'] },
  { id: 2, name: '运营经理', code: 'ROLE_OPERATION', permissionCount: 98, memberCount: 5, sort: 2, status: '启用', dataScope: 'deptAndChild', description: '负责运营管理相关工作', remark: '', createTime: '2025-06-05 10:30:00', permissionList: ['会员管理', '营销管理', '运营管理', '数据统计'] },
  { id: 3, name: '门店店长', code: 'ROLE_STORE_MANAGER', permissionCount: 72, memberCount: 18, sort: 3, status: '启用', dataScope: 'dept', description: '门店店长，管理门店日常运营', remark: '', createTime: '2025-06-12 14:00:00', permissionList: ['会员管理', '营销管理', '数据统计'] },
  { id: 4, name: '普通员工', code: 'ROLE_STAFF', permissionCount: 35, memberCount: 86, sort: 4, status: '启用', dataScope: 'self', description: '普通员工权限', remark: '', createTime: '2025-06-20 11:15:00', permissionList: ['会员管理-查看', '数据统计-查看'] },
  { id: 5, name: '财务专员', code: 'ROLE_FINANCE', permissionCount: 45, memberCount: 6, sort: 5, status: '启用', dataScope: 'dept', description: '财务相关操作权限', remark: '', createTime: '2025-07-08 09:45:00', permissionList: ['财务管理', '数据统计'] },
  { id: 6, name: '客服主管', code: 'ROLE_CS_LEADER', permissionCount: 58, memberCount: 4, sort: 6, status: '停用', dataScope: 'dept', description: '客服团队管理', remark: '临时停用', createTime: '2025-07-15 16:20:00', permissionList: ['会员管理', '数据统计'] },
  { id: 7, name: '数据分析师', code: 'ROLE_DATA', permissionCount: 42, memberCount: 3, sort: 7, status: '启用', dataScope: 'all', description: '数据分析与报表', remark: '', createTime: '2025-08-02 13:00:00', permissionList: ['数据统计'] },
  { id: 8, name: '只读角色', code: 'ROLE_READONLY', permissionCount: 12, memberCount: 10, sort: 8, status: '启用', dataScope: 'all', description: '只读权限，可查看所有数据但不可修改', remark: '', createTime: '2025-08-18 10:10:00', permissionList: ['会员管理-查看', '营销管理-查看', '数据统计-查看'] },
])

const filteredData = computed(() => {
  let list = tableData.value
  if (filterForm.name) list = list.filter(i => i.name.includes(filterForm.name))
  if (filterForm.code) list = list.filter(i => i.code.includes(filterForm.code))
  if (filterForm.status) list = list.filter(i => i.status === filterForm.status)
  return list
})

const formVisible = ref(false)
const detailVisible = ref(false)
const permissionVisible = ref(false)
const isEdit = ref(false)
const formRef = ref<FormInstance>()
const currentRow = ref<RoleItem>()
const treeRef = ref()

const formData = reactive({
  name: '',
  code: '',
  sort: 0,
  status: '启用',
  dataScope: 'self',
  description: '',
  remark: '',
})

const formRules: FormRules = {
  name: [{ required: true, message: '请输入角色名称', trigger: 'blur' }],
  code: [{ required: true, message: '请输入角色编码', trigger: 'blur' }],
}

const treeProps = {
  children: 'children',
  label: 'label',
}

const permissionTree = ref([
  { id: 1, label: '会员管理', children: [
    { id: 11, label: '会员列表' },
    { id: 12, label: '会员等级' },
    { id: 13, label: '会员标签' },
    { id: 14, label: '积分管理' },
  ]},
  { id: 2, label: '营销管理', children: [
    { id: 21, label: '优惠券管理' },
    { id: 22, label: '满减活动' },
    { id: 23, label: '秒杀活动' },
    { id: 24, label: '拼团活动' },
  ]},
  { id: 3, label: '运营管理', children: [
    { id: 31, label: '门店管理' },
    { id: 32, label: '员工管理' },
    { id: 33, label: '导购管理' },
    { id: 34, label: '角色管理' },
    { id: 35, label: '权限管理' },
  ]},
  { id: 4, label: '数据统计', children: [
    { id: 41, label: '会员画像' },
    { id: 42, label: '员工业绩' },
    { id: 43, label: '销售报表' },
  ]},
  { id: 5, label: '财务管理', children: [
    { id: 51, label: '门店账单' },
    { id: 52, label: '店铺账单' },
    { id: 53, label: '财务报表' },
  ]},
  { id: 6, label: '系统设置', children: [
    { id: 61, label: '参数配置' },
    { id: 62, label: '操作日志' },
  ]},
])

const checkedCount = ref(0)

function dataScopeText(scope: string) {
  const map: Record<string, string> = {
    all: '全部数据',
    custom: '自定义数据',
    dept: '本部门数据',
    deptAndChild: '本部门及下级',
    self: '仅本人数据',
  }
  return map[scope] || scope
}

function handleSearch() { ElMessage.success('筛选成功') }
function handleReset() { filterForm.name = ''; filterForm.code = ''; filterForm.status = '' }

function handleAdd() {
  isEdit.value = false
  Object.assign(formData, {
    name: '',
    code: '',
    sort: 0,
    status: '启用',
    dataScope: 'self',
    description: '',
    remark: '',
  })
  formVisible.value = true
}

function handleView(row: RoleItem) {
  currentRow.value = row
  detailVisible.value = true
}

function handleEdit(row: RoleItem) {
  isEdit.value = true
  currentRow.value = row
  Object.assign(formData, {
    name: row.name,
    code: row.code,
    sort: row.sort,
    status: row.status,
    dataScope: row.dataScope,
    description: row.description,
    remark: row.remark,
  })
  formVisible.value = true
}

function handleToggleStatus(row: RoleItem) {
  const action = row.status === '启用' ? '停用' : '启用'
  ElMessageBox.confirm(`确认${action}角色【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      row.status = row.status === '启用' ? '停用' : '启用'
      ElMessage.success(`${action}成功`)
    })
    .catch(() => {})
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
          permissionCount: 0,
          memberCount: 0,
          createTime: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
          permissionList: [],
        })
        ElMessage.success('新增成功')
      }
      formVisible.value = false
    }
  })
}

function handlePermission(row: RoleItem) {
  currentRow.value = row
  permissionVisible.value = true
  const keys = row.permissionList.map((_, idx) => idx + 1)
  checkedCount.value = keys.length
  setTimeout(() => {
    if (treeRef.value) {
      treeRef.value.setCheckedKeys(keys.slice(0, 10))
    }
  }, 100)
}

function checkAll() {
  const allKeys = getAllKeys(permissionTree.value)
  treeRef.value?.setCheckedKeys(allKeys)
  checkedCount.value = allKeys.length
}

function uncheckAll() {
  treeRef.value?.setCheckedKeys([])
  checkedCount.value = 0
}

function getAllKeys(list: any[]): number[] {
  let keys: number[] = []
  list.forEach(item => {
    keys.push(item.id)
    if (item.children) {
      keys = keys.concat(getAllKeys(item.children))
    }
  })
  return keys
}

function handleSavePermission() {
  if (currentRow.value) {
    const checkedKeys = treeRef.value?.getCheckedKeys() || []
    const halfCheckedKeys = treeRef.value?.getHalfCheckedKeys() || []
    const allChecked = [...checkedKeys, ...halfCheckedKeys]
    currentRow.value.permissionCount = checkedKeys.length
    checkedCount.value = checkedKeys.length
    ElMessage.success('权限配置成功')
  }
  permissionVisible.value = false
}

function handleDelete(row: RoleItem) {
  ElMessageBox.confirm(`确认删除角色【${row.name}】吗?`, '提示', { type: 'warning' })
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
  const headers = '角色名称,角色编码,权限数,成员数,排序,状态,数据权限,创建时间\n'
  const content = filteredData.value.map(row => 
    `${row.name},${row.code},${row.permissionCount},${row.memberCount},${row.sort},${row.status},${dataScopeText(row.dataScope)},${row.createTime}`
  ).join('\n')
  const blob = new Blob(['\uFEFF' + headers + content], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = `角色列表_${new Date().toISOString().slice(0, 10)}.csv`
  link.click()
  ElMessage.success('导出成功')
}
</script>

<style scoped lang="scss">
.detail-section {
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid #ebeef5;

  .section-title {
    margin: 0 0 12px 0;
    font-size: 14px;
    font-weight: 600;
    color: #303133;
  }

  .permission-tags {
    max-height: 200px;
    overflow-y: auto;
  }
}

.permission-toolbar {
  margin-bottom: 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid #ebeef5;
}
</style>
