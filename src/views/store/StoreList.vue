<template>
  <div class="page-container">
    <BaseListPage
      ref="listRef"
      :filters="filters"
      :columns="columns"
      :data="tableData"
      show-index
      show-action
      :action-width="240"
    >
      <template #action-bar>
        <el-button type="primary" @click="handleAdd">
          <el-icon><component :is="'Plus'" /></el-icon>新增门店
        </el-button>
        <el-button type="success" @click="handleExport">
          <el-icon><component :is="'Download'" /></el-icon>导出
        </el-button>
      </template>
      <template #storeType="{ row }">
        <el-tag size="small">{{ row.storeType }}</el-tag>
      </template>
      <template #status="{ row }">
        <el-tag :type="row.status === '启用' ? 'success' : 'info'" size="small">{{ row.status }}</el-tag>
      </template>
      <template #logo="{ row }">
        <el-image
          v-if="row.logo"
          :src="row.logo"
          :preview-src-list="[row.logo]"
          :preview-teleported="true"
          :fit="'cover'"
          style="width: 36px; height: 36px; border-radius: 50%; cursor: pointer;"
        />
        <span v-else>-</span>
      </template>
      <template #action="{ row, index }">
        <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
        <el-button type="warning" link size="small" @click="handleEdit(row)">编辑</el-button>
        <el-button :type="row.status === '启用' ? 'danger' : 'success'" link size="small" @click="handleToggleStatus(row)">
          {{ row.status === '启用' ? '禁用' : '启用' }}
        </el-button>
        <el-button type="danger" link size="small" @click="handleDelete(index)">删除</el-button>
      </template>
    </BaseListPage>

    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑门店' : '新增门店'" width="640px">
      <el-form ref="formRef" :model="form" :rules="formRules" label-width="110px">
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="门店编号" prop="storeCode">
              <el-input v-model="form.storeCode" placeholder="请输入门店编号" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="门店名称" prop="storeName">
              <el-input v-model="form.storeName" placeholder="请输入门店名称" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="所属区域" prop="areaName">
              <el-select v-model="form.areaName" placeholder="请选择所属区域" style="width: 100%" filterable allow-create>
                <el-option v-for="area in areaOptions" :key="area" :label="area" :value="area" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="所属商户" prop="merchantId">
              <el-select v-model="form.merchantId" placeholder="请选择所属商户" style="width: 100%" filterable @change="handleMerchantChange">
                <el-option v-for="m in merchantOptions" :key="m.id" :label="m.name" :value="m.id" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="所属业态" prop="businessCategoryId">
              <el-select
                v-model="form.businessCategoryId"
                placeholder="请选择所属业态"
                style="width: 100%"
                filterable
                @change="handleCategoryChange"
              >
                <el-option
                  v-for="cat in categoryOptions"
                  :key="cat.value"
                  :label="cat.label"
                  :value="cat.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="门店类型" prop="storeType">
              <el-select v-model="form.storeType" placeholder="请选择门店类型" style="width: 100%">
                <el-option label="旗舰店" value="旗舰店" />
                <el-option label="标准店" value="标准店" />
                <el-option label="社区店" value="社区店" />
                <el-option label="便利店" value="便利店" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="人均消费" prop="avgSpend">
              <el-input-number v-model="form.avgSpend" :min="0" :precision="2" :step="10" style="width: 100%" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="客服电话" prop="servicePhone">
              <el-input v-model="form.servicePhone" placeholder="会员端可一键拨号" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="门店Logo" prop="logo">
              <el-upload
                class="logo-uploader"
                :auto-upload="false"
                :show-file-list="false"
                :on-change="handleLogoChange"
                :limit="1"
                accept="image/*"
              >
                <img v-if="form.logo" :src="form.logo" class="logo-preview" />
                <el-icon v-else class="logo-uploader-icon"><Plus /></el-icon>
              </el-upload>
              <div class="upload-tip">点击上传Logo，仅支持1张，建议尺寸 200x200</div>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="联系人" prop="contact">
              <el-input v-model="form.contact" placeholder="请输入联系人" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="门店故事">
          <el-input v-model="form.story" type="textarea" :rows="3" placeholder="请输入门店故事（会员端展示）" />
        </el-form-item>
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="联系电话" prop="phone">
              <el-input v-model="form.phone" placeholder="请输入联系电话" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="状态">
              <el-radio-group v-model="form.status">
                <el-radio label="启用">启用</el-radio>
                <el-radio label="禁用">禁用</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="门店地址">
          <el-input v-model="form.address" type="textarea" :rows="2" placeholder="请输入门店地址" />
        </el-form-item>
        <el-form-item label="营业时间">
          <el-time-picker
            v-model="form.openTime"
            format="HH:mm"
            value-format="HH:mm"
            placeholder="开始时间"
            style="width: 45%"
          />
          <span style="margin: 0 8px">至</span>
          <el-time-picker
            v-model="form.closeTime"
            format="HH:mm"
            value-format="HH:mm"
            placeholder="结束时间"
            style="width: 45%"
          />
        </el-form-item>
        <el-form-item label="备注">
          <el-input v-model="form.remark" type="textarea" :rows="3" placeholder="请输入备注信息" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="detailVisible" title="门店详情" width="720px">
      <!-- 顶部：经营统计卡片（平台管理核心指标） -->
      <div class="store-stats-bar" v-if="currentRow">
        <div class="stat-item">
          <div class="stat-label">今日订单</div>
          <div class="stat-value">{{ currentRow.todayOrders ?? 0 }}</div>
        </div>
        <div class="stat-divider" />
        <div class="stat-item">
          <div class="stat-label">今日营收</div>
          <div class="stat-value stat-revenue">¥{{ (currentRow.todayRevenue ?? 0).toLocaleString() }}</div>
        </div>
        <div class="stat-divider" />
        <div class="stat-item">
          <div class="stat-label">评分</div>
          <div class="stat-value stat-rating">
            <el-rate :model-value="currentRow.rating ?? 0" disabled size="small" />
          </div>
        </div>
        <div class="stat-divider" />
        <div class="stat-item">
          <div class="stat-label">菜品种类</div>
          <div class="stat-value">{{ currentRow.dishesCount ?? 0 }}</div>
        </div>
      </div>

      <el-descriptions :column="2" border style="margin-top: 16px">
        <el-descriptions-item label="门店编号">{{ currentRow?.storeCode }}</el-descriptions-item>
        <el-descriptions-item label="门店名称">{{ currentRow?.storeName }}</el-descriptions-item>
        <el-descriptions-item label="所属区域">{{ currentRow?.areaName }}</el-descriptions-item>
        <el-descriptions-item label="所属商户">{{ currentRow?.merchantName }}</el-descriptions-item>
        <el-descriptions-item label="所属业态">{{ currentRow?.businessCategoryName }}</el-descriptions-item>
        <el-descriptions-item label="门店类型">
          <el-tag size="small">{{ currentRow?.storeType }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="人均消费">¥{{ currentRow?.avgSpend?.toFixed(2) || '0.00' }}</el-descriptions-item>
        <el-descriptions-item label="一键拨号" v-if="currentRow?.dialNumber">
          <el-button type="primary" size="small" link :href="'tel:' + currentRow.dialNumber">点击拨打</el-button>
        </el-descriptions-item>
        <el-descriptions-item label="客服电话">{{ currentRow?.servicePhone || '-' }}</el-descriptions-item>
        <el-descriptions-item label="联系电话">{{ currentRow?.phone }}</el-descriptions-item>
        <el-descriptions-item label="联系人">{{ currentRow?.contact }}</el-descriptions-item>
        <el-descriptions-item label="菜品种类" v-if="currentRow?.cuisines?.length">
          <el-tag v-for="c in currentRow.cuisines" :key="c" size="small" style="margin-right: 4px">{{ c }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="营业时间" :span="2">
          {{ currentRow?.openTime }} - {{ currentRow?.closeTime }}
        </el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="currentRow?.status === '启用' ? 'success' : 'info'" size="small">{{ currentRow?.status }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="门店Logo">
          <el-image
            v-if="currentRow?.logo"
            :src="currentRow.logo"
            :preview-src-list="[currentRow.logo]"
            :preview-teleported="true"
            :fit="'cover'"
            style="width: 64px; height: 64px; border-radius: 8px;"
          />
          <span v-else>-</span>
        </el-descriptions-item>
        <el-descriptions-item label="门店地址" :span="2">{{ currentRow?.address }}</el-descriptions-item>
        <el-descriptions-item label="门店故事" :span="2">{{ currentRow?.story || '-' }}</el-descriptions-item>
        <el-descriptions-item label="创建时间" :span="2">{{ currentRow?.createTime }}</el-descriptions-item>
        <el-descriptions-item label="备注" :span="2">{{ currentRow?.remark || '-' }}</el-descriptions-item>
      </el-descriptions>
      <template #footer>
        <el-button @click="detailVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox, FormInstance, FormRules } from 'element-plus'
import BaseListPage from '@/components/BaseListPage.vue'
import type { FilterOption, TableColumn } from '@/components/BaseListPage.vue'
import { getAllCategoryOptions, getCategoryFullNameById } from '@/views/store/data/businessCategoryData'

const listRef = ref()

const filters: FilterOption[] = [
  { prop: 'storeName', label: '门店名称', type: 'input' },
  { prop: 'storeCode', label: '门店编号', type: 'input' },
  { prop: 'areaName', label: '区域', type: 'input' },
  { prop: 'merchantName', label: '商户', type: 'input' },
  { prop: 'businessCategoryName', label: '业态', type: 'input' },
  { prop: 'storeType', label: '门店类型', type: 'select', options: [
    { label: '旗舰店', value: '旗舰店' },
    { label: '标准店', value: '标准店' },
    { label: '社区店', value: '社区店' },
    { label: '便利店', value: '便利店' },
  ]},
  { prop: 'status', label: '状态', type: 'select', options: [
    { label: '启用', value: '启用' },
    { label: '禁用', value: '禁用' },
  ]},
]

const columns: TableColumn[] = [
  { prop: 'storeCode', label: '门店编号', width: 120, align: 'center' },
  { prop: 'storeName', label: '门店名称', minWidth: 150 },
  { prop: 'logo', label: 'Logo', width: 70, align: 'center', slot: 'logo' },
  { prop: 'areaName', label: '所属区域', width: 120 },
  { prop: 'merchantName', label: '所属商户', width: 130 },
  { prop: 'businessCategoryName', label: '所属业态', width: 180 },
  { prop: 'storeType', label: '门店类型', width: 100, align: 'center', slot: 'storeType' },
  { prop: 'avgSpend', label: '人均消费', width: 100, align: 'center' },
  { prop: 'servicePhone', label: '客服电话', width: 120 },
  { prop: 'status', label: '状态', width: 80, align: 'center', slot: 'status' },
  { prop: 'createTime', label: '创建时间', width: 160 },
]

const areaOptions = ['深圳南区', '深圳北区', '深圳东区', '深圳西区', '广州东区', '广州西区', '东莞片区', '佛山片区', '珠海片区', '惠州片区']
const categoryOptions = getAllCategoryOptions()

const merchantOptions = [
  { id: 'M0001', name: '星巴克咖啡' },
  { id: 'M0002', name: '肯德基' },
  { id: 'M0003', name: '优衣库' },
  { id: 'M0004', name: '永辉超市' },
  { id: 'M0005', name: '海底捞火锅' },
  { id: 'M0006', name: '屈臣氏' },
  { id: 'M0007', name: '耐克' },
  { id: 'M0008', name: '美宜佳便利店' },
]

interface StoreItem {
  storeCode: string
  storeName: string
  logo: string
  areaName: string
  merchantId: string
  merchantName: string
  businessCategoryId: number | null
  businessCategoryName: string
  storeType: string
  avgSpend: number
  servicePhone: string
  contact: string
  phone: string
  address: string
  openTime: string
  closeTime: string
  status: string
  story: string
  createTime: string
  remark: string
  // === 新增扩展字段（商家助手同步 + 经营统计）===
  dialNumber?: string       // 一键拨号
  dishesCount?: number      // 菜品数量
  cuisines?: string[]       // 菜系
  rating?: number           // 评分 1-5
  todayOrders?: number      // 今日订单
  todayRevenue?: number     // 今日营收
}

const tableData = ref<StoreItem[]>([
  { storeCode: 'S10001', storeName: '洋湖水街-肯德基', logo: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=100', areaName: '深圳南区', merchantId: 'M0001', merchantName: '星巴克咖啡', businessCategoryId: 30, businessCategoryName: '零售百货 / 综合百货', storeType: '旗舰店', avgSpend: 158.00, servicePhone: '400-888-1001', contact: '张建国', phone: '13800138001', address: '长沙市岳麓区新安街道创业一路1号', openTime: '09:00', closeTime: '22:00', status: '启用', story: '宝安中心区旗舰店，营业面积50000㎡，汇聚全球知名品牌', createTime: '2026-07-20 09:00:00', remark: '宝安中心区旗舰店，营业面积50000㎡', dialNumber: '4008881001', rating: 4.5, dishesCount: 120, cuisines: ['快餐', '西式'], todayOrders: 560, todayRevenue: 38450 },
  { storeCode: 'S10002', storeName: '洋湖水街-海底捞火锅', logo: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=100', areaName: '深圳南区', merchantId: 'M0003', merchantName: '优衣库', businessCategoryId: 34, businessCategoryName: '零售百货 / 专业零售', storeType: '旗舰店', avgSpend: 120.00, servicePhone: '400-888-1002', contact: '李秀英', phone: '13800138002', address: '长沙市岳麓区福华路星河COCO Park', openTime: '10:00', closeTime: '22:00', status: '启用', story: '', createTime: '2026-07-19 10:30:00', remark: '', dialNumber: '4008881002', rating: 4.6, dishesCount: 86, cuisines: ['火锅', '川菜'], todayOrders: 320, todayRevenue: 41260 },
  { storeCode: 'S10003', storeName: '洋湖水街-瑞幸咖啡', logo: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=100', areaName: '广州东区', merchantId: 'M0004', merchantName: '永辉超市', businessCategoryId: 41, businessCategoryName: '零售百货 / 超市卖场', storeType: '标准店', avgSpend: 85.00, servicePhone: '400-888-1003', contact: '王志强', phone: '13800138003', address: '广州市天河区天河路208号', openTime: '10:00', closeTime: '22:00', status: '启用', story: '', createTime: '2026-07-18 11:15:00', remark: '', dialNumber: '4008881003', rating: 4.7, dishesCount: 48, cuisines: ['咖啡茶饮'], todayOrders: 680, todayRevenue: 18950 },
  { storeCode: 'S10004', storeName: '洋湖水街-麦当劳', logo: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=100', areaName: '广州东区', merchantId: 'M0002', merchantName: '肯德基', businessCategoryId: 25, businessCategoryName: '餐饮美食 / 烘焙甜品', storeType: '标准店', avgSpend: 65.00, servicePhone: '400-888-1004', contact: '陈丽华', phone: '13800138004', address: '广州市番禺区市桥街道光明北路123号', openTime: '09:30', closeTime: '22:00', status: '启用', story: '', createTime: '2026-07-17 14:00:00', remark: '', dialNumber: '4008881004', rating: 4.3, dishesCount: 72, cuisines: ['快餐'], todayOrders: 720, todayRevenue: 26480 },
  { storeCode: 'S10005', storeName: '洋湖水街-星巴克咖啡', logo: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=100', areaName: '东莞片区', merchantId: 'M0008', merchantName: '美宜佳便利店', businessCategoryId: 21, businessCategoryName: '餐饮美食 / 快餐简餐', storeType: '社区店', avgSpend: 35.00, servicePhone: '400-888-1005', contact: '刘大明', phone: '13800138005', address: '东莞市南城区鸿福路88号', openTime: '08:00', closeTime: '22:30', status: '启用', story: '社区便民店，主打生鲜日用', createTime: '2026-07-16 16:45:00', remark: '社区便民店，主打生鲜日用', dialNumber: '4008881005', rating: 4.4, dishesCount: 2000, cuisines: ['生鲜', '日用'], todayOrders: 210, todayRevenue: 37800 },
  { storeCode: 'S10006', storeName: '天心阁古玩城-罗森', logo: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=100', areaName: '佛山片区', merchantId: '', merchantName: '', businessCategoryId: 63, businessCategoryName: '生活服务 / 教育培训', storeType: '标准店', avgSpend: 0, servicePhone: '400-888-1006', contact: '赵小军', phone: '13800138006', address: '佛山市禅城区祖庙路1号', openTime: '10:00', closeTime: '22:00', status: '禁用', story: '', createTime: '2026-07-15 09:30:00', remark: '装修改造中，预计2026年10月重新开业', dialNumber: '4008881006', rating: 4.0, dishesCount: 0, cuisines: [], todayOrders: 0, todayRevenue: 0 },
  { storeCode: 'S10007', storeName: '天心阁古玩城-CoCo都可茶饮', logo: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=100', areaName: '深圳南区', merchantId: 'M0007', merchantName: '耐克', businessCategoryId: 54, businessCategoryName: '休闲娱乐 / 健身运动', storeType: '旗舰店', avgSpend: 320.00, servicePhone: '400-888-1007', contact: '孙红梅', phone: '13800138007', address: '长沙市岳麓区南海大道2163号', openTime: '10:00', closeTime: '22:00', status: '启用', story: '', createTime: '2026-07-14 13:20:00', remark: '', dialNumber: '4008881007', rating: 4.8, dishesCount: 50, cuisines: ['茶饮'], todayOrders: 450, todayRevenue: 12680 },
  { storeCode: 'S10008', storeName: '天心阁古玩城-盒马鲜生', logo: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=100', areaName: '广州西区', merchantId: 'M0006', merchantName: '屈臣氏', businessCategoryId: 62, businessCategoryName: '生活服务 / 医疗健康', storeType: '社区店', avgSpend: 95.00, servicePhone: '400-888-1008', contact: '周建国', phone: '13800138008', address: '广州市白云区机场路1399号', openTime: '08:30', closeTime: '22:00', status: '启用', story: '', createTime: '2026-07-13 15:10:00', remark: '', dialNumber: '4008881008', rating: 4.6, dishesCount: 1500, cuisines: ['生鲜', '食品'], todayOrders: 180, todayRevenue: 28560 },
  { storeCode: 'S10009', storeName: '天心阁古玩城-小龙坎老火锅', logo: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=100', areaName: '东莞片区', merchantId: 'M0005', merchantName: '海底捞火锅', businessCategoryId: 21, businessCategoryName: '餐饮美食 / 快餐简餐', storeType: '便利店', avgSpend: 55.00, servicePhone: '400-888-1009', contact: '吴小兰', phone: '13800138009', address: '东莞市东城区东城中路168号', openTime: '06:00', closeTime: '24:00', status: '启用', story: '24小时便利店', createTime: '2026-07-12 10:00:00', remark: '24小时便利店', dialNumber: '4008881009', rating: 4.5, dishesCount: 42, cuisines: ['火锅'], todayOrders: 280, todayRevenue: 22380 },
  { storeCode: 'S10010', storeName: '洋湖水街-喜茶', logo: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=100', areaName: '深圳北区', merchantId: 'M0001', merchantName: '星巴克咖啡', businessCategoryId: 31, businessCategoryName: '零售百货 / 综合百货', storeType: '标准店', avgSpend: 168.00, servicePhone: '400-888-1010', contact: '郑大军', phone: '13800138010', address: '长沙市岳麓区龙华街道人民路4239号', openTime: '09:30', closeTime: '22:00', status: '启用', story: '', createTime: '2026-07-11 11:30:00', remark: '', dialNumber: '4008881010', rating: 4.7, dishesCount: 62, cuisines: ['茶饮'], todayOrders: 520, todayRevenue: 15680 },
])

const dialogVisible = ref(false)
const detailVisible = ref(false)
const isEdit = ref(false)
const editIndex = ref(-1)
const currentRow = ref<StoreItem>()
const formRef = ref<FormInstance>()

const defaultForm = () => ({
  storeCode: '',
  storeName: '',
  logo: '',
  areaName: '',
  merchantId: '',
  merchantName: '',
  businessCategoryId: null as number | null,
  businessCategoryName: '',
  storeType: '标准店',
  avgSpend: 0,
  servicePhone: '',
  contact: '',
  phone: '',
  address: '',
  openTime: '09:00',
  closeTime: '22:00',
  status: '启用',
  story: '',
  remark: '',
})

const form = reactive(defaultForm())

const formRules: FormRules = {
  storeCode: [{ required: true, message: '请输入门店编号', trigger: 'blur' }],
  storeName: [{ required: true, message: '请输入门店名称', trigger: 'blur' }],
  areaName: [{ required: true, message: '请选择所属区域', trigger: 'change' }],
  businessCategoryId: [{ required: true, message: '请选择所属业态', trigger: 'change' }],
  storeType: [{ required: true, message: '请选择门店类型', trigger: 'change' }],
  contact: [{ required: true, message: '请输入联系人', trigger: 'blur' }],
  phone: [{ required: true, message: '请输入联系电话', trigger: 'blur' }],
}

function handleCategoryChange(categoryId: number) {
  form.businessCategoryName = getCategoryFullNameById(categoryId)
}

function handleMerchantChange(merchantId: string) {
  const merchant = merchantOptions.find(m => m.id === merchantId)
  form.merchantName = merchant ? merchant.name : ''
}

function handleAdd() {
  isEdit.value = false
  editIndex.value = -1
  Object.assign(form, defaultForm())
  dialogVisible.value = true
}

function handleView(row: StoreItem) {
  currentRow.value = row
  detailVisible.value = true
}

function handleEdit(row: any) {
  isEdit.value = true
  editIndex.value = tableData.value.indexOf(row)
  Object.assign(form, {
    storeCode: row.storeCode,
    storeName: row.storeName,
    logo: row.logo || '',
    areaName: row.areaName,
    merchantId: row.merchantId || '',
    merchantName: row.merchantName || '',
    businessCategoryId: row.businessCategoryId,
    businessCategoryName: row.businessCategoryName,
    storeType: row.storeType,
    avgSpend: row.avgSpend || 0,
    servicePhone: row.servicePhone || '',
    contact: row.contact,
    phone: row.phone,
    address: row.address || '',
    openTime: row.openTime || '09:00',
    closeTime: row.closeTime || '22:00',
    status: row.status,
    story: row.story || '',
    remark: row.remark || '',
  })
  dialogVisible.value = true
}

function handleToggleStatus(row: StoreItem) {
  const action = row.status === '启用' ? '禁用' : '启用'
  ElMessageBox.confirm(`确认${action}门店【${row.storeName}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      row.status = row.status === '启用' ? '禁用' : '启用'
      ElMessage.success(`${action}成功`)
    })
    .catch(() => {})
}

function handleSave() {
  formRef.value?.validate((valid) => {
    if (valid) {
      if (isEdit.value && editIndex.value >= 0) {
        const item = tableData.value[editIndex.value]
        Object.assign(item, form)
        ElMessage.success('编辑成功')
      } else {
        tableData.value.unshift({
          ...form,
          createTime: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
        })
        ElMessage.success('新增成功')
      }
      dialogVisible.value = false
      listRef.value?.loadData()
    }
  })
}

function handleDelete(index: number) {
  const row = tableData.value[index]
  ElMessageBox.confirm(`确认删除门店【${row.storeName}】吗？`, '提示', { type: 'warning' })
    .then(() => {
      tableData.value.splice(index, 1)
      ElMessage.success('删除成功')
      listRef.value?.loadData()
    })
    .catch(() => {})
}

function handleLogoChange(uploadFile: any) {
  const file = uploadFile.raw
  if (!file) return
  if (!file.type.startsWith('image/')) {
    ElMessage.error('请上传图片文件')
    return
  }
  if (file.size > 2 * 1024 * 1024) {
    ElMessage.error('图片大小不能超过2MB')
    return
  }
  const reader = new FileReader()
  reader.onload = (e) => {
    form.logo = e.target?.result as string
    ElMessage.success('上传成功')
  }
  reader.readAsDataURL(file)
}

function handleExport() {
  const headers = '门店编号,门店名称,所属区域,所属商户,所属业态,门店类型,人均消费,客服电话,联系人,联系电话,状态,创建时间\n'
  const content = tableData.value.map(row =>
    `${row.storeCode},${row.storeName},${row.areaName},${row.merchantName},${row.businessCategoryName},${row.storeType},¥${row.avgSpend.toFixed(2)},${row.servicePhone},${row.contact},${row.phone},${row.status},${row.createTime}`
  ).join('\n')
  const blob = new Blob(['\uFEFF' + headers + content], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = `门店列表_${new Date().toISOString().slice(0, 10)}.csv`
  link.click()
  ElMessage.success('导出成功')
}
</script>

<style scoped>
.store-stats-bar {
  display: flex;
  align-items: center;
  padding: 16px 20px;
  margin-bottom: 8px;
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
  border-radius: 12px;
}
.stat-item {
  flex: 1;
  text-align: center;
  color: #fff;
}
.stat-label {
  font-size: 12px;
  opacity: 0.85;
  margin-bottom: 4px;
}
.stat-value {
  font-size: 22px;
  font-weight: 700;
  font-family: 'SF Mono', Consolas, monospace;
}
.stat-revenue {
  color: #fde68a;
}
.stat-rating {
  padding-top: 2px;
}
.stat-divider {
  width: 1px;
  height: 36px;
  background: rgba(255,255,255,0.3);
}
.logo-uploader :deep(.el-upload) {
  border: 1px dashed var(--el-border-color);
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: var(--el-transition-duration);
  width: 120px;
  height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--el-fill-color-lighter);
}

.logo-uploader :deep(.el-upload:hover) {
  border-color: var(--el-color-primary);
}

.logo-preview {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.logo-uploader-icon {
  font-size: 28px;
  color: var(--el-text-color-placeholder);
}

.upload-tip {
  font-size: 12px;
  color: var(--el-text-color-placeholder);
  margin-top: 4px;
  line-height: 1.4;
}
</style>
