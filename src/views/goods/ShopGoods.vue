<template>
  <div class="shop-goods">
    <div v-if="viewMode === 'list'" class="page-container">
      <div class="filter-bar">
        <el-form :inline="true" :model="filterForm" class="filter-form">
          <el-form-item label="商品名称">
            <el-input v-model="filterForm.name" placeholder="请输入商品名称" clearable style="width: 180px" />
          </el-form-item>
          <el-form-item label="商品编码">
            <el-input v-model="filterForm.code" placeholder="请输入商品编码" clearable style="width: 160px" />
          </el-form-item>
          <el-form-item label="商品条码">
            <el-input v-model="filterForm.barcode" placeholder="请输入商品条码" clearable style="width: 160px" />
          </el-form-item>
          <el-form-item label="经营分类">
            <el-cascader
              v-model="filterForm.businessCategory"
              :options="businessCategoryOptions"
              placeholder="请选择经营分类"
              clearable
              style="width: 200px"
            />
          </el-form-item>
          <el-form-item label="商城分类">
            <el-cascader
              v-model="filterForm.mallCategory"
              :options="mallCategoryOptions"
              placeholder="请选择商城分类"
              clearable
              style="width: 200px"
            />
          </el-form-item>
          <el-form-item label="品牌">
            <el-select v-model="filterForm.brand" placeholder="请选择品牌" clearable style="width: 180px">
              <el-option v-for="b in brandOptions" :key="b.value" :label="b.label" :value="b.value" />
            </el-select>
          </el-form-item>
          <el-form-item label="门店">
            <el-select v-model="filterForm.store" placeholder="请选择门店" clearable style="width: 180px">
              <el-option v-for="s in storeOptions" :key="s.value" :label="s.label" :value="s.value" />
            </el-select>
          </el-form-item>
          <el-form-item label="店铺">
            <el-select v-model="filterForm.shop" placeholder="请选择店铺" clearable style="width: 180px">
              <el-option v-for="s in shopOptions" :key="s.value" :label="s.label" :value="s.value" />
            </el-select>
          </el-form-item>
          <el-form-item label="创建时间">
            <el-date-picker
              v-model="filterForm.createTime"
              type="daterange"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              value-format="YYYY-MM-DD"
              style="width: 260px"
            />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleSearch">
              <el-icon><Search /></el-icon>
              <span style="margin-left: 4px">筛选</span>
            </el-button>
            <el-button @click="handleReset">
              <el-icon><Refresh /></el-icon>
              <span style="margin-left: 4px">重置</span>
            </el-button>
          </el-form-item>
        </el-form>
      </div>

      <div class="table-container">
        <div class="action-bar">
          <el-button type="primary" @click="handleImport">
            <el-icon><Upload /></el-icon>
            <span style="margin-left: 4px">导入店铺商品</span>
          </el-button>
          <el-button type="success" :disabled="!selectedRows.length" @click="handleBatchUp">
            <el-icon><Top /></el-icon>
            <span style="margin-left: 4px">上架</span>
          </el-button>
          <el-button type="warning" :disabled="!selectedRows.length" @click="handleBatchDown">
            <el-icon><Bottom /></el-icon>
            <span style="margin-left: 4px">下架</span>
          </el-button>
          <el-button @click="handleDelivery">
            <el-icon><Van /></el-icon>
            <span style="margin-left: 4px">配送方式</span>
          </el-button>
          <el-button @click="handleExportHistory">
            <el-icon><Clock /></el-icon>
            <span style="margin-left: 4px">查看导出历史</span>
          </el-button>
          <el-button @click="handleBatchExport">
            <el-icon><Download /></el-icon>
            <span style="margin-left: 4px">批量导出</span>
          </el-button>
        </div>

        <el-table
          :data="pagedTableData"
          border
          stripe
          style="width: 100%"
          @selection-change="handleSelectionChange"
        >
          <el-table-column type="selection" width="50" align="center" />
          <el-table-column type="index" label="序号" width="60" align="center" />
          <el-table-column label="商品信息" min-width="260">
            <template #default="{ row }">
              <div class="goods-info-cell">
                <div class="goods-image-wrap">
                  <img v-if="row.images && row.images[0]" :src="row.images[0]" class="goods-thumb" />
                  <div v-else class="img-placeholder">暂无</div>
                </div>
                <div class="goods-info-detail">
                  <div class="goods-name" :title="row.name">{{ row.name }}</div>
                  <div class="goods-meta">
                    <span class="meta-item">编码: {{ row.code }}</span>
                    <span class="meta-item">条码: {{ row.barcode }}</span>
                  </div>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="storeName" label="门店" min-width="120" show-overflow-tooltip />
          <el-table-column prop="shopName" label="店铺" min-width="140" show-overflow-tooltip />
          <el-table-column label="价格" width="140" align="right">
            <template #default="{ row }">
              <div class="price-cell">
                <div class="sale-price">¥{{ row.salePrice?.toFixed(2) || '-' }}</div>
                <div class="member-price">会员价 ¥{{ row.memberPrice?.toFixed(2) || '-' }}</div>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="stock" label="库存" width="90" align="right" />
          <el-table-column label="状态" width="90" align="center">
            <template #default="{ row }">
              <el-tag :type="row.status === '上架' ? 'success' : 'info'" size="small">
                {{ row.status }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="createTime" label="创建时间" width="170" />
          <el-table-column label="操作" width="180" align="center" fixed="right">
            <template #default="{ row }">
              <el-button link type="primary" size="small" @click="handleView(row)">查看</el-button>
              <el-button
                link
                :type="row.status === '上架' ? 'warning' : 'success'"
                size="small"
                @click="handleToggleStatus(row)"
              >
                {{ row.status === '上架' ? '下架' : '上架' }}
              </el-button>
              <el-button link type="primary" size="small" @click="handleEdit(row)">编辑</el-button>
            </template>
          </el-table-column>
        </el-table>

        <div class="pagination-wrap">
          <el-pagination
            v-model:current-page="currentPage"
            v-model:page-size="pageSize"
            :total="filteredTableData.length"
            :page-sizes="[10, 20, 50, 100]"
            layout="total, sizes, prev, pager, next, jumper"
          />
        </div>
      </div>
    </div>

    <el-dialog
      v-model="deliveryDialogVisible"
      title="批量设置配送方式"
      width="500px"
      destroy-on-close
    >
      <el-form :model="deliveryForm" label-width="100px">
        <el-form-item label="配送方式">
          <el-checkbox-group v-model="deliveryForm.methods">
            <el-checkbox value="express">快递</el-checkbox>
            <el-checkbox value="pickup">到店自提</el-checkbox>
            <el-checkbox value="samecity">同城配送</el-checkbox>
          </el-checkbox-group>
        </el-form-item>
        <el-form-item label="运费模板">
          <el-select v-model="deliveryForm.freightTemplate" placeholder="请选择运费模板" style="width: 100%">
            <el-option
              v-for="tpl in freightTemplateOptions"
              :key="tpl.value"
              :label="tpl.label"
              :value="tpl.value"
            />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="deliveryDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmDelivery">确定</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="editDialogVisible" title="编辑店铺商品" width="500px" destroy-on-close>
      <el-form :model="editForm" label-width="100px">
        <el-form-item label="商品名称">
          <el-input v-model="editForm.name" disabled />
        </el-form-item>
        <el-form-item label="销售价">
          <el-input-number v-model="editForm.salePrice" :min="0" :precision="2" style="width: 100%" />
        </el-form-item>
        <el-form-item label="会员价">
          <el-input-number v-model="editForm.memberPrice" :min="0" :precision="2" style="width: 100%" />
        </el-form-item>
        <el-form-item label="库存">
          <el-input-number v-model="editForm.stock" :min="0" style="width: 100%" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="editForm.status" placeholder="请选择状态" style="width: 100%">
            <el-option label="上架" value="上架" />
            <el-option label="下架" value="下架" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="editDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmEdit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  Search,
  Refresh,
  Upload,
  Top,
  Bottom,
  Van,
  Clock,
  Download,
} from '@element-plus/icons-vue'

const viewMode = ref<'list' | 'form'>('list')
const deliveryDialogVisible = ref(false)
const editDialogVisible = ref(false)
const selectedRows = ref<any[]>([])
const currentPage = ref(1)
const pageSize = ref(20)

const filterForm = reactive({
  name: '',
  code: '',
  barcode: '',
  businessCategory: [] as string[],
  mallCategory: [] as string[],
  brand: '',
  store: '',
  shop: '',
  createTime: [] as string[],
})

const deliveryForm = reactive({
  methods: ['express'] as string[],
  freightTemplate: '',
})

const editForm = reactive({
  id: null as number | null,
  name: '',
  salePrice: 0,
  memberPrice: 0,
  stock: 0,
  status: '上架',
})

const businessCategoryOptions = [
  {
    value: 'food',
    label: '食品饮料',
    children: [
      { value: 'dairy', label: '乳制品' },
      { value: 'snack', label: '休闲零食' },
      { value: 'drink', label: '饮料' },
      { value: 'grain', label: '粮油调味' },
    ],
  },
  {
    value: 'daily',
    label: '日用百货',
    children: [
      { value: 'clean', label: '清洁用品' },
      { value: 'paper', label: '纸品' },
      { value: 'personal', label: '个护美妆' },
    ],
  },
  {
    value: 'fresh',
    label: '生鲜果蔬',
    children: [
      { value: 'fruit', label: '水果' },
      { value: 'vegetable', label: '蔬菜' },
      { value: 'meat', label: '肉禽蛋' },
    ],
  },
]

const mallCategoryOptions = [
  {
    value: 'hot',
    label: '热门推荐',
    children: [
      { value: 'hot-sale', label: '热销商品' },
      { value: 'new', label: '新品上市' },
      { value: 'discount', label: '特价专区' },
    ],
  },
  {
    value: 'mall-food',
    label: '美食天地',
    children: [
      { value: 'bakery', label: '烘焙糕点' },
      { value: 'candy', label: '糖果巧克力' },
      { value: 'instant', label: '方便速食' },
    ],
  },
  {
    value: 'home',
    label: '家居生活',
    children: [
      { value: 'kitchen', label: '厨房用品' },
      { value: 'storage', label: '收纳整理' },
      { value: 'decor', label: '家居装饰' },
    ],
  },
]

const brandOptions = [
  { value: 'yili', label: '伊利' },
  { value: 'mengniu', label: '蒙牛' },
  { value: 'jinlongyu', label: '金龙鱼' },
  { value: 'wuchang', label: '五常' },
  { value: 'coca-cola', label: '可口可乐' },
  { value: 'lays', label: '乐事' },
  { value: 'oreo', label: '奥利奥' },
  { value: 'bluemoon', label: '蓝月亮' },
  { value: 'vinda', label: '维达' },
  { value: 'nongfu', label: '农夫山泉' },
]

const storeOptions = [
  { value: 'store1', label: '洋湖水街南山总部' },
  { value: 'store2', label: '洋湖水街福田分部' },
  { value: 'store3', label: '天心阁古玩城罗湖分部' },
  { value: 'store4', label: '天心阁古玩城宝安分部' },
]

const shopOptions = [
  { value: 'shop1', label: '天心阁古玩城-CoCo都可茶饮' },
  { value: 'shop2', label: '洋湖水街-福田店' },
  { value: 'shop3', label: '天心阁古玩城-罗湖店' },
  { value: 'shop4', label: '洋湖水街-肯德基' },
  { value: 'shop5', label: '天心阁古玩城-便利店-科技园店' },
  { value: 'shop6', label: '天心阁古玩城-便利店-后海店' },
]

const freightTemplateOptions = [
  { value: 'tpl1', label: '全国包邮模板' },
  { value: 'tpl2', label: '偏远地区加价模板' },
  { value: 'tpl3', label: '同城配送模板' },
  { value: 'tpl4', label: '满99包邮模板' },
]

const sampleImages = [
  'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1607301406259-dfb11868b8d8?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=400&h=400&fit=crop',
]

const tableData = ref<any[]>([
  {
    id: 1,
    code: 'SP20240001',
    barcode: '6901234567890',
    name: '伊利纯牛奶 250ml*12盒 整箱装',
    images: [sampleImages[0]],
    storeName: '洋湖水街南山总部',
    shopName: '天心阁古玩城-CoCo都可茶饮',
    salePrice: 52.9,
    memberPrice: 49.9,
    stock: 320,
    status: '上架',
    createTime: '2024-01-15 10:30:25',
    businessCategory: ['food', 'dairy'],
    mallCategory: ['hot', 'hot-sale'],
    brand: 'yili',
  },
  {
    id: 2,
    code: 'SP20240002',
    barcode: '6901234567891',
    name: '蒙牛特仑苏 有机纯牛奶 250ml*12盒',
    images: [sampleImages[1]],
    storeName: '洋湖水街福田分部',
    shopName: '洋湖水街-福田店',
    salePrice: 62.0,
    memberPrice: 58.0,
    stock: 210,
    status: '上架',
    createTime: '2024-01-18 14:22:10',
    businessCategory: ['food', 'dairy'],
    mallCategory: ['hot', 'new'],
    brand: 'mengniu',
  },
  {
    id: 3,
    code: 'SP20240003',
    barcode: '6901234567892',
    name: '金龙鱼 浓香花生油 5L桶装',
    images: [sampleImages[2]],
    storeName: '天心阁古玩城罗湖分部',
    shopName: '天心阁古玩城-罗湖店',
    salePrice: 99.0,
    memberPrice: 95.0,
    stock: 85,
    status: '上架',
    createTime: '2024-02-02 09:15:33',
    businessCategory: ['food', 'grain'],
    mallCategory: ['mall-food', 'instant'],
    brand: 'jinlongyu',
  },
  {
    id: 4,
    code: 'SP20240004',
    barcode: '6901234567893',
    name: '五常大米 稻花香2号 5kg装',
    images: [sampleImages[3]],
    storeName: '天心阁古玩城宝安分部',
    shopName: '洋湖水街-肯德基',
    salePrice: 69.9,
    memberPrice: 65.9,
    stock: 0,
    status: '下架',
    createTime: '2024-02-10 16:45:12',
    businessCategory: ['food', 'grain'],
    mallCategory: ['hot', 'discount'],
    brand: 'wuchang',
  },
  {
    id: 5,
    code: 'SP20240005',
    barcode: '6901234567894',
    name: '可口可乐 经典罐装 330ml*24罐',
    images: [sampleImages[4]],
    storeName: '洋湖水街南山总部',
    shopName: '天心阁古玩城-CoCo都可茶饮',
    salePrice: 45.0,
    memberPrice: 42.0,
    stock: 500,
    status: '上架',
    createTime: '2024-02-20 11:08:55',
    businessCategory: ['food', 'drink'],
    mallCategory: ['hot', 'hot-sale'],
    brand: 'coca-cola',
  },
  {
    id: 6,
    code: 'SP20240006',
    barcode: '6901234567895',
    name: '乐事 原味薯片 75g 膨化零食',
    images: [sampleImages[0]],
    storeName: '洋湖水街福田分部',
    shopName: '天心阁古玩城-便利店-科技园店',
    salePrice: 6.9,
    memberPrice: 6.5,
    stock: 1200,
    status: '上架',
    createTime: '2024-02-25 13:22:40',
    businessCategory: ['food', 'snack'],
    mallCategory: ['mall-food', 'candy'],
    brand: 'lays',
  },
  {
    id: 7,
    code: 'SP20240007',
    barcode: '6901234567896',
    name: '奥利奥 经典原味夹心饼干 116g',
    images: [sampleImages[1]],
    storeName: '天心阁古玩城罗湖分部',
    shopName: '天心阁古玩城-便利店-后海店',
    salePrice: 9.9,
    memberPrice: 8.9,
    stock: 0,
    status: '下架',
    createTime: '2024-03-01 08:55:18',
    businessCategory: ['food', 'snack'],
    mallCategory: ['mall-food', 'bakery'],
    brand: 'oreo',
  },
  {
    id: 8,
    code: 'SP20240008',
    barcode: '6901234567897',
    name: '蓝月亮 深层洁净洗衣液 2kg瓶装',
    images: [sampleImages[2]],
    storeName: '洋湖水街南山总部',
    shopName: '天心阁古玩城-CoCo都可茶饮',
    salePrice: 35.8,
    memberPrice: 32.8,
    stock: 150,
    status: '上架',
    createTime: '2024-03-08 15:30:00',
    businessCategory: ['daily', 'clean'],
    mallCategory: ['home', 'kitchen'],
    brand: 'bluemoon',
  },
  {
    id: 9,
    code: 'SP20240009',
    barcode: '6901234567898',
    name: '维达 超韧抽纸 3层130抽*6包',
    images: [sampleImages[3]],
    storeName: '洋湖水街福田分部',
    shopName: '洋湖水街-福田店',
    salePrice: 19.9,
    memberPrice: 17.9,
    stock: 400,
    status: '上架',
    createTime: '2024-03-12 10:18:45',
    businessCategory: ['daily', 'paper'],
    mallCategory: ['home', 'storage'],
    brand: 'vinda',
  },
  {
    id: 10,
    code: 'SP20240010',
    barcode: '6901234567899',
    name: '农夫山泉 天然饮用水 550ml*24瓶',
    images: [sampleImages[4]],
    storeName: '天心阁古玩城宝安分部',
    shopName: '洋湖水街-肯德基',
    salePrice: 28.9,
    memberPrice: 26.9,
    stock: 600,
    status: '上架',
    createTime: '2024-03-18 09:42:20',
    businessCategory: ['food', 'drink'],
    mallCategory: ['hot', 'hot-sale'],
    brand: 'nongfu',
  },
])

const filteredTableData = computed(() => {
  let list = [...tableData.value]
  if (filterForm.name) {
    list = list.filter((r) => r.name.includes(filterForm.name))
  }
  if (filterForm.code) {
    list = list.filter((r) => r.code.includes(filterForm.code))
  }
  if (filterForm.barcode) {
    list = list.filter((r) => r.barcode?.includes(filterForm.barcode))
  }
  if (filterForm.brand) {
    list = list.filter((r) => r.brand === filterForm.brand)
  }
  if (filterForm.store) {
    const storeLabel = storeOptions.find((s) => s.value === filterForm.store)?.label
    if (storeLabel) list = list.filter((r) => r.storeName === storeLabel)
  }
  if (filterForm.shop) {
    const shopLabel = shopOptions.find((s) => s.value === filterForm.shop)?.label
    if (shopLabel) list = list.filter((r) => r.shopName === shopLabel)
  }
  if (filterForm.businessCategory?.length) {
    const last = filterForm.businessCategory[filterForm.businessCategory.length - 1]
    list = list.filter((r) => r.businessCategory?.includes(last))
  }
  if (filterForm.mallCategory?.length) {
    const last = filterForm.mallCategory[filterForm.mallCategory.length - 1]
    list = list.filter((r) => r.mallCategory?.includes(last))
  }
  if (filterForm.createTime?.length === 2) {
    const [s, e] = filterForm.createTime
    list = list.filter((r) => {
      const t = r.createTime.slice(0, 10)
      return t >= s && t <= e
    })
  }
  return list
})

const pagedTableData = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  return filteredTableData.value.slice(start, start + pageSize.value)
})

function handleSearch() {
  currentPage.value = 1
  ElMessage.success('筛选完成')
}

function handleReset() {
  filterForm.name = ''
  filterForm.code = ''
  filterForm.barcode = ''
  filterForm.businessCategory = []
  filterForm.mallCategory = []
  filterForm.brand = ''
  filterForm.store = ''
  filterForm.shop = ''
  filterForm.createTime = []
  currentPage.value = 1
  ElMessage.success('已重置筛选条件')
}

function handleSelectionChange(rows: any[]) {
  selectedRows.value = rows
}

function handleImport() {
  ElMessage.info('导入店铺商品功能开发中...')
}

function handleBatchUp() {
  ElMessageBox.confirm(
    `确定要将选中的 ${selectedRows.value.length} 个商品上架吗？`,
    '上架确认',
    { type: 'warning', confirmButtonText: '上架', cancelButtonText: '取消' }
  )
    .then(() => {
      selectedRows.value.forEach((row) => {
        const target = tableData.value.find((r) => r.id === row.id)
        if (target) target.status = '上架'
      })
      ElMessage.success(`已成功上架 ${selectedRows.value.length} 个商品`)
    })
    .catch(() => {})
}

function handleBatchDown() {
  ElMessageBox.confirm(
    `确定要将选中的 ${selectedRows.value.length} 个商品下架吗？`,
    '下架确认',
    { type: 'warning', confirmButtonText: '下架', cancelButtonText: '取消' }
  )
    .then(() => {
      selectedRows.value.forEach((row) => {
        const target = tableData.value.find((r) => r.id === row.id)
        if (target) target.status = '下架'
      })
      ElMessage.success(`已成功下架 ${selectedRows.value.length} 个商品`)
    })
    .catch(() => {})
}

function handleDelivery() {
  deliveryDialogVisible.value = true
}

function confirmDelivery() {
  ElMessage.success(`已更新 ${selectedRows.value.length} 个商品的配送方式`)
  deliveryDialogVisible.value = false
}

function handleExportHistory() {
  ElMessage.info('查看导出历史功能开发中...')
}

function handleBatchExport() {
  ElMessage.success('已提交批量导出任务，请到「查看导出历史」中下载')
}

function handleView(row: any) {
  ElMessage.info(`查看商品: ${row.name}`)
}

function handleEdit(row: any) {
  Object.assign(editForm, {
    id: row.id,
    name: row.name,
    salePrice: row.salePrice,
    memberPrice: row.memberPrice,
    stock: row.stock,
    status: row.status,
  })
  editDialogVisible.value = true
}
function confirmEdit() {
  if (editForm.id) {
    const idx = tableData.value.findIndex((item) => item.id === editForm.id)
    if (idx > -1) {
      tableData.value[idx] = { ...tableData.value[idx], ...editForm }
    }
    ElMessage.success('编辑成功')
  }
  editDialogVisible.value = false
}

function handleToggleStatus(row: any) {
  const newStatus = row.status === '上架' ? '下架' : '上架'
  ElMessageBox.confirm(`确定要将商品【${row.name}】${newStatus}吗？`, '操作确认', {
    type: 'warning',
  })
    .then(() => {
      row.status = newStatus
      ElMessage.success(`商品【${row.name}】已${newStatus}`)
    })
    .catch(() => {})
}
</script>

<style scoped lang="scss">
.shop-goods {
  width: 100%;
  height: 100%;
  overflow: auto;
}

.page-container {
  padding: 16px 20px;
}

.filter-bar {
  background: #fff;
  padding: 16px 20px 4px;
  border-radius: 6px;
  margin-bottom: 16px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
}

.filter-form {
  display: flex;
  flex-wrap: wrap;
}

.table-container {
  background: #fff;
  padding: 16px 20px;
  border-radius: 6px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
}

.action-bar {
  margin-bottom: 16px;
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.goods-info-cell {
  display: flex;
  gap: 10px;
  align-items: flex-start;
}

.goods-image-wrap {
  flex-shrink: 0;
}

.goods-thumb {
  width: 54px;
  height: 54px;
  object-fit: cover;
  border-radius: 4px;
  display: block;
}

.img-placeholder {
  width: 54px;
  height: 54px;
  line-height: 54px;
  text-align: center;
  background: #f2f3f5;
  color: #909399;
  font-size: 12px;
  border-radius: 4px;
}

.goods-info-detail {
  flex: 1;
  min-width: 0;
}

.goods-name {
  font-size: 14px;
  color: #303133;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.goods-meta {
  display: flex;
  gap: 12px;
  margin-top: 4px;
  font-size: 12px;
  color: #909399;
}

.meta-item {
  white-space: nowrap;
}

.price-cell {
  text-align: right;
}

.sale-price {
  color: #f56c6c;
  font-weight: 600;
  font-size: 14px;
}

.member-price {
  color: #e6a23c;
  font-size: 12px;
  margin-top: 2px;
}

.pagination-wrap {
  margin-top: 16px;
  display: flex;
  justify-content: flex-end;
}
</style>