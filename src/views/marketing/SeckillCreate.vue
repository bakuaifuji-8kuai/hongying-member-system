<template>
  <div class="page-container">
    <el-page-header icon="ArrowLeft" content="限时秒杀" class="page-header" @back="handleBack" />

    <div class="create-form">
      <div class="form-section">
        <div class="section-title">基本信息</div>
        <el-form :model="form" label-width="140px" label-position="right">
          <el-form-item label="活动名称">
            <el-input v-model="form.name" placeholder="请输入活动名称" style="width: 400px" maxlength="30" show-word-limit />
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
                <el-input-number v-model="form.previewHours" :min="1" :max="720" :controls="false" style="width: 100px" />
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
        <el-form :model="form" label-width="140px" label-position="right">
          <el-form-item label="活动商品">
            <el-button type="primary" link @click="goodsDialogVisible = true">选择商品</el-button>
            <span class="form-tip">已选择 {{ form.goodsList.length }} 个商品</span>
            <div v-if="form.goodsList.length" class="goods-table-wrapper">
              <el-table :data="form.goodsList" border stripe style="width: 100%">
                <el-table-column prop="name" label="商品名称" min-width="180" show-overflow-tooltip />
                <el-table-column prop="code" label="商品编码" width="120" />
                <el-table-column prop="sku" label="规格" width="100" />
                <el-table-column label="原价(元)" width="110" align="right">
                  <template #default="{ row }">{{ row.originPrice }}</template>
                </el-table-column>
                <el-table-column label="秒杀价(元)" width="130">
                  <template #default="{ row }">
                    <el-input-number v-model="row.seckillPrice" :min="0.01" :precision="2" :controls="false" style="width: 100%" />
                  </template>
                </el-table-column>
                <el-table-column label="每人限购" width="120">
                  <template #default="{ row }">
                    <el-input-number v-model="row.perLimit" :min="1" :max="999" :controls="false" style="width: 100%" />
                  </template>
                </el-table-column>
                <el-table-column label="库存" width="120">
                  <template #default="{ row }">
                    <el-input-number v-model="row.stock" :min="1" :max="999999" :controls="false" style="width: 100%" />
                  </template>
                </el-table-column>
                <el-table-column label="操作" width="80" align="center">
                  <template #default="{ $index }">
                    <el-button type="danger" link size="small" @click="form.goodsList.splice($index, 1)">移除</el-button>
                  </template>
                </el-table-column>
              </el-table>
            </div>
          </el-form-item>
          <el-form-item label="活动价格限购">
            <el-radio-group v-model="form.priceLimitType">
              <el-radio-button label="不限购" />
              <el-radio-button label="每人每种商品限购" />
            </el-radio-group>
            <el-input-number
              v-if="form.priceLimitType === '每人每种商品限购'"
              v-model="form.priceLimitCount"
              :min="1"
              :max="999"
              :controls="false"
              style="width: 100px; margin-left: 10px"
            />
            <span v-if="form.priceLimitType === '每人每种商品限购'" class="unit">件</span>
          </el-form-item>
          <el-form-item label="活动结束倒计时">
            <el-switch v-model="form.countdownEnable" />
          </el-form-item>
        </el-form>
      </div>

      <div class="form-footer">
        <el-button type="primary" :loading="saving" @click="handleSave">提交审核</el-button>
        <el-button @click="handleBack">取消</el-button>
      </div>
    </div>

    <el-dialog v-model="goodsDialogVisible" title="选择商品" width="800px" destroy-on-close>
      <div class="goods-picker-search">
        <el-input v-model="goodsSearch" placeholder="请输入商品名称/编码搜索" clearable style="width: 280px" />
      </div>
      <el-table
        :data="filteredGoods"
        border
        height="400"
        row-key="code"
        @selection-change="handleGoodsSelectionChange"
      >
        <el-table-column type="selection" width="50" align="center" reserve-selection />
        <el-table-column prop="code" label="商品编码" width="110" />
        <el-table-column prop="name" label="商品名称" min-width="180" show-overflow-tooltip />
        <el-table-column prop="sku" label="规格" width="100" />
        <el-table-column prop="originPrice" label="原价(元)" width="100" align="right" />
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
import { ref, reactive, computed } from 'vue'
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
const selectedStores = ref<number[]>([])
const selectedShops = ref<number[]>([])
const goodsSearch = ref('')
const selectedGoodsRows = ref<GoodsItem[]>([])

interface GoodsItem {
  code: string
  name: string
  sku: string
  originPrice: number
  stock: number
  seckillPrice?: number
  perLimit?: number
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
  activityRange: [],
  imageType: '系统默认图片',
  image: '',
  previewType: 'publish',
  previewHours: 24,
  businessType: [] as number[],
  commercialIds: [] as string[],
  shopType: '全部店铺',
  selectedShops: [] as string[],
  goodsList: [] as GoodsItem[],
  priceLimitType: '不限购',
  priceLimitCount: 1,
  countdownEnable: true,
})

const storeTree = ref([
  { id: 1, label: '洋湖水街-瑞幸咖啡', children: [] },
  { id: 2, label: '洋湖水街-麦当劳', children: [] },
  { id: 3, label: '洋湖水街-罗森', children: [] },
])

const shopTree = ref([
  { id: 1, label: '超市', children: [] },
  { id: 2, label: '服装', children: [] },
  { id: 3, label: '珠宝', children: [] },
  { id: 4, label: '餐饮', children: [] },
  { id: 5, label: '数码', children: [] },
  { id: 6, label: '化妆品', children: [] },
])

const goodsList = ref<GoodsItem[]>([
  { code: 'G001', name: '夏季纯棉T恤', sku: 'M码', originPrice: 99.0, stock: 500 },
  { code: 'G002', name: '护肤三件套', sku: '套装', originPrice: 399.0, stock: 300 },
  { code: 'G003', name: '可口可乐330ml', sku: '24罐装', originPrice: 59.0, stock: 1000 },
  { code: 'G004', name: '维达抽纸3层120抽', sku: '24包装', originPrice: 49.0, stock: 800 },
  { code: 'G005', name: '小米电视55寸', sku: '55英寸', originPrice: 2199.0, stock: 50 },
  { code: 'G006', name: '华为无线耳机', sku: '标准版', originPrice: 499.0, stock: 200 },
  { code: 'G007', name: '三只松鼠坚果礼盒', sku: '1.5kg装', originPrice: 128.0, stock: 600 },
  { code: 'G008', name: '飞科电动牙刷', sku: '充电款', originPrice: 89.0, stock: 400 },
  { code: 'G009', name: '罗菲琳口红', sku: '正红色', originPrice: 159.0, stock: 350 },
  { code: 'G010', name: '海尔电饭煲', sku: '4L', originPrice: 269.0, stock: 120 },
])

const filteredGoods = computed(() => {
  if (!goodsSearch.value) return goodsList.value
  return goodsList.value.filter(g => g.name.includes(goodsSearch.value) || g.code.includes(goodsSearch.value))
})

function handleBack() {
  router.back()
}

function handleGoodsSelectionChange(rows: GoodsItem[]) {
  selectedGoodsRows.value = rows
}

function handleConfirmGoods() {
  if (!selectedGoodsRows.value.length) {
    ElMessage.warning('请至少选择一个商品')
    return
  }
  let added = 0
  selectedGoodsRows.value.forEach(g => {
    if (!form.goodsList.some(i => i.code === g.code)) {
      form.goodsList.push({
        ...g,
        seckillPrice: g.originPrice,
        perLimit: 1,
      })
      added++
    }
  })
  ElMessage.success(`已添加 ${added} 个商品`)
  goodsDialogVisible.value = false
}

function handleSave() {
  if (!form.name) {
    ElMessage.warning('请输入活动名称')
    return
  }
  if (!form.activityRange || form.activityRange.length !== 2) {
    ElMessage.warning('请选择活动时间')
    return
  }
  if (!form.goodsList.length) {
    ElMessage.warning('请选择活动商品')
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
      targetModule: 'Seckill',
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
.goods-table-wrapper {
  margin-top: 12px;
  width: 100%;
}
.goods-picker-search {
  margin-bottom: 12px;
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
