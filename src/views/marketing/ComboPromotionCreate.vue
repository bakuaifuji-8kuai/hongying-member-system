<template>
  <div class="page-container">
    <el-page-header icon="ArrowLeft" content="组合促销" class="page-header" @back="handleBack" />

    <div class="create-form">
      <div class="form-section">
        <div class="section-title">基本信息</div>
        <el-form :model="form" label-width="120px" label-position="right">
          <el-form-item label="活动名称">
            <el-input v-model="form.name" placeholder="活动名称在顾客端显示" style="width: 400px" maxlength="30" show-word-limit />
          </el-form-item>
          <el-form-item label="活动时间">
            <el-date-picker
              v-model="form.activityTimeRange"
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
            <div class="upload-tip">建议尺寸 750*400px，支持 JPG/PNG，大小不超过 2M</div>
          </el-form-item>
          <el-form-item label="活动预告设置">
            <el-radio-group v-model="form.previewType">
              <el-radio value="publish">发布成功后就进行活动预告</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="">
            <el-radio-group v-model="form.previewType">
              <el-radio value="hours">
                活动开始前
                <el-input-number v-model="form.previewHours" :min="1" :max="168" :controls="false" style="width: 100px" />
                小时进行活动预告
              </el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="">
            <el-radio-group v-model="form.previewType">
              <el-radio value="none">不进行活动预告</el-radio>
            </el-radio-group>
          </el-form-item>
          <ScopePicker :model-value="scopeModel" @change="onScopeChange" />
        </el-form>
      </div>

      <div class="form-section">
        <div class="section-title">活动规则</div>
        <el-form :model="form" label-width="120px" label-position="right">
          <el-form-item label="促销类型">
            <el-radio-group v-model="form.promotionType">
              <el-radio-button label="N件一口价" />
              <el-radio-button label="N件组合促销" />
            </el-radio-group>
          </el-form-item>
          <el-form-item label="件数N">
            <el-input-number v-model="form.pieceCount" :min="2" :max="99" :controls="false" style="width: 120px" />
            <span class="unit">件</span>
          </el-form-item>
          <el-form-item label="活动商品">
            <el-button type="primary" link @click="goodsDialogVisible = true">选择商品</el-button>
            <span class="form-tip">已选择 {{ selectedGoods.length }} 个商品（至少选择{{ form.pieceCount }}件）</span>
          </el-form-item>
          <el-form-item v-if="selectedGoods.length > 0" label="">
            <el-table :data="selectedGoods" border size="small" style="width: 100%">
              <el-table-column type="index" label="序号" width="60" align="center" />
              <el-table-column prop="code" label="商品编码" width="120" />
              <el-table-column prop="name" label="商品名称" min-width="200" show-overflow-tooltip />
              <el-table-column prop="spec" label="规格" width="120" />
              <el-table-column prop="price" label="售价(元)" width="100" align="right" />
              <el-table-column label="操作" width="80" align="center">
                <template #default="{ $index }">
                  <el-button type="danger" link size="small" @click="selectedGoods.splice($index, 1)">移除</el-button>
                </template>
              </el-table-column>
            </el-table>
          </el-form-item>
          <el-form-item v-if="form.promotionType === 'N件一口价'" label="组合价格">
            <el-input-number v-model="form.comboPrice" :min="0" :max="99999" :precision="2" :controls="false" style="width: 160px" />
            <span class="unit">元</span>
          </el-form-item>
          <el-form-item v-if="form.promotionType === 'N件组合促销'" label="组合折扣">
            <el-input-number v-model="form.comboDiscount" :min="0" :max="10" :precision="1" :controls="false" style="width: 160px" />
            <span class="unit">折</span>
          </el-form-item>
          <el-form-item label="每人限购">
            <el-input-number v-model="form.perLimit" :min="0" :max="999" :controls="false" style="width: 120px" />
            <span class="unit">件（0表示不限）</span>
          </el-form-item>
          <el-form-item label="活动结束倒计时">
            <el-switch v-model="form.countdownEnable" />
            <span class="form-tip">开启后顾客端展示活动结束倒计时</span>
          </el-form-item>
        </el-form>
      </div>

      <div class="form-footer">
        <el-button type="primary" :loading="saving" @click="handleSave">提交审核</el-button>
        <el-button @click="handleBack">取消</el-button>
      </div>
    </div>

    <el-dialog v-model="goodsDialogVisible" title="选择商品" width="800px">
      <div class="goods-search-bar">
        <el-input v-model="goodsSearchKeyword" placeholder="请输入商品名称或编码搜索" style="width: 300px" clearable />
        <el-button type="primary" @click="handleSearchGoods">搜索</el-button>
      </div>
      <el-table
        :data="goodsList"
        border
        height="400"
        @selection-change="handleGoodsSelectionChange"
      >
        <el-table-column type="selection" width="50" />
        <el-table-column prop="code" label="商品编码" width="120" />
        <el-table-column prop="name" label="商品名称" min-width="200" show-overflow-tooltip />
        <el-table-column prop="spec" label="规格" width="120" />
        <el-table-column prop="price" label="售价(元)" width="100" align="right" />
        <el-table-column prop="stock" label="库存" width="80" align="center" />
      </el-table>
      <template #footer>
        <el-button @click="goodsDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleConfirmGoods">确定</el-button>
      </template>
    </el-dialog>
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
const storeDialogVisible = ref(false)
const shopDialogVisible = ref(false)
const goodsDialogVisible = ref(false)
const storeTreeRef = ref()
const shopTreeRef = ref()
const selectedStores = ref<any[]>([])
const selectedStoreIds = ref<number[]>([])
const selectedShops = ref<any[]>([])
const selectedShopIds = ref<number[]>([])
const selectedGoods = ref<any[]>([])
const tempSelectedGoods = ref<any[]>([])
const goodsSearchKeyword = ref('')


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
  activityTimeRange: [],
  imageType: '系统默认图片',
  image: '',
  previewType: 'publish',
  previewHours: 24,
  businessType: [] as number[],
  commercialIds: [] as string[],
  shopType: '全部店铺',
  selectedShops: [] as string[],
  promotionType: 'N件一口价',
  pieceCount: 2,
  comboPrice: 0,
  comboDiscount: 8,
  perLimit: 0,
  countdownEnable: false,
})

const goodsList = ref([
  { code: 'G001', name: '夏季纯棉T恤', spec: 'M', price: 99.0, stock: 500 },
  { code: 'G002', name: '护肤三件套', spec: '套装', price: 399.0, stock: 300 },
  { code: 'G003', name: '可口可乐330ml', spec: '24罐装', price: 59.0, stock: 1000 },
  { code: 'G004', name: '维达抽纸3层120抽', spec: '24包装', price: 49.0, stock: 800 },
  { code: 'G005', name: '小米电视55寸', spec: '55英寸', price: 2199.0, stock: 50 },
  { code: 'G006', name: '华为无线耳机', spec: '标准版', price: 499.0, stock: 200 },
  { code: 'G007', name: '三只松鼠坚果礼盒', spec: '1.5kg装', price: 128.0, stock: 600 },
  { code: 'G008', name: '飞科电动牙刷', spec: '充电款', price: 89.0, stock: 400 },
  { code: 'G009', name: '罗菲琳口红', spec: '正红色', price: 159.0, stock: 350 },
  { code: 'G010', name: '海尔电饭煲', spec: '4L', price: 269.0, stock: 120 },
])

function handleBack() {
  router.back()
}

function handleConfirmStores() {
  const nodes = storeTreeRef.value.getCheckedNodes()
  selectedStores.value = nodes
  selectedStoreIds.value = nodes.map((n: any) => n.id)
  storeDialogVisible.value = false
}

function handleConfirmShops() {
  const nodes = shopTreeRef.value.getCheckedNodes()
  selectedShops.value = nodes
  selectedShopIds.value = nodes.map((n: any) => n.id)
  shopDialogVisible.value = false
}

function handleSearchGoods() {
  ElMessage.info('搜索商品')
}

function handleGoodsSelectionChange(selection: any[]) {
  tempSelectedGoods.value = selection
}

function handleConfirmGoods() {
  selectedGoods.value = [...tempSelectedGoods.value]
  goodsDialogVisible.value = false
  ElMessage.success(`已选择 ${selectedGoods.value.length} 个商品`)
}

function handleSave() {
  if (!form.name) {
    ElMessage.warning('请输入活动名称')
    return
  }
  if (!form.activityTimeRange || form.activityTimeRange.length !== 2) {
    ElMessage.warning('请选择活动时间')
    return
  }
  if (selectedGoods.value.length < form.pieceCount) {
    ElMessage.warning(`请至少选择 ${form.pieceCount} 个活动商品`)
    return
  }
  if (form.promotionType === 'N件一口价' && !form.comboPrice) {
    ElMessage.warning('请输入组合价格')
    return
  }
  if (form.promotionType === 'N件组合促销' && !form.comboDiscount) {
    ElMessage.warning('请输入组合折扣')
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
      targetModule: 'ComboPromotion',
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
    height: 107px;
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
.goods-search-bar {
  margin-bottom: 12px;
  display: flex;
  gap: 10px;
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
