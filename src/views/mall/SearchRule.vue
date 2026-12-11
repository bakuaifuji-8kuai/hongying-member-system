<template>
  <div class="page-container">
    <div class="page-title">搜索规则</div>
    <div class="table-container">
      <el-form :model="form" label-width="140px" style="max-width: 760px">
        <el-form-item label="搜索排序规则">
          <el-radio-group v-model="form.sortRule">
            <el-radio label="default">默认排序</el-radio>
            <el-radio label="sales">销量优先</el-radio>
            <el-radio label="price_asc">价格从低到高</el-radio>
            <el-radio label="price_desc">价格从高到低</el-radio>
            <el-radio label="new">新品优先</el-radio>
            <el-radio label="price_sales">价格最低→销量最高</el-radio>
            <el-radio label="sales_price">销量最高→价格最低</el-radio>
          </el-radio-group>
          <div class="rule-tip" v-if="form.sortRule === 'price_sales'" style="color: #909399; font-size: 12px; margin-top: 4px">当以低价格为排序条件时，如遇价格相同，销量越高排序越前</div>
          <div class="rule-tip" v-if="form.sortRule === 'sales_price'" style="color: #909399; font-size: 12px; margin-top: 4px">当以高销量为排序条件时，如遇销量相同，价格越低排序越前</div>
        </el-form-item>
        <el-form-item label="筛选条件">
          <el-checkbox-group v-model="form.filters">
            <el-checkbox label="category">分类</el-checkbox>
            <el-checkbox label="price">价格区间</el-checkbox>
            <el-checkbox label="brand">品牌</el-checkbox>
            <el-checkbox label="store">门店</el-checkbox>
            <el-checkbox label="stock">仅看有货</el-checkbox>
          </el-checkbox-group>
        </el-form-item>
        <el-form-item label="联想词设置">
          <el-switch v-model="form.suggestEnabled" active-text="开启" inactive-text="关闭" />
        </el-form-item>
        <el-form-item label="联想词数量">
          <el-slider v-model="form.suggestCount" :min="1" :max="10" show-stops style="width: 300px" />
        </el-form-item>
        <el-form-item label="敏感词过滤">
          <el-input v-model="form.sensitiveWords" type="textarea" :rows="4" placeholder="请输入敏感词，多个以英文逗号分隔" />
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

const form = reactive({
  sortRule: 'default',
  filters: ['category', 'price', 'brand', 'stock'],
  suggestEnabled: true,
  suggestCount: 5,
  sensitiveWords: '假货,高仿,违法,色情,赌博',
})

function handleSave() {
  ElMessage.success('搜索规则保存成功')
}

function handleReset() {
  form.sortRule = 'default'
  form.filters = ['category', 'price', 'brand', 'stock']
  form.suggestEnabled = true
  form.suggestCount = 5
  form.sensitiveWords = '假货,高仿,违法,色情,赌博'
  ElMessage.info('已重置')
}
</script>
