<template>
  <div class="page-container">
    <div class="filter-bar">
      <span class="page-title">购百订单设置</span>
      <el-button type="primary" @click="handleSave">
        <el-icon><component :is="'Check'" /></el-icon>
        <span>保存</span>
      </el-button>
    </div>

    <div class="table-container">
      <el-form :model="form" label-width="160px" style="max-width: 720px">
        <el-form-item label="自动确认收货时间">
          <el-input-number v-model="form.autoConfirmDays" :min="1" :max="30" />
          <span class="unit-text">天</span>
        </el-form-item>
        <el-form-item label="售后有效期">
          <el-input-number v-model="form.afterSaleDays" :min="1" :max="90" />
          <span class="unit-text">天</span>
        </el-form-item>
        <el-form-item label="取消规则">
          <el-radio-group v-model="form.cancelRule">
            <el-radio value="beforePay">付款前可取消</el-radio>
            <el-radio value="beforeShip">发货前可取消</el-radio>
            <el-radio value="notAllow">不允许取消</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="发票设置">
          <el-switch v-model="form.invoiceEnabled" active-text="开启" inactive-text="关闭" />
        </el-form-item>
        <el-form-item v-if="form.invoiceEnabled" label="默认发票类型">
          <el-select v-model="form.invoiceType" placeholder="请选择发票类型" style="width: 240px">
            <el-option label="电子普通发票" value="电子普通发票" />
            <el-option label="增值税专用发票" value="增值税专用发票" />
          </el-select>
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
  autoConfirmDays: 7,
  afterSaleDays: 15,
  cancelRule: 'beforeShip',
  invoiceEnabled: true,
  invoiceType: '电子普通发票',
})

function handleSave() {
  ElMessage.success('购百订单设置保存成功')
}
function handleReset() {
  form.autoConfirmDays = 7
  form.afterSaleDays = 15
  form.cancelRule = 'beforeShip'
  form.invoiceEnabled = true
  form.invoiceType = '电子普通发票'
  ElMessage.info('已重置')
}
</script>

<style scoped lang="scss">
.page-title {
  font-size: 16px;
  font-weight: 600;
}
.unit-text {
  margin-left: 8px;
  color: #606266;
}
</style>
