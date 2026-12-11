<template>
  <div class="page-container">
    <div class="filter-bar">
      <span class="page-title">优惠券订单设置</span>
      <el-button type="primary" @click="handleSave">
        <el-icon><component :is="'Check'" /></el-icon>
        <span>保存</span>
      </el-button>
    </div>

    <div class="table-container">
      <el-form :model="form" label-width="160px" style="max-width: 720px">
        <el-form-item label="优惠券核销规则">
          <el-radio-group v-model="form.verifyRule">
            <el-radio value="order">按订单核销</el-radio>
            <el-radio value="goods">按商品核销</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="退券规则">
          <el-radio-group v-model="form.refundRule">
            <el-radio value="auto">自动退券</el-radio>
            <el-radio value="manual">人工审核退券</el-radio>
            <el-radio value="none">不退券</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="叠加规则">
          <el-checkbox-group v-model="form.stackRules">
            <el-checkbox value="memberDiscount">会员折扣</el-checkbox>
            <el-checkbox value="points">积分抵扣</el-checkbox>
            <el-checkbox value="fullReduce">满减活动</el-checkbox>
          </el-checkbox-group>
        </el-form-item>
        <el-form-item label="过期提醒">
          <el-switch v-model="form.expireReminder" active-text="开启" inactive-text="关闭" />
          <span v-if="form.expireReminder" class="unit-text">到期前</span>
          <el-input-number v-if="form.expireReminder" v-model="form.reminderDays" :min="1" :max="7" />
          <span v-if="form.expireReminder" class="unit-text">天提醒</span>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSave">
            <el-icon><component :is="'Check'" /></el-icon>
            <span>保存</span>
          </el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { ElMessage } from 'element-plus'

const form = reactive({
  verifyRule: 'order',
  refundRule: 'auto',
  stackRules: ['memberDiscount', 'points'],
  expireReminder: true,
  reminderDays: 3,
})

function handleSave() {
  ElMessage.success('优惠券订单设置保存成功')
}
function handleReset() {
  form.verifyRule = 'order'
  form.refundRule = 'auto'
  form.stackRules = ['memberDiscount', 'points']
  form.expireReminder = true
  form.reminderDays = 3
  ElMessage.info('已重置')
}
</script>

<style scoped lang="scss">
.page-title {
  font-size: 16px;
  font-weight: 600;
}
.unit-text {
  margin: 0 8px;
  color: #606266;
}
</style>
