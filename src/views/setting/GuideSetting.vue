<template>
  <div class="page-container">
    <div class="table-container">
      <h3 class="page-title">导购设置</h3>
      <el-form :model="guideForm" label-width="160px" style="max-width: 640px">
        <el-form-item label="导购绑定规则">
          <el-radio-group v-model="guideForm.bindRule">
            <el-radio value="first">首次添加绑定</el-radio>
            <el-radio value="last">最近服务绑定</el-radio>
            <el-radio value="manual">手动分配绑定</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="业绩归属">
          <el-radio-group v-model="guideForm.performance">
            <el-radio value="bind">按绑定关系归属</el-radio>
            <el-radio value="service">按实际服务归属</el-radio>
            <el-radio value="mixed">混合模式</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="提成比例">
          <el-input v-model="guideForm.commission" style="width: 200px">
            <template #append>%</template>
          </el-input>
        </el-form-item>
        <el-form-item label="会员分配规则">
          <el-radio-group v-model="guideForm.assignRule">
            <el-radio value="avg">平均分配</el-radio>
            <el-radio value="capacity">按承接能力分配</el-radio>
            <el-radio value="active">按活跃度分配</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSave">保存</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { ElMessage } from 'element-plus'

const guideForm = reactive({
  bindRule: 'first',
  performance: 'mixed',
  commission: '2',
  assignRule: 'avg',
})

function handleSave() { ElMessage.success('导购设置已保存') }
function handleReset() {
  guideForm.bindRule = 'first'
  guideForm.performance = 'mixed'
  guideForm.commission = '2'
  guideForm.assignRule = 'avg'
}
</script>
