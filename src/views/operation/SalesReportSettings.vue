<template>
  <div class="page-container">
    <div class="config-card">
      <div class="config-header">
        <h3 class="config-title">销售上报设置</h3>
        <el-button v-if="!isEditing" type="primary" @click="handleEdit">编辑</el-button>
      </div>
      <el-form
        :model="configForm"
        label-width="180px"
        label-position="right"
        class="config-form"
        :disabled="!isEditing"
      >
        <el-form-item label="当天销售上报自动审核">
          <el-checkbox v-model="configForm.autoAudit" label="启用当天销售上报自动审核" />
        </el-form-item>
        <el-form-item label="销售上报审核方式">
          <el-radio-group v-model="configForm.auditType">
            <el-radio value="auto">自动审核</el-radio>
            <el-radio value="manual">手动审核</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="是否必须上传附件图片">
          <el-switch
            v-model="configForm.requireAttachment"
            :active-value="true"
            :inactive-value="false"
          />
        </el-form-item>
        <el-form-item label="销售补报">
          <el-input-number
            v-model="configForm.makeupDays"
            :min="0"
            :max="365"
            controls-position="right"
            style="width: 180px"
          />
          <span class="form-tip">天</span>
        </el-form-item>
        <el-form-item label="销售修改">
          <el-input-number
            v-model="configForm.modifyDays"
            :min="0"
            :max="365"
            controls-position="right"
            style="width: 180px"
          />
          <span class="form-tip">天</span>
        </el-form-item>
        <el-form-item label="销售上报说明">
          <el-input
            v-model="configForm.description"
            type="textarea"
            :rows="4"
            placeholder="请输入销售上报说明"
            maxlength="100"
            show-word-limit
          />
        </el-form-item>
        <el-form-item label="审批人">
          <el-button type="primary" link @click="handleViewGroup">查看业务组</el-button>
          <span v-if="approverNames.length" class="approver-tags">
            <el-tag v-for="name in approverNames" :key="name" class="approver-tag">{{ name }}</el-tag>
          </span>
          <span v-else class="form-tip">暂无审批人</span>
        </el-form-item>
        <el-form-item v-if="isEditing">
          <el-button type="primary" @click="handleSave">保存</el-button>
          <el-button @click="handleCancel">取消</el-button>
        </el-form-item>
      </el-form>
    </div>

    <el-dialog v-model="groupDialogVisible" title="选择审批业务组" width="600px">
      <div class="group-selector">
        <el-input
          v-model="groupKeyword"
          placeholder="请输入业务组名称搜索"
          clearable
          style="width: 240px; margin-bottom: 16px"
        />
        <el-table :data="filteredGroupList" border @selection-change="handleGroupSelect" ref="groupTableRef">
          <el-table-column type="selection" width="50" />
          <el-table-column prop="groupName" label="业务组名称" min-width="160" />
          <el-table-column prop="leader" label="负责人" width="120" />
          <el-table-column prop="storeCount" label="管理门店数" width="120" align="center" />
          <el-table-column prop="shopCount" label="管理店铺数" width="120" align="center" />
        </el-table>
      </div>
      <template #footer>
        <el-button @click="groupDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleConfirmGroup">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage } from 'element-plus'

interface ConfigForm {
  autoAudit: boolean
  auditType: 'auto' | 'manual'
  requireAttachment: boolean
  makeupDays: number
  modifyDays: number
  description: string
}

interface GroupItem {
  id: string
  groupName: string
  leader: string
  storeCount: number
  shopCount: number
}

const isEditing = ref(false)

const configForm = reactive<ConfigForm>({
  autoAudit: true,
  auditType: 'auto',
  requireAttachment: true,
  makeupDays: 10,
  modifyDays: 10,
  description: '',
})

const savedForm = reactive<ConfigForm>({
  autoAudit: true,
  auditType: 'auto',
  requireAttachment: true,
  makeupDays: 10,
  modifyDays: 10,
  description: '',
})

const approverNames = ref<string[]>(['华南营运组', '华东营运组'])

const groupList = ref<GroupItem[]>([
  { id: '1', groupName: '华南营运组', leader: '张伟', storeCount: 12, shopCount: 35 },
  { id: '2', groupName: '华东营运组', leader: '李娜', storeCount: 10, shopCount: 28 },
  { id: '3', groupName: '华北营运组', leader: '王芳', storeCount: 8, shopCount: 22 },
  { id: '4', groupName: '西南营运组', leader: '刘强', storeCount: 6, shopCount: 18 },
  { id: '5', groupName: '电商运营组', leader: '陈静', storeCount: 0, shopCount: 50 },
])

const groupDialogVisible = ref(false)
const groupKeyword = ref('')
const groupTableRef = ref<any>()
const selectedGroups = ref<GroupItem[]>([])

const filteredGroupList = computed(() => {
  if (!groupKeyword.value) return groupList.value
  return groupList.value.filter(g => g.groupName.includes(groupKeyword.value))
})

function handleEdit() {
  Object.assign(savedForm, configForm)
  isEditing.value = true
}

function handleCancel() {
  Object.assign(configForm, savedForm)
  isEditing.value = false
}

function handleSave() {
  Object.assign(savedForm, configForm)
  isEditing.value = false
  ElMessage.success('保存成功')
}

function handleViewGroup() {
  groupDialogVisible.value = true
  selectedGroups.value = groupList.value.filter(g => approverNames.value.includes(g.groupName))
  setTimeout(() => {
    if (groupTableRef.value) {
      groupTableRef.value.clearSelection()
      selectedGroups.value.forEach(g => {
        groupTableRef.value?.toggleRowSelection(g, true)
      })
    }
  }, 100)
}

function handleGroupSelect(selection: GroupItem[]) {
  selectedGroups.value = selection
}

function handleConfirmGroup() {
  approverNames.value = selectedGroups.value.map(g => g.groupName)
  groupDialogVisible.value = false
  ElMessage.success('审批人已更新')
}
</script>

<style scoped lang="scss">
.config-card {
  background: #fff;
  border-radius: 4px;
  padding: 24px 32px;
  max-width: 900px;
  margin: 0 auto;
}

.config-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 16px;
  border-bottom: 1px solid #ebeef5;
  margin-bottom: 24px;
}

.config-title {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #303133;
}

.config-form {
  max-width: 700px;
  margin: 0 auto;
}

.form-tip {
  margin-left: 12px;
  color: #909399;
  font-size: 13px;
}

.approver-tags {
  display: inline-flex;
  gap: 6px;
  flex-wrap: wrap;
}

.approver-tag {
  margin-left: 0;
}
</style>