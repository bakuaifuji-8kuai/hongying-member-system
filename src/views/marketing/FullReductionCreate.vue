<template>
  <div class="page-container">
    <el-page-header icon="ArrowLeft" content="满减/满折" class="page-header" @back="handleBack" />

    <div class="create-form">
      <div class="form-section">
        <div class="section-title">基本信息</div>
        <el-form :model="form" label-width="120px" label-position="right">
          <el-form-item label="活动名称">
            <el-input v-model="form.name" placeholder="活动名称在顾客端显示" style="width: 400px" maxlength="30" show-word-limit />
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
            <el-upload class="activity-image-upload" action="#" :auto-upload="false" :show-file-list="false">
              <div v-if="form.image" class="image-preview">
                <img :src="form.image" />
              </div>
              <div v-else class="upload-placeholder">
                <el-icon :size="28"><Plus /></el-icon>
                <p>上传图片</p>
              </div>
            </el-upload>
            <div class="upload-tip">建议尺寸 750*300px，支持 JPG/PNG，大小不超过 2M</div>
          </el-form-item>
          <el-form-item label="活动预告设置">
            <el-radio-group v-model="form.previewType">
              <el-radio-button label="发布成功后就进行活动预告" />
              <el-radio-button label="活动开始前N小时进行活动预告" />
              <el-radio-button label="不进行活动预告" />
            </el-radio-group>
          </el-form-item>
          <el-form-item v-if="form.previewType === '活动开始前N小时进行活动预告'" label="">
            <el-input-number v-model="form.previewHours" :min="1" :max="168" :controls="false" style="width: 120px" />
            <span class="unit">小时</span>
          </el-form-item>
          <ScopePicker :model-value="scopeModel" @change="onScopeChange" />
        </el-form>
      </div>

      <div class="form-section">
        <div class="section-title">活动规则</div>
        <el-form :model="form" label-width="120px" label-position="right">
          <el-form-item label="优惠类型">
            <el-radio-group v-model="form.discountType">
              <el-radio-button label="满N元减" />
              <el-radio-button label="满N件减" />
              <el-radio-button label="满N元折" />
              <el-radio-button label="满N件折" />
            </el-radio-group>
          </el-form-item>
          <el-form-item label="优惠方式">
            <el-radio-group v-model="form.discountMode">
              <el-radio-button label="普通优惠（单层级）" />
              <el-radio-button label="阶梯优惠（多层级）" />
            </el-radio-group>
          </el-form-item>
          <el-form-item label="优惠规则">
            <el-table :data="form.discountRules" border size="small" style="width: 100%">
              <el-table-column label="层级" type="index" width="60" align="center" />
              <el-table-column :label="form.discountType.includes('元') ? '满足金额(元)' : '满足件数'" min-width="160">
                <template #default="{ row }">
                  <el-input-number v-model="row.threshold" :min="0" :precision="form.discountType.includes('元') ? 2 : 0" size="small" style="width: 140px" />
                </template>
              </el-table-column>
              <el-table-column :label="form.discountType.includes('减') ? '优惠金额(元)' : '优惠折扣'" min-width="160">
                <template #default="{ row }">
                  <el-input-number v-model="row.discount" :min="0" :precision="form.discountType.includes('减') ? 2 : 1" :max="form.discountType.includes('折') ? 9.9 : 99999" size="small" style="width: 140px" />
                  <span style="margin-left: 4px">{{ form.discountType.includes('减') ? '元' : '折' }}</span>
                </template>
              </el-table-column>
              <el-table-column label="操作" width="100" align="center">
                <template #default="{ $index }">
                  <el-button v-if="form.discountMode === '阶梯优惠（多层级）' || form.discountRules.length > 1" type="danger" link size="small" @click="form.discountRules.splice($index, 1)">删除</el-button>
                </template>
              </el-table-column>
            </el-table>
            <el-button v-if="form.discountMode === '阶梯优惠（多层级）'" type="primary" plain size="small" style="margin-top: 10px" @click="handleAddRule">
              <el-icon><Plus /></el-icon>添加层级
            </el-button>
          </el-form-item>
          <el-form-item label="活动商品">
            <el-radio-group v-model="form.goodsScope">
              <el-radio-button label="全部商品参加" />
              <el-radio-button label="指定范围参加" />
              <el-radio-button label="指定范围不参加" />
            </el-radio-group>
          </el-form-item>
          <el-form-item v-if="form.goodsScope !== '全部商品参加'" label="">
            <el-button type="primary" link>选择商品范围</el-button>
            <span class="form-tip">已选择 0 个商品</span>
          </el-form-item>
          <el-form-item label="叠加规则">
            <el-radio-group v-model="form.overlayRule">
              <el-radio value="allow">允许与其他优惠叠加</el-radio>
              <el-radio value="forbid">不允许与其他优惠叠加</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="活动结束倒计时">
            <el-switch v-model="form.countdownEnable" />
            <span class="form-tip">开启后，顾客端将显示活动结束倒计时</span>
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
import { ref, reactive, watch } from 'vue'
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
  previewType: '不进行活动预告',
  previewHours: 24,
  businessType: [] as number[],
  commercialIds: [] as string[],
  shopType: '全部店铺',
  selectedShops: [] as string[],
  discountType: '满N元减',
  discountMode: '普通优惠（单层级）',
  discountRules: [
    { threshold: 200, discount: 20 },
  ] as Array<{ threshold: number; discount: number }>,
  goodsScope: '全部商品参加',
  overlayRule: 'forbid',
  countdownEnable: false,
})

watch(() => form.discountMode, (newVal) => {
  if (newVal === '普通优惠（单层级）' && form.discountRules.length > 1) {
    form.discountRules = [form.discountRules[0]]
  }
})

function handleAddRule() {
  form.discountRules.push({ threshold: 0, discount: 0 })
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
  if (form.discountRules.length === 0) {
    ElMessage.warning('请至少添加一条优惠规则')
    return
  }
  if (form.discountRules.some(r => !r.threshold || !r.discount)) {
    ElMessage.warning('请填写完整的优惠规则')
    return
  }
  saving.value = true
  setTimeout(() => {
    saving.value = false
        // 提交审核
    auditStore.submit({
      bizType: '互动活动',
      name: form.name || '未命名',
      applyer: 'admin',
      targetModule: 'FullReduction',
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
.activity-image-upload {
  .el-upload {
    border: 1px dashed #d9d9d9;
    border-radius: 6px;
    cursor: pointer;
    width: 200px;
    height: 80px;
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
