<template>
  <div class="page-container">
    <el-page-header icon="ArrowLeft" content="问卷调查" class="page-header" @back="handleBack" />

    <div class="create-form">
      <div class="form-section">
        <div class="section-title">基本信息</div>
        <el-form :model="form" label-width="120px" label-position="right">
          <el-form-item label="活动名称">
            <el-input v-model="form.name" placeholder="活动名称在顾客端显示" style="width: 400px" maxlength="30" show-word-limit />
          </el-form-item>
          <el-form-item label="活动时间">
            <el-date-picker
              v-model="form.activityRange"
              type="datetimerange"
              range-separator="至"
              start-placeholder="开始时间"
              end-placeholder="结束时间"
              style="width: 500px"
            />
          </el-form-item>
          <el-form-item label="活动页面图片">
            <el-radio-group v-model="form.imageType">
              <el-radio-button label="无图片样式" />
              <el-radio-button label="系统默认图片" />
              <el-radio-button label="自定义图片" />
            </el-radio-group>
          </el-form-item>
          <el-form-item v-if="form.imageType === '自定义图片'" label="">
            <el-upload class="survey-image-upload" action="#" :auto-upload="false" :show-file-list="false">
              <div v-if="form.image" class="image-preview">
                <img :src="form.image" />
              </div>
              <div v-else class="upload-placeholder">
                <el-icon :size="28"><Plus /></el-icon>
                <p>上传图片</p>
              </div>
            </el-upload>
            <div class="upload-tip">建议尺寸 750*400px，支持 JPG/PNG，大小不超过 2M</div>
          </el-form-item>
          <el-form-item label="活动预告设置">
            <el-radio-group v-model="form.previewType">
              <el-radio value="publish">发布成功后预告</el-radio>
              <el-radio value="before">
                活动开始前
                <el-input-number v-model="form.previewHours" :min="1" :max="168" :controls="false" style="width: 100px" />
                小时预告
              </el-radio>
              <el-radio value="none">不预告</el-radio>
            </el-radio-group>
          </el-form-item>
          <ScopePicker :model-value="scopeModel" @change="onScopeChange" />
        </el-form>
      </div>

      <div class="form-section">
        <div class="section-title">活动规则</div>
        <el-form :model="form" label-width="120px" label-position="right">
          <el-form-item label="问卷题目设置">
            <div class="question-toolbar">
              <el-button type="primary" plain size="small" @click="handleAddQuestion('single')">
                <el-icon><Plus /></el-icon>单选题
              </el-button>
              <el-button type="success" plain size="small" @click="handleAddQuestion('multiple')">
                <el-icon><Plus /></el-icon>多选题
              </el-button>
              <el-button type="warning" plain size="small" @click="handleAddQuestion('text')">
                <el-icon><Plus /></el-icon>填空题
              </el-button>
              <el-button type="info" plain size="small" @click="handleAddQuestion('score')">
                <el-icon><Plus /></el-icon>评分题
              </el-button>
              <span class="form-tip" style="margin-left: 8px">共 {{ form.questions.length }} 道题</span>
            </div>
            <div v-for="(q, qIdx) in form.questions" :key="qIdx" class="question-item">
              <div class="question-header">
                <span class="question-index">第 {{ qIdx + 1 }} 题</span>
                <el-tag size="small" :type="questionTagType(q.type)">{{ questionTypeText(q.type) }}</el-tag>
                <el-input v-model="q.title" placeholder="请输入题目内容" style="flex: 1; margin-left: 12px" size="small" />
                <div class="question-actions">
                  <el-button link size="small" :disabled="qIdx === 0" @click="moveUp(qIdx)">
                    <el-icon><ArrowUp /></el-icon>
                  </el-button>
                  <el-button link size="small" :disabled="qIdx === form.questions.length - 1" @click="moveDown(qIdx)">
                    <el-icon><ArrowDown /></el-icon>
                  </el-button>
                  <el-button type="danger" link size="small" @click="form.questions.splice(qIdx, 1)">
                    <el-icon><Delete /></el-icon>
                  </el-button>
                </div>
              </div>
              <div v-if="q.type === 'single' || q.type === 'multiple'" class="question-options">
                <div v-for="(opt, oIdx) in q.options" :key="oIdx" class="option-row">
                  <span class="option-label">{{ String.fromCharCode(65 + oIdx) }}.</span>
                  <el-input v-model="q.options[oIdx]" placeholder="请输入选项内容" style="flex: 1" size="small" />
                  <el-button type="danger" link size="small" @click="q.options.splice(oIdx, 1)">
                    <el-icon><Delete /></el-icon>
                  </el-button>
                </div>
                <el-button type="primary" link size="small" @click="q.options.push('')">
                  <el-icon><Plus /></el-icon>添加选项
                </el-button>
              </div>
              <div v-else-if="q.type === 'text'" class="form-tip" style="padding-left: 80px">
                填空题：用户可自由填写文本
              </div>
              <div v-else-if="q.type === 'score'" class="score-setting">
                <span>最高分：</span>
                <el-input-number v-model="q.maxScore" :min="1" :max="10" :controls="false" style="width: 100px" />
                <span class="form-tip" style="margin-left: 8px">分（用户可在 1 ~ {{ q.maxScore }} 分之间评分）</span>
              </div>
            </div>
            <el-empty v-if="!form.questions.length" description="暂无题目，请点击上方按钮添加" :image-size="80" />
          </el-form-item>

          <el-form-item label="参与奖励设置">
            <el-radio-group v-model="form.rewardType" @change="resetReward">
              <el-radio value="none">无奖励</el-radio>
              <el-radio value="point">积分</el-radio>
              <el-radio value="coupon">优惠券</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item v-if="form.rewardType === 'point'" label="">
            <el-input-number v-model="form.rewardPoint" :min="1" :max="99999" :controls="false" style="width: 120px" />
            <span class="unit">积分</span>
            <span class="form-tip" style="margin-left: 8px">完成问卷后发放</span>
          </el-form-item>
          <el-form-item v-if="form.rewardType === 'coupon'" label="">
            <el-button type="primary" link @click="couponDialogVisible = true">选择优惠券</el-button>
            <span v-if="form.rewardCoupon" class="selected-coupon">{{ form.rewardCoupon.name }}</span>
            <span v-else class="form-tip" style="margin-left: 8px">请选择奖励优惠券</span>
          </el-form-item>

          <el-form-item label="每人限答次数">
            <el-input-number v-model="form.limitPerUser" :min="1" :max="99" :controls="false" style="width: 120px" />
            <span class="unit">次</span>
          </el-form-item>

          <el-form-item label="活动结束倒计时">
            <el-switch v-model="form.countdownEnable" />
            <span class="form-tip" style="margin-left: 10px">开启后，活动页面将展示倒计时</span>
          </el-form-item>
        </el-form>
      </div>

      <div class="form-footer">
        <el-button type="primary" :loading="saving" @click="handleSave">提交审核</el-button>
        <el-button @click="handleBack">取消</el-button>
      </div>
    </div>

    <el-dialog v-model="couponDialogVisible" title="选择优惠券" width="720px">
      <el-table
        :data="couponOptions"
        border
        stripe
        highlight-current-row
        @current-change="handleCouponCurrentChange"
        style="width: 100%"
      >
        <el-table-column prop="code" label="券编码" width="120" align="center" />
        <el-table-column prop="name" label="优惠券名称" min-width="200" />
        <el-table-column prop="amount" label="面额(元)" width="120" align="center" />
        <el-table-column prop="validity" label="有效期" width="180" align="center" />
      </el-table>
      <template #footer>
        <el-button @click="couponDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmCoupon">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { ArrowLeft, Plus, Delete, ArrowUp, ArrowDown } from '@element-plus/icons-vue'
import { useAuditStore } from '@/stores/audit'

import ScopePicker from '@/components/business/ScopePicker.vue'
const router = useRouter()
const auditStore = useAuditStore()

const saving = ref(false)
const storeDialogVisible = ref(false)
const shopDialogVisible = ref(false)
const couponDialogVisible = ref(false)
const storeTreeRef = ref()
const shopTreeRef = ref()
const selectedStores = ref<number[]>([])
const selectedShops = ref<number[]>([])

type QuestionType = 'single' | 'multiple' | 'text' | 'score'

interface SurveyQuestion {
  type: QuestionType
  title: string
  options: string[]
  maxScore: number
}

interface CouponItem {
  code: string
  name: string
  amount: number
  validity: string
}


/** ScopePicker 双向绑定对象 */
const scopeModel = reactive({
  businessType: [] as number[],
  commercialIds: [] as string[],
  shopType: '全部店铺' as '全部店铺' | '指定店铺',
  selectedShops: [] as string[],
})
function onScopeChange(val: typeof scopeModel) {
  scopeModel.businessType = val.businessType
  scopeModel.commercialIds = val.commercialIds
  scopeModel.shopType = val.shopType
  scopeModel.selectedShops = val.selectedShops
  form.businessType = val.businessType
  form.commercialIds = val.commercialIds
  form.shopType = val.shopType
  form.selectedShops = val.selectedShops
}

const form = reactive({
  name: '',
  activityRange: [] as any[],
  imageType: '系统默认图片',
  image: '',
  previewType: 'publish',
  previewHours: 24,
  businessType: [] as number[],
  commercialIds: [] as string[],
  shopType: '全部店铺',
  selectedShops: [] as string[],
  questions: [] as SurveyQuestion[],
  rewardType: 'none' as 'none' | 'point' | 'coupon',
  rewardPoint: 50,
  rewardCoupon: null as CouponItem | null,
  limitPerUser: 1,
  countdownEnable: true,
})

const tempCoupon = ref<CouponItem | null>(null)
const couponOptions = ref<CouponItem[]>([
  { code: 'Q001', name: '新人立减10元券', amount: 10, validity: '2026-12-31' },
  { code: 'Q002', name: '满200减30券', amount: 30, validity: '2026-09-30' },
  { code: 'Q003', name: '会员专属50元券', amount: 50, validity: '2026-08-31' },
  { code: 'Q004', name: '美妆品类满减券', amount: 20, validity: '2026-10-31' },
])

function questionTypeText(type: QuestionType): string {
  const map: Record<QuestionType, string> = {
    single: '单选题',
    multiple: '多选题',
    text: '填空题',
    score: '评分题',
  }
  return map[type]
}

function questionTagType(type: QuestionType): 'primary' | 'success' | 'warning' | 'info' {
  const map: Record<QuestionType, 'primary' | 'success' | 'warning' | 'info'> = {
    single: 'primary',
    multiple: 'success',
    text: 'warning',
    score: 'info',
  }
  return map[type]
}

function handleAddQuestion(type: QuestionType) {
  const question: SurveyQuestion = {
    type,
    title: '',
    options: (type === 'single' || type === 'multiple') ? ['', ''] : [],
    maxScore: type === 'score' ? 5 : 0,
  }
  form.questions.push(question)
}

function moveUp(idx: number) {
  if (idx > 0) {
    const temp = form.questions[idx]
    form.questions[idx] = form.questions[idx - 1]
    form.questions[idx - 1] = temp
  }
}

function moveDown(idx: number) {
  if (idx < form.questions.length - 1) {
    const temp = form.questions[idx]
    form.questions[idx] = form.questions[idx + 1]
    form.questions[idx + 1] = temp
  }
}

function resetReward() {
  form.rewardPoint = 50
  form.rewardCoupon = null
}

function handleCouponCurrentChange(row: CouponItem | null) {
  tempCoupon.value = row
}

function confirmCoupon() {
  if (!tempCoupon.value) {
    ElMessage.warning('请选择一张优惠券')
    return
  }
  form.rewardCoupon = { ...tempCoupon.value }
  couponDialogVisible.value = false
  ElMessage.success('优惠券已选择')
}

function handleBack() {
  router.back()
}

function handleSave() {
  if (!form.name) {
    ElMessage.warning('请输入活动名称')
    return
  }
  if (!form.activityRange || form.activityRange.length === 0) {
    ElMessage.warning('请选择活动时间')
    return
  }
  if (form.questions.length === 0) {
    ElMessage.warning('请至少添加一道问卷题目')
    return
  }
  for (let i = 0; i < form.questions.length; i++) {
    const q = form.questions[i]
    if (!q.title.trim()) {
      ElMessage.warning(`请填写第 ${i + 1} 题的题目内容`)
      return
    }
    if (q.type === 'single' || q.type === 'multiple') {
      const validOpts = q.options.filter(o => o.trim())
      if (validOpts.length < 2) {
        ElMessage.warning(`第 ${i + 1} 题至少需要 2 个有效选项`)
        return
      }
    }
  }
  saving.value = true
  setTimeout(() => {
    saving.value = false
        // 提交审核
    auditStore.submit({
      bizType: '互动活动',
      name: form.name || '未命名',
      applyer: 'admin',
      targetModule: 'Survey',
      payloadData: { ...form },
    })
    ElMessage.success('已提交审核，等待审批')
    router.back()
  }, 800)
}
</script>

<style scoped lang="scss">
.page-header {
  background: #fff;
  padding: 12px 20px;
  margin-bottom: 12px;
  border-radius: 4px;
}
.create-form {
  background: #fff;
  padding: 20px;
  border-radius: 4px;
}
.form-section {
  margin-bottom: 32px;
  &:last-of-type {
    margin-bottom: 0;
  }
}
.section-title {
  font-size: 16px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 1px solid #ebeef5;
}
.survey-image-upload {
  .el-upload {
    border: 1px dashed #d9d9d9;
    border-radius: 6px;
    cursor: pointer;
    width: 200px;
    height: 106px;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    &:hover { border-color: #409EFF; }
  }
}
.image-preview {
  width: 100%;
  height: 100%;
  img { width: 100%; height: 100%; object-fit: cover; }
}
.upload-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #8c939d;
  font-size: 12px;
  p { margin: 4px 0 0; }
}
.upload-tip {
  font-size: 12px;
  color: #909399;
  margin-top: 6px;
}
.unit {
  margin-left: 6px;
  color: #606266;
}
.form-tip {
  margin-left: 10px;
  font-size: 12px;
  color: #909399;
}
.selected-coupon {
  margin-left: 10px;
  padding: 2px 8px;
  background: #ecf5ff;
  color: #409EFF;
  border-radius: 4px;
  font-size: 12px;
}
.question-toolbar {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}
.question-item {
  padding: 16px;
  margin-bottom: 12px;
  background: #f9fafc;
  border-radius: 4px;
  border: 1px solid #ebeef5;
}
.question-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}
.question-index {
  font-weight: 600;
  color: #303133;
  white-space: nowrap;
}
.question-actions {
  display: flex;
  align-items: center;
  gap: 4px;
}
.question-options {
  padding-left: 80px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.option-row {
  display: flex;
  align-items: center;
  gap: 8px;
}
.option-label {
  width: 24px;
  color: #606266;
  font-weight: 500;
}
.score-setting {
  padding-left: 80px;
  display: flex;
  align-items: center;
}
.form-footer {
  text-align: center;
  padding-top: 24px;
  border-top: 1px solid #ebeef5;
  margin-top: 32px;
  .el-button {
    width: 120px;
    margin: 0 10px;
  }
}
</style>
