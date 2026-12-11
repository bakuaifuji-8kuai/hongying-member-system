<template>
  <div class="page-container">
    <div class="table-container">
      <h3 class="page-title">分账管理</h3>
      <el-form :model="splitForm" label-width="160px" style="max-width: 640px">
        <el-form-item label="分账模式">
          <el-radio-group v-model="splitForm.mode">
            <el-radio value="ratio">按比例分账</el-radio>
            <el-radio value="fixed">固定金额分账</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="平台抽成比例">
          <el-input v-model="splitForm.platformRatio" style="width: 200px">
            <template #append>%</template>
          </el-input>
        </el-form-item>
        <el-form-item label="门店分账比例">
          <el-input v-model="splitForm.storeRatio" style="width: 200px">
            <template #append>%</template>
          </el-input>
        </el-form-item>
        <el-form-item label="店铺分账比例">
          <el-input v-model="splitForm.shopRatio" style="width: 200px">
            <template #append>%</template>
          </el-input>
        </el-form-item>
        <el-form-item label="结算周期">
          <el-select v-model="splitForm.settleCycle" placeholder="请选择结算周期" style="width: 200px">
            <el-option label="T+1" value="T+1" />
            <el-option label="T+7" value="T+7" />
            <el-option label="月结" value="month" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSave">保存</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>

      <el-divider content-position="left">分账规则列表</el-divider>
      <div class="action-bar">
        <el-button type="primary" @click="handleAdd">
          <el-icon><component :is="'Plus'" /></el-icon>新增规则
        </el-button>
      </div>
      <el-table :data="ruleList" border stripe style="width: 100%">
        <el-table-column type="index" label="序号" width="60" align="center" />
        <el-table-column prop="name" label="规则名称" min-width="160" />
        <el-table-column prop="modeText" label="分账模式" width="130" />
        <el-table-column prop="platformRatio" label="平台比例" width="110" align="center" />
        <el-table-column prop="storeRatio" label="门店比例" width="110" align="center" />
        <el-table-column prop="shopRatio" label="店铺比例" width="110" align="center" />
        <el-table-column prop="settleCycle" label="结算周期" width="110" />
        <el-table-column prop="status" label="状态" width="90" align="center">
          <template #default="{ row }">
            <el-tag :type="row.status === '启用' ? 'success' : 'danger'" size="small">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150" align="center" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleEdit(row as RuleItem)">编辑</el-button>
            <el-button type="danger" link size="small" @click="handleDelete(row as RuleItem)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <el-dialog v-model="formVisible" :title="isEdit ? '编辑规则' : '新增规则'" width="520px">
      <el-form ref="formRef" :model="formData" :rules="formRules" label-width="100px">
        <el-form-item label="规则名称" prop="name">
          <el-input v-model="formData.name" placeholder="请输入规则名称" />
        </el-form-item>
        <el-form-item label="分账模式" prop="modeText">
          <el-select v-model="formData.modeText" placeholder="请选择分账模式" style="width: 100%">
            <el-option label="按比例分账" value="按比例分账" />
            <el-option label="固定金额分账" value="固定金额分账" />
          </el-select>
        </el-form-item>
        <el-form-item label="平台比例" prop="platformRatio">
          <el-input v-model="formData.platformRatio" placeholder="如：5%" />
        </el-form-item>
        <el-form-item label="门店比例" prop="storeRatio">
          <el-input v-model="formData.storeRatio" placeholder="如：45%" />
        </el-form-item>
        <el-form-item label="店铺比例" prop="shopRatio">
          <el-input v-model="formData.shopRatio" placeholder="如：50%" />
        </el-form-item>
        <el-form-item label="结算周期" prop="settleCycle">
          <el-select v-model="formData.settleCycle" placeholder="请选择结算周期" style="width: 100%">
            <el-option label="T+1" value="T+1" />
            <el-option label="T+7" value="T+7" />
            <el-option label="月结" value="月结" />
          </el-select>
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
import { reactive, ref } from 'vue'
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus'

interface RuleItem {
  id: number
  name: string
  modeText: string
  platformRatio: string
  storeRatio: string
  shopRatio: string
  settleCycle: string
  status: string
}

const splitForm = reactive({
  mode: 'ratio',
  platformRatio: '5',
  storeRatio: '45',
  shopRatio: '50',
  settleCycle: 'T+1',
})

const ruleList = ref<RuleItem[]>([
  { id: 1, name: '标准分账规则', modeText: '按比例分账', platformRatio: '5%', storeRatio: '45%', shopRatio: '50%', settleCycle: 'T+1', status: '启用' },
  { id: 2, name: '门店联营规则', modeText: '按比例分账', platformRatio: '3%', storeRatio: '60%', shopRatio: '37%', settleCycle: 'T+7', status: '启用' },
  { id: 3, name: '品牌专柜规则', modeText: '按比例分账', platformRatio: '8%', storeRatio: '30%', shopRatio: '62%', settleCycle: '月结', status: '停用' },
])

const formVisible = ref(false)
const isEdit = ref(false)
const formRef = ref<FormInstance>()
const currentRow = ref<RuleItem>()

const formData = reactive({
  name: '',
  modeText: '',
  platformRatio: '',
  storeRatio: '',
  shopRatio: '',
  settleCycle: '',
  status: '启用',
})

const formRules: FormRules = {
  name: [{ required: true, message: '请输入规则名称', trigger: 'blur' }],
  modeText: [{ required: true, message: '请选择分账模式', trigger: 'change' }],
  platformRatio: [{ required: true, message: '请输入平台比例', trigger: 'blur' }],
  storeRatio: [{ required: true, message: '请输入门店比例', trigger: 'blur' }],
  shopRatio: [{ required: true, message: '请输入店铺比例', trigger: 'blur' }],
  settleCycle: [{ required: true, message: '请选择结算周期', trigger: 'change' }],
}

function handleSave() { ElMessage.success('分账规则已保存') }
function handleReset() {
  splitForm.mode = 'ratio'
  splitForm.platformRatio = '5'
  splitForm.storeRatio = '45'
  splitForm.shopRatio = '50'
  splitForm.settleCycle = 'T+1'
}

function handleAdd() {
  isEdit.value = false
  formData.name = ''
  formData.modeText = ''
  formData.platformRatio = ''
  formData.storeRatio = ''
  formData.shopRatio = ''
  formData.settleCycle = ''
  formData.status = '启用'
  formVisible.value = true
}

function handleEdit(row: RuleItem) {
  isEdit.value = true
  currentRow.value = row
  formData.name = row.name
  formData.modeText = row.modeText
  formData.platformRatio = row.platformRatio
  formData.storeRatio = row.storeRatio
  formData.shopRatio = row.shopRatio
  formData.settleCycle = row.settleCycle
  formData.status = row.status
  formVisible.value = true
}

function handleSubmit() {
  formRef.value?.validate((valid) => {
    if (valid) {
      if (isEdit.value && currentRow.value) {
        currentRow.value.name = formData.name
        currentRow.value.modeText = formData.modeText
        currentRow.value.platformRatio = formData.platformRatio
        currentRow.value.storeRatio = formData.storeRatio
        currentRow.value.shopRatio = formData.shopRatio
        currentRow.value.settleCycle = formData.settleCycle
        currentRow.value.status = formData.status
        ElMessage.success('编辑成功')
      } else {
        ruleList.value.unshift({
          id: Date.now(),
          name: formData.name,
          modeText: formData.modeText,
          platformRatio: formData.platformRatio,
          storeRatio: formData.storeRatio,
          shopRatio: formData.shopRatio,
          settleCycle: formData.settleCycle,
          status: formData.status,
        })
        ElMessage.success('新增成功')
      }
      formVisible.value = false
    }
  })
}

function handleDelete(row: RuleItem) {
  ElMessageBox.confirm(`确认删除规则【${row.name}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      const index = ruleList.value.findIndex(i => i.id === row.id)
      if (index > -1) {
        ruleList.value.splice(index, 1)
        ElMessage.success('删除成功')
      }
    })
    .catch(() => {})
}
</script>
