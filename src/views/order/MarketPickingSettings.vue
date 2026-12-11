<template>
  <div class="page-container">
    <div class="filter-bar">
      <span class="page-title">超市拣货设置</span>
      <el-button type="primary" @click="handleSave">
        <el-icon><component :is="'Check'" /></el-icon>
        <span>保存</span>
      </el-button>
    </div>

    <div class="table-container">
      <el-form :model="form" label-width="160px" style="max-width: 720px">
        <el-form-item label="拣货模式">
          <el-radio-group v-model="form.pickMode">
            <el-radio value="single">一单到底</el-radio>
            <el-radio value="aggregate">聚合拣货</el-radio>
            <el-radio value="zone">分区拣货</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="拣货顺序">
          <el-select v-model="form.pickOrder" placeholder="请选择拣货顺序" style="width: 240px">
            <el-option label="按商品分类" value="category" />
            <el-option label="按货架位置" value="shelf" />
            <el-option label="按订单顺序" value="order" />
          </el-select>
        </el-form-item>
        <el-form-item label="缺货处理">
          <el-radio-group v-model="form.outOfStockRule">
            <el-radio value="refund">自动退款缺货商品</el-radio>
            <el-radio value="replace">推荐替换商品</el-radio>
            <el-radio value="contact">联系顾客确认</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="打印设置">
          <el-switch v-model="form.autoPrint" active-text="自动打印拣货单" inactive-text="不自动打印" />
        </el-form-item>
        <el-form-item v-if="form.autoPrint" label="打印机">
          <el-select v-model="form.printer" placeholder="请选择打印机" style="width: 240px">
            <el-option label="前台打印机" value="front" />
            <el-option label="后场打印机" value="back" />
            <el-option label="仓库打印机" value="warehouse" />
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
  pickMode: 'zone',
  pickOrder: 'shelf',
  outOfStockRule: 'contact',
  autoPrint: true,
  printer: 'back',
})

function handleSave() {
  ElMessage.success('超市拣货设置保存成功')
}
function handleReset() {
  form.pickMode = 'zone'
  form.pickOrder = 'shelf'
  form.outOfStockRule = 'contact'
  form.autoPrint = true
  form.printer = 'back'
  ElMessage.info('已重置')
}
</script>

<style scoped lang="scss">
.page-title {
  font-size: 16px;
  font-weight: 600;
}
</style>
