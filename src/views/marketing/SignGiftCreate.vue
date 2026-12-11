<template>
  <div class="page-container">
    <el-page-header icon="ArrowLeft" content="签到有礼" class="page-header" @back="handleBack" />

    <div class="create-form">
      <div class="form-section">
        <div class="section-title">基本信息</div>
        <el-form :model="form" label-width="120px" label-position="right">
          <el-form-item label="活动名称">
            <el-input v-model="form.name" placeholder="请输入活动名称" style="width: 400px" maxlength="30" show-word-limit />
          </el-form-item>
          <el-form-item label="活动时间">
            <el-date-picker
              v-model="form.activityTime"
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
            <el-upload class="image-upload" action="#" :auto-upload="false" :show-file-list="false">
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
              <el-radio-button label="发布成功后预告" />
              <el-radio-button label="活动开始前N小时预告" />
              <el-radio-button label="不预告" />
            </el-radio-group>
          </el-form-item>
          <el-form-item v-if="form.previewType === '活动开始前N小时预告'" label="">
            <el-input-number v-model="form.previewHours" :min="1" :max="168" :controls="false" style="width: 120px" />
            <span class="unit">小时</span>
          </el-form-item>
          <ScopePicker :model-value="scopeModel" @change="onScopeChange" />
        </el-form>
      </div>

      <div class="form-section">
        <div class="section-title">活动规则</div>
        <el-form :model="form" label-width="120px" label-position="right">
          <el-form-item label="签到类型">
            <el-checkbox-group v-model="form.signType">
              <el-checkbox label="每日签到" />
              <el-checkbox label="连续签到" />
            </el-checkbox-group>
          </el-form-item>
          <el-form-item label="签到奖励设置">
            <div class="reward-table-wrapper">
              <el-table :data="rewardList" border size="default" style="width: 100%">
                <el-table-column label="奖励类型" width="160" align="center">
                  <template #default="{ row }">
                    <el-tag size="small">{{ row.type }}</el-tag>
                  </template>
                </el-table-column>
                <el-table-column label="奖励内容" min-width="200">
                  <template #default="{ row }">
                    <template v-if="row.type === '每日签到奖励'">
                      <el-input-number v-model="row.dailyPoints" :min="0" :controls="false" style="width: 120px" />
                      <span class="unit">积分/天</span>
                    </template>
                    <template v-else>
                      连续签到第
                      <el-input-number v-model="row.continuousDays" :min="1" :max="365" :controls="false" style="width: 100px" />
                      天，奖励
                      <el-select v-model="row.rewardType" style="width: 120px; margin: 0 8px">
                        <el-option label="积分" value="积分" />
                        <el-option label="优惠券" value="优惠券" />
                        <el-option label="实物" value="实物" />
                      </el-select>
                      <el-input v-model="row.rewardContent" placeholder="奖励内容" style="width: 180px; margin-left: 8px" />
                    </template>
                  </template>
                </el-table-column>
                <el-table-column label="操作" width="100" align="center">
                  <template #default="{ row, $index }">
                    <el-button v-if="row.type !== '每日签到奖励'" type="danger" link size="small" @click="removeReward($index)">删除</el-button>
                  </template>
                </el-table-column>
              </el-table>
              <div class="reward-add-btn">
                <el-button type="primary" plain @click="addContinuousReward">
                  <el-icon><Plus /></el-icon>添加连续签到奖励
                </el-button>
              </div>
            </div>
          </el-form-item>
          <el-form-item label="补签设置">
            <el-switch v-model="form.makeupEnable" />
            <span class="form-tip" v-if="!form.makeupEnable">开启后，会员可使用积分补签</span>
          </el-form-item>
          <el-form-item v-if="form.makeupEnable" label="补签消耗积分">
            <el-input-number v-model="form.makeupPoints" :min="1" :max="9999" :controls="false" style="width: 120px" />
            <span class="unit">积分/次</span>
          </el-form-item>
          <el-form-item v-if="form.makeupEnable" label="每月补签上限">
            <el-input-number v-model="form.makeupLimit" :min="1" :max="31" :controls="false" style="width: 120px" />
            <span class="unit">次</span>
          </el-form-item>
          <el-form-item label="活动结束倒计时">
            <el-switch v-model="form.countdownEnable" />
            <span class="form-tip">开启后，活动页面展示活动结束倒计时</span>
          </el-form-item>
        </el-form>
      </div>

      <div class="form-footer">
        <el-button type="primary" :loading="saving" @click="handleSave">提交审核</el-button>
        <el-button @click="handleBack">取消</el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { ArrowLeft, Plus } from '@element-plus/icons-vue'
import { useAuditStore } from '@/stores/audit'

import ScopePicker from '@/components/business/ScopePicker.vue'
const router = useRouter()
const auditStore = useAuditStore()

const saving = ref(false)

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
  activityTime: [],
  imageType: '系统默认图片',
  image: '',
  previewType: '发布成功后预告',
  previewHours: 24,
  businessType: [] as number[],
  commercialIds: [] as string[],
  shopType: '全部店铺',
  selectedShops: [] as string[],
  signType: ['每日签到', '连续签到'],
  makeupEnable: false,
  makeupPoints: 10,
  makeupLimit: 5,
  countdownEnable: true,
})

interface RewardItem {
  type: string
  dailyPoints?: number
  continuousDays?: number
  rewardType?: string
  rewardContent?: string
}

const rewardList = ref<RewardItem[]>([
  { type: '每日签到奖励', dailyPoints: 5 },
  { type: '连续签到奖励', continuousDays: 7, rewardType: '积分', rewardContent: '50积分' },
  { type: '连续签到奖励', continuousDays: 30, rewardType: '积分', rewardContent: '200积分' },
])

function addContinuousReward() {
  rewardList.value.push({
    type: '连续签到奖励',
    continuousDays: 7,
    rewardType: '积分',
    rewardContent: '',
  })
}

function removeReward(index: number) {
  rewardList.value.splice(index, 1)
}

function handleBack() {
  router.back()
}

function handleSave() {
  if (!form.name) {
    ElMessage.warning('请输入活动名称')
    return
  }
  if (!form.activityTime || form.activityTime.length !== 2) {
    ElMessage.warning('请选择活动时间')
    return
  }
  saving.value = true
  setTimeout(() => {
    saving.value = false
        // 提交审核
    auditStore.submit({
      bizType: '积分活动',
      name: form.name || '未命名',
      applyer: 'admin',
      targetModule: 'SignGift',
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
.image-upload {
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
.reward-table-wrapper {
  width: 100%;
}
.reward-add-btn {
  margin-top: 12px;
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
