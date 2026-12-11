<template>
  <div class="decorate-editor">
    <div class="editor-header">
      <div class="header-left">
        <el-button text @click="goBack">
          <el-icon><ArrowLeft /></el-icon>返回
        </el-button>
        <el-divider direction="vertical" />
        <span class="page-title">积分商城装修</span>
        <el-input
          v-model="editorState.name"
          placeholder="装修名称"
          style="width: 180px; margin-left: 12px"
          size="default"
        />
        <el-input
          v-model="editorState.version"
          placeholder="版本号"
          style="width: 100px; margin-left: 8px"
          size="default"
        />
        <el-tag :type="statusTagType" size="small" style="margin-left: 12px">
          {{ editorState.status }}
        </el-tag>
      </div>
      <div class="header-right">
        <el-button @click="handleTemplate">
          <el-icon><Collection /></el-icon>选择模板
        </el-button>
        <el-button @click="handlePreview">
          <el-icon><View /></el-icon>预览
        </el-button>
        <el-button type="primary" @click="handleSave">
          <el-icon><Check /></el-icon>保存
        </el-button>
        <el-button type="success" @click="handlePublish">
          <el-icon><Promotion /></el-icon>立即发布
        </el-button>
      </div>
    </div>

    <div class="editor-body">
      <div class="module-library">
        <div class="library-title">组件库</div>
        <el-input
          v-model="searchKeyword"
          placeholder="搜索组件"
          prefix-icon="Search"
          clearable
          size="small"
          style="margin: 0 12px 12px; width: calc(100% - 24px)"
        />
        <div class="library-scroll">
          <div v-for="group in filteredGroups" :key="group.name" class="module-group">
            <div class="group-header" @click="toggleGroup(group)">
              <el-icon class="arrow" :class="{ expanded: group.expanded }"><ArrowRight /></el-icon>
              <span>{{ group.name }}</span>
              <span class="group-count">{{ group.items.length }}</span>
            </div>
            <div v-show="group.expanded" class="group-items">
              <div
                v-for="item in group.items"
                :key="item.type"
                class="module-item"
                @click="addModule(item)"
              >
                <el-icon size="20"><component :is="item.icon" /></el-icon>
                <span class="module-name">{{ item.name }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="canvas-area">
        <div class="phone-frame">
          <div class="phone-statusbar">
            <span class="status-time">9:41 AM</span>
            <span class="status-icons">
              <el-icon size="12"><Connection /></el-icon>
              <span class="battery">100%</span>
              <el-icon size="14"><Cellphone /></el-icon>
            </span>
          </div>
          <div class="phone-canvas" ref="canvasRef">
            <div v-if="canvasComponents.length === 0" class="canvas-empty">
              <el-icon size="40" color="#c0c4cc"><Plus /></el-icon>
              <p>点击左侧组件添加到页面</p>
            </div>
            <div
              v-for="(comp, index) in canvasComponents"
              :key="comp.uid"
              class="canvas-component"
              :class="{ selected: selectedUid === comp.uid }"
              @click.stop="selectComponent(comp.uid)"
              draggable="true"
              @dragstart="handleDragStart($event, index)"
              @dragover.prevent="handleDragOver($event, index)"
              @drop="handleDrop($event, index)"
            >
              <component-preview :comp="comp" />
              <div v-if="selectedUid === comp.uid" class="component-toolbar">
                <el-button-group size="small">
                  <el-button :icon="ArrowUp" :disabled="index === 0" @click.stop="moveUp(index)" />
                  <el-button :icon="ArrowDown" :disabled="index === canvasComponents.length - 1" @click.stop="moveDown(index)" />
                  <el-button :icon="CopyDocument" @click.stop="copyComponent(index)" />
                  <el-button :icon="Delete" type="danger" @click.stop="removeComponent(index)" />
                </el-button-group>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="property-panel">
        <div v-if="!selectedComponent" class="panel-empty">
          <el-icon size="32" color="#c0c4cc"><Setting /></el-icon>
          <p>请选择组件进行配置</p>
        </div>
        <template v-else>
          <div class="panel-title">
            <el-icon><component :is="selectedComponent.icon" /></el-icon>
            <span>{{ selectedComponent.name }}</span>
          </div>
          <div class="panel-scroll">
            <el-form label-width="80px" size="small">
              <template v-if="selectedComponent.type === 'pointCarousel'">
                <el-form-item label="轮播图">
                  <div class="image-list-config">
                    <div v-for="(img, i) in selectedComponent.props.images" :key="i" class="image-config-item">
                      <span>图片{{ i + 1 }}</span>
                      <el-input v-model="img.url" placeholder="图片地址" size="small" style="flex: 1" />
                      <el-input v-model="img.link" placeholder="跳转链接" size="small" style="flex: 1" />
                      <el-button text type="danger" :icon="Delete" @click="selectedComponent.props.images.splice(i, 1)" />
                    </div>
                    <el-button type="primary" plain size="small" @click="selectedComponent.props.images.push({ url: '', link: '' })">
                      <el-icon><Plus /></el-icon>添加图片
                    </el-button>
                  </div>
                </el-form-item>
                <el-form-item label="切换间隔">
                  <el-select v-model="selectedComponent.props.interval" style="width: 100%">
                    <el-option label="3秒" :value="3000" />
                    <el-option label="5秒" :value="5000" />
                    <el-option label="8秒" :value="8000" />
                  </el-select>
                </el-form-item>
                <el-form-item label="圆角样式">
                  <el-radio-group v-model="selectedComponent.props.cornerStyle">
                    <el-radio-button label="square">直角</el-radio-button>
                    <el-radio-button label="round">圆角</el-radio-button>
                  </el-radio-group>
                </el-form-item>
                <el-form-item label="显示指示器">
                  <el-switch v-model="selectedComponent.props.showIndicator" />
                </el-form-item>
              </template>

              <template v-if="selectedComponent.type === 'pointBroadcast'">
                <el-form-item label="广播内容">
                  <el-input v-model="selectedComponent.props.text" type="textarea" :rows="2" placeholder="请输入广播内容" />
                </el-form-item>
                <el-form-item label="背景颜色">
                  <el-color-picker v-model="selectedComponent.props.bgColor" />
                </el-form-item>
                <el-form-item label="文字颜色">
                  <el-color-picker v-model="selectedComponent.props.textColor" />
                </el-form-item>
                <el-form-item label="滚动方式">
                  <el-radio-group v-model="selectedComponent.props.scrollType">
                    <el-radio label="horizontal">横向滚动</el-radio>
                    <el-radio label="vertical">纵向滚动</el-radio>
                  </el-radio-group>
                </el-form-item>
              </template>

              <template v-if="selectedComponent.type === 'pointNav'">
                <el-form-item label="导航样式">
                  <el-radio-group v-model="selectedComponent.props.style">
                    <el-radio-button label="grid">宫格</el-radio-button>
                    <el-radio-button label="slide">横滑</el-radio-button>
                  </el-radio-group>
                </el-form-item>
                <el-form-item label="每行数量">
                  <el-input-number v-model="selectedComponent.props.columns" :min="3" :max="6" />
                </el-form-item>
                <el-form-item label="导航项">
                  <div class="nav-list-config">
                    <div v-for="(item, i) in selectedComponent.props.items" :key="i" class="nav-config-item">
                      <el-input v-model="item.name" placeholder="名称" size="small" style="width: 100px" />
                      <el-button text type="danger" :icon="Delete" @click="selectedComponent.props.items.splice(i, 1)" />
                    </div>
                    <el-button type="primary" plain size="small" @click="selectedComponent.props.items.push({ name: '', icon: '' })">
                      <el-icon><Plus /></el-icon>添加导航
                    </el-button>
                  </div>
                </el-form-item>
              </template>

              <template v-if="selectedComponent.type === 'pointPopup'">
                <el-form-item label="弹窗图片">
                  <div class="image-list-config">
                    <div class="image-config-item">
                      <el-input v-model="selectedComponent.props.imageUrl" placeholder="弹窗图片地址" size="small" style="flex: 1" />
                    </div>
                  </div>
                </el-form-item>
                <el-form-item label="跳转链接">
                  <el-input v-model="selectedComponent.props.link" placeholder="点击弹窗跳转链接" />
                </el-form-item>
                <el-form-item label="显示频率">
                  <el-select v-model="selectedComponent.props.frequency" style="width: 100%">
                    <el-option label="每次进入" value="everyTime" />
                    <el-option label="每天一次" value="daily" />
                    <el-option label="不重复" value="once" />
                  </el-select>
                </el-form-item>
                <el-form-item label="关闭按钮">
                  <el-radio-group v-model="selectedComponent.props.closeStyle">
                    <el-radio-button label="circle">圆形</el-radio-button>
                    <el-radio-button label="square">方形</el-radio-button>
                    <el-radio-button label="none">无</el-radio-button>
                  </el-radio-group>
                </el-form-item>
                <el-form-item label="显示时长">
                  <el-input-number v-model="selectedComponent.props.duration" :min="0" :max="60" />
                  <span style="margin-left: 8px; font-size: 12px; color: #999">秒（0=不自动关闭）</span>
                </el-form-item>
              </template>

              <template v-if="selectedComponent.type === 'pointFloor'">
                <el-form-item label="楼层标题">
                  <el-input v-model="selectedComponent.props.title" placeholder="请输入楼层标题" />
                </el-form-item>
                <el-form-item label="标题样式">
                  <el-radio-group v-model="selectedComponent.props.titleStyle">
                    <el-radio-button label="left">左对齐</el-radio-button>
                    <el-radio-button label="center">居中</el-radio-button>
                    <el-radio-button label="icon">带图标</el-radio-button>
                  </el-radio-group>
                </el-form-item>
                <el-form-item label="商品布局">
                  <el-radio-group v-model="selectedComponent.props.layout">
                    <el-radio-button label="grid2">两列</el-radio-button>
                    <el-radio-button label="grid3">三列</el-radio-button>
                    <el-radio-button label="slide">横滑</el-radio-button>
                  </el-radio-group>
                </el-form-item>
                <el-form-item label="商品数量">
                  <el-input-number v-model="selectedComponent.props.goodsCount" :min="1" :max="20" />
                </el-form-item>
                <el-form-item label="积分筛选">
                  <div style="display: flex; gap: 8px; align-items: center; width: 100%">
                    <el-input-number v-model="selectedComponent.props.minPoints" :min="0" placeholder="最低积分" style="flex: 1" />
                    <span>~</span>
                    <el-input-number v-model="selectedComponent.props.maxPoints" :min="0" placeholder="最高积分" style="flex: 1" />
                  </div>
                </el-form-item>
                <el-divider content-position="center" style="margin: 12px 0">商品排序</el-divider>
                <el-form-item label="排序方式">
                  <el-radio-group v-model="selectedComponent.props.sortMode">
                    <el-radio-button label="manual">手动排序</el-radio-button>
                    <el-radio-button label="auto">按积分排序</el-radio-button>
                  </el-radio-group>
                </el-form-item>
                <div v-if="selectedComponent.props.sortMode === 'manual'" style="margin: 0 0 12px">
                  <div
                    v-for="(item, i) in selectedComponent.props.products"
                    :key="item.id"
                    class="product-sort-item"
                  >
                    <el-icon class="drag-handle"><Rank /></el-icon>
                    <el-input
                      v-model="item.id"
                      placeholder="商品ID/名称"
                      size="small"
                      @change="onProductIdChange(i)"
                    />
                    <el-button
                      text
                      type="danger"
                      :icon="Delete"
                      @click="selectedComponent.props.products.splice(i, 1)"
                    />
                  </div>
                  <el-button
                    type="primary"
                    plain
                    size="small"
                    style="width: 100%"
                    @click="selectedComponent.props.products.push({ id: '', name: '' })"
                  >
                    <el-icon><Plus /></el-icon>添加商品
                  </el-button>
                </div>
              </template>

              <template v-if="selectedComponent.type === 'pointFlashSale'">
                <el-form-item label="布局方式">
                  <el-radio-group v-model="selectedComponent.props.layout">
                    <el-radio-button label="list">列表</el-radio-button>
                    <el-radio-button label="slide">横滑</el-radio-button>
                  </el-radio-group>
                </el-form-item>
                <el-form-item label="模块标题">
                  <el-input v-model="selectedComponent.props.title" placeholder="限时兑换" />
                </el-form-item>
                <el-form-item label="商品数量">
                  <el-input-number v-model="selectedComponent.props.goodsCount" :min="1" :max="20" />
                </el-form-item>
                <el-form-item label="显示倒计时">
                  <el-switch v-model="selectedComponent.props.showCountdown" />
                </el-form-item>
                <el-form-item label="积分折扣">
                  <el-input-number v-model="selectedComponent.props.discount" :min="0.1" :max="1" :step="0.1" />
                  <span style="margin-left: 8px; font-size: 12px; color: #999">折</span>
                </el-form-item>
              </template>

              <template v-if="selectedComponent.type === 'pointZone'">
                <el-form-item label="展示样式">
                  <el-radio-group v-model="selectedComponent.props.style">
                    <el-radio-button label="banner">Banner</el-radio-button>
                    <el-radio-button label="grid">网格</el-radio-button>
                    <el-radio-button label="list">列表</el-radio-button>
                  </el-radio-group>
                </el-form-item>
                <el-form-item label="模块标题">
                  <el-input v-model="selectedComponent.props.title" placeholder="积分专区" />
                </el-form-item>
                <el-form-item label="汇率说明">
                  <el-input v-model="selectedComponent.props.rateDesc" placeholder="100积分 = 1元" />
                </el-form-item>
                <el-form-item label="专区商品数">
                  <el-input-number v-model="selectedComponent.props.goodsCount" :min="1" :max="20" />
                </el-form-item>
              </template>

              <template v-if="selectedComponent.type === 'pointCoupon'">
                <el-form-item label="优惠券样式">
                  <el-radio-group v-model="selectedComponent.props.style">
                    <el-radio-button label="slide">横滑</el-radio-button>
                    <el-radio-button label="list">列表</el-radio-button>
                  </el-radio-group>
                </el-form-item>
                <el-form-item label="模块标题">
                  <el-input v-model="selectedComponent.props.title" placeholder="请输入标题" />
                </el-form-item>
                <el-form-item label="优惠券数量">
                  <el-input-number v-model="selectedComponent.props.couponCount" :min="1" :max="10" />
                </el-form-item>
                <el-form-item label="优惠券类型">
                  <el-select v-model="selectedComponent.props.couponType" style="width: 100%">
                    <el-option label="积分券" value="point" />
                    <el-option label="团抵券" value="group" />
                  </el-select>
                </el-form-item>
              </template>

              <template v-if="selectedComponent.type === 'pointMember'">
                <el-form-item label="展示样式">
                  <el-radio-group v-model="selectedComponent.props.style">
                    <el-radio-button label="card">卡片</el-radio-button>
                    <el-radio-button label="banner">横幅</el-radio-button>
                    <el-radio-button label="simple">简洁</el-radio-button>
                  </el-radio-group>
                </el-form-item>
                <el-form-item label="显示积分余额">
                  <el-switch v-model="selectedComponent.props.showPoints" />
                </el-form-item>
                <el-form-item label="显示等级">
                  <el-switch v-model="selectedComponent.props.showLevel" />
                </el-form-item>
                <el-form-item label="显示可兑换券数">
                  <el-switch v-model="selectedComponent.props.showCoupons" />
                </el-form-item>
              </template>

              <template v-if="selectedComponent.type === 'pointImageText'">
                <el-form-item label="布局方式">
                  <el-radio-group v-model="selectedComponent.props.layout">
                    <el-radio-button label="left">左图右文</el-radio-button>
                    <el-radio-button label="right">左文右图</el-radio-button>
                    <el-radio-button label="top">上图下文</el-radio-button>
                  </el-radio-group>
                </el-form-item>
                <el-form-item label="标题">
                  <el-input v-model="selectedComponent.props.title" placeholder="请输入标题" />
                </el-form-item>
                <el-form-item label="描述">
                  <el-input v-model="selectedComponent.props.desc" type="textarea" :rows="2" placeholder="请输入描述" />
                </el-form-item>
                <el-form-item label="按钮文字">
                  <el-input v-model="selectedComponent.props.btnText" placeholder="立即兑换" />
                </el-form-item>
              </template>

              <el-divider content-position="center">组件设置</el-divider>
              <el-form-item label="上间距">
                <el-slider v-model="selectedComponent.props.marginTop" :min="0" :max="30" />
              </el-form-item>
              <el-form-item label="下间距">
                <el-slider v-model="selectedComponent.props.marginBottom" :min="0" :max="30" />
              </el-form-item>
              <el-form-item label="左右边距">
                <el-slider v-model="selectedComponent.props.paddingX" :min="0" :max="20" />
              </el-form-item>
              <el-form-item label="背景颜色">
                <el-color-picker v-model="selectedComponent.props.bgColor" />
              </el-form-item>
            </el-form>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, h, onMounted, watch } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  ArrowLeft, ArrowRight, ArrowUp, ArrowDown, Check, CopyDocument, Promotion,
  Plus, Delete, Setting, Connection, Cellphone, View, Collection, Search,
  Picture, Goods, Ticket, Timer, Menu, Files, User, ChatDotRound, Medal,
  Present, Rank,
} from '@element-plus/icons-vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

interface CanvasComponent {
  uid: number
  type: string
  name: string
  icon: any
  props: Record<string, any>
}

interface EditorState {
  id?: number
  name: string
  version: string
  status: '草稿' | '装修中' | '已发布' | '已下线'
  components: CanvasComponent[]
  updateTime: string
}

interface ModuleDef {
  type: string
  name: string
  icon: any
}

interface ModuleGroup {
  name: string
  expanded: boolean
  items: ModuleDef[]
}

const STORAGE_KEY = 'pointMallEditorData'

const moduleGroups = reactive<ModuleGroup[]>([
  {
    name: '基础组件',
    expanded: true,
    items: [
      { type: 'pointCarousel', name: '轮播图', icon: Picture },
      { type: 'pointBroadcast', name: '公告广播', icon: ChatDotRound },
      { type: 'pointNav', name: '导航菜单', icon: Menu },
      { type: 'pointPopup', name: '广告弹窗', icon: Present },
    ],
  },
  {
    name: '商品类',
    expanded: true,
    items: [
      { type: 'pointFloor', name: '积分商品楼层', icon: Goods },
      { type: 'pointFlashSale', name: '限时兑换', icon: Timer },
    ],
  },
  {
    name: '营销类',
    expanded: false,
    items: [
      { type: 'pointZone', name: '积分专区', icon: Medal },
      { type: 'pointCoupon', name: '优惠券组件', icon: Ticket },
    ],
  },
  {
    name: '会员服务',
    expanded: false,
    items: [
      { type: 'pointMember', name: '会员卡', icon: User },
    ],
  },
  {
    name: '图文类',
    expanded: false,
    items: [
      { type: 'pointImageText', name: '图文组件', icon: Files },
    ],
  },
])

const searchKeyword = ref('')
const filteredGroups = computed(() => {
  if (!searchKeyword.value) return moduleGroups
  return moduleGroups.map(g => ({
    ...g,
    items: g.items.filter(i => i.name.includes(searchKeyword.value)),
  })).filter(g => g.items.length > 0)
})

function toggleGroup(group: ModuleGroup) {
  group.expanded = !group.expanded
}

function getDefaultProps(type: string): Record<string, any> {
  const map: Record<string, Record<string, any>> = {
    pointCarousel: {
      images: [
        { url: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=积分商城轮播图1&image_size=landscape_16_9', link: '' },
        { url: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=积分商城轮播图2&image_size=landscape_16_9', link: '' },
        { url: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=积分商城轮播图3&image_size=landscape_16_9', link: '' },
      ],
      interval: 5000,
      cornerStyle: 'round',
      showIndicator: true,
      marginTop: 0,
      marginBottom: 0,
      paddingX: 12,
      bgColor: 'transparent',
    },
    pointBroadcast: {
      text: '🎉 积分商城全新上线，积分抵扣更优惠！',
      bgColor: '#fff9e6',
      textColor: '#ff9900',
      scrollType: 'horizontal',
      marginTop: 0,
      marginBottom: 0,
      paddingX: 12,
    },
    pointNav: {
      style: 'grid',
      columns: 5,
      items: [
        { name: '积分兑换', icon: '' },
        { name: '限时兑换', icon: '' },
        { name: '积分专区', icon: '' },
        { name: '我的券包', icon: '' },
        { name: '更多', icon: '' },
      ],
      marginTop: 0,
      marginBottom: 0,
      paddingX: 12,
      bgColor: 'transparent',
    },
    pointPopup: {
      imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=积分商城广告弹窗&image_size=portrait_4_3',
      link: '',
      frequency: 'everyTime',
      closeStyle: 'circle',
      duration: 0,
      marginTop: 0,
      marginBottom: 0,
      paddingX: 0,
      bgColor: 'transparent',
    },
    pointFloor: {
      title: '热门兑换',
      titleStyle: 'left',
      layout: 'grid2',
      goodsCount: 6,
      minPoints: 0,
      maxPoints: 99999,
      sortMode: 'manual',
      products: [
        { id: '', name: '' },
        { id: '', name: '' },
        { id: '', name: '' },
      ],
      marginTop: 0,
      marginBottom: 0,
      paddingX: 12,
      bgColor: '#fff',
    },
    pointFlashSale: {
      layout: 'slide',
      title: '限时兑换',
      goodsCount: 4,
      showCountdown: true,
      discount: 0.8,
      marginTop: 0,
      marginBottom: 0,
      paddingX: 12,
      bgColor: 'transparent',
    },
    pointZone: {
      style: 'banner',
      title: '积分专区',
      rateDesc: '100积分 = 1元',
      goodsCount: 6,
      marginTop: 0,
      marginBottom: 0,
      paddingX: 12,
      bgColor: 'transparent',
    },
    pointCoupon: {
      style: 'slide',
      title: '优惠券',
      couponCount: 3,
      couponType: 'point',
      marginTop: 0,
      marginBottom: 0,
      paddingX: 12,
      bgColor: 'transparent',
    },
    pointMember: {
      style: 'card',
      showPoints: true,
      showLevel: true,
      showCoupons: true,
      marginTop: 0,
      marginBottom: 0,
      paddingX: 12,
      bgColor: 'transparent',
    },
    pointImageText: {
      layout: 'left',
      title: '积分礼遇',
      desc: '使用积分兑换精美礼品',
      btnText: '立即兑换',
      marginTop: 0,
      marginBottom: 0,
      paddingX: 12,
      bgColor: 'transparent',
    },
  }
  return map[type] || { marginTop: 0, marginBottom: 0, paddingX: 12, bgColor: 'transparent' }
}

const defaultEditorState = (): EditorState => ({
  name: '积分商城首页装修',
  version: 'V1.0',
  status: '草稿',
  components: [],
  updateTime: new Date().toLocaleString(),
})

const editorState = reactive<EditorState>(defaultEditorState())

let uidCounter = 0
const canvasComponents = ref<CanvasComponent[]>([])
const selectedUid = ref<number | null>(null)
const dragIndex = ref<number | null>(null)

const selectedComponent = computed(() => {
  if (selectedUid.value === null) return null
  return canvasComponents.value.find(c => c.uid === selectedUid.value) || null
})

const statusTagType = computed(() => {
  const map: Record<string, string> = { '草稿': 'info', '装修中': 'warning', '已发布': 'success', '已下线': 'danger' }
  return map[editorState.status] || 'info'
})

function addModule(item: ModuleDef) {
  const comp: CanvasComponent = {
    uid: ++uidCounter,
    type: item.type,
    name: item.name,
    icon: item.icon,
    props: getDefaultProps(item.type),
  }
  canvasComponents.value.push(comp)
  selectedUid.value = comp.uid
}

function selectComponent(uid: number) {
  selectedUid.value = uid
}

function moveUp(index: number) {
  if (index === 0) return
  const arr = canvasComponents.value
  ;[arr[index], arr[index - 1]] = [arr[index - 1], arr[index]]
}

function moveDown(index: number) {
  const arr = canvasComponents.value
  if (index === arr.length - 1) return
  ;[arr[index], arr[index + 1]] = [arr[index + 1], arr[index]]
}

function copyComponent(index: number) {
  const comp = canvasComponents.value[index]
  const newComp: CanvasComponent = {
    ...comp,
    uid: ++uidCounter,
    props: JSON.parse(JSON.stringify(comp.props)),
  }
  canvasComponents.value.splice(index + 1, 0, newComp)
  selectedUid.value = newComp.uid
}

function removeComponent(index: number) {
  canvasComponents.value.splice(index, 1)
  if (selectedUid.value !== null) {
    const comp = canvasComponents.value.find(c => c.uid === selectedUid.value)
    if (!comp) selectedUid.value = null
  }
}

function handleDragStart(e: DragEvent, index: number) {
  dragIndex.value = index
  if (e.dataTransfer) {
    e.dataTransfer.effectAllowed = 'move'
  }
}

function handleDragOver(e: DragEvent, _index: number) {
  if (e.dataTransfer) {
    e.dataTransfer.dropEffect = 'move'
  }
}

function handleDrop(e: DragEvent, targetIndex: number) {
  if (dragIndex.value === null || dragIndex.value === targetIndex) return
  const arr = canvasComponents.value
  const item = arr.splice(dragIndex.value, 1)[0]
  arr.splice(targetIndex, 0, item)
  dragIndex.value = null
}

function onProductIdChange(index: number) {
  const comp = selectedComponent.value
  if (!comp) return
  const product = comp.props.products[index]
  if (product && product.id) {
    product.name = product.id
  }
}

function goBack() {
  router.push('/pointMall/decoration')
}

function handleTemplate() {
  ElMessageBox.confirm('选择模板将覆盖当前装修内容，是否继续？', '提示', {
    confirmButtonText: '选择模板',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(() => {
    ElMessage.info('模板选择功能开发中')
  }).catch(() => {})
}

function handlePreview() {
  const dataStr = JSON.stringify({
    state: { ...editorState, components: canvasComponents.value },
    preview: true,
  })
  const w = window.open('', '_blank')
  if (w) {
    w.document.write(`
      <html>
      <head><title>积分商城预览</title>
      <style>
        body { margin: 0; padding: 20px; background: #f0f2f5; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; }
        .phone { width: 375px; margin: 0 auto; background: #fff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.1); }
        .content { padding: 12px; }
        .comp { margin-bottom: 8px; }
      </style>
      </head>
      <body>
        <div class="phone">
          <div class="content">
            <pre style="font-size:12px;white-space:pre-wrap;color:#333">${dataStr}</pre>
          </div>
        </div>
      </body>
      </html>
    `)
    w.document.close()
  }
  ElMessage.success('预览窗口已打开')
}

function handleSave() {
  editorState.components = canvasComponents.value
  editorState.updateTime = new Date().toLocaleString()
  editorState.status = '装修中'
  const data = JSON.parse(JSON.stringify(editorState))
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  ElMessage.success('保存成功')
}

function handlePublish() {
  editorState.components = canvasComponents.value
  editorState.updateTime = new Date().toLocaleString()
  editorState.status = '已发布'
  const data = JSON.parse(JSON.stringify(editorState))
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  // 同时发布到 mock-server 持久化（跨端共享）
  fetch('/v1/decoration/publish', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + (localStorage.getItem('lw_admin_token') || '') },
    body: JSON.stringify({ pageType: 'pointMall', pageData: { components: data.components || [], config: data.config || {} } })
  }).catch(() => { /* 演示系统失败忽略 */ })
  ElMessage.success('发布成功')
}

function loadFromLocalStorage(id?: string) {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const data: EditorState = JSON.parse(raw)
      if (!id || data.id === Number(id) || data.id === id) {
        Object.assign(editorState, data)
        canvasComponents.value = data.components || []
        uidCounter = canvasComponents.value.reduce((max, c) => Math.max(max, c.uid), 0)
        selectedUid.value = null
        return true
      }
    }
  } catch {}
  return false
}

function initDefaultComponents() {
  uidCounter = 0
  canvasComponents.value = [
    { uid: ++uidCounter, type: 'pointCarousel', name: '轮播图', icon: Picture, props: getDefaultProps('pointCarousel') },
    { uid: ++uidCounter, type: 'pointNav', name: '导航菜单', icon: Menu, props: getDefaultProps('pointNav') },
    { uid: ++uidCounter, type: 'pointFloor', name: '积分商品楼层', icon: Goods, props: getDefaultProps('pointFloor') },
    { uid: ++uidCounter, type: 'pointFlashSale', name: '限时兑换', icon: Timer, props: getDefaultProps('pointFlashSale') },
    { uid: ++uidCounter, type: 'pointCoupon', name: '优惠券组件', icon: Ticket, props: getDefaultProps('pointCoupon') },
    { uid: ++uidCounter, type: 'pointMember', name: '会员卡', icon: User, props: getDefaultProps('pointMember') },
    { uid: ++uidCounter, type: 'pointImageText', name: '图文组件', icon: Files, props: getDefaultProps('pointImageText') },
  ]
  selectedUid.value = null
}

const ComponentPreview = {
  name: 'ComponentPreview',
  props: ['comp'],
  setup(props: { comp: CanvasComponent }) {
    return () => {
      const c = props.comp
      const px = c.props.paddingX || 0
      const bg = c.props.bgColor || 'transparent'
      const style = {
        paddingLeft: px + 'px',
        paddingRight: px + 'px',
        paddingTop: c.props.marginTop + 'px',
        paddingBottom: c.props.marginBottom + 'px',
        background: bg,
      }

      switch (c.type) {
        case 'pointCarousel':
          return h('div', { style }, [
            h('div', {
              style: {
                height: '140px',
                background: 'linear-gradient(135deg, #ff6b6b, #ee5a6f)',
                borderRadius: c.props.cornerStyle === 'round' ? '12px' : '0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                fontSize: '14px',
                fontWeight: 'bold',
                position: 'relative',
              },
            }, [
              '🎁 积分商城轮播图',
              c.props.showIndicator
                ? h('div', {
                    style: {
                      position: 'absolute',
                      bottom: '8px',
                      display: 'flex',
                      gap: '4px',
                    },
                  }, [
                    h('span', { style: { width: '6px', height: '6px', borderRadius: '50%', background: '#fff', opacity: '0.5' } }),
                    h('span', { style: { width: '16px', height: '6px', borderRadius: '3px', background: '#fff' } }),
                    h('span', { style: { width: '6px', height: '6px', borderRadius: '50%', background: '#fff', opacity: '0.5' } }),
                  ])
                : null,
            ]),
          ])

        case 'pointBroadcast':
          return h('div', { style: { ...style, background: c.props.bgColor } }, [
            h('div', {
              style: {
                padding: '8px 0',
                color: c.props.textColor,
                fontSize: '12px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              },
            }, [
              h('span', null, '📢'),
              h('span', {
                style: {
                  flex: 1,
                  overflow: 'hidden',
                  whiteSpace: 'nowrap',
                  textOverflow: 'ellipsis',
                },
              }, c.props.text),
            ]),
          ])

        case 'pointNav':
          return h('div', { style }, [
            h('div', {
              style: {
                display: 'flex',
                flexWrap: c.props.style === 'slide' ? 'nowrap' : 'wrap',
                gap: '8px',
                overflow: c.props.style === 'slide' ? 'hidden' : 'visible',
              },
            }, c.props.items.map((item: any, i: number) =>
              h(
                'div',
                {
                  key: i,
                  style: {
                    width: `${100 / c.props.columns}%`,
                    textAlign: 'center',
                    fontSize: '11px',
                    color: '#666',
                  },
                },
                [
                  h(
                    'div',
                    {
                      style: {
                        width: '44px',
                        height: '44px',
                        margin: '0 auto 4px',
                        background: 'linear-gradient(135deg, #fff5f5, #ffe0e6)',
                        borderRadius: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '20px',
                      },
                    },
                    ['🎁', '⭐', '🎫', '👤', '🏆'][i % 5] || '📦',
                  ),
                  item.name,
                ],
              ),
            )),
          ])

        case 'pointPopup':
          return h('div', { style }, [
            h('div', {
              style: {
                height: '120px',
                background: 'linear-gradient(135deg, #a18cd1, #fbc2eb)',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                fontSize: '13px',
                position: 'relative',
              },
            }, [
              '🎊 广告弹窗预览',
              h(
                'span',
                {
                  style: {
                    position: 'absolute',
                    top: '6px',
                    right: '6px',
                    width: '20px',
                    height: '20px',
                    borderRadius: c.props.closeStyle === 'circle' ? '50%' : '4px',
                    background: 'rgba(0,0,0,0.5)',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '12px',
                  },
                },
                c.props.closeStyle !== 'none' ? '✕' : '',
              ),
            ]),
          ])

        case 'pointFloor':
          return h('div', { style: { ...style, background: c.props.bgColor } }, [
            h('div', {
              style: {
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '10px',
              },
            }, [
              h(
                'div',
                {
                  style: {
                    fontSize: '15px',
                    fontWeight: 'bold',
                    color: '#333',
                    textAlign: c.props.titleStyle === 'center' ? 'center' : 'left',
                    flex: c.props.titleStyle === 'center' ? '1' : 'none',
                  },
                },
                c.props.titleStyle === 'icon' ? '🏆 ' + c.props.title : c.props.title,
              ),
              h('span', { style: { fontSize: '12px', color: '#999' } }, '更多 >'),
            ]),
            h(
              'div',
              {
                style: {
                  display: 'flex',
                  flexWrap: c.props.layout === 'slide' ? 'nowrap' : 'wrap',
                  gap: '8px',
                  overflow: c.props.layout === 'slide' ? 'hidden' : 'visible',
                },
              },
              Array.from({ length: Math.min(c.props.goodsCount, 4) }).map((_, i) =>
                h(
                  'div',
                  {
                    key: i,
                    style: {
                      width: c.props.layout === 'grid3' ? '31%' : '48%',
                      minWidth: c.props.layout === 'slide' ? '100px' : 'auto',
                      background: '#fff',
                      border: '1px solid #f0f0f0',
                      borderRadius: '6px',
                      overflow: 'hidden',
                    },
                  },
                  [
                    h('div', {
                      style: {
                        height: '80px',
                        background: 'linear-gradient(135deg, #f5f7fa, #e4e7ed)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '24px',
                      },
                    }, '🎁'),
                    h('div', { style: { padding: '6px' } }, [
                      h('div', { style: { fontSize: '12px', color: '#333', marginBottom: '4px' } }, `积分商品${i + 1}`),
                      h('div', { style: { fontSize: '12px', color: '#ff4d4f', fontWeight: 'bold' } }, `${100 + i * 50} 积分`),
                    ]),
                  ],
                ),
              ),
            ),
          ])

        case 'pointFlashSale':
          return h('div', { style }, [
            h(
              'div',
              {
                style: {
                  background: 'linear-gradient(135deg, #ff6b6b, #ff8e53)',
                  borderRadius: '10px',
                  padding: '12px',
                  color: '#fff',
                },
              },
              [
                h(
                  'div',
                  {
                    style: {
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '10px',
                    },
                  },
                  [
                    h('span', { style: { fontSize: '15px', fontWeight: 'bold' } }, '⚡ ' + c.props.title),
                    c.props.showCountdown
                      ? h('span', { style: { fontSize: '12px' } }, '距结束 02:35:00')
                      : null,
                  ],
                ),
                h(
                  'div',
                  { style: { display: 'flex', gap: '8px', overflow: 'hidden' } },
                  Array.from({ length: c.props.goodsCount })
                    .slice(0, 4)
                    .map((_, i) =>
                      h('div', { key: i, style: { width: '70px', textAlign: 'center', flexShrink: 0 } }, [
                        h('div', {
                          style: {
                            height: '60px',
                            background: 'rgba(255,255,255,0.2)',
                            borderRadius: '6px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '20px',
                          },
                        }, '🎁'),
                        h('div', { style: { fontSize: '13px', fontWeight: 'bold', marginTop: '4px' } }, `${80 + i * 30}积分`),
                        h('div', { style: { fontSize: '10px', opacity: '0.8' } }, `${c.props.discount}折`),
                      ]),
                    ),
                ),
              ],
            ),
          ])

        case 'pointZone':
          return h('div', { style }, [
            c.props.style === 'banner'
              ? h('div', {
                  style: {
                    height: '80px',
                    background: 'linear-gradient(135deg, #667eea, #764ba2)',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    fontSize: '14px',
                    fontWeight: 'bold',
                  },
                }, '🏆 ' + c.props.title)
              : h('div', { style: { fontSize: '14px', fontWeight: 'bold', marginBottom: '10px', color: '#333' } }, c.props.title),
            h('div', { style: { fontSize: '11px', color: '#999', marginBottom: '8px' } }, c.props.rateDesc),
            c.props.style !== 'banner'
              ? h(
                  'div',
                  {
                    style: {
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '8px',
                    },
                  },
                  Array.from({ length: Math.min(c.props.goodsCount, 4) }).map((_, i) =>
                    h(
                      'div',
                      {
                        key: i,
                        style: {
                          width: c.props.style === 'grid' ? '48%' : '100%',
                          background: '#f9f0ff',
                          borderRadius: '6px',
                          padding: '8px',
                          fontSize: '12px',
                          color: '#722ed1',
                          display: 'flex',
                          justifyContent: 'space-between',
                        },
                      },
                      [`积分商品${i + 1}`, `${200 + i * 100}积分`],
                    ),
                  ),
                )
              : null,
          ])

        case 'pointCoupon':
          return h('div', { style }, [
            h('div', { style: { fontSize: '14px', fontWeight: 'bold', marginBottom: '10px', color: '#333' } }, c.props.title),
            h(
              'div',
              {
                style: {
                  display: 'flex',
                  gap: '8px',
                  overflow: c.props.style === 'slide' ? 'hidden' : 'visible',
                  flexWrap: c.props.style === 'list' ? 'wrap' : 'nowrap',
                },
              },
              Array.from({ length: Math.min(c.props.couponCount, 3) }).map((_, i) =>
                h(
                  'div',
                  {
                    key: i,
                    style: {
                      flex: c.props.style === 'list' ? '0 0 100%' : '1',
                      minWidth: c.props.style === 'slide' ? '150px' : 'auto',
                      height: '64px',
                      background: c.props.couponType === 'point'
                        ? 'linear-gradient(135deg, #faad14, #ff7a45)'
                        : 'linear-gradient(135deg, #52c41a, #389e0d)',
                      borderRadius: '6px',
                      color: '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      padding: '0 12px',
                    },
                  },
                  [
                    h('div', { style: { flex: 1, textAlign: 'center' } }, [
                      h('div', { style: { fontSize: '18px', fontWeight: 'bold' } }, `${50 + i * 20}积分`),
                      h('div', { style: { fontSize: '11px', opacity: '0.9' } }, c.props.couponType === 'point' ? '积分券' : '团抵券'),
                    ]),
                    h('div', {
                      style: {
                        fontSize: '11px',
                        border: '1px solid #fff',
                        padding: '3px 10px',
                        borderRadius: '12px',
                      },
                    }, '领取'),
                  ],
                ),
              ),
            ),
          ])

        case 'pointMember':
          return h('div', { style }, [
            c.props.style === 'card'
              ? h(
                  'div',
                  {
                    style: {
                      background: 'linear-gradient(135deg, #364d79, #003a8c)',
                      borderRadius: '12px',
                      padding: '16px',
                      color: '#fff',
                    },
                  },
                  [
                    h('div', { style: { display: 'flex', alignItems: 'center', gap: '10px' } }, [
                      h(
                        'div',
                        {
                          style: {
                            width: '44px',
                            height: '44px',
                            borderRadius: '50%',
                            background: 'rgba(255,255,255,0.3)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '20px',
                          },
                        },
                        '👤',
                      ),
                      h('div', { style: { flex: 1 } }, [
                        h('div', { style: { fontSize: '14px', fontWeight: 'bold' } }, '积分会员'),
                        c.props.showLevel
                          ? h('div', { style: { fontSize: '11px', opacity: '0.8', marginTop: '2px' } }, '💎 黄金会员')
                          : null,
                      ]),
                      h('div', { style: { textAlign: 'right' } }, [
                        c.props.showPoints
                          ? h('div', { style: { fontSize: '12px' } }, '积分 2580')
                          : null,
                        c.props.showCoupons
                          ? h('div', { style: { fontSize: '11px', opacity: '0.8', marginTop: '2px' } }, '可兑换 5 张')
                          : null,
                      ]),
                    ]),
                  ],
                )
              : c.props.style === 'banner'
              ? h(
                  'div',
                  {
                    style: {
                      background: 'linear-gradient(90deg, #364d79, #003a8c)',
                      borderRadius: '8px',
                      padding: '12px 16px',
                      color: '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    },
                  },
                  [
                    h('div', null, [
                      h('div', { style: { fontSize: '13px', fontWeight: 'bold' } }, '积分权益中心'),
                      h('div', { style: { fontSize: '11px', opacity: '0.8', marginTop: '2px' } }, '立即查看 >'),
                    ]),
                    h('div', { style: { fontSize: '24px' } }, '👑'),
                  ],
                )
              : h(
                  'div',
                  {
                    style: {
                      background: '#fff',
                      borderRadius: '8px',
                      padding: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      border: '1px solid #f0f0f0',
                    },
                  },
                  [
                    h('span', { style: { fontSize: '20px', marginRight: '8px' } }, '👤'),
                    h('span', { style: { fontSize: '13px', color: '#333' } }, '我的积分'),
                    h('span', { style: { marginLeft: 'auto', fontSize: '12px', color: '#999' } }, '2580 >'),
                  ],
                ),
          ])

        case 'pointImageText':
          return h('div', { style }, [
            h(
              'div',
              {
                style: {
                  display: 'flex',
                  flexDirection: c.props.layout === 'top' ? 'column' : 'row',
                  background: '#fff',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  border: '1px solid #f0f0f0',
                },
              },
              [
                c.props.layout !== 'right'
                  ? h('div', {
                      style: {
                        width: c.props.layout === 'top' ? '100%' : '100px',
                        height: c.props.layout === 'top' ? '90px' : 'auto',
                        background: 'linear-gradient(135deg, #fff0f6, #ffd6e7)',
                        flexShrink: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#999',
                        fontSize: '24px',
                      },
                    }, '🎁')
                  : null,
                h('div', {
                  style: {
                    padding: '12px',
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                  },
                }, [
                  h('div', { style: { fontSize: '14px', fontWeight: 'bold', color: '#333', marginBottom: '6px' } }, c.props.title),
                  h('div', { style: { fontSize: '12px', color: '#999', marginBottom: '8px' } }, c.props.desc),
                  h('el-button', { size: 'small', type: 'primary' }, c.props.btnText),
                ]),
                c.props.layout === 'right'
                  ? h('div', {
                      style: {
                        width: '100px',
                        height: 'auto',
                        background: 'linear-gradient(135deg, #fff0f6, #ffd6e7)',
                        flexShrink: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#999',
                        fontSize: '24px',
                      },
                    }, '🎁')
                  : null,
              ],
            ),
          ])

        default:
          return h('div', { style: { padding: '12px', textAlign: 'center', color: '#999', fontSize: '12px' } }, c.name)
      }
    }
  },
}

onMounted(() => {
  const mode = route.query.mode as string | undefined
  const id = route.query.id as string | undefined

  if (mode === 'create') {
    Object.assign(editorState, defaultEditorState())
    canvasComponents.value = []
    uidCounter = 0
    selectedUid.value = null
  } else if (id) {
    const loaded = loadFromLocalStorage(id)
    if (!loaded) {
      initDefaultComponents()
    }
  } else {
    initDefaultComponents()
  }
})

watch(
  () => route.query.id,
  (newId) => {
    if (newId) {
      loadFromLocalStorage(newId as string)
    }
  },
)
</script>

<style scoped lang="scss">
.decorate-editor {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: #f0f2f5;
}

.editor-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  height: 56px;
  background: #fff;
  border-bottom: 1px solid #e8e8e8;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
  z-index: 10;

  .header-left {
    display: flex;
    align-items: center;
  }

  .header-right {
    display: flex;
    gap: 8px;
  }

  .page-title {
    font-size: 16px;
    font-weight: 500;
  }
}

.editor-body {
  display: flex;
  flex: 1;
  overflow: hidden;
}

.module-library {
  width: 220px;
  background: #fff;
  border-right: 1px solid #e8e8e8;
  display: flex;
  flex-direction: column;

  .library-title {
    padding: 12px 16px;
    font-size: 14px;
    font-weight: 600;
    color: #333;
    border-bottom: 1px solid #f0f0f0;
  }

  .library-scroll {
    flex: 1;
    overflow-y: auto;
    padding-bottom: 12px;
  }
}

.module-group {
  .group-header {
    display: flex;
    align-items: center;
    padding: 8px 16px;
    cursor: pointer;
    font-size: 13px;
    font-weight: 500;
    color: #333;
    user-select: none;

    &:hover {
      background: #f5f7fa;
    }

    .arrow {
      margin-right: 6px;
      transition: transform 0.2s;
      font-size: 12px;

      &.expanded {
        transform: rotate(90deg);
      }
    }

    .group-count {
      margin-left: auto;
      font-size: 12px;
      color: #999;
      background: #f0f0f0;
      border-radius: 10px;
      padding: 0 8px;
    }
  }

  .group-items {
    padding: 4px 8px;
  }
}

.module-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 13px;
  color: #555;
  transition: all 0.2s;

  &:hover {
    background: #ecf5ff;
    color: #409eff;
  }

  .module-name {
    flex: 1;
  }
}

.canvas-area {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 24px;
  overflow-y: auto;
}

.phone-frame {
  width: 375px;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.1);
  overflow: hidden;

  .phone-statusbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 6px 16px;
    background: #fff;
    font-size: 12px;
    color: #333;

    .status-time {
      font-weight: 500;
    }

    .status-icons {
      display: flex;
      align-items: center;
      gap: 4px;

      .battery {
        font-size: 11px;
      }
    }
  }

  .phone-canvas {
    min-height: 500px;
    background: #f5f5f5;
    position: relative;
  }
}

.canvas-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 0;
  color: #c0c4cc;

  p {
    margin-top: 8px;
    font-size: 13px;
  }
}

.canvas-component {
  position: relative;
  cursor: pointer;
  border: 2px solid transparent;

  &:hover {
    border-color: #a0cfff;
  }

  &.selected {
    border-color: #409eff;
  }

  .component-toolbar {
    position: absolute;
    top: 4px;
    right: 4px;
    z-index: 10;
  }
}

.property-panel {
  width: 320px;
  background: #fff;
  border-left: 1px solid #e8e8e8;
  display: flex;
  flex-direction: column;

  .panel-title {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 12px 16px;
    font-size: 14px;
    font-weight: 600;
    color: #333;
    border-bottom: 1px solid #f0f0f0;
  }

  .panel-scroll {
    flex: 1;
    overflow-y: auto;
    padding: 16px;
  }

  .panel-empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    flex: 1;
    color: #c0c4cc;

    p {
      margin-top: 8px;
      font-size: 13px;
    }
  }
}

.image-list-config,
.nav-list-config {
  width: 100%;
}

.image-config-item,
.nav-config-item {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.product-sort-item {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;

  .drag-handle {
    cursor: move;
    color: #c0c4cc;
    font-size: 16px;
  }

  .el-input {
    flex: 1;
  }
}
</style>

