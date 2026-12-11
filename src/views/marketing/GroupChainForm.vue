<template>
  <div class="page-container">
    <el-page-header icon="ArrowLeft" content="团购接龙" class="page-header" @back="handleBack" />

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
            <el-upload class="image-upload" action="#" :auto-upload="false" :show-file-list="false">
              <div v-if="form.image" class="image-preview">
                <img :src="form.image" />
              </div>
              <div v-else class="upload-placeholder">
                <el-icon :size="28"><Plus /></el-icon>
                <p>上传图片</p>
              </div>
            </el-upload>
            <div class="upload-tip">建议尺寸 750*420px，支持 JPG/PNG，大小不超过 2M</div>
          </el-form-item>
          <el-form-item label="活动预告设置">
            <el-radio-group v-model="form.previewType">
              <el-radio value="publish">发布成功后预告</el-radio>
              <el-radio value="before">
                活动开始前
                <el-input-number v-model="form.previewHours" :min="1" :max="168" :controls="false" style="width: 80px" />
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
          <el-form-item label="接龙商品">
            <el-button type="primary" link @click="handleAddGoods">
              <el-icon><Plus /></el-icon>添加商品
            </el-button>
            <span class="form-tip">已添加 {{ form.goodsList.length }} 个商品</span>
          </el-form-item>
        </el-form>
        <el-table :data="form.goodsList" border style="width: 100%; margin-top: 8px">
          <el-table-column type="index" label="序号" width="60" align="center" />
          <el-table-column label="商品名称" min-width="180">
            <template #default="{ row }">
              <el-input v-model="row.name" size="small" placeholder="请选择商品" />
            </template>
          </el-table-column>
          <el-table-column label="商品编码" width="140">
            <template #default="{ row }">
              <el-input v-model="row.code" size="small" placeholder="商品编码" />
            </template>
          </el-table-column>
          <el-table-column label="接龙价(元)" width="130">
            <template #default="{ row }">
              <el-input-number v-model="row.chainPrice" :min="0.01" :precision="2" size="small" style="width: 110px" />
            </template>
          </el-table-column>
          <el-table-column label="成团人数" width="120">
            <template #default="{ row }">
              <el-input-number v-model="row.groupSize" :min="2" :max="9999" size="small" style="width: 100px" />
            </template>
          </el-table-column>
          <el-table-column label="每人限购" width="120">
            <template #default="{ row }">
              <el-input-number v-model="row.limitCount" :min="0" :max="999" size="small" style="width: 100px" />
            </template>
          </el-table-column>
          <el-table-column label="库存" width="120">
            <template #default="{ row }">
              <el-input-number v-model="row.stock" :min="0" :max="999999" size="small" style="width: 100px" />
            </template>
          </el-table-column>
          <el-table-column label="操作" width="80" align="center">
            <template #default="{ $index }">
              <el-button type="danger" link size="small" @click="form.goodsList.splice($index, 1)">移除</el-button>
            </template>
          </el-table-column>
        </el-table>

        <el-form :model="form" label-width="120px" label-position="right" style="margin-top: 20px">
          <el-form-item label="接龙有效期">
            <el-radio-group v-model="form.validityType">
              <el-radio value="activity">与活动时间一致</el-radio>
              <el-radio value="custom">
                自定义
                <el-input-number v-model="form.validityHours" :min="1" :max="720" :controls="false" style="width: 80px" />
                小时
              </el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="模拟成团">
            <el-switch v-model="form.simulateGroup" />
            <span class="form-tip">开启后，未成团的活动将在结束时自动模拟成团</span>
          </el-form-item>
          <el-form-item label="活动结束倒计时">
            <el-switch v-model="form.countdownEnable" />
            <span class="form-tip">开启后，顾客端将展示活动结束倒计时</span>
          </el-form-item>
        </el-form>
      </div>

      <div class="form-footer">
        <el-button type="primary" :loading="saving" @click="handleSave">保存</el-button>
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

import ScopePicker from '@/components/business/ScopePicker.vue'
const router = useRouter()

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

interface ChainGoodsItem {
  name: string
  code: string
  chainPrice: number
  groupSize: number
  limitCount: number
  stock: number
}

const form = reactive({
  name: '',
  activityTime: [] as any[],
  imageType: '系统默认图片',
  image: '',
  previewType: 'publish',
  previewHours: 24,
  businessType: [] as number[],
  commercialIds: [] as string[],
  shopType: '全部店铺',
  selectedShops: [] as string[],
  goodsList: [] as ChainGoodsItem[],
  validityType: 'activity',
  validityHours: 24,
  simulateGroup: false,
  countdownEnable: true,
})

function handleAddGoods() {
  form.goodsList.push({
    name: '',
    code: '',
    chainPrice: 0,
    groupSize: 10,
    limitCount: 0,
    stock: 0,
  })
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
  if (!form.goodsList.length) {
    ElMessage.warning('请添加至少一个接龙商品')
    return
  }
  if (form.goodsList.some(g => !g.name || !g.chainPrice || !g.groupSize)) {
    ElMessage.warning('请完善商品名称、接龙价和成团人数')
    return
  }
  saving.value = true
  setTimeout(() => {
    saving.value = false
    ElMessage.success('保存成功')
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
    height: 112px;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    &:hover {
      border-color: #409EFF;
    }
  }
}
.image-preview {
  width: 100%;
  height: 100%;
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}
.upload-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #8c939d;
  font-size: 12px;
  p {
    margin: 4px 0 0;
  }
}
.upload-tip {
  font-size: 12px;
  color: #909399;
  margin-top: 6px;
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
