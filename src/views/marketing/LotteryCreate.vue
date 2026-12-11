<template>
  <div class="page-container lottery-create-page">
    <el-page-header icon="ArrowLeft" content="抽奖活动" class="page-header" @back="handleBack" />

    <!-- 基本信息 -->
    <div class="form-section">
      <div class="section-title">基本信息</div>
      <div class="basic-info-wrap">
        <div class="preview-area">
          <div class="preview-box">
            <div class="preview-wheel" :class="wheelGridClass">
              <div v-for="i in gridCount" :key="i" class="wheel-seg" :style="getSegStyle(i)">
                <span class="seg-label">{{ getSegLabel(i) }}</span>
              </div>
              <div class="wheel-center">
                <div class="wheel-btn">
                  <span>立即抽奖</span>
                  <span class="chance" v-if="form.dailyLimit > 0">剩余{{ form.dailyLimit }}次</span>
                </div>
              </div>
            </div>
            <div class="preview-footer">{{ form.name || '活动名称' }}</div>
            <div class="preview-record">中奖记录</div>
          </div>
        </div>
        <div class="form-area">
          <el-form :model="form" :rules="basicRules" ref="basicFormRef" label-width="110px">
            <el-form-item label="抽奖样式" prop="style">
              <el-radio-group v-model="form.style">
                <el-radio value="大转盘">大转盘</el-radio>
                <el-radio value="九宫格">九宫格</el-radio>
                <el-radio value="开盲盒">开盲盒</el-radio>
                <el-radio value="拆红包">拆红包</el-radio>
              </el-radio-group>
            </el-form-item>
            <el-form-item label="活动名称" prop="name">
              <el-input v-model="form.name" placeholder="仅用于后台展示和搜索" maxlength="20" show-word-limit style="width: 360px" />
            </el-form-item>
            <el-form-item label="活动标题" prop="title">
              <el-input v-model="form.title" placeholder="该文案在顾客端活动详情页展示" maxlength="20" show-word-limit style="width: 360px" />
              <div class="form-tip">建议活动名称与活动标题保持一致</div>
            </el-form-item>
            <el-form-item label="活动副标题" prop="subTitle">
              <el-input v-model="form.subTitle" placeholder="该文案在顾客端活动详情页展示" maxlength="20" show-word-limit style="width: 360px" />
            </el-form-item>
            <el-form-item label="活动时间" prop="dateRange">
              <el-date-picker v-model="form.dateRange" type="datetimerange" range-separator="至"
                start-placeholder="请选择开始时间" end-placeholder="请选择结束时间" style="width: 360px" />
            </el-form-item>
            <ScopePicker :model-value="scopeModel" @change="onScopeChange" />
            <el-form-item label="活动对象" prop="target">
              <el-radio-group v-model="form.target">
                <el-radio value="全部会员">全部会员</el-radio>
                <el-radio value="指定会员等级">指定会员等级</el-radio>
                <el-radio value="指定会员群">指定会员群</el-radio>
                <el-radio value="指定会员群组">指定会员群组</el-radio>
              </el-radio-group>
            </el-form-item>
            <el-form-item v-if="form.target === '指定会员等级'" label="">
              <el-select v-model="form.targetDetail" placeholder="请选择会员等级" style="width: 240px" multiple>
                <el-option label="普通会员" value="普通会员" />
                <el-option label="银卡会员" value="银卡会员" />
                <el-option label="金卡会员" value="金卡会员" />
                <el-option label="钻石会员" value="钻石会员" />
              </el-select>
            </el-form-item>
            <el-form-item v-if="form.target === '指定会员群'" label="">
              <el-select v-model="form.targetDetail" placeholder="请选择会员群" style="width: 240px" multiple>
                <el-option label="新会员" value="新会员" />
                <el-option label="活跃会员" value="活跃会员" />
                <el-option label="沉睡会员" value="沉睡会员" />
              </el-select>
            </el-form-item>
            <el-form-item v-if="form.target === '指定会员群组'" label="">
              <el-select v-model="form.targetDetail" placeholder="请选择会员群组" style="width: 240px" multiple>
                <el-option label="高价值群组" value="高价值群组" />
                <el-option label="家庭群组" value="家庭群组" />
                <el-option label="母婴群组" value="母婴群组" />
              </el-select>
            </el-form-item>
            <el-form-item label="活动规则" prop="ruleDesc">
              <el-input v-model="form.ruleDesc" type="textarea" :rows="3" placeholder="该文案在顾客端活动详情页展示" style="width: 360px" />
            </el-form-item>
          </el-form>
        </div>
      </div>
    </div>

    <!-- 奖品设置 -->
    <div class="form-section">
      <div class="section-title">奖品设置</div>
      <el-form :model="form" label-width="110px">
        <el-form-item label="背景图片">
          <el-upload class="bg-upload" action="#" :auto-upload="false" :show-file-list="false" :on-change="handleBgUpload">
            <div v-if="form.bgImage" class="bg-preview">
              <img :src="form.bgImage" />
            </div>
            <div v-else class="upload-placeholder">
              <el-icon :size="28"><Plus /></el-icon>
              <p>添加图片</p>
            </div>
          </el-upload>
          <div class="form-tip-block">
            未设置背景图片时显示系统默认背景图；<br />
            自定义背景图时系统将不显示活动标题与副标题，请将标题与副标题文案直接设计至自定义图片内；<br />
            建议宽高750*1624像素，支持jpg、jpeg、png格式。
          </div>
        </el-form-item>
        <el-form-item label="抽奖转盘样式" required>
          <el-radio-group v-model="form.gridStyle">
            <el-radio value="四格">四格</el-radio>
            <el-radio value="六格">六格</el-radio>
            <el-radio value="八格">八格</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="奖品" required>
          <el-button type="primary" link @click="handleAddPrize">添加奖品</el-button>
          <span class="form-tip">若添加的奖品数量未达{{ form.gridStyle === '四格' ? 4 : form.gridStyle === '六格' ? 6 : 8 }}个，剩余空位将显示[未中奖设置]的内容</span>
        </el-form-item>
        <el-form-item v-if="form.prizes.length" label="">
          <el-table :data="form.prizes" border size="small" style="width: 100%">
            <el-table-column type="index" label="序号" width="60" align="center" />
            <el-table-column label="奖品名称" min-width="140">
              <template #default="{ row }">
                <el-input v-model="row.name" size="small" placeholder="请输入奖品名称" />
              </template>
            </el-table-column>
            <el-table-column label="奖品类型" width="140">
              <template #default="{ row }">
                <el-select v-model="row.type" size="small" style="width: 120px">
                  <el-option label="优惠券" value="优惠券" />
                  <el-option label="积分" value="积分" />
                  <el-option label="实物奖品" value="实物奖品" />
                  <el-option label="谢谢参与" value="谢谢参与" />
                </el-select>
              </template>
            </el-table-column>
            <el-table-column label="奖品数量" width="120">
              <template #default="{ row }">
                <el-input-number v-model="row.total" :min="row.type === '谢谢参与' ? 0 : 1" size="small" style="width: 100px" />
              </template>
            </el-table-column>
            <el-table-column label="中奖概率(%)" width="140">
              <template #default="{ row }">
                <el-input-number v-model="row.probability" :min="0" :max="100" :precision="2" size="small" style="width: 120px" />
              </template>
            </el-table-column>
            <el-table-column label="操作" width="80" align="center">
              <template #default="{ $index }">
                <el-button type="danger" link size="small" @click="form.prizes.splice($index, 1)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
          <div class="probability-tip">
            总中奖率：
            <span :style="{ color: totalProbability === 100 ? '#67c23a' : '#f56c6c', fontWeight: 'bold' }">
              {{ totalProbability.toFixed(2) }}%
            </span>
          </div>
        </el-form-item>
      </el-form>
    </div>

    <!-- 未中奖设置 -->
    <div class="form-section">
      <div class="section-title">未中奖设置</div>
      <el-form :model="form" label-width="110px">
        <el-form-item label="名称" required>
          <el-input v-model="form.noPrizeName" placeholder="请输入未中奖名称" maxlength="10" show-word-limit style="width: 360px" />
        </el-form-item>
        <el-form-item label="图片">
          <el-upload class="single-upload" action="#" :auto-upload="false" :show-file-list="false" :on-change="handleNoPrizeUpload">
            <div v-if="form.noPrizeImg" class="single-preview">
              <img :src="form.noPrizeImg" />
            </div>
            <div v-else class="upload-placeholder">
              <el-icon :size="28"><Plus /></el-icon>
              <p>添加图片</p>
            </div>
          </el-upload>
          <div class="form-tip-block">
            需上传1:1的图片，建议尺寸200*200像素，支持jpg、jpeg、png格式；若未配置则使用默认图片
          </div>
        </el-form-item>
      </el-form>
    </div>

    <!-- 活动规则 -->
    <div class="form-section">
      <div class="section-title">活动规则</div>
      <el-form :model="form" label-width="140px">
        <el-form-item label="会员抽奖次数" required>
          <el-radio-group v-model="form.chanceMode">
            <el-radio value="限制">限制</el-radio>
            <el-radio value="不限制">不限制</el-radio>
          </el-radio-group>
        </el-form-item>
        <template v-if="form.chanceMode === '限制'">
          <el-form-item label="">
            <el-checkbox v-model="form.chanceDailyEnabled">活动期间限制</el-checkbox>
            <el-input-number v-model="form.chanceDaily" :min="0" :controls="false" style="width: 100px; margin: 0 4px" />
            <span class="unit">次</span>
          </el-form-item>
          <el-form-item label="">
            <el-checkbox v-model="form.chanceWeeklyEnabled">每自然周限制</el-checkbox>
            <el-input-number v-model="form.chanceWeekly" :min="0" :controls="false" style="width: 100px; margin: 0 4px" />
            <span class="unit">次</span>
          </el-form-item>
          <el-form-item label="">
            <el-checkbox v-model="form.chancePerDayEnabled">每天限制</el-checkbox>
            <el-input-number v-model="form.chancePerDay" :min="0" :controls="false" style="width: 100px; margin: 0 4px" />
            <span class="unit">次</span>
          </el-form-item>
        </template>
        <el-form-item label="中奖概率" required>
          <el-radio-group v-model="form.probabilityMode">
            <el-radio value="随机发放">随机发放</el-radio>
            <el-radio value="按活动时间均匀发放">按活动时间均匀发放</el-radio>
            <el-tooltip content="随机发放：中奖概率随机；按活动时间均匀发放：按时间分配中奖机会" placement="top">
              <el-icon class="help-icon"><QuestionFilled /></el-icon>
            </el-tooltip>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="分享设置">
          <el-checkbox v-model="form.shareEnabled">活动允许分享给好友</el-checkbox>
        </el-form-item>
      </el-form>
    </div>

    <div class="form-footer">
      <el-button type="primary" :loading="saving" @click="handleSave">提交审核</el-button>
      <el-button @click="handleBack">取消</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import { ArrowLeft, Plus, QuestionFilled } from '@element-plus/icons-vue'
import { useAuditStore } from '@/stores/audit'
import ScopePicker from '@/components/business/ScopePicker.vue'

const router = useRouter()
const auditStore = useAuditStore()
const route = useRoute()
const saving = ref(false)
const basicFormRef = ref<FormInstance>()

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
  form.commercialIds = val.commercialIds
  form.stores = val.selectedShops.map(Number)
}

interface PrizeItem {
  name: string
  type: string
  total: number
  probability: number
}

const form = reactive({
  style: '大转盘',
  name: '',
  title: '',
  subTitle: '',
  dateRange: [] as string[],
  commercialIds: [] as string[],
  stores: [] as number[],
  target: '全部会员',
  targetDetail: [] as string[],
  ruleDesc: '',
  bgImage: '',
  gridStyle: '四格',
  prizes: [
    { name: '10元优惠券', type: '优惠券', total: 100, probability: 25 },
    { name: '50积分', type: '积分', total: 500, probability: 25 },
    { name: '精美礼品', type: '实物奖品', total: 50, probability: 20 },
    { name: '谢谢参与', type: '谢谢参与', total: 0, probability: 30 },
  ] as PrizeItem[],
  noPrizeName: '谢谢参与',
  noPrizeImg: '',
  chanceMode: '不限制',
  chanceDailyEnabled: false,
  chanceDaily: 3,
  chanceWeeklyEnabled: false,
  chanceWeekly: 10,
  chancePerDayEnabled: true,
  chancePerDay: 3,
  probabilityMode: '随机发放',
  shareEnabled: false,
  dailyLimit: 3,
})

const basicRules: FormRules = {
  style: [{ required: true, message: '请选择抽奖样式', trigger: 'change' }],
  name: [{ required: true, message: '请输入活动名称', trigger: 'blur' }],
  dateRange: [{ required: true, message: '请选择活动时间', trigger: 'change' }],
  target: [{ required: true, message: '请选择活动对象', trigger: 'change' }],
}

const gridCount = computed(() => {
  if (form.style === '九宫格') return 9
  if (form.style === '开盲盒') return 4
  if (form.style === '拆红包') return 4
  return form.gridStyle === '四格' ? 4 : form.gridStyle === '六格' ? 6 : 8
})

const wheelGridClass = computed(() => `grid-${gridCount.value}`)

function getSegStyle(i: number) {
  const total = gridCount.value
  const angle = 360 / total
  return { transform: `rotate(${angle * (i - 1)}deg)` }
}

function getSegLabel(i: number) {
  const prize = form.prizes[i - 1]
  return prize ? prize.name : form.noPrizeName
}

const totalProbability = computed(() => form.prizes.reduce((s, p) => s + (p.probability || 0), 0))

function handleBack() { router.back() }

function handleBgUpload(file: any) {
  if (file?.raw) {
    const reader = new FileReader()
    reader.onload = (e) => { form.bgImage = e.target?.result as string }
    reader.readAsDataURL(file.raw)
  }
}

function handleNoPrizeUpload(file: any) {
  if (file?.raw) {
    const reader = new FileReader()
    reader.onload = (e) => { form.noPrizeImg = e.target?.result as string }
    reader.readAsDataURL(file.raw)
  }
}

function handleAddPrize() {
  form.prizes.push({ name: '', type: '优惠券', total: 100, probability: 0 })
}

function handleSave() {
  basicFormRef.value?.validate((valid) => {
    if (!valid) return
    if (!form.prizes.length) { ElMessage.warning('请添加奖品'); return }
    if (form.prizes.some(p => !p.name)) { ElMessage.warning('请完善奖品名称'); return }
    if (Math.abs(totalProbability.value - 100) > 0.01 && totalProbability.value > 0) {
      ElMessage.warning(`总中奖率必须等于100%，当前为${totalProbability.value.toFixed(2)}%`)
      return
    }
    saving.value = true
    setTimeout(() => { saving.value = false;     // 提交审核
    auditStore.submit({
      bizType: '互动活动',
      name: form.name || '未命名',
      applyer: 'admin',
      targetModule: 'Lottery',
      payloadData: { ...form },
    })
    ElMessage.success('已提交审核，等待审批') }, 600)
  })
}

// Initialize based on route type
const type = computed(() => Number(route.query.type) || 1)
if (type.value === 1) { /* 免费抽奖 - defaults ok */ }
if (type.value === 2) { form.name = ''; form.chanceMode = '限制'; form.chanceDailyEnabled = true }
if (type.value === 3) { form.name = ''; form.chanceMode = '限制'; form.chanceDailyEnabled = true }
</script>

<style scoped lang="scss">
.page-header {
  background: #fff; padding: 12px 20px; margin-bottom: 12px; border-radius: 4px;
}
.lottery-create-page { background: #f5f7fa; min-height: 100%; }
.form-section {
  background: #fff; padding: 20px; margin-bottom: 12px; border-radius: 4px;
}
.section-title {
  font-size: 15px; font-weight: 600; color: #303133;
  margin-bottom: 16px; padding-bottom: 10px; border-bottom: 1px solid #ebeef5;
}
.basic-info-wrap { display: flex; gap: 24px; }
.preview-area { flex-shrink: 0; width: 300px; }
.form-area { flex: 1; }

.preview-box {
  border: 1px solid #ebeef5; border-radius: 12px; padding: 16px;
  background: linear-gradient(180deg, #fff5f7 0%, #ffe9ed 100%);
  text-align: center;
}
.preview-wheel {
  width: 240px; height: 240px; margin: 0 auto; position: relative;
  border-radius: 50%; background: #fff;
  border: 4px solid #ff6b7a;
}
.wheel-seg {
  position: absolute; width: 50%; height: 50%; left: 50%; top: 0;
  transform-origin: 0% 100%;
  background: linear-gradient(135deg, #ffe0e6, #fff0f2);
  border-right: 1px solid #ffc9d2;
  display: flex; align-items: flex-start; justify-content: center; padding-top: 10px;
}
.wheel-seg:nth-child(even) { background: linear-gradient(135deg, #fff0f2, #ffe0e6); }
.seg-label { font-size: 12px; color: #303133; max-width: 90px; text-align: center; }
.wheel-center {
  position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
  width: 80px; height: 80px; border-radius: 50%;
  background: linear-gradient(135deg, #ff6b7a, #ff4d5e);
  color: #fff; display: flex; flex-direction: column; align-items: center; justify-content: center;
  cursor: pointer; box-shadow: 0 4px 12px rgba(255, 77, 94, 0.4);
  z-index: 2;
}
.wheel-btn { text-align: center; }
.wheel-btn span { display: block; font-size: 14px; font-weight: 600; }
.wheel-btn .chance { font-size: 11px; margin-top: 2px; opacity: 0.9; }
.preview-footer { margin-top: 10px; font-size: 14px; font-weight: 600; color: #303133; }
.preview-record {
  margin-top: 8px; font-size: 12px; color: #909399;
  background: #fff; border-radius: 6px; padding: 6px 12px; display: inline-block;
}

.form-tip { margin-left: 10px; font-size: 12px; color: #909399; }
.form-tip-block { font-size: 12px; color: #909399; margin-top: 8px; line-height: 1.6; }
.unit { margin-left: 6px; color: #606266; }
.help-icon { color: #909399; margin-left: 4px; cursor: help; }

.bg-upload {
  .el-upload {
    border: 1px dashed #d9d9d9; border-radius: 6px; cursor: pointer;
    width: 200px; height: 107px; display: flex; align-items: center; justify-content: center;
    overflow: hidden;
    &:hover { border-color: #409EFF; }
  }
}
.bg-preview {
  width: 100%; height: 100%;
  img { width: 100%; height: 100%; object-fit: cover; }
}
.single-upload {
  .el-upload {
    border: 1px dashed #d9d9d9; border-radius: 6px; cursor: pointer;
    width: 120px; height: 120px; display: flex; align-items: center; justify-content: center;
    overflow: hidden;
    &:hover { border-color: #409EFF; }
  }
}
.single-preview {
  width: 100%; height: 100%;
  img { width: 100%; height: 100%; object-fit: cover; }
}
.upload-placeholder {
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  color: #8c939d; font-size: 12px;
  p { margin: 4px 0 0; }
}
.probability-tip {
  margin-top: 8px; text-align: right; font-size: 12px; color: #606266;
}
.form-footer {
  text-align: center; padding: 24px 0;
  .el-button { width: 120px; margin: 0 10px; }
}
</style>
