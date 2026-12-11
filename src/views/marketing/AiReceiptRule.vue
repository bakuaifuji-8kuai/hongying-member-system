<template>
  <div class="page-container">
    <div class="table-container">
      <div class="notice-card">
        <h4 class="notice-title">使用须知</h4>
        <ul class="notice-list">
          <li>1、为防止收集他人小票进行积分等钻空子的行为，请根据自身业务情况设置审核规则，<span class="notice-warning">不填写将按参考值进行限制</span>。</li>
          <li>2、顾客在小程序端上传小票后，若消费的店铺已开通 AI 拍小票功能，将校验是否满足 AI 拍小票审核的规则，并排除重复积分以及积分预警等风险情况，满足则将自动为顾客积分。</li>
          <li>3、当顾客上传小票识别时，仅当 AI 识别小票成功且自动为会员积分时，才扣除 1 次次数。</li>
        </ul>
      </div>

      <div class="rule-form">
        <el-form :model="form" label-width="380px" :disabled="!isEditing">
          <el-form-item label="单张小票实收金额，超过">
            <div class="form-item-row">
              <el-input-number v-model="form.singleReceiptLimit" :min="0" :max="999999" style="width: 120px" />
              <span class="unit">元，AI识别小票成功后不自动积分。</span>
            </div>
          </el-form-item>
          <el-form-item label="顾客当日AI拍小票自动积分次数，超过">
            <div class="form-item-row">
              <el-input-number v-model="form.dailyCountLimit" :min="0" :max="999" style="width: 120px" />
              <span class="unit">次，不使用AI自动识别小票，需人工审核。</span>
            </div>
          </el-form-item>
          <el-form-item label="顾客当周AI拍小票自动积分次数，超过">
            <div class="form-item-row">
              <el-input-number v-model="form.weeklyCountLimit" :min="0" :max="999" style="width: 120px" />
              <span class="unit">次，不使用AI自动识别小票，需人工审核。</span>
            </div>
          </el-form-item>
          <el-form-item label="顾客当月AI拍小票自动积分次数，超过">
            <div class="form-item-row">
              <el-input-number v-model="form.monthlyCountLimit" :min="0" :max="999" style="width: 120px" />
              <span class="unit">次，不使用AI自动识别小票，需人工审核。</span>
            </div>
          </el-form-item>
          <el-form-item label="顾客当日AI拍小票自动积分数，超过">
            <div class="form-item-row">
              <el-input-number v-model="form.dailyPointLimit" :min="0" :max="99999" style="width: 120px" />
              <span class="unit">分，不使用AI自动识别小票，需人工审核。</span>
            </div>
          </el-form-item>
          <el-form-item label="顾客当周AI拍小票自动积分数，超过">
            <div class="form-item-row">
              <el-input-number v-model="form.weeklyPointLimit" :min="0" :max="99999" style="width: 120px" />
              <span class="unit">分，不使用AI自动识别小票，需人工审核。</span>
            </div>
          </el-form-item>
          <el-form-item label="顾客当月AI拍小票自动积分数，超过">
            <div class="form-item-row">
              <el-input-number v-model="form.monthlyPointLimit" :min="0" :max="99999" style="width: 120px" />
              <span class="unit">分，不使用AI自动识别小票，需人工审核。</span>
            </div>
          </el-form-item>
        </el-form>
      </div>

      <div class="rule-form repeat-form">
        <h5 class="repeat-title">重复识别规则</h5>
        <el-form :model="form" label-width="380px" :disabled="!isEditing">
          <el-form-item label="同一用户在同一店铺、同一消费时间段">
            <div class="form-item-row">
              <el-input-number v-model="form.repeatSeconds" :min="1" :max="9999" style="width: 120px" />
              <span class="unit">秒内有多笔相同金额的积分记录时，系统将判定为重复积分，需人工审核。</span>
            </div>
          </el-form-item>
        </el-form>
      </div>

      <div class="action-area">
        <el-button v-if="!isEditing" type="primary" @click="handleEdit">编辑</el-button>
        <template v-else>
          <el-button @click="handleCancel">取消</el-button>
          <el-button type="primary" @click="handleSave">保存</el-button>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'

const isEditing = ref(false)

const form = reactive({
  singleReceiptLimit: 10000,
  dailyCountLimit: 8,
  weeklyCountLimit: 50,
  monthlyCountLimit: 100,
  dailyPointLimit: 5000,
  weeklyPointLimit: 5000,
  monthlyPointLimit: 5000,
  repeatSeconds: 30,
})

const originalForm = reactive({ ...form })

function handleEdit() {
  isEditing.value = true
}

function handleCancel() {
  Object.assign(form, originalForm)
  isEditing.value = false
}

function handleSave() {
  Object.assign(originalForm, form)
  isEditing.value = false
  ElMessage.success('保存成功')
}
</script>

<style scoped lang="scss">
.notice-card {
  background: #fffbe6;
  border: 1px solid #ffe58f;
  border-radius: 4px;
  padding: 16px;
  margin-bottom: 20px;
}

.notice-title {
  margin: 0 0 12px;
  font-size: 14px;
  font-weight: 600;
  color: #d48806;
}

.notice-list {
  margin: 0;
  padding-left: 20px;
  font-size: 13px;
  color: #666;
  line-height: 1.8;

  .notice-warning {
    color: #ff4d4f;
    font-weight: 500;
  }
}

.rule-form {
  background: #fff;
  border-radius: 4px;
  padding: 24px;
}

.repeat-form {
  margin-top: 20px;
}

.repeat-title {
  margin: 0 0 24px;
  font-size: 14px;
  font-weight: 600;
  color: #303133;
  padding-left: 8px;
  border-left: 4px solid #409EFF;
}

.form-item-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.unit {
  color: #606266;
  font-size: 13px;
}

.action-area {
  display: flex;
  justify-content: center;
  margin-top: 20px;
}
</style>
