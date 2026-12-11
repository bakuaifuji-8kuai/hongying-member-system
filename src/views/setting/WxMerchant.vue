<template>
  <div class="page-container">
    <div class="table-container">
      <h3 class="page-title">微信快速积分商户号配置</h3>
      <el-form :model="configForm" label-width="140px" style="max-width: 640px">
        <el-form-item label="商户号">
          <el-input v-model="configForm.mchId" placeholder="请输入微信支付商户号" />
        </el-form-item>
        <el-form-item label="AppID">
          <el-input v-model="configForm.appId" placeholder="请输入公众号/小程序AppID" />
        </el-form-item>
        <el-form-item label="Secret">
          <el-input v-model="configForm.secret" placeholder="请输入应用密钥" show-password />
        </el-form-item>
        <el-form-item label="积分比例">
          <el-input v-model="configForm.ratio" style="width: 220px">
            <template #prepend>1元 =</template>
            <template #append>积分</template>
          </el-input>
        </el-form-item>
        <el-form-item label="状态">
          <el-radio-group v-model="configForm.status">
            <el-radio value="启用">启用</el-radio>
            <el-radio value="停用">停用</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSave">保存</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>

      <el-divider content-position="left">商户号列表</el-divider>
      <div class="action-bar">
        <el-button type="primary" @click="handleAdd">
          <el-icon><component :is="'Plus'" /></el-icon>新增商户号
        </el-button>
      </div>
      <el-table :data="merchantList" border stripe style="width: 100%">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="mchId" label="商户号" width="160" />
        <el-table-column prop="appId" label="AppID" min-width="220" />
        <el-table-column prop="ratio" label="积分比例" width="120" align="center" />
        <el-table-column prop="status" label="状态" width="90" align="center">
          <template #default="{ row }">
            <el-tag :type="row.status === '启用' ? 'success' : 'danger'" size="small">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="170" />
        <el-table-column label="操作" width="150" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleEdit(row as MerchantItem)">编辑</el-button>
            <el-button type="danger" link size="small" @click="handleDelete(row as MerchantItem)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <el-dialog v-model="formVisible" :title="isEdit ? '编辑商户号' : '新增商户号'" width="500px">
      <el-form ref="formRef" :model="formData" :rules="formRules" label-width="100px">
        <el-form-item label="商户号" prop="mchId">
          <el-input v-model="formData.mchId" placeholder="请输入微信支付商户号" />
        </el-form-item>
        <el-form-item label="AppID" prop="appId">
          <el-input v-model="formData.appId" placeholder="请输入公众号/小程序AppID" />
        </el-form-item>
        <el-form-item label="积分比例" prop="ratio">
          <el-input v-model="formData.ratio" placeholder="如：1元=1积分" />
        </el-form-item>
        <el-form-item label="状态">
          <el-radio-group v-model="formData.status">
            <el-radio value="启用">启用</el-radio>
            <el-radio value="停用">停用</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="formVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus'

interface MerchantItem {
  id: number
  mchId: string
  appId: string
  ratio: string
  status: string
  createTime: string
}

const configForm = reactive({
  mchId: '1900000109',
  appId: 'wx8888888888888888',
  secret: '',
  ratio: '1',
  status: '启用',
})

const merchantList = ref<MerchantItem[]>([
  { id: 1, mchId: '1900000109', appId: 'wx8888888888888888', ratio: '1元=1积分', status: '启用', createTime: '2026-01-05 10:00:00' },
  { id: 2, mchId: '1900000110', appId: 'wx7777777777777777', ratio: '1元=2积分', status: '启用', createTime: '2026-02-12 11:30:00' },
  { id: 3, mchId: '1900000111', appId: 'wx6666666666666666', ratio: '1元=1积分', status: '停用', createTime: '2026-03-08 14:20:00' },
])

const formVisible = ref(false)
const isEdit = ref(false)
const formRef = ref<FormInstance>()
const currentRow = ref<MerchantItem>()

const formData = reactive({
  mchId: '',
  appId: '',
  ratio: '',
  status: '启用',
})

const formRules: FormRules = {
  mchId: [{ required: true, message: '请输入商户号', trigger: 'blur' }],
  appId: [{ required: true, message: '请输入AppID', trigger: 'blur' }],
  ratio: [{ required: true, message: '请输入积分比例', trigger: 'blur' }],
}

function handleSave() { ElMessage.success('商户号配置已保存') }
function handleReset() {
  configForm.mchId = ''
  configForm.appId = ''
  configForm.secret = ''
  configForm.ratio = '1'
  configForm.status = '启用'
}

function handleAdd() {
  isEdit.value = false
  formData.mchId = ''
  formData.appId = ''
  formData.ratio = ''
  formData.status = '启用'
  formVisible.value = true
}

function handleEdit(row: MerchantItem) {
  isEdit.value = true
  currentRow.value = row
  formData.mchId = row.mchId
  formData.appId = row.appId
  formData.ratio = row.ratio
  formData.status = row.status
  formVisible.value = true
}

function handleSubmit() {
  formRef.value?.validate((valid) => {
    if (valid) {
      if (isEdit.value && currentRow.value) {
        currentRow.value.mchId = formData.mchId
        currentRow.value.appId = formData.appId
        currentRow.value.ratio = formData.ratio
        currentRow.value.status = formData.status
        ElMessage.success('编辑成功')
      } else {
        merchantList.value.unshift({
          id: Date.now(),
          mchId: formData.mchId,
          appId: formData.appId,
          ratio: formData.ratio,
          status: formData.status,
          createTime: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
        })
        ElMessage.success('新增成功')
      }
      formVisible.value = false
    }
  })
}

function handleDelete(row: MerchantItem) {
  ElMessageBox.confirm(`确认删除商户号【${row.mchId}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      const index = merchantList.value.findIndex(i => i.id === row.id)
      if (index > -1) {
        merchantList.value.splice(index, 1)
        ElMessage.success('删除成功')
      }
    })
    .catch(() => {})
}
</script>
