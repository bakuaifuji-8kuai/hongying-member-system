<template>
  <div class="page-container">
    <div class="table-container">
      <h5 class="section-title">停车设置 <span class="section-subtitle">（若发生修改，不影响已产生数据）</span></h5>

      <el-form :model="settingsForm" label-width="280px" :disabled="!isEditing">
        <el-form-item label="会员绑定车牌数">
          <el-input-number v-model="settingsForm.bindPlateCount" :min="1" :max="3" style="width: 120px" />
        </el-form-item>
        <el-form-item label="会员添加/修改车牌次数">
          <el-input-number v-model="settingsForm.modifyPlateCount" :min="2" :max="20" style="width: 120px" />
          <span style="margin-left: 8px">次/月</span>
        </el-form-item>
        <el-form-item label="未绑定车牌使用停车优惠">
          <el-switch v-model="settingsForm.allowUnbindDiscount" />
        </el-form-item>
        <el-form-item label="支持使用会员等级优惠抵扣停车费">
          <el-switch v-model="settingsForm.allowLevelDiscount" />
        </el-form-item>
        <el-form-item label="支持使用积分抵扣停车费">
          <el-switch v-model="settingsForm.allowPointsDeduct" />
        </el-form-item>
        <el-form-item label="支持使用停车券抵扣停车费">
          <el-switch v-model="settingsForm.allowCouponDeduct" />
        </el-form-item>
        <el-form-item>
          <el-button v-if="!isEditing" type="primary" @click="handleEdit">编辑</el-button>
          <template v-else>
            <el-button type="primary" @click="handleSave">保存</el-button>
            <el-button @click="handleCancel">取消</el-button>
          </template>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'

const isEditing = ref(false)

const settingsForm = reactive({
  bindPlateCount: 3,
  modifyPlateCount: 20,
  allowUnbindDiscount: false,
  allowLevelDiscount: true,
  allowPointsDeduct: true,
  allowCouponDeduct: true,
})

const originalForm = reactive({ ...settingsForm })

function handleEdit() {
  Object.assign(originalForm, settingsForm)
  isEditing.value = true
}

function handleSave() {
  ElMessage.success('保存成功')
  isEditing.value = false
}

function handleCancel() {
  Object.assign(settingsForm, originalForm)
  isEditing.value = false
}
</script>

<style scoped lang="scss">
.section-title {
  margin: 0 0 24px;
  font-size: 16px;
  font-weight: 600;
  color: #303133;

  .section-subtitle {
    font-size: 13px;
    font-weight: normal;
    color: #909399;
    margin-left: 8px;
  }
}
</style>
