<template>
  <div class="page-container">
    <el-page-header icon="ArrowLeft" content="商品拼团" class="page-header" @back="handleBack" />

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
            <div class="upload-tip">建议尺寸 750*400px，支持 JPG/PNG，大小不超过 2M</div>
          </el-form-item>
          <el-form-item label="活动预告设置">
            <el-radio-group v-model="form.previewType">
              <el-radio value="publish">发布成功后就进行活动预告</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="">
            <el-radio-group v-model="form.previewType">
              <el-radio value="before">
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
          <el-form-item label="活动商品">
            <el-button type="primary" link @click="goodsDialogVisible = true">选择商品</el-button>
            <span class="form-tip">已选择 {{ form.goodsList.length }} 个商品</span>
            <div v-if="form.goodsList.length" class="goods-table">
              <el-table :data="form.goodsList" border size="small">
                <el-table-column prop="name" label="商品名称" min-width="180" />
                <el-table-column prop="code" label="商品编码" width="120" />
                <el-table-column label="拼团价(元)" width="130">
                  <template #default="{ row }">
                    <el-input-number v-model="row.groupPrice" :min="0.01" :precision="2" size="small" style="width: 110px" />
                  </template>
                </el-table-column>
                <el-table-column label="成团人数" width="110">
                  <template #default="{ row }">
                    <el-input-number v-model="row.groupSize" :min="2" :max="20" size="small" style="width: 90px" />
                  </template>
                </el-table-column>
                <el-table-column label="每人限购" width="110">
                  <template #default="{ row }">
                    <el-input-number v-model="row.perLimit" :min="1" :max="999" size="small" style="width: 90px" />
                  </template>
                </el-table-column>
                <el-table-column label="库存" width="110">
                  <template #default="{ row }">
                    <el-input-number v-model="row.stock" :min="0" size="small" style="width: 90px" />
                  </template>
                </el-table-column>
                <el-table-column label="操作" width="70" align="center">
                  <template #default="{ $index }">
                    <el-button type="danger" link size="small" @click="form.goodsList.splice($index, 1)">移除</el-button>
                  </template>
                </el-table-column>
              </el-table>
            </div>
          </el-form-item>
          <el-form-item label="拼团有效期">
            <el-input-number v-model="form.validHours" :min="1" :max="168" :controls="false" style="width: 120px" />
            <span class="unit">小时</span>
            <span class="form-tip">团长开团后，需在此时限内成团</span>
          </el-form-item>
          <el-form-item label="是否支持模拟成团">
            <el-switch v-model="form.fakeGroup" />
          </el-form-item>
          <el-form-item label="是否支持参团">
            <el-switch v-model="form.allowJoin" />
          </el-form-item>
          <el-form-item label="活动结束倒计时">
            <el-switch v-model="form.countdownEnable" />
            <span class="form-tip">开启后活动页面将展示倒计时</span>
          </el-form-item>
        </el-form>
      </div>

      <div class="form-footer">
        <el-button type="primary" :loading="saving" @click="handleSave">提交审核</el-button>
        <el-button @click="handleBack">取消</el-button>
      </div>
    </div>

    <el-dialog v-model="goodsDialogVisible" title="选择商品" width="800px">
      <div class="goods-search">
        <el-input v-model="goodsSearch" placeholder="请输入商品名称/编码搜索" clearable style="width: 260px" />
      </div>
      <el-table
        :data="filteredGoods"
        border
        height="360"
        @selection-change="handleGoodsSelectionChange"
      >
        <el-table-column type="selection" width="50" align="center" />
        <el-table-column prop="code" label="商品编码" width="120" />
        <el-table-column prop="name" label="商品名称" min-width="180" />
        <el-table-column prop="price" label="原价(元)" width="100" align="right" />
        <el-table-column prop="stock" label="库存" width="100" align="center" />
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
const selectedGoods = ref<any[]>([])
const goodsSearch = ref('')

interface GoodsItem {
  code: string
  name: string
  price: number
  stock: number
  groupPrice: number
  groupSize: number
  perLimit: number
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
  activityTime: [],
  imageType: '系统默认图片',
  image: '',
  previewType: 'publish',
  previewHours: 24,
  businessType: [] as number[],
  commercialIds: [] as string[],
  shopType: '全部店铺',
  selectedShops: [] as string[],
  goodsList: [] as GoodsItem[],
  validHours: 24,
  fakeGroup: false,
  allowJoin: true,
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
  { id: 4, label: '化妆品', children: [] },
  { id: 5, label: '数码', children: [] },
])

const goodsList = ref([
  { code: 'G001', name: '夏季纯棉T恤', price: 199, stock: 500 },
  { code: 'G002', name: '护肤三件套', price: 399, stock: 300 },
  { code: 'G003', name: '可口可乐330ml', price: 59, stock: 1000 },
  { code: 'G004', name: '维达抽纸3层120抽', price: 49, stock: 800 },
  { code: 'G005', name: '小米电视55寸', price: 2199, stock: 50 },
  { code: 'G006', name: '华为无线耳机', price: 499, stock: 200 },
  { code: 'G007', name: '三只松鼠坚果礼盒', price: 128, stock: 600 },
  { code: 'G008', name: '飞科电动牙刷', price: 89, stock: 400 },
  { code: 'G009', name: '罗菲琳口红', price: 159, stock: 350 },
  { code: 'G010', name: '海尔电饭煲', price: 269, stock: 120 },
])

const filteredGoods = computed(() => {
  if (!goodsSearch.value) return goodsList.value
  return goodsList.value.filter(g => g.name.includes(goodsSearch.value) || g.code.includes(goodsSearch.value))
})

function handleBack() {
  router.back()
}

function handleGoodsSelectionChange(rows: any[]) {
  selectedGoods.value = rows
}

function handleConfirmGoods() {
  if (!selectedGoods.value.length) {
    ElMessage.warning('请至少选择一个商品')
    return
  }
  let added = 0
  selectedGoods.value.forEach(g => {
    if (!form.goodsList.some((i: GoodsItem) => i.code === g.code)) {
      form.goodsList.push({
        code: g.code,
        name: g.name,
        price: g.price,
        stock: g.stock,
        groupPrice: g.price,
        groupSize: 3,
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
  if (!form.activityTime || form.activityTime.length !== 2) {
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
      targetModule: 'GroupBuy',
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
.goods-table {
  width: 100%;
  margin-top: 10px;
}
.goods-search {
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
