<template>
  <div class="page-container">
    <el-page-header icon="ArrowLeft" content="全员分销" class="page-header" @back="handleBack" />

    <div class="create-form">
      <div class="form-section">
        <div class="section-title">基本信息</div>
        <el-form :model="form" label-width="140px" label-position="right">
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
              <el-radio value="publish">发布成功后预告</el-radio>
              <el-radio value="before">
                活动开始前
                <el-input-number v-model="form.previewHours" :min="1" :max="168" :controls="false" style="width: 90px; margin: 0 6px" />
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
        <el-form :model="form" label-width="140px" label-position="right">
          <el-form-item label="分销商品选择">
            <el-button type="primary" link @click="goodsDialogVisible = true">选择商品</el-button>
            <span class="form-tip">已选择 {{ form.goodsList.length }} 个商品</span>
          </el-form-item>
          <el-table v-if="form.goodsList.length" :data="form.goodsList" border size="default" style="width: 100%; margin-bottom: 20px">
            <el-table-column type="index" label="序号" width="60" align="center" />
            <el-table-column prop="id" label="商品编码" width="120" align="center" />
            <el-table-column prop="name" label="商品名称" min-width="200" />
            <el-table-column prop="price" label="售价(元)" width="110" align="center" />
            <el-table-column label="佣金设置" width="260" align="center">
              <template #default="{ row }">
                <el-radio-group v-model="row.commissionType" size="small">
                  <el-radio-button value="rate">比例</el-radio-button>
                  <el-radio-button value="amount">金额</el-radio-button>
                </el-radio-group>
                <el-input-number
                  v-if="row.commissionType === 'rate'"
                  v-model="row.commissionRate"
                  :min="0.1"
                  :max="90"
                  :precision="1"
                  :controls="false"
                  size="small"
                  style="width: 80px; margin-left: 8px"
                />
                <el-input-number
                  v-else
                  v-model="row.commissionAmount"
                  :min="0.01"
                  :max="9999"
                  :precision="2"
                  :controls="false"
                  size="small"
                  style="width: 80px; margin-left: 8px"
                />
                <span style="margin-left: 4px">{{ row.commissionType === 'rate' ? '%' : '元' }}</span>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="80" align="center">
              <template #default="{ $index }">
                <el-button type="danger" link size="small" @click="form.goodsList.splice($index, 1)">移除</el-button>
              </template>
            </el-table-column>
          </el-table>

          <el-form-item label="分销等级设置">
            <el-radio-group v-model="form.levelType">
              <el-radio-button label="一级分销" />
              <el-radio-button label="二级分销" />
            </el-radio-group>
          </el-form-item>
          <el-form-item label="一级佣金" v-if="form.levelType === '一级分销'">
            <el-input-number v-model="form.level1Rate" :min="0.1" :max="90" :precision="1" :controls="false" style="width: 120px" />
            <span class="unit">%</span>
            <span class="form-tip">直接推广人佣金比例</span>
          </el-form-item>
          <el-form-item label="一级佣金" v-if="form.levelType === '二级分销'">
            <el-input-number v-model="form.level1Rate" :min="0.1" :max="90" :precision="1" :controls="false" style="width: 120px" />
            <span class="unit">%</span>
            <span class="form-tip">直接推广人佣金比例</span>
          </el-form-item>
          <el-form-item label="二级佣金" v-if="form.levelType === '二级分销'">
            <el-input-number v-model="form.level2Rate" :min="0.1" :max="50" :precision="1" :controls="false" style="width: 120px" />
            <span class="unit">%</span>
            <span class="form-tip">间接推广人佣金比例</span>
          </el-form-item>

          <el-form-item label="佣金结算规则">
            <el-radio-group v-model="form.settleType">
              <el-radio value="order">订单完成后结算</el-radio>
              <el-radio value="afterSale">售后期结束后结算</el-radio>
              <el-radio value="month">月结</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="结算周期">
            <el-select v-model="form.settleCycle" placeholder="请选择" style="width: 200px">
              <el-option label="T+1" value="t1" />
              <el-option label="T+3" value="t3" />
              <el-option label="T+7" value="t7" />
              <el-option label="T+15" value="t15" />
              <el-option label="每月1号" value="month1" />
              <el-option label="每月15号" value="month15" />
            </el-select>
            <span class="form-tip">佣金到账周期</span>
          </el-form-item>

          <el-form-item label="活动结束倒计时">
            <el-switch v-model="form.countdownEnable" />
            <span class="form-tip" style="margin-left: 10px">开启后，活动页面展示结束倒计时</span>
          </el-form-item>
        </el-form>
      </div>

      <div class="form-footer">
        <el-button type="primary" :loading="saving" @click="handleSave">保存</el-button>
        <el-button @click="handleBack">取消</el-button>
      </div>
    </div>

    <el-dialog v-model="goodsDialogVisible" title="选择分销商品" width="800px">
      <div class="goods-search-bar">
        <el-input v-model="goodsKeyword" placeholder="请输入商品名称/编码" style="width: 260px" clearable />
        <el-button type="primary" @click="handleSearchGoods">搜索</el-button>
      </div>
      <el-table
        :data="goodsOptions"
        border
        stripe
        @selection-change="handleGoodsSelectionChange"
        style="width: 100%; margin-top: 12px"
      >
        <el-table-column type="selection" width="50" align="center" />
        <el-table-column prop="id" label="商品编码" width="120" align="center" />
        <el-table-column prop="name" label="商品名称" min-width="220" />
        <el-table-column prop="price" label="售价(元)" width="100" align="center" />
        <el-table-column prop="stock" label="库存" width="100" align="center" />
        <el-table-column prop="category" label="分类" width="100" align="center" />
      </el-table>
      <template #footer>
        <el-button @click="goodsDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmGoods">确定</el-button>
      </template>
    </el-dialog>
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
const storeDialogVisible = ref(false)
const shopDialogVisible = ref(false)
const goodsDialogVisible = ref(false)
const storeTreeRef = ref()
const shopTreeRef = ref()
const selectedStores = ref<number[]>([])
const selectedShops = ref<number[]>([])
const goodsKeyword = ref('')
const tempGoodsSelection = ref<GoodsItem[]>([])

interface GoodsItem {
  id: string
  name: string
  price: number
  stock: number
  category: string
  commissionType?: string
  commissionRate?: number
  commissionAmount?: number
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
  levelType: '一级分销',
  level1Rate: 10,
  level2Rate: 5,
  settleType: 'afterSale',
  settleCycle: 't7',
  countdownEnable: true,
})

const storeTree = ref([
  { id: 1, label: '洋湖水街-瑞幸咖啡', children: [] },
  { id: 2, label: '洋湖水街-麦当劳', children: [] },
  { id: 3, label: '洋湖水街-罗森', children: [] },
  { id: 4, label: '洋湖水街-库迪咖啡', children: [] },
  { id: 5, label: '洋湖水街(海底捞火锅)', children: [] },
])

const shopTree = ref([
  { id: 1, label: '超市', children: [] },
  { id: 2, label: '服装', children: [] },
  { id: 3, label: '珠宝', children: [] },
  { id: 4, label: '餐饮', children: [] },
  { id: 5, label: '数码', children: [] },
  { id: 6, label: '化妆品', children: [] },
  { id: 7, label: '鞋包', children: [] },
])

const goodsOptions = ref<GoodsItem[]>([
  { id: 'SP001', name: '夏季新款连衣裙', price: 299, stock: 120, category: '服装' },
  { id: 'SP002', name: '男士运动T恤', price: 159, stock: 80, category: '服装' },
  { id: 'SP003', name: '护肤品套装', price: 599, stock: 50, category: '化妆品' },
  { id: 'SP004', name: '进口零食礼盒', price: 128, stock: 200, category: '超市' },
  { id: 'SP005', name: '智能蓝牙耳机', price: 399, stock: 60, category: '数码' },
  { id: 'SP006', name: '黄金项链', price: 2999, stock: 20, category: '珠宝' },
  { id: 'SP007', name: '真皮女包', price: 899, stock: 45, category: '鞋包' },
  { id: 'SP008', name: '新鲜水果礼盒', price: 199, stock: 100, category: '超市' },
])

function handleBack() {
  router.back()
}

function handleSearchGoods() {
  ElMessage.info('搜索商品')
}

function handleGoodsSelectionChange(rows: GoodsItem[]) {
  tempGoodsSelection.value = rows
}

function confirmGoods() {
  const existingIds = form.goodsList.map(g => g.id)
  const newGoods = tempGoodsSelection.value
    .filter(g => !existingIds.includes(g.id))
    .map(g => ({
      ...g,
      commissionType: 'rate',
      commissionRate: form.level1Rate,
      commissionAmount: 10,
    }))
  form.goodsList = [...form.goodsList, ...newGoods]
  goodsDialogVisible.value = false
  ElMessage.success(`已选择 ${form.goodsList.length} 个商品`)
}

function handleSave() {
  if (!form.name) {
    ElMessage.warning('请输入活动名称')
    return
  }
  if (!form.activityTime || form.activityTime.length === 0) {
    ElMessage.warning('请选择活动时间')
    return
  }
  if (form.goodsList.length === 0) {
    ElMessage.warning('请选择分销商品')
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
.activity-image-upload {
  .el-upload {
    border: 1px dashed #d9d9d9;
    border-radius: 6px;
    cursor: pointer;
    width: 240px;
    height: 128px;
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
