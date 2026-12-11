<template>
  <div class="page-container">
    <div class="filter-bar">
      <span class="page-title">超市小票设置</span>
      <el-button type="primary" @click="handleSave">
        <el-icon><component :is="'Check'" /></el-icon>
        <span>保存</span>
      </el-button>
    </div>

    <div class="table-container">
      <el-form :model="form" label-width="160px" style="max-width: 720px">
        <el-form-item label="小票标题">
          <el-input v-model="form.title" placeholder="请输入小票标题" style="width: 320px" />
        </el-form-item>
        <el-form-item label="打印内容">
          <el-checkbox-group v-model="form.printItems">
            <el-checkbox value="storeName">门店名称</el-checkbox>
            <el-checkbox value="orderNo">订单号</el-checkbox>
            <el-checkbox value="goodsList">商品清单</el-checkbox>
            <el-checkbox value="amount">金额明细</el-checkbox>
            <el-checkbox value="payType">支付方式</el-checkbox>
            <el-checkbox value="time">交易时间</el-checkbox>
          </el-checkbox-group>
        </el-form-item>
        <el-form-item label="打印机设置">
          <el-select v-model="form.printer" placeholder="请选择打印机" style="width: 240px">
            <el-option label="小票打印机-前台" value="front" />
            <el-option label="小票打印机-收银台" value="cashier" />
            <el-option label="小票打印机-后场" value="back" />
          </el-select>
        </el-form-item>
        <el-form-item label="二维码">
          <el-switch v-model="form.qrcodeEnabled" active-text="显示" inactive-text="不显示" />
        </el-form-item>
        <el-form-item v-if="form.qrcodeEnabled" label="二维码内容">
          <el-radio-group v-model="form.qrcodeType">
            <el-radio value="official">官方小程序</el-radio>
            <el-radio value="order">订单详情页</el-radio>
            <el-radio value="custom">自定义链接</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item v-if="form.qrcodeEnabled && form.qrcodeType === 'custom'" label="自定义链接">
          <el-input v-model="form.qrcodeUrl" placeholder="请输入二维码链接" style="width: 320px" />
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
  title: '天心阁古玩城',
  printItems: ['storeName', 'orderNo', 'goodsList', 'amount', 'payType', 'time'],
  printer: 'cashier',
  qrcodeEnabled: true,
  qrcodeType: 'official',
  qrcodeUrl: '',
})

function handleSave() {
  ElMessage.success('超市小票设置保存成功')
}
function handleReset() {
  form.title = '天心阁古玩城'
  form.printItems = ['storeName', 'orderNo', 'goodsList', 'amount', 'payType', 'time']
  form.printer = 'cashier'
  form.qrcodeEnabled = true
  form.qrcodeType = 'official'
  form.qrcodeUrl = ''
  ElMessage.info('已重置')
}
</script>

<style scoped lang="scss">
.page-title {
  font-size: 16px;
  font-weight: 600;
}
</style>
