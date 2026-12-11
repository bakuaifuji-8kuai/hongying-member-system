<template>
  <div class="page-container">
    <el-form :model="form" label-width="150px">
      <el-form-item label="* 是否开启交易">
        <el-switch v-model="form.enableTrade" />
      </el-form-item>
      <el-form-item label="交易超时时间(分钟)">
        <el-input-number v-model="form.timeoutMinutes" :min="5" :max="1440" />
      </el-form-item>
      <el-form-item label="自动取消时间(分钟)">
        <el-input-number v-model="form.autoCancelMinutes" :min="5" :max="1440" />
      </el-form-item>
      <el-form-item label="自动确认收货时间(天)">
        <el-input-number v-model="form.autoConfirmDays" :min="1" :max="30" />
      </el-form-item>
      <el-form-item label="支持支付方式">
        <el-checkbox-group v-model="form.payMethods">
          <el-checkbox label="微信支付" value="wechat" />
          <el-checkbox label="支付宝" value="alipay" />
          <el-checkbox label="银行卡" value="bank" />
          <el-checkbox label="钱包余额" value="wallet" />
        </el-checkbox-group>
      </el-form-item>
      <el-form-item label="是否允许匿名评价">
        <el-switch v-model="form.allowAnonymousComment" />
      </el-form-item>
      <el-form-item label="评价默认展示天数">
        <el-input-number v-model="form.commentDisplayDays" :min="1" :max="365" />
      </el-form-item>
    </el-form>
    <div class="action-bar" style="margin-top: 20px">
      <el-button type="primary" @click="handleSave">保存配置</el-button>
      <el-button @click="handleReset">重置</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { ElMessage } from 'element-plus'

const form = reactive({
  enableTrade: true,
  timeoutMinutes: 30,
  autoCancelMinutes: 15,
  autoConfirmDays: 7,
  payMethods: ['wechat', 'alipay'],
  allowAnonymousComment: true,
  commentDisplayDays: 30,
})

const originalForm = { ...form }

function handleSave() {
  ElMessage.success('交易配置保存成功')
}

function handleReset() {
  Object.assign(form, originalForm)
  ElMessage.info('已重置为默认配置')
}
</script>