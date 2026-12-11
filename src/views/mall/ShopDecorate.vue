<template>
  <div class="decorate-editor">
    <!-- 顶部操作栏 -->
    <div class="editor-header">
      <div class="header-left">
        <el-button text @click="goBack">
          <el-icon><ArrowLeft /></el-icon>返回
        </el-button>
        <el-divider direction="vertical" />
        <span class="page-title">{{ pageTypeLabel }} 装修</span>
        <el-radio-group v-model="currentPageType" size="small" style="margin-left: 16px" @change="handlePageTypeChange">
          <el-radio-button label="mall">商城首页</el-radio-button>
          <el-radio-button label="pointMall">积分商城</el-radio-button>
          <el-radio-button label="member">会员页</el-radio-button>
        </el-radio-group>
        <el-select
          v-if="currentPageType === 'mall'"
          v-model="currentBiz"
          placeholder="选择商业体"
          style="width: 150px; margin-left: 12px"
          @change="handleBizChange"
        >
          <el-option v-for="c in complexOptions" :key="c.name" :label="c.label" :value="c.name" />
        </el-select>
        <el-select v-model="currentPageId" placeholder="选择页面" style="width: 200px; margin-left: 12px" @change="handlePageChange">
          <el-option v-for="p in pageList" :key="p.id" :label="p.name" :value="p.id" />
        </el-select>
      </div>
      <div class="header-right">
        <el-button @click="handleCopy">
          <el-icon><CopyDocument /></el-icon>复制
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
      <!-- 左侧模块库 -->
      <div class="module-library">
        <div class="library-title">模块库</div>
        <el-input v-model="searchKeyword" placeholder="搜索组件" prefix-icon="Search" clearable size="small" style="margin: 0 12px 12px; width: calc(100% - 24px)" />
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

      <!-- 中间画布 -->
      <div class="canvas-area">
        <div class="phone-frame">
          <div class="phone-statusbar">
            <span class="status-time">8:18 AM</span>
            <span class="status-icons">
              <el-icon size="12"><Connection /></el-icon>
              <span class="battery">100%</span>
              <el-icon size="14"><Cellphone /></el-icon>
            </span>
          </div>
          <div class="phone-canvas">
            <div v-if="canvasComponents.length === 0" class="canvas-empty">
              <el-icon size="40" color="#c0c4cc"><Plus /></el-icon>
              <p>点击左侧模块添加组件</p>
            </div>
            <div
              v-for="(comp, index) in canvasComponents"
              :key="comp.uid"
              class="canvas-component"
              :class="{ selected: selectedUid === comp.uid }"
              @click.stop="selectComponent(comp.uid)"
            >
              <!-- 组件预览渲染 -->
              <component-preview :comp="comp" />
              <!-- 选中操作栏 -->
              <div v-if="selectedUid === comp.uid" class="component-toolbar">
                <el-button-group size="small">
                  <el-button :icon="ArrowUp" :disabled="index === 0" @click.stop="moveUp(index)" />
                  <el-button :icon="ArrowDown" :disabled="index === canvasComponents.length - 1" @click.stop="moveDown(index)" />
                  <el-button :icon="Delete" disabled :tooltip="{ content: '系统内置组件不可删除', placement: 'top' }" />
                </el-button-group>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 右侧属性面板 -->
      <div class="property-panel">
        <div v-if="!selectedComponent" class="panel-empty">
          <el-icon size="32" color="#c0c4cc"><Setting /></el-icon>
          <p>请选择组件进行配置</p>
        </div>
        <template v-else>
          <div class="panel-title">
            <el-icon><component :is="selectedComponent.icon" /></el-icon>
            <span>{{ selectedComponent.name }} 配置</span>
          </div>
          <div class="panel-scroll">
            <el-form label-width="80px" size="small">
              <!-- 标题模块 -->
              <template v-if="selectedComponent.type === 'title'">
                <el-form-item label="标题文字">
                  <el-input v-model="selectedComponent.props.text" placeholder="请输入标题" />
                </el-form-item>
                <el-form-item label="标题样式">
                  <el-radio-group v-model="selectedComponent.props.style">
                    <el-radio-button label="normal">常规</el-radio-button>
                    <el-radio-button label="bold">加粗</el-radio-button>
                  </el-radio-group>
                </el-form-item>
                <el-form-item label="对齐方式">
                  <el-radio-group v-model="selectedComponent.props.position">
                    <el-radio-button label="left">左对齐</el-radio-button>
                    <el-radio-button label="center">居中</el-radio-button>
                    <el-radio-button label="right">右对齐</el-radio-button>
                  </el-radio-group>
                </el-form-item>
                <el-form-item label="文字颜色">
                  <el-color-picker v-model="selectedComponent.props.color" />
                </el-form-item>
                <el-form-item label="上间距">
                  <el-slider v-model="selectedComponent.props.paddingTop" :min="0" :max="50" />
                </el-form-item>
                <el-form-item label="下间距">
                  <el-slider v-model="selectedComponent.props.paddingBottom" :min="0" :max="50" />
                </el-form-item>
              </template>

              <!-- 图片模块 -->
              <template v-if="selectedComponent.type === 'image'">
                <el-form-item label="布局方式">
                  <el-radio-group v-model="selectedComponent.props.layout">
                    <el-radio-button label="full">通栏</el-radio-button>
                    <el-radio-button label="padding">留边</el-radio-button>
                  </el-radio-group>
                </el-form-item>
                <el-form-item label="上传图片">
                  <el-upload action="#" :show-file-list="false" :before-upload="() => false">
                    <div class="upload-box">
                      <el-icon size="24"><Plus /></el-icon>
                      <span>添加图片</span>
                    </div>
                  </el-upload>
                </el-form-item>
                <el-form-item label="圆角样式">
                  <el-radio-group v-model="selectedComponent.props.cornerStyle">
                    <el-radio-button label="square">直角</el-radio-button>
                    <el-radio-button label="round">圆角</el-radio-button>
                  </el-radio-group>
                </el-form-item>
                <el-form-item label="上下间距">
                  <el-slider v-model="selectedComponent.props.spacing" :min="0" :max="30" />
                </el-form-item>
                <!-- 点击跳转配置卡片 -->
                <div style="border: 1px solid #e4e7ed; border-radius: 8px; padding: 12px 14px; margin-bottom: 16px; background: #fafbfc;">
                  <div style="font-size: 13px; font-weight: 600; color: #606266; margin-bottom: 10px; display: flex; align-items: center; gap: 6px;">
                    <el-icon><Connection /></el-icon>点击跳转
                  </div>
                  <el-form-item label="链接类型" style="margin-bottom: 10px;">
                    <el-select v-model="selectedComponent.props.linkType" style="width: 100%">
                      <el-option label="无跳转" value="none" />
                      <el-option label="页面路由" value="route" />
                      <el-option label="子页面" value="subPage" />
                      <el-option label="外部链接" value="external" />
                      <el-option label="拨打电话" value="phone" />
                    </el-select>
                  </el-form-item>
                  <el-form-item v-if="selectedComponent.props.linkType !== 'none'" label="跳转目标" style="margin-bottom: 0;">
                    <el-select
                      v-if="selectedComponent.props.linkType === 'route'"
                      v-model="selectedComponent.props.linkValue"
                      filterable
                      allow-create
                      default-first-option
                      style="width: 100%"
                      placeholder="选择或输入页面路由"
                    >
                      <el-option v-for="p in MINIAPP_PAGES" :key="p.hash" :label="`${p.name} (${p.hash})`" :value="p.hash" />
                      <el-option label="商城首页 (#/home)" value="#/home" />
                      <el-option label="会员中心 (#/member)" value="#/member" />
                      <el-option label="活动专题 (#/activity)" value="#/activity" />
                      <el-option label="积分商城 (#/points)" value="#/points" />
                    </el-select>
                    <el-select
                      v-else-if="selectedComponent.props.linkType === 'subPage'"
                      v-model="selectedComponent.props.linkValue"
                      filterable
                      allow-create
                      style="width: 100%"
                      placeholder="选择或输入子页面路径"
                    >
                      <el-option label="商城首页" value="/shop" />
                      <el-option label="会员中心" value="/member" />
                      <el-option label="活动专题" value="/activity" />
                    </el-select>
                    <el-input
                      v-else-if="selectedComponent.props.linkType === 'external'"
                      v-model="selectedComponent.props.linkValue"
                      placeholder="https://example.com"
                    />
                    <el-input
                      v-else-if="selectedComponent.props.linkType === 'phone'"
                      v-model="selectedComponent.props.linkValue"
                      placeholder="请输入手机号，点击自动拨打"
                    />
                  </el-form-item>
                </div>
              </template>

              <!-- 单列图片 -->
              <template v-if="selectedComponent.type === 'singleImage'">
                <el-form-item label="布局方式">
                  <el-radio-group v-model="selectedComponent.props.layout">
                    <el-radio-button label="full">通栏</el-radio-button>
                    <el-radio-button label="padding">留边</el-radio-button>
                  </el-radio-group>
                </el-form-item>
                <!-- 点击跳转配置卡片 -->
                <div style="border: 1px solid #e4e7ed; border-radius: 8px; padding: 12px 14px; margin-bottom: 16px; background: #fafbfc;">
                  <div style="font-size: 13px; font-weight: 600; color: #606266; margin-bottom: 10px; display: flex; align-items: center; gap: 6px;">
                    <el-icon><Connection /></el-icon>点击跳转
                  </div>
                  <el-form-item label="链接类型" style="margin-bottom: 10px;">
                    <el-select v-model="selectedComponent.props.linkType" style="width: 100%">
                      <el-option label="无跳转" value="none" />
                      <el-option label="页面路由" value="route" />
                      <el-option label="子页面" value="subPage" />
                      <el-option label="外部链接" value="external" />
                      <el-option label="拨打电话" value="phone" />
                    </el-select>
                  </el-form-item>
                  <el-form-item v-if="selectedComponent.props.linkType !== 'none'" label="跳转目标" style="margin-bottom: 0;">
                    <el-select v-if="selectedComponent.props.linkType === 'route'" v-model="selectedComponent.props.linkValue" filterable allow-create default-first-option style="width: 100%" placeholder="选择或输入页面路由">
                      <el-option v-for="p in MINIAPP_PAGES" :key="p.hash" :label="`${p.name} (${p.hash})`" :value="p.hash" />
                      <el-option label="商城首页 (#/home)" value="#/home" />
                      <el-option label="会员中心 (#/member)" value="#/member" />
                      <el-option label="活动专题 (#/activity)" value="#/activity" />
                      <el-option label="积分商城 (#/points)" value="#/points" />
                    </el-select>
                    <el-select v-else-if="selectedComponent.props.linkType === 'subPage'" v-model="selectedComponent.props.linkValue" filterable allow-create style="width: 100%" placeholder="选择或输入子页面路径">
                      <el-option label="商城首页" value="/shop" />
                      <el-option label="会员中心" value="/member" />
                      <el-option label="活动专题" value="/activity" />
                    </el-select>
                    <el-input v-else-if="selectedComponent.props.linkType === 'external'" v-model="selectedComponent.props.linkValue" placeholder="https://example.com" />
                    <el-input v-else-if="selectedComponent.props.linkType === 'phone'" v-model="selectedComponent.props.linkValue" placeholder="请输入手机号，点击自动拨打" />
                  </el-form-item>
                </div>
              </template>

              <!-- 轮播图 -->
              <template v-if="selectedComponent.type === 'carousel'">
                <el-form-item label="圆角样式">
                  <el-radio-group v-model="selectedComponent.props.cornerStyle">
                    <el-radio-button label="square">直角</el-radio-button>
                    <el-radio-button label="round">圆角</el-radio-button>
                  </el-radio-group>
                </el-form-item>
                <el-form-item label="切换间隔">
                  <el-select v-model="selectedComponent.props.interval" style="width: 100%">
                    <el-option label="3秒" :value="3000" />
                    <el-option label="5秒" :value="5000" />
                    <el-option label="8秒" :value="8000" />
                  </el-select>
                </el-form-item>
                <el-form-item label="图片列表">
                  <div class="image-list-config">
                    <div v-for="(img, i) in selectedComponent.props.images" :key="i" class="image-config-item" style="border: 1px solid #ebeef5; border-radius: 6px; padding: 8px; margin-bottom: 8px;">
                      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                        <span style="font-weight: bold;">图片{{ i + 1 }}</span>
                        <el-button text type="danger" :icon="Delete" disabled :tooltip="{ content: '内置图片不可删除', placement: 'top' }" />
                      </div>
                      <div style="border-top: 1px dashed #dcdfe6; margin-top: 8px; padding-top: 8px;">
                        <div style="font-size: 11px; color: #909399; margin-bottom: 6px; display: flex; align-items: center; gap: 4px;">
                          <el-icon :size="12"><Connection /></el-icon>点击跳转
                        </div>
                        <el-select v-model="img.linkType" size="small" style="width: 100%; margin-bottom: 6px;">
                          <el-option label="无跳转" value="none" />
                          <el-option label="页面路由" value="route" />
                          <el-option label="子页面" value="subPage" />
                          <el-option label="外部链接" value="external" />
                          <el-option label="拨打电话" value="phone" />
                        </el-select>
                        <el-select v-if="img.linkType === 'route'" v-model="img.linkValue" size="small" filterable allow-create default-first-option style="width: 100%" placeholder="选择或输入页面路由">
                          <el-option label="商城首页 (#/home)" value="#/home" />
                          <el-option label="会员中心 (#/member)" value="#/member" />
                          <el-option label="活动专题 (#/activity)" value="#/activity" />
                          <el-option label="积分商城 (#/points)" value="#/points" />
                        </el-select>
                        <el-select v-else-if="img.linkType === 'subPage'" v-model="img.linkValue" size="small" filterable allow-create style="width: 100%" placeholder="选择或输入子页面">
                          <el-option label="商城首页" value="/shop" />
                          <el-option label="会员中心" value="/member" />
                          <el-option label="活动专题" value="/activity" />
                        </el-select>
                        <el-input v-else-if="img.linkType === 'external'" v-model="img.linkValue" size="small" placeholder="https://example.com" />
                        <el-input v-else-if="img.linkType === 'phone'" v-model="img.linkValue" size="small" placeholder="手机号" />
                      </div>
                    </div>
                    <el-button type="primary" plain size="small" @click="selectedComponent.props.images.push({ url: '', linkType: 'none', linkValue: '' })">
                      <el-icon><Plus /></el-icon>添加图片
                    </el-button>
                  </div>
                </el-form-item>
              </template>

              <!-- 商品模块 -->
              <template v-if="selectedComponent.type === 'goods'">
                <el-form-item label="布局方式">
                  <el-radio-group v-model="selectedComponent.props.layout">
                    <el-radio-button label="list">列表</el-radio-button>
                    <el-radio-button label="grid2">两列</el-radio-button>
                    <el-radio-button label="grid3">三列</el-radio-button>
                    <el-radio-button label="slide">横向滑动</el-radio-button>
                  </el-radio-group>
                </el-form-item>
                <el-form-item label="显示标题">
                  <el-switch v-model="selectedComponent.props.showTitle" />
                </el-form-item>
                <el-form-item label="显示价格">
                  <el-switch v-model="selectedComponent.props.showPrice" />
                </el-form-item>
                <el-form-item label="商品来源">
                  <el-select v-model="selectedComponent.props.source" style="width: 100%">
                    <el-option label="手动选择" value="manual" />
                    <el-option label="分类自动" value="category" />
                    <el-option label="分组自动" value="group" />
                  </el-select>
                </el-form-item>
                <el-form-item label="商品数量">
                  <el-input-number v-model="selectedComponent.props.count" :min="1" :max="50" />
                </el-form-item>
              </template>

              <!-- 优惠券 -->
              <template v-if="selectedComponent.type === 'coupon'">
                <el-form-item label="布局方式">
                  <el-radio-group v-model="selectedComponent.props.layout">
                    <el-radio-button label="single">单行</el-radio-button>
                    <el-radio-button label="double">双列</el-radio-button>
                    <el-radio-button label="slide">横向滑动</el-radio-button>
                  </el-radio-group>
                </el-form-item>
                <el-form-item label="优惠券">
                  <el-button type="primary" plain size="small" @click="selectedComponent.props.couponCount++">
                    <el-icon><Plus /></el-icon>添加优惠券
                  </el-button>
                  <span style="margin-left: 8px; color: #909399">已选 {{ selectedComponent.props.couponCount }} 张</span>
                </el-form-item>
              </template>

              <!-- 限时折扣 -->
              <template v-if="selectedComponent.type === 'limitedDiscount'">
                <el-form-item label="布局方式">
                  <el-radio-group v-model="selectedComponent.props.layout">
                    <el-radio-button label="list">列表</el-radio-button>
                    <el-radio-button label="slide">横向滑动</el-radio-button>
                  </el-radio-group>
                </el-form-item>
                <el-form-item label="推荐方式">
                  <el-select v-model="selectedComponent.props.recommendType" style="width: 100%">
                    <el-option label="手动选择" value="manual" />
                    <el-option label="活动自动" value="auto" />
                  </el-select>
                </el-form-item>
                <el-form-item label="商品数量">
                  <el-input-number v-model="selectedComponent.props.goodsCount" :min="1" :max="20" />
                </el-form-item>
                <el-form-item label="排序方式">
                  <el-select v-model="selectedComponent.props.sortType" style="width: 100%">
                    <el-option label="按折扣力度" value="discount" />
                    <el-option label="按销量" value="sales" />
                    <el-option label="按时间" value="time" />
                  </el-select>
                </el-form-item>
              </template>

              <!-- 广播 -->
              <template v-if="selectedComponent.type === 'broadcast'">
                <el-form-item label="广播内容">
                  <el-input v-model="selectedComponent.props.text" type="textarea" :rows="2" placeholder="请输入广播内容" />
                </el-form-item>
                <el-form-item label="背景颜色">
                  <el-color-picker v-model="selectedComponent.props.bgColor" />
                </el-form-item>
                <el-form-item label="文字颜色">
                  <el-color-picker v-model="selectedComponent.props.textColor" />
                </el-form-item>
              </template>

              <!-- 导航模块 -->
              <template v-if="selectedComponent.type === 'nav'">
                <el-form-item label="导航样式">
                  <el-radio-group v-model="selectedComponent.props.style">
                    <el-radio-button label="grid">宫格</el-radio-button>
                    <el-radio-button label="list">列表</el-radio-button>
                  </el-radio-group>
                </el-form-item>
                <el-form-item label="显示数量">
                  <el-input-number v-model="selectedComponent.props.count" :min="4" :max="10" />
                </el-form-item>
                <el-form-item label="导航项">
                  <div class="nav-list-config">
                    <div v-for="(item, i) in selectedComponent.props.items" :key="i" class="nav-config-item" style="border: 1px solid #ebeef5; border-radius: 6px; padding: 8px; margin-bottom: 8px;">
                      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                        <span style="font-weight: bold;">导航项{{ i + 1 }}</span>
                        <el-button text type="danger" :icon="Delete" disabled :tooltip="{ content: '内置项不可删除', placement: 'top' }" />
                      </div>
                      <el-input v-model="item.name" placeholder="名称" size="small" style="margin-bottom: 6px;" />
                      <div style="border-top: 1px dashed #dcdfe6; margin-top: 6px; padding-top: 6px;">
                        <div style="font-size: 11px; color: #909399; margin-bottom: 4px; display: flex; align-items: center; gap: 4px;">
                          <el-icon :size="12"><Connection /></el-icon>点击跳转
                        </div>
                        <el-select v-model="item.linkType" size="small" style="width: 100%; margin-bottom: 4px;">
                          <el-option label="无跳转" value="none" />
                          <el-option label="页面路由" value="route" />
                          <el-option label="子页面" value="subPage" />
                          <el-option label="外部链接" value="external" />
                          <el-option label="拨打电话" value="phone" />
                        </el-select>
                        <el-select v-if="item.linkType === 'route'" v-model="item.linkValue" size="small" filterable allow-create default-first-option style="width: 100%" placeholder="选择或输入页面路由">
                          <el-option label="商城首页 (#/home)" value="#/home" />
                          <el-option label="会员中心 (#/member)" value="#/member" />
                          <el-option label="活动专题 (#/activity)" value="#/activity" />
                          <el-option label="积分商城 (#/points)" value="#/points" />
                        </el-select>
                        <el-select v-else-if="item.linkType === 'subPage'" v-model="item.linkValue" size="small" filterable allow-create style="width: 100%" placeholder="选择或输入子页面">
                          <el-option label="商城首页" value="/shop" />
                          <el-option label="会员中心" value="/member" />
                          <el-option label="活动专题" value="/activity" />
                        </el-select>
                        <el-input v-else-if="item.linkType === 'external'" v-model="item.linkValue" size="small" placeholder="https://example.com" />
                        <el-input v-else-if="item.linkType === 'phone'" v-model="item.linkValue" size="small" placeholder="手机号" />
                      </div>
                    </div>
                    <el-button type="primary" plain size="small" @click="selectedComponent.props.items.push({ name: '', icon: '', linkType: 'none', linkValue: '' })">
                      <el-icon><Plus /></el-icon>添加导航项
                    </el-button>
                  </div>
                </el-form-item>
              </template>

              <!-- 搜索模块 -->
              <template v-if="selectedComponent.type === 'search'">
                <el-form-item label="占位文字">
                  <el-input v-model="selectedComponent.props.placeholder" placeholder="搜索商品" />
                </el-form-item>
                <el-form-item label="搜索样式">
                  <el-radio-group v-model="selectedComponent.props.style">
                    <el-radio-button label="round">圆角</el-radio-button>
                    <el-radio-button label="square">方角</el-radio-button>
                  </el-radio-group>
                </el-form-item>
              </template>

              <!-- 会员信息 -->
              <template v-if="selectedComponent.type === 'memberInfo'">
                <el-form-item label="显示样式">
                  <el-radio-group v-model="selectedComponent.props.style">
                    <el-radio-button label="card">卡片</el-radio-button>
                    <el-radio-button label="simple">简洁</el-radio-button>
                  </el-radio-group>
                </el-form-item>
                <el-form-item label="显示头像">
                  <el-switch v-model="selectedComponent.props.showAvatar" />
                </el-form-item>
                <el-form-item label="显示积分">
                  <el-switch v-model="selectedComponent.props.showPoint" />
                </el-form-item>
                <el-form-item label="显示等级">
                  <el-switch v-model="selectedComponent.props.showLevel" />
                </el-form-item>
              </template>

              <!-- 视频 -->
              <template v-if="selectedComponent.type === 'video'">
                <el-form-item label="视频地址">
                  <el-input v-model="selectedComponent.props.videoUrl" placeholder="请输入视频地址" />
                </el-form-item>
                <el-form-item label="封面图片">
                  <el-upload action="#" :show-file-list="false" :before-upload="() => false">
                    <div class="upload-box">
                      <el-icon size="24"><Plus /></el-icon>
                      <span>添加封面</span>
                    </div>
                  </el-upload>
                </el-form-item>
                <el-form-item label="自动播放">
                  <el-switch v-model="selectedComponent.props.autoplay" />
                </el-form-item>
              </template>

              <!-- 热区 -->
              <template v-if="selectedComponent.type === 'hotarea'">
                <el-form-item label="背景图片">
                  <el-upload action="#" :show-file-list="false" :before-upload="() => false">
                    <div class="upload-box">
                      <el-icon size="24"><Plus /></el-icon>
                      <span>添加背景图</span>
                    </div>
                  </el-upload>
                </el-form-item>
                <el-form-item label="热区数量">
                  <el-input-number v-model="selectedComponent.props.areaCount" :min="1" :max="10" />
                </el-form-item>
                <el-form-item label="链接类型">
                  <el-select v-model="selectedComponent.props.linkType" style="width: 100%">
                    <el-option label="无链接" value="none" />
                    <el-option label="页面路由" value="route" />
                    <el-option label="子页面" value="subPage" />
                    <el-option label="外部链接" value="external" />
                    <el-option label="拨打电话" value="phone" />
                  </el-select>
                </el-form-item>
                <el-form-item v-if="selectedComponent.props.linkType !== 'none'" label="链接值">
                  <el-input v-model="selectedComponent.props.linkValue" :placeholder="{ route: '页面路由', subPage: '子页面路径', external: 'https://...', phone: '手机号' }[selectedComponent.props.linkType]" />
                </el-form-item>
              </template>

              <!-- 标签导航 -->
              <template v-if="selectedComponent.type === 'labelNav'">
                <el-form-item label="标签列表">
                  <div>
                    <div v-for="(item, i) in selectedComponent.props.items" :key="i" style="border: 1px solid #ebeef5; border-radius: 6px; padding: 8px; margin-bottom: 8px;">
                      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                        <span style="font-weight: bold;">标签{{ i + 1 }}</span>
                        <el-button text type="danger" :icon="Delete" disabled :tooltip="{ content: '内置项不可删除', placement: 'top' }" />
                      </div>
                      <el-input v-model="item.name" placeholder="标签名称" size="small" style="margin-bottom: 6px;" />
                      <div style="border-top: 1px dashed #dcdfe6; margin-top: 6px; padding-top: 6px;">
                        <div style="font-size: 11px; color: #909399; margin-bottom: 4px; display: flex; align-items: center; gap: 4px;">
                          <el-icon :size="12"><Connection /></el-icon>点击跳转
                        </div>
                        <el-select v-model="item.linkType" size="small" style="width: 100%; margin-bottom: 4px;">
                          <el-option label="无跳转" value="none" />
                          <el-option label="页面路由" value="route" />
                          <el-option label="子页面" value="subPage" />
                          <el-option label="外部链接" value="external" />
                          <el-option label="拨打电话" value="phone" />
                        </el-select>
                        <el-select v-if="item.linkType === 'route'" v-model="item.linkValue" size="small" filterable allow-create default-first-option style="width: 100%" placeholder="选择或输入页面路由">
                          <el-option label="商城首页 (#/home)" value="#/home" />
                          <el-option label="会员中心 (#/member)" value="#/member" />
                          <el-option label="活动专题 (#/activity)" value="#/activity" />
                          <el-option label="积分商城 (#/points)" value="#/points" />
                        </el-select>
                        <el-select v-else-if="item.linkType === 'subPage'" v-model="item.linkValue" size="small" filterable allow-create style="width: 100%" placeholder="选择或输入子页面">
                          <el-option label="商城首页" value="/shop" />
                          <el-option label="会员中心" value="/member" />
                          <el-option label="活动专题" value="/activity" />
                        </el-select>
                        <el-input v-else-if="item.linkType === 'external'" v-model="item.linkValue" size="small" placeholder="https://example.com" />
                        <el-input v-else-if="item.linkType === 'phone'" v-model="item.linkValue" size="small" placeholder="手机号" />
                      </div>
                    </div>
                    <el-button type="primary" plain size="small" @click="selectedComponent.props.items.push({ name: '', linkType: 'none', linkValue: '' })">
                      <el-icon><Plus /></el-icon>添加标签
                    </el-button>
                  </div>
                </el-form-item>
              </template>

              <!-- 图片标签 -->
              <template v-if="selectedComponent.type === 'imageLabel'">
                <el-form-item label="标签列表">
                  <div>
                    <div v-for="(item, i) in selectedComponent.props.items" :key="i" style="border: 1px solid #ebeef5; border-radius: 6px; padding: 8px; margin-bottom: 8px;">
                      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                        <span style="font-weight: bold;">标签{{ i + 1 }}</span>
                        <el-button text type="danger" :icon="Delete" disabled :tooltip="{ content: '内置项不可删除', placement: 'top' }" />
                      </div>
                      <el-form-item label="标签文字" label-width="70px" style="margin-bottom: 6px;">
                        <el-input v-model="item.name" placeholder="标签名称" size="small" />
                      </el-form-item>
                      <div style="border-top: 1px dashed #dcdfe6; margin-top: 6px; padding-top: 6px;">
                        <div style="font-size: 11px; color: #909399; margin-bottom: 4px; display: flex; align-items: center; gap: 4px;">
                          <el-icon :size="12"><Connection /></el-icon>点击跳转
                        </div>
                        <el-select v-model="item.linkType" size="small" style="width: 100%; margin-bottom: 4px;">
                          <el-option label="无跳转" value="none" />
                          <el-option label="页面路由" value="route" />
                          <el-option label="子页面" value="subPage" />
                          <el-option label="外部链接" value="external" />
                          <el-option label="拨打电话" value="phone" />
                        </el-select>
                        <el-select v-if="item.linkType === 'route'" v-model="item.linkValue" size="small" filterable allow-create default-first-option style="width: 100%" placeholder="选择或输入页面路由">
                          <el-option label="商城首页 (#/home)" value="#/home" />
                          <el-option label="会员中心 (#/member)" value="#/member" />
                          <el-option label="活动专题 (#/activity)" value="#/activity" />
                          <el-option label="积分商城 (#/points)" value="#/points" />
                        </el-select>
                        <el-select v-else-if="item.linkType === 'subPage'" v-model="item.linkValue" size="small" filterable allow-create style="width: 100%" placeholder="选择或输入子页面">
                          <el-option label="商城首页" value="/shop" />
                          <el-option label="会员中心" value="/member" />
                          <el-option label="活动专题" value="/activity" />
                        </el-select>
                        <el-input v-else-if="item.linkType === 'external'" v-model="item.linkValue" size="small" placeholder="https://example.com" />
                        <el-input v-else-if="item.linkType === 'phone'" v-model="item.linkValue" size="small" placeholder="手机号" />
                      </div>
                    </div>
                    <el-button type="primary" plain size="small" @click="selectedComponent.props.items.push({ name: '', image: '', linkType: 'none', linkValue: '' })">
                      <el-icon><Plus /></el-icon>添加标签
                    </el-button>
                  </div>
                </el-form-item>
              </template>

              <!-- 停车位模块 -->
              <template v-if="selectedComponent.type === 'parking'">
                <el-form-item label="显示样式">
                  <el-radio-group v-model="selectedComponent.props.style">
                    <el-radio-button label="card">卡片</el-radio-button>
                    <el-radio-button label="banner">横幅</el-radio-button>
                  </el-radio-group>
                </el-form-item>
              </template>

              <!-- ============ 自定义风格扩展组件 ============ -->

              <template v-if="selectedComponent.type === 'statusBar'">
                <el-form-item label="城市/商场名">
                  <el-input v-model="selectedComponent.props.location" />
                </el-form-item>
                <el-form-item label="搜索框占位">
                  <el-input v-model="selectedComponent.props.placeholder" />
                </el-form-item>
              </template>

              <template v-if="selectedComponent.type === 'bannerImage'">
                <el-form-item label="主标题">
                  <el-input v-model="selectedComponent.props.title" placeholder="如：云河颂" />
                </el-form-item>
                <el-form-item label="副标题">
                  <el-input v-model="selectedComponent.props.subtitle" placeholder="如：不仅精工 更是艺术" />
                </el-form-item>
                <el-form-item label="跳转路由">
                  <el-input v-model="selectedComponent.props.linkValue" placeholder="如：/home 或 /" />
                </el-form-item>
                <el-form-item label="高度(px)">
                  <el-input-number v-model="selectedComponent.props.height" :min="80" :max="400" step="10" />
                </el-form-item>
                <el-form-item label="封面大图">
                  <!-- 可视化上传区：预览 + 上传按钮 + COS URL -->
                  <div v-if="selectedComponent.props.image" style="position:relative;width:100%;border-radius:8px;overflow:hidden;border:1px solid #e4e7ed">
                    <el-image :src="selectedComponent.props.image" fit="cover" preview-teleported style="width:100%;height:140px" />
                    <div style="position:absolute;bottom:0;left:0;right:0;background:rgba(0,0,0,0.6);color:#fff;padding:4px 10px;display:flex;justify-content:space-between;align-items:center;font-size:11px">
                      <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">COS: {{ selectedComponent.props.image }}</span>
                      <div style="display:flex;gap:6px">
                        <el-button size="small" type="primary" plain @click="triggerBannerUpload">换图</el-button>
                        <el-button size="small" type="danger" plain @click="selectedComponent.props.image = ''">移除</el-button>
                      </div>
                    </div>
                  </div>
                  <el-upload v-else ref="bannerUploadRef" action="#" :show-file-list="false" :before-upload="() => false" :on-change="handleBannerUpload" accept="image/*">
                    <div style="width:100%;height:140px;border:2px dashed #dcdfe6;border-radius:8px;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;color:#909399;gap:6px;transition:all .2s"
                         onmouseenter="this.style.borderColor='#409eff';this.style.color='#409eff'"
                         onmouseleave="this.style.borderColor='#dcdfe6';this.style.color='#909399'">
                      <el-icon size="28"><Plus /></el-icon>
                      <span>点击上传 Banner 大图</span>
                      <span style="font-size:11px">建议 750×220 横图 · 自动直传 COS</span>
                    </div>
                  </el-upload>
                  <!-- uploading 提示 -->
                  <div v-if="bannerUploading" style="margin-top:8px;color:#409eff;font-size:12px;display:flex;align-items:center;gap:6px">
                    <el-icon class="is-loading"><Loading /></el-icon> COS 直传中...
                  </div>
                  <!-- 手动 URL 输入（兜底） -->
                  <div style="margin-top:8px">
                    <div style="font-size:11px;color:#909399;margin-bottom:4px">或直接粘贴图片 URL：</div>
                    <el-input v-model="selectedComponent.props.image" placeholder="https://..." clearable />
                  </div>
                </el-form-item>
                <el-form-item label="背景渐变(兜底)">
                  <el-input v-model="selectedComponent.props.bgColor" type="textarea" :rows="2" placeholder="image 为空时显示的渐变背景" />
                </el-form-item>
                <el-alert type="info" :closable="false" show-icon style="margin-bottom:0">
                  <template #title>
                    <div style="font-size:12px;line-height:1.6">
                      💡 推荐流程：先上传封面大图 → 再填主副标题 → 最后保存发布。image 必填，bgColor 兜底。<br/>
                      📂 图片自动传到 COS <code style="background:#f1f5f9;padding:1px 4px;border-radius:3px">banner/</code> 目录。
                    </div>
                  </template>
                </el-alert>
              </template>

              <template v-if="selectedComponent.type === 'quickGrid'">
                <!-- 📘 quickGrid 装修配置说明 -->
                <el-alert type="info" :closable="false" show-icon style="margin-bottom:12px">
                  <template #title>
                    <div style="font-weight:700;font-size:13px;margin-bottom:6px">📘 quickGrid 快捷入口 · 配置说明</div>
                    <div style="font-size:12px;line-height:1.7;color:#334155">
                      <b>① items 字段</b>：数组，每项含 name（显示文字）、icon（图标名）、linkValue（跳转路由）<br/>
                      <b>② icon 可选值</b>（lucide-react，常用）：
                      <code style="background:#f1f5f9;padding:1px 6px;border-radius:3px;margin:0 2px">Building2</code>
                      <code style="background:#f1f5f9;padding:1px 6px;border-radius:3px;margin:0 2px">Home</code>
                      <code style="background:#f1f5f9;padding:1px 6px;border-radius:3px;margin:0 2px">Building</code>
                      <code style="background:#f1f5f9;padding:1px 6px;border-radius:3px;margin:0 2px">Calendar</code>
                      <code style="background:#f1f5f9;padding:1px 6px;border-radius:3px;margin:0 2px">Gift</code>
                      <code style="background:#f1f5f9;padding:1px 6px;border-radius:3px;margin:0 2px">Calculator</code>
                      <code style="background:#f1f5f9;padding:1px 6px;border-radius:3px;margin:0 2px">Phone</code>
                      <code style="background:#f1f5f9;padding:1px 6px;border-radius:3px;margin:0 2px">QrCode</code>
                      <code style="background:#f1f5f9;padding:1px 6px;border-radius:3px;margin:0 2px">MapPin</code>
                      <code style="background:#f1f5f9;padding:1px 6px;border-radius:3px;margin:0 2px">Headphones</code>
                      <code style="background:#f1f5f9;padding:1px 6px;border-radius:3px;margin:0 2px">Crown</code>
                      <code style="background:#f1f5f9;padding:1px 6px;border-radius:3px;margin:0 2px">ShoppingCart</code>
                      等 500+ 个 lucide-react 图标名<br/>
                      <b>③ linkValue 常用路由</b>：
                      <code style="background:#fef3c7;padding:1px 6px;border-radius:3px;margin:0 2px">/activity-signup</code>活动报名
                      <code style="background:#fef3c7;padding:1px 6px;border-radius:3px;margin:0 2px">/home</code>商城首页
                      <code style="background:#fef3c7;padding:1px 6px;border-radius:3px;margin:0 2px">/member</code>我的<br/>
                      <b>④ count 字段</b>：number，控制显示前 N 个入口，超出隐藏（count ≤ items.length）<br/>
                      <b>⑤ 视觉规律</b>：quickGrid 前 4 项固定 4 色渐变图标（蓝/绿/紫/橙），第 5+ 项默认蓝
                    </div>
                  </template>
                </el-alert>

                <el-form-item label="图标数量">
                  <el-input-number v-model="selectedComponent.props.count" :min="1" :max="20" />
                </el-form-item>
                <el-divider content-position="left">快捷入口列表</el-divider>
                <div v-for="(item, i) in selectedComponent.props.items" :key="i"
                     style="border:1px solid #ebeef5;border-radius:6px;padding:10px;margin-bottom:8px">
                  <div style="display:flex;gap:8px;margin-bottom:6px">
                    <el-input v-model="item.name" placeholder="名称" size="small" style="flex:1" />
                    <el-input v-model="item.icon" placeholder="Icon名" size="small" style="width:110px" />
                    <el-button text type="danger" size="small" :icon="Delete" disabled :tooltip="{ content: '内置项不可删除', placement: 'top' }" />
                  </div>
                  <el-input v-model="item.linkValue" placeholder="跳转路由" size="small" />
                </div>
                <el-button type="primary" plain size="small" :icon="Plus"
                           @click="selectedComponent.props.items.push({name:'新入口',icon:'Grid',linkValue:''})">
                  添加入口
                </el-button>
              </template>

              <template v-if="selectedComponent.type === 'calendarEvent'">
                <el-form-item label="板块标题">
                  <el-input v-model="selectedComponent.props.title" />
                </el-form-item>
                <el-divider content-position="left">活动列表</el-divider>
                <div v-for="(item, i) in selectedComponent.props.items" :key="i"
                     style="border:1px solid #ebeef5;border-radius:6px;padding:10px;margin-bottom:8px">
                  <div style="display:flex;gap:8px;margin-bottom:6px">
                    <el-input v-model="item.name" placeholder="活动名称" size="small" style="flex:1" />
                    <el-input v-model="item.date" placeholder="2026-09-06" size="small" style="width:130px" />
                    <el-button text type="danger" size="small" :icon="Delete" disabled :tooltip="{ content: '内置项不可删除', placement: 'top' }" />
                  </div>
                  <el-input v-model="item.desc" placeholder="地点/描述" size="small" />
                </div>
                <el-button type="primary" plain size="small" :icon="Plus"
                           @click="selectedComponent.props.items.push({name:'新活动',date:'2026-10-01',desc:''})">
                  添加活动
                </el-button>
              </template>

              <template v-if="selectedComponent.type === 'brandCard'">
                <el-divider content-position="left">品牌/商户卡片</el-divider>
                <div v-for="(item, i) in selectedComponent.props.items" :key="i"
                     style="border:1px solid #ebeef5;border-radius:6px;padding:10px;margin-bottom:8px">
                  <div style="display:flex;gap:8px;margin-bottom:6px">
                    <el-input v-model="item.name" placeholder="品牌名" size="small" style="flex:1" />
                    <el-input v-model="item.subtitle" placeholder="副标题" size="small" style="flex:1" />
                    <el-button text type="danger" size="small" :icon="Delete" disabled :tooltip="{ content: '内置项不可删除', placement: 'top' }" />
                  </div>
                  <el-input v-model="item.bgColor" placeholder="背景渐变 CSS" size="small" />
                </div>
                <el-button type="primary" plain size="small" :icon="Plus"
                           @click="selectedComponent.props.items.push({name:'新品牌',subtitle:'新店开业',bgColor:'linear-gradient(135deg,#fde68a,#ea580c)'})">
                  添加卡片
                </el-button>
              </template>

              <template v-if="selectedComponent.type === 'mineGrid'">
                <el-divider content-position="left">我的功能列表</el-divider>
                <div v-for="(item, i) in selectedComponent.props.items" :key="i"
                     style="border:1px solid #ebeef5;border-radius:6px;padding:10px;margin-bottom:8px">
                  <div style="display:flex;gap:8px;margin-bottom:6px">
                    <el-input v-model="item.name" placeholder="功能名" size="small" style="flex:1" />
                    <el-input v-model="item.icon" placeholder="Icon名" size="small" style="width:110px" />
                    <el-button text type="danger" size="small" :icon="Delete" disabled :tooltip="{ content: '内置项不可删除', placement: 'top' }" />
                  </div>
                  <el-input v-model="item.linkValue" placeholder="跳转路由" size="small" />
                </div>
                <el-button type="primary" plain size="small" :icon="Plus"
                           @click="selectedComponent.props.items.push({name:'新功能',icon:'Grid',linkValue:''})">
                  添加功能
                </el-button>
              </template>

              <template v-if="selectedComponent.type === 'earnSection'">
                <el-form-item label="板块标题">
                  <el-input v-model="selectedComponent.props.title" />
                </el-form-item>
                <el-divider content-position="left">积分任务</el-divider>
                <div v-for="(item, i) in selectedComponent.props.items" :key="i"
                     style="border:1px solid #ebeef5;border-radius:6px;padding:10px;margin-bottom:8px">
                  <div style="display:flex;gap:8px;margin-bottom:6px">
                    <el-input v-model="item.name" placeholder="任务名" size="small" style="flex:1" />
                    <el-input v-model="item.cta" placeholder="按钮文案" size="small" style="width:100px" />
                    <el-button text type="danger" size="small" :icon="Delete" disabled :tooltip="{ content: '内置项不可删除', placement: 'top' }" />
                  </div>
                  <el-input v-model="item.desc" placeholder="任务描述" size="small" />
                </div>
                <el-button type="primary" plain size="small" :icon="Plus"
                           @click="selectedComponent.props.items.push({name:'新任务',desc:'任务描述',cta:'去完成',icon:'Gift'})">
                  添加任务
                </el-button>
              </template>

              <!-- 门店导览入口 -->
              <template v-if="selectedComponent.type === 'storeGuide'">
                <el-form-item label="入口标题">
                  <el-input v-model="selectedComponent.props.title" placeholder="门店导览" />
                </el-form-item>
                <el-form-item label="副标题">
                  <el-input v-model="selectedComponent.props.subtitle" placeholder="查看全部门店位置、营业时间与导航" />
                </el-form-item>
                <el-form-item label="背景渐变">
                  <el-input v-model="selectedComponent.props.bgColor" type="textarea" :rows="2" placeholder="linear-gradient(135deg,#3b82f6,#06b6d4)" />
                </el-form-item>
                <div style="border: 1px solid #e4e7ed; border-radius: 8px; padding: 12px 14px; margin-bottom: 16px; background: #fafbfc;">
                  <div style="font-size: 13px; font-weight: 600; color: #606266; margin-bottom: 10px; display: flex; align-items: center; gap: 6px;">
                    <el-icon><Connection /></el-icon>点击跳转
                  </div>
                  <el-form-item label="链接类型" style="margin-bottom: 10px;">
                    <el-select v-model="selectedComponent.props.linkType" style="width: 100%">
                      <el-option label="无跳转" value="none" />
                      <el-option label="页面路由" value="route" />
                      <el-option label="子页面" value="subPage" />
                      <el-option label="外部链接" value="external" />
                    </el-select>
                  </el-form-item>
                  <el-form-item v-if="selectedComponent.props.linkType !== 'none'" label="跳转目标" style="margin-bottom: 0;">
                    <el-select
                      v-if="selectedComponent.props.linkType === 'route'"
                      v-model="selectedComponent.props.linkValue"
                      filterable
                      allow-create
                      default-first-option
                      style="width: 100%"
                      placeholder="选择或输入页面路由"
                    >
                      <el-option label="门店导览页 (#/store-guide)" value="#/store-guide" />
                      <el-option v-for="p in MINIAPP_PAGES" :key="p.hash" :label="`${p.name} (${p.hash})`" :value="p.hash" />
                      <el-option label="商城首页 (#/home)" value="#/home" />
                      <el-option label="会员中心 (#/member)" value="#/member" />
                    </el-select>
                    <el-select
                      v-else-if="selectedComponent.props.linkType === 'subPage'"
                      v-model="selectedComponent.props.linkValue"
                      filterable
                      allow-create
                      style="width: 100%"
                    >
                      <el-option label="门店导览" value="/store-guide" />
                      <el-option label="商城首页" value="/shop" />
                      <el-option label="会员中心" value="/member" />
                    </el-select>
                    <el-input
                      v-else-if="selectedComponent.props.linkType === 'external'"
                      v-model="selectedComponent.props.linkValue"
                      placeholder="https://example.com"
                    />
                  </el-form-item>
                </div>
              </template>

              <!-- ========== topBar 顶栏 ========== -->
              <template v-if="selectedComponent.type === 'topBar'">
                <el-divider content-position="left">分类 Tab 列表</el-divider>
                <div v-for="(tab, idx) in selectedComponent.props.tabs" :key="idx"
                     style="border:1px solid #ebeef5;border-radius:6px;padding:10px;margin-bottom:8px;display:flex;gap:8px;align-items:center">
                  <el-input v-model="tab.name" placeholder="名称" size="small" style="width:80px" />
                  <el-input v-model="tab.linkValue" placeholder="/home" size="small" style="flex:1" />
                  <el-button text type="danger" size="small" :icon="Delete" @click="selectedComponent.props.tabs.splice(idx, 1)" />
                </div>
                <el-button type="primary" plain size="small" :icon="Plus"
                           @click="selectedComponent.props.tabs.push({ name: '新Tab', linkValue: '/' })">
                  添加Tab
                </el-button>
                <el-divider content-position="left">右侧按钮</el-divider>
                <el-form-item label="显示搜索框">
                  <el-checkbox v-model="selectedComponent.props.showSearch" />
                </el-form-item>
                <el-form-item label="显示铃铛">
                  <el-checkbox v-model="selectedComponent.props.showBell" />
                </el-form-item>
                <el-form-item label="显示设置">
                  <el-checkbox v-model="selectedComponent.props.showSettings" />
                </el-form-item>
                <el-form-item label="显示头像">
                  <el-checkbox v-model="selectedComponent.props.showAvatar" />
                </el-form-item>
              </template>

              <!-- ========== locationBar 定位条 ========== -->
              <template v-if="selectedComponent.type === 'locationBar'">
                <el-form-item label="定位文案">
                  <el-input v-model="selectedComponent.props.location" placeholder="洋湖水街" />
                </el-form-item>
                <el-form-item label="跳转路由">
                  <el-input v-model="selectedComponent.props.linkValue" placeholder="/community" />
                </el-form-item>
                <el-form-item label="显示图标">
                  <el-checkbox v-model="selectedComponent.props.showIcon" />
                </el-form-item>
                <el-form-item label="可点击切换">
                  <el-checkbox v-model="selectedComponent.props.clickable" />
                </el-form-item>
              </template>

              <!-- ========== leftImageRightCards 左图右侧品牌 ========== -->
              <template v-if="selectedComponent.type === 'leftImageRightCards'">
                <el-divider content-position="left">左侧大图</el-divider>
                <el-form-item label="标题">
                  <el-input v-model="selectedComponent.props.title" placeholder="标题" />
                </el-form-item>
                <el-form-item label="副标题">
                  <el-input v-model="selectedComponent.props.subtitle" placeholder="副标题" />
                </el-form-item>
                <el-form-item label="按钮文字">
                  <el-input v-model="selectedComponent.props.actionText" placeholder="前往查看" />
                </el-form-item>
                <el-form-item label="图片URL">
                  <el-input v-model="selectedComponent.props.image" placeholder="图片 URL" />
                </el-form-item>
                <el-form-item label="跳转路由">
                  <el-input v-model="selectedComponent.props.linkValue" placeholder="跳转路由" />
                </el-form-item>
                <el-divider content-position="left">右侧卡片列表</el-divider>
                <div v-for="(c, idx) in selectedComponent.props.cards" :key="idx"
                     style="border:1px solid #ebeef5;border-radius:6px;padding:10px;margin-bottom:8px">
                  <div style="display:flex;gap:6px;margin-bottom:6px">
                    <el-input v-model="c.title" placeholder="品牌名" size="small" style="flex:1" />
                    <el-input v-model="c.subtitle" placeholder="品类" size="small" style="flex:1" />
                  </div>
                  <div style="display:flex;gap:6px;margin-bottom:6px">
                    <el-input v-model="c.tag" placeholder="优惠标签" size="small" style="flex:1" />
                    <el-color-picker v-model="c.bgColor" show-alpha size="small" />
                  </div>
                  <el-button text type="danger" size="small" :icon="Delete" @click="selectedComponent.props.cards.splice(idx, 1)">删除</el-button>
                </div>
                <el-button type="primary" plain size="small" :icon="Plus"
                           @click="selectedComponent.props.cards.push({ title: '新品牌', subtitle: '', tag: '', bgColor: '#6366F1', linkValue: '' })">
                  添加品牌卡
                </el-button>
              </template>

              <!-- ========== doubleBlock 双块入口 ========== -->
              <template v-if="selectedComponent.type === 'doubleBlock'">
                <el-divider content-position="left">左块</el-divider>
                <el-form-item label="标题">
                  <el-input v-model="selectedComponent.props.left.title" placeholder="左入口" />
                </el-form-item>
                <el-form-item label="图标名">
                  <el-input v-model="selectedComponent.props.left.icon" placeholder="Gift/Coins等" />
                </el-form-item>
                <el-form-item label="数值(可选)">
                  <el-input v-model="selectedComponent.props.left.points" placeholder="数值" />
                </el-form-item>
                <el-form-item label="跳转">
                  <el-input v-model="selectedComponent.props.left.linkValue" placeholder="跳转路由" />
                </el-form-item>
                <el-form-item label="背景色">
                  <el-color-picker v-model="selectedComponent.props.left.bgColor" show-alpha />
                </el-form-item>
                <el-divider content-position="left">右块</el-divider>
                <el-form-item label="标题">
                  <el-input v-model="selectedComponent.props.right.title" placeholder="右入口" />
                </el-form-item>
                <el-form-item label="图标名">
                  <el-input v-model="selectedComponent.props.right.icon" placeholder="图标名" />
                </el-form-item>
                <el-form-item label="数值(可选)">
                  <el-input v-model="selectedComponent.props.right.points" placeholder="数值" />
                </el-form-item>
                <el-form-item label="跳转">
                  <el-input v-model="selectedComponent.props.right.linkValue" placeholder="跳转路由" />
                </el-form-item>
                <el-form-item label="背景色">
                  <el-color-picker v-model="selectedComponent.props.right.bgColor" show-alpha />
                </el-form-item>
              </template>

              <!-- 通用间距设置 -->
              <el-divider content-position="center">组件设置</el-divider>
              <el-form-item label="上间距">
                <el-slider v-model="selectedComponent.props.marginTop" :min="0" :max="30" />
              </el-form-item>
              <el-form-item label="下间距">
                <el-slider v-model="selectedComponent.props.marginBottom" :min="0" :max="30" />
              </el-form-item>
            </el-form>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, h, nextTick } from 'vue'
import { ElMessage } from 'element-plus'
import {
  ArrowLeft, ArrowRight, ArrowUp, ArrowDown, Check, CopyDocument, Promotion,
  Plus, Delete, Setting, Connection, Cellphone,
  Picture, Goods, Ticket, Timer, Lightning, Share, ChatDotRound,
  Search, User, VideoCamera, MapLocation, PictureFilled,
  Menu, PriceTag, Files, Grid, Histogram, Calendar, Coin, Shop, OfficeBuilding, Loading
} from '@element-plus/icons-vue'
import { useRouter } from 'vue-router'
import { loadPages, savePage, publishPage, initDecorateData } from '@/utils/pageData'
import { uploadImageToCOS } from '@/utils/cosUpload'
import { orgTreeSeed } from '@/utils/orgSeed'

// mock-server 地址
// 商业体小程序地址（用于构建跳转链接）
const MINIAPP_PAGES: Record<number, { name: string; hash: string }> = {
  1: { name: '商城首页', hash: '#/home' },
  2: { name: '会员中心页', hash: '#/member' },
  3: { name: '活动专题页', hash: '#/activity' },
}

const router = useRouter()

// 确保 localStorage 里装修域都有默认数据
initDecorateData()

// 装修域 —— 和 pageData.ts PAGE_KEYS.mall 一致 → localStorage key hw_miniapp_pages_v2
const currentPageType = ref<'mall'|'pointMall'|'member'>('mall')
const PAGE_TYPE_LABELS: Record<string,string> = { mall:'商城首页', pointMall:'积分商城', member:'会员页' }
const DECORATE_DOMAIN = computed(() => currentPageType.value)
const pageTypeLabel = computed(() => PAGE_TYPE_LABELS[currentPageType.value])
/**
 * 各装修域的固定页面 ID（和 decorSeed.ts 里 build*Page() 返回的 id 必须一致！）
 *   mall        → tab_home       （buildHomePage）
 *   pointMall   → tab_points     （buildPointsPage）
 *   member      → tab_member     （buildMemberPage）
 */
const PAGE_ID_MAP: Record<string, string> = {
  mall: 'tab_home',
  pointMall: 'tab_points',
  member: 'tab_member',
}

// 多商业体：商城首页按商业体维度装修（biz = 商业体名，页面 id = tab_home__<商业体名>）
const complexOptions = orgTreeSeed
  .filter((n: any) => n.type === 'commercial')
  .map((n: any) => {
    const name = String(n.label || '').replace(/商业体$/, '')
    return { name, label: (n.city || '') + name }
  })
const currentBiz = ref('洋湖水街')
/** 商城首页当前编辑页面 id（按商业体隔离）；其它域沿用固定 id */
const currentDecoPageId = computed(() =>
  currentPageType.value === 'mall'
    ? 'tab_home__' + currentBiz.value
    : (PAGE_ID_MAP[currentPageType.value] || (currentPageType.value + '_main')),
)

// 页面列表
interface PageInfo { id: number; name: string }
const pageList = ref<PageInfo[]>([
  { id: 1, name: '商城首页' },
  { id: 2, name: '会员中心页' },
  { id: 3, name: '活动专题页' },
])
const currentPageId = ref(1)

// 模块库定义
interface ModuleDef {
  type: string
  name: string
  icon: any
}
interface ModuleGroup {
  name: string
  expanded: boolean
  items: ModuleDef[]
  /** 可选：只在指定 pageType 下显示；不填则全类型都显示 */
  showForPageType?: string[]
}

const moduleGroups = reactive<ModuleGroup[]>([
  {
    name: '商品类',
    expanded: true,
    items: [
      { type: 'goods', name: '商品模块', icon: Goods },
      { type: 'goodsWaterfall', name: '商品瀑布流', icon: Grid },
    ],
  },
  {
    name: '图文类',
    expanded: true,
    items: [
      { type: 'singleImage', name: '单列图片', icon: Picture },
      { type: 'image', name: '图片模块', icon: PictureFilled },
      { type: 'carousel', name: '轮播图', icon: Picture },
      { type: 'hotarea', name: '热区', icon: MapLocation },
      { type: 'nav', name: '导航模块', icon: Menu },
      { type: 'title', name: '标题模块', icon: PriceTag },
      { type: 'labelNav', name: '标签导航', icon: Files },
      { type: 'imageLabel', name: '图片标签', icon: Picture },
      { type: 'carouselTheme', name: '轮播主题', icon: Histogram },
      { type: 'video', name: '视频', icon: VideoCamera },
    ],
  },
  {
    name: '营销互动类',
    expanded: false,
    items: [
      { type: 'coupon', name: '优惠券', icon: Ticket },
      { type: 'limitedDiscount', name: '限时折扣', icon: Timer },
      { type: 'broadcast', name: '广播', icon: ChatDotRound },
    ],
  },
  {
    name: '其他模块',
    expanded: false,
    items: [
      { type: 'search', name: '搜索模块', icon: Search },
      { type: 'memberInfo', name: '会员信息', icon: User },
      { type: 'parking', name: '停车位模块', icon: MapLocation },
    ],
  },
  {
    name: '自定义风格扩展',
    expanded: true,
    items: [
      { type: 'statusBar', name: '顶部定位+搜索', icon: MapLocation },
      { type: 'bannerImage', name: '大图Banner', icon: Picture },
      { type: 'quickGrid', name: '快捷网格(5列)', icon: Grid },
      { type: 'calendarEvent', name: '日历活动预告', icon: Calendar },
      { type: 'brandCard', name: '品牌/商户卡片', icon: Shop },
      { type: 'mineGrid', name: '我的功能网格', icon: Menu },
      { type: 'earnSection', name: '赚积分区', icon: Coin },
      { type: 'storeGuide', name: '门店导览入口', icon: OfficeBuilding },
      { type: 'topBar', name: '顶栏TopBar', icon: OfficeBuilding },
      { type: 'locationBar', name: '定位LocationBar', icon: MapLocation },
      { type: 'leftImageRightCards', name: '左图右侧品牌', icon: PictureFilled },
      { type: 'doubleBlock', name: '双块入口', icon: Grid },
      { type: 'brandDirectory', name: '品牌目录(业态+楼层)', icon: Shop },
      { type: 'recommendCards', name: '热门推荐大图卡', icon: PictureFilled },
    ],
  },
])

const searchKeyword = ref('')
const filteredGroups = computed(() => {
  // 1) 先按 pageType 过滤（showForPageType 不填则全类型都显示）
  const visibleByType = moduleGroups.filter(
    (g) => !g.showForPageType || g.showForPageType.includes(currentPageType.value),
  )
  // 2) 再按搜索关键字过滤
  if (!searchKeyword.value) return visibleByType
  return visibleByType
    .map((g) => ({
      ...g,
      items: g.items.filter((i) => i.name.includes(searchKeyword.value)),
    }))
    .filter((g) => g.items.length > 0)
})

function toggleGroup(group: ModuleGroup) {
  group.expanded = !group.expanded
}

// 画布组件
interface CanvasComponent {
  uid: number
  type: string
  name: string
  icon: any
  iconName?: string // 用于序列化，存 icon 组件的名称
  props: Record<string, any>
}

// icon 名称 ↔ 组件实例映射：localStorage 序列化时存名称，加载时还原组件
const ICON_NAME_MAP: Record<string, any> = {
  Search, Picture, PictureFilled, Goods, Ticket, Timer, Lightning,
  Share, ChatDotRound, User, VideoCamera, MapLocation, Menu,
  PriceTag, Files, Grid, Histogram, Promotion, Shop, OfficeBuilding,
}
function iconToName(icon: any): string {
  for (const [name, comp] of Object.entries(ICON_NAME_MAP)) {
    if (comp === icon) return name
  }
  return ''
}
function nameToIcon(name: string): any {
  return ICON_NAME_MAP[name] || Picture
}

let uidCounter = 0
const canvasComponents = ref<CanvasComponent[]>([])
const selectedUid = ref<number | null>(null)

// 🔴 bannerImage 上传状态
const bannerUploading = ref(false)
const bannerUploadRef = ref<any>(null)

const selectedComponent = computed(() => {
  if (selectedUid.value === null) return null
  return canvasComponents.value.find(c => c.uid === selectedUid.value) || null
})

// 🔴 bannerImage COS 直传处理
async function handleBannerUpload(file: any) {
  if (!file?.raw) return
  bannerUploading.value = true
  try {
    const url = await uploadImageToCOS(file.raw, 'banner/')
    if (selectedComponent.value) {
      selectedComponent.value.props.image = url
    }
    ElMessage.success('✅ Banner 图片上传成功')
  } catch (e: any) {
    ElMessage.error('COS 上传失败：' + (e?.message || '未知错误'))
  } finally {
    bannerUploading.value = false
  }
}
// 触发隐藏的 el-upload（换图按钮复用同一逻辑）
function triggerBannerUpload() {
  bannerUploadRef.value?.$el?.querySelector('input[type="file"]')?.click()
}

// 默认属性工厂
function getDefaultProps(type: string): Record<string, any> {
  const map: Record<string, Record<string, any>> = {
    title: { text: '标题文字', style: 'bold', position: 'left', color: '#333333', paddingTop: 10, paddingBottom: 10, marginTop: 0, marginBottom: 0 },
    image: { layout: 'full', cornerStyle: 'square', spacing: 0, linkType: 'none', linkValue: '', marginTop: 0, marginBottom: 0 },
    singleImage: { layout: 'full', linkType: 'none', linkValue: '', marginTop: 0, marginBottom: 0 },
    carousel: { cornerStyle: 'round', interval: 5000, images: [{ url: '', linkType: 'none', linkValue: '' }], marginTop: 0, marginBottom: 0 },
    hotarea: { areaCount: 1, linkType: 'none', linkValue: '', marginTop: 0, marginBottom: 0 },
    nav: { style: 'grid', count: 4, items: [{ name: '新品上架', icon: '', linkType: 'none', linkValue: '' }, { name: '限时特惠', icon: '', linkType: 'none', linkValue: '' }, { name: '会员专区', icon: '', linkType: 'none', linkValue: '' }, { name: '全部商品', icon: '', linkType: 'none', linkValue: '' }], marginTop: 0, marginBottom: 0 },
    labelNav: { items: [{ name: '推荐', linkType: 'none', linkValue: '' }, { name: '新品', linkType: 'none', linkValue: '' }, { name: '热卖', linkType: 'none', linkValue: '' }], marginTop: 0, marginBottom: 0 },
    imageLabel: { items: [{ name: '标签1', image: '', linkType: 'none', linkValue: '' }], marginTop: 0, marginBottom: 0 },
    carouselTheme: { theme: 'default', marginTop: 0, marginBottom: 0 },
    video: { videoUrl: '', autoplay: false, marginTop: 0, marginBottom: 0 },
    goods: { layout: 'grid2', showTitle: true, showPrice: true, source: 'manual', count: 6, marginTop: 0, marginBottom: 0 },
    goodsWaterfall: { columns: 2, count: 10, marginTop: 0, marginBottom: 0 },
    coupon: { layout: 'slide', couponCount: 3, marginTop: 0, marginBottom: 0 },
    limitedDiscount: { layout: 'list', recommendType: 'auto', goodsCount: 4, sortType: 'discount', marginTop: 0, marginBottom: 0 },
    broadcast: { text: '商城新品上线，欢迎选购！', bgColor: '#fff9e6', textColor: '#ff9900', marginTop: 0, marginBottom: 0 },
    search: { placeholder: '搜索商品', style: 'round', marginTop: 0, marginBottom: 0 },
    memberInfo: { style: 'card', showAvatar: true, showPoint: true, showLevel: true, marginTop: 0, marginBottom: 0 },
    parking: { style: 'card', marginTop: 0, marginBottom: 0 },
    // 自定义风格扩展
    statusBar: { location: '洋湖水街', placeholder: '品牌/卡券', marginTop: 0, marginBottom: 0 },
    bannerImage: { title: '会员专属福利', subtitle: '优惠券集合', image: '', height: 140, linkValue: '/', bgColor: 'linear-gradient(135deg,#fde68a,#E0C896,#8A6E3E)', marginTop: 0, marginBottom: 0 },
    quickGrid: { count: 10, items: [{ name: '停车缴费', icon: 'ParkingCircle', linkValue: '/parking' }, { name: '快速积分', icon: 'Zap', linkValue: '/quick-points' }, { name: '会员码', icon: 'QrCode', linkValue: '/member-code' }, { name: '会员权益', icon: 'Crown', linkValue: '/member-benefits' }, { name: '联系客服', icon: 'Headphones', linkValue: '/help' }, { name: '积分商城', icon: 'Gift', linkValue: '/point-mall' }, { name: '优惠券', icon: 'Ticket', linkValue: '/coupons' }, { name: '活动报名', icon: 'Calendar', linkValue: '/activity-signup' }, { name: '门店导航', icon: 'MapPin', linkValue: '/shop-navigation' }, { name: '全部服务', icon: 'Store', linkValue: '/all-services' }], marginTop: 0, marginBottom: 0 },
    calendarEvent: { title: '活动预告', items: [{ name: '脑力趣味运动会', date: '2026-09-06', desc: 'A1馆-L2筑梦阶梯' }, { name: '奇妙de色彩派对', date: '2026-09-12', desc: 'A2馆-L1中庭' }, { name: '童书市集', date: '2026-09-19', desc: 'A2馆-L1中庭' }], marginTop: 0, marginBottom: 0 },
    brandCard: { items: [{ name: '魏斯理', subtitle: '新店开业', bgColor: 'linear-gradient(135deg,#1f2937,#374151)' }, { name: '金粒门', subtitle: '新店开业', bgColor: 'linear-gradient(135deg,#ea580c,#dc2626)' }], marginTop: 0, marginBottom: 0 },
    mineGrid: { items: [{ name: '我的订单', icon: 'Package', linkValue: '/orders' }, { name: '我的收藏', icon: 'Star', linkValue: '/favorites' }, { name: '账号设置', icon: 'Settings', linkValue: '/settings' }, { name: '我的活动', icon: 'Calendar', linkValue: '/my-activities' }, { name: '消息通知', icon: 'FileText', linkValue: '/inbox' }], marginTop: 0, marginBottom: 0 },
    earnSection: { title: '赚积分', items: [{ name: '每日签到赚积分', desc: '日签得5积分', cta: '去签到', icon: 'Edit3' }, { name: '积分商城购物', desc: '购物返积分', cta: '去参与', icon: 'Zap' }], marginTop: 0, marginBottom: 0 },
    storeGuide: {
      title: '门店导览',
      subtitle: '查看全部门店位置、营业时间与导航',
      icon: 'OfficeBuilding',
      bgColor: 'linear-gradient(135deg,#3b82f6,#06b6d4)',
      linkType: 'route',
      linkValue: '#/store-guide',
      marginTop: 0, marginBottom: 0,
    },
    topBar: {
      tabs: [
        { name: '商场', linkValue: '/home' },
        { name: '社区', linkValue: '/community' },
        { name: '租房', linkValue: '/rental' },
      ],
      showSearch: true, showBell: true, showSettings: true, showAvatar: true,
      marginTop: 0, marginBottom: 0,
    },
    locationBar: {
      location: '洋湖水街', showIcon: true, clickable: true, linkValue: '',
      marginTop: 0, marginBottom: 0,
    },
    leftImageRightCards: {
      image: '', title: '新店开业', subtitle: '', actionText: '前往查看', linkValue: '',
      rightTitle: '精选品牌',
      cards: [
        { title: '费大厨', subtitle: '湘菜', tag: '全场5折', bgColor: '#DC2626', linkValue: '' },
        { title: '星巴克', subtitle: '咖啡', tag: '买一送一', bgColor: '#1E3A2E', linkValue: '' },
      ],
      marginTop: 0, marginBottom: 0,
    },
    doubleBlock: {
      left: { icon: 'Gift', title: '左入口', points: '', linkValue: '', bgColor: 'linear-gradient(135deg, #6366F1, #8B5CF6)' },
      right: { icon: 'Coins', title: '右入口', points: '', linkValue: '', bgColor: 'linear-gradient(135deg, #F59E0B, #EF4444)' },
      marginTop: 0, marginBottom: 0,
    },
  }
  return map[type] || { marginTop: 0, marginBottom: 0 }
}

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

function removeComponent(index: number) {
  canvasComponents.value.splice(index, 1)
  if (selectedUid.value !== null) {
    const comp = canvasComponents.value.find(c => c.uid === selectedUid.value)
    if (!comp) selectedUid.value = null
  }
}

function handlePageTypeChange() {
  // 切换商城首页/积分商城/会员页 tab 后，currentDecoPageId 是 computed 会自动更新
  loadPageData()
}

function handlePageChange() {
  // 加载对应页面的组件数据（模拟）
  loadPageData()
}

function handleBizChange() {
  // 切换商业体 → 加载该商业体的首页装修
  loadPageData()
}

function loadPageData() {
  // 优先从 pageData.ts 加载已保存的装修（admin 发布 → member-miniapp Home 自动生效）
  try {
    const pages = loadPages(DECORATE_DOMAIN.value)
    const page = pages.find((p: any) => p.id === currentDecoPageId.value) || pages[0]
    if (page && page.components?.length) {
      canvasComponents.value = page.components.map((c: any) => {
        const uid = c.uid ?? ++uidCounter
        if (uidCounter < uid) uidCounter = uid
        return {
          uid,
          type: c.type,
          name: c.name || c.type,
          icon: nameToIcon(c.iconName),
          iconName: c.iconName || iconToName(nameToIcon(c.iconName)),
          props: c.props || {},
        } as CanvasComponent
      })
      selectedUid.value = null
      return
    }
  } catch (e) {
    console.warn('[ShopDecorate] 加载已保存装修失败，使用默认模板', e)
  }
  // 兜底：使用默认模板（首次打开时的初始内容）
  canvasComponents.value = [
    { uid: ++uidCounter, type: 'search', name: '搜索模块', icon: Search, iconName: 'Search', props: getDefaultProps('search') },
    { uid: ++uidCounter, type: 'carousel', name: '轮播图', icon: Picture, iconName: 'Picture', props: getDefaultProps('carousel') },
    { uid: ++uidCounter, type: 'nav', name: '导航模块', icon: Menu, iconName: 'Menu', props: getDefaultProps('nav') },
    { uid: ++uidCounter, type: 'title', name: '标题模块', icon: PriceTag, iconName: 'PriceTag', props: { ...getDefaultProps('title'), text: '限时特惠' } },
    { uid: ++uidCounter, type: 'limitedDiscount', name: '限时折扣', icon: Timer, iconName: 'Timer', props: getDefaultProps('limitedDiscount') },
    { uid: ++uidCounter, type: 'coupon', name: '优惠券', icon: Ticket, iconName: 'Ticket', props: getDefaultProps('coupon') },
    { uid: ++uidCounter, type: 'title', name: '标题模块', icon: PriceTag, iconName: 'PriceTag', props: { ...getDefaultProps('title'), text: '为你推荐' } },
    { uid: ++uidCounter, type: 'goods', name: '商品模块', icon: Goods, iconName: 'Goods', props: getDefaultProps('goods') },
  ]
  selectedUid.value = null
}

function goBack() {
  router.push('/mall/pages')
}

function handleCopy() {
  ElMessage.success('页面已复制')
}

function handleSave() {
  const components = canvasComponents.value.map((c) => ({
    uid: c.uid,
    type: c.type,
    name: c.name,
    iconName: c.iconName || iconToName(c.icon),
    props: c.props,
  }))
  savePage(DECORATE_DOMAIN.value, {
    id: currentDecoPageId.value,
    name: currentPageType.value === 'mall' ? currentBiz.value + '-官方首页' : pageTypeLabel.value,
    pageType: currentPageType.value === 'mall' ? 'home' : (currentPageType.value as any),
    biz: currentPageType.value === 'mall' ? currentBiz.value : 'default',
    components,
    status: 'draft',
    isDefault: true,
  })
  ElMessage.success('已保存到草稿')
}

async function handlePublish() {
  // 先保存最新组件，再发布
  const components = canvasComponents.value.map((c) => ({
    uid: c.uid,
    type: c.type,
    name: c.name,
    iconName: c.iconName || iconToName(c.icon),
    props: c.props,
  }))
  const publishBiz = currentPageType.value === 'mall' ? currentBiz.value : 'default'
  const publishName = currentPageType.value === 'mall' ? currentBiz.value + '-官方首页' : pageTypeLabel.value
  savePage(DECORATE_DOMAIN.value, {
    id: currentDecoPageId.value,
    name: publishName,
    pageType: currentPageType.value === 'mall' ? 'home' : (currentPageType.value as any),
    biz: publishBiz,
    components,
    status: 'published',
    isDefault: true,
  })
  publishPage(DECORATE_DOMAIN.value, currentDecoPageId.value)
  // 同步到 mock-server（小程序从此读装修数据；商城首页按商业体 biz 分桶）
  try {
    const token = localStorage.getItem('lw_admin_token') || 'mock_admin_token'
    await fetch(MOCK_SERVER_BASE + '/v1/decoration/publish', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token },
      body: JSON.stringify({ pageType: currentPageType.value, pageData: { name: publishName, components, biz: publishBiz, pageType: currentPageType.value } }),
    })
    ElMessage.success('发布成功！会员小程序刷新即可看到装修效果')
  } catch (e) {
    ElMessage.warning('本地已保存，但 mock-server 同步失败：' + (e as Error).message)
  }
}

// 组件预览渲染
const ComponentPreview = {
  name: 'ComponentPreview',
  props: ['comp'],
  setup(props: { comp: CanvasComponent }) {
    return () => {
      const c = props.comp
      switch (c.type) {
        case 'title':
          return h('div', {
            style: {
              padding: `${c.props.paddingTop}px 12px ${c.props.paddingBottom}px`,
              textAlign: c.props.position,
              fontWeight: c.props.style === 'bold' ? '700' : '400',
              color: c.props.color,
              fontSize: '15px',
            },
          }, c.props.text)
        case 'search':
          return h('div', { style: { padding: '8px 12px' } }, [
            h('div', {
              style: {
                background: '#f5f5f5',
                borderRadius: c.props.style === 'round' ? '20px' : '4px',
                padding: '8px 12px',
                fontSize: '12px',
                color: '#999',
                textAlign: 'center',
              },
            }, `🔍 ${c.props.placeholder}`),
          ])
        case 'carousel':
          return h('div', { style: { padding: '4px 12px' } }, [
            h('div', {
              style: {
                height: '120px',
                background: 'linear-gradient(135deg, #409eff, #67c23a)',
                borderRadius: c.props.cornerStyle === 'round' ? '8px' : '0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                fontSize: '13px',
              },
            }, '轮播图'),
          ])
        case 'nav':
          return h('div', {
            style: {
              display: 'flex',
              flexWrap: 'wrap',
              padding: '12px',
              gap: '8px',
            },
          }, c.props.items.slice(0, c.props.count).map((item: any, i: number) =>
            h('div', {
              key: i,
              style: {
                width: '25%',
                textAlign: 'center',
                fontSize: '11px',
                color: '#666',
              },
            }, [
              h('div', {
                style: {
                  width: '40px',
                  height: '40px',
                  margin: '0 auto 4px',
                  background: '#f0f9ff',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                },
              }, '🎯'),
              item.name,
            ]),
          ))
        case 'image':
        case 'singleImage':
          return h('div', {
            style: {
              padding: c.props.layout === 'full' ? '0' : '0 12px',
            },
          }, [
            h('div', {
              style: {
                height: '80px',
                background: '#f5f5f5',
                borderRadius: c.props.cornerStyle === 'round' ? '8px' : '0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ccc',
                fontSize: '12px',
              },
            }, '🖼 图片区域'),
          ])
        case 'goods':
        case 'goodsWaterfall': {
          const cols = c.props.layout === 'grid3' ? '33.33%' : c.props.layout === 'slide' ? '40%' : '50%'
          const count = c.type === 'goodsWaterfall' ? 4 : (c.props.layout === 'list' ? 2 : 4)
          return h('div', { style: { padding: '8px 12px' } }, [
            h('div', {
              style: {
                display: 'flex',
                flexWrap: c.props.layout === 'slide' ? 'nowrap' : 'wrap',
                gap: '8px',
                overflow: c.props.layout === 'slide' ? 'hidden' : 'visible',
              },
            }, Array.from({ length: count }).map((_, i) =>
              h('div', {
                key: i,
                style: {
                  width: cols,
                  minWidth: c.props.layout === 'slide' ? '100px' : 'auto',
                  background: '#fff',
                  border: '1px solid #f0f0f0',
                  borderRadius: '4px',
                  overflow: 'hidden',
                },
              }, [
                h('div', { style: { height: '60px', background: '#f5f5f5' } }),
                h('div', { style: { padding: '4px' } }, [
                  c.props.showTitle ? h('div', { style: { fontSize: '11px', color: '#333', marginBottom: '2px' } }, '商品名称') : null,
                  c.props.showPrice ? h('div', { style: { fontSize: '11px', color: '#ff4d4f', fontWeight: 'bold' } }, '¥99.00') : null,
                ]),
              ]),
            )),
          ])
        }
        case 'coupon':
          return h('div', { style: { padding: '8px 12px' } }, [
            h('div', {
              style: {
                display: 'flex',
                gap: '8px',
                overflow: 'hidden',
              },
            }, Array.from({ length: Math.min(c.props.couponCount, 3) }).map((_, i) =>
              h('div', {
                key: i,
                style: {
                  flex: '1',
                  minWidth: c.props.layout === 'slide' ? '100px' : 'auto',
                  height: '50px',
                  background: 'linear-gradient(135deg, #ff7875, #ff4d4f)',
                  borderRadius: '4px',
                  color: '#fff',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '11px',
                },
              }, [
                h('span', { style: { fontSize: '14px', fontWeight: 'bold' } }, '¥10'),
                h('span', null, '满50可用'),
              ]),
            )),
          ])
        case 'limitedDiscount':
          return h('div', { style: { padding: '8px 12px' } }, [
            h('div', {
              style: {
                display: 'flex',
                gap: '8px',
                overflow: c.props.layout === 'slide' ? 'hidden' : 'visible',
                flexWrap: c.props.layout === 'list' ? 'wrap' : 'nowrap',
              },
            }, Array.from({ length: c.props.goodsCount }).slice(0, 4).map((_, i) =>
              h('div', {
                key: i,
                style: {
                  width: c.props.layout === 'list' ? '50%' : '80px',
                  minWidth: c.props.layout === 'slide' ? '80px' : 'auto',
                  border: '1px solid #ffccc7',
                  borderRadius: '4px',
                  overflow: 'hidden',
                },
              }, [
                h('div', { style: { height: '50px', background: '#fff1f0' } }),
                h('div', { style: { padding: '4px' } }, [
                  h('div', { style: { fontSize: '11px', color: '#333' } }, '折扣商品'),
                  h('div', { style: { fontSize: '10px', color: '#ff4d4f' } }, '¥89 划¥129'),
                ]),
              ]),
            )),
          ])
        case 'broadcast':
          return h('div', {
            style: {
              padding: '8px 12px',
              background: c.props.bgColor,
            },
          }, [
            h('div', {
              style: {
                color: c.props.textColor,
                fontSize: '12px',
                overflow: 'hidden',
                whiteSpace: 'nowrap',
                textOverflow: 'ellipsis',
              },
            }, `📢 ${c.props.text}`),
          ])
        case 'memberInfo':
          return h('div', { style: { padding: '12px', background: 'linear-gradient(135deg, #364d79, #003a8c)' } }, [
            h('div', {
              style: {
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                color: '#fff',
              },
            }, [
              c.props.showAvatar ? h('div', {
                style: {
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '16px',
                },
              }, '👤') : null,
              h('div', null, [
                h('div', { style: { fontSize: '13px', fontWeight: 'bold' } }, '会员用户'),
                c.props.showLevel ? h('div', { style: { fontSize: '10px', opacity: '0.8' } }, '黄金会员') : null,
              ]),
              h('div', { style: { marginLeft: 'auto', textAlign: 'right' } }, [
                c.props.showPoint ? h('div', { style: { fontSize: '12px' } }, '积分: 1280') : null,
              ]),
            ]),
          ])
        case 'video':
          return h('div', { style: { padding: '8px 12px' } }, [
            h('div', {
              style: {
                height: '100px',
                background: '#000',
                borderRadius: '4px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                fontSize: '12px',
              },
            }, '▶ 视频播放区域'),
          ])
        case 'hotarea':
          return h('div', { style: { padding: '8px 12px' } }, [
            h('div', {
              style: {
                height: '80px',
                background: '#f5f5f5',
                borderRadius: '4px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#999',
                fontSize: '12px',
                border: '1px dashed #d9d9d9',
              },
            }, `热区模块 (${c.props.areaCount}个热区)`),
          ])
        case 'parking':
          return h('div', { style: { padding: '8px 12px' } }, [
            h('div', {
              style: {
                height: '60px',
                background: c.props.style === 'card' ? '#f6ffed' : '#f0f5ff',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#52c41a',
                fontSize: '12px',
                border: c.props.style === 'card' ? '1px solid #b7eb8f' : 'none',
              },
            }, '🅿 停车优惠'),
          ])
        case 'labelNav':
          return h('div', {
            style: {
              display: 'flex',
              gap: '4px',
              padding: '8px 12px',
              borderBottom: '1px solid #f0f0f0',
            },
          }, c.props.items.map((item: any, i: number) =>
            h('span', {
              key: i,
              style: {
                fontSize: '12px',
                padding: '4px 8px',
                color: i === 0 ? '#ff4d4f' : '#666',
                fontWeight: i === 0 ? 'bold' : 'normal',
                borderBottom: i === 0 ? '2px solid #ff4d4f' : 'none',
              },
            }, item.name),
          ))
        case 'imageLabel':
          return h('div', { style: { padding: '8px 12px' } }, [
            h('div', { style: { display: 'flex', gap: '8px', overflow: 'hidden' } },
              c.props.items.map((_: any, i: number) =>
                h('div', {
                  key: i,
                  style: {
                    width: '60px',
                    height: '60px',
                    background: '#f5f5f5',
                    borderRadius: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '10px',
                    color: '#999',
                  },
                }, '标签'),
              ),
            ),
          ])
        case 'carouselTheme':
          return h('div', { style: { padding: '8px 12px' } }, [
            h('div', {
              style: {
                height: '90px',
                background: 'linear-gradient(135deg, #1890ff, #0050b3)',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                fontSize: '13px',
              },
            }, '🎨 轮播主题'),
          ])
        case 'storeGuide':
          return h('div', { style: { padding: '8px 12px' } }, [
            h('div', {
              style: {
                background: c.props.bgColor || 'linear-gradient(135deg,#3b82f6,#06b6d4)',
                borderRadius: '12px',
                padding: '16px 18px',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                boxShadow: '0 4px 12px rgba(59,130,246,0.25)',
              },
            }, [
              h('div', {
                style: {
                  width: '44px',
                  height: '44px',
                  borderRadius: '10px',
                  background: 'rgba(255,255,255,0.22)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '22px',
                  flexShrink: '0',
                },
              }, '🏢'),
              h('div', { style: { flex: '1', minWidth: '0' } }, [
                h('div', { style: { fontSize: '15px', fontWeight: '600', lineHeight: '1.3' } }, c.props.title || '门店导览'),
                c.props.subtitle
                  ? h('div', { style: { fontSize: '11px', opacity: '0.85', marginTop: '3px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' } }, c.props.subtitle)
                  : null,
              ]),
              h('div', { style: { fontSize: '12px', opacity: '0.9', flexShrink: '0' } }, '查看 →'),
            ]),
          ])
        case 'topBar':
          return h('div', { style: { padding: '0 8px' } }, [
            h('div', {
              style: {
                display: 'flex', alignItems: 'center', gap: '6px',
                padding: '8px 10px', background: '#fff', borderBottom: '1px solid #f0f0f0',
              },
            }, [
              h('div', { style: { fontSize: '14px', fontWeight: '600', marginRight: '8px' } }, '🏪 泓盈'),
              h('div', { style: { flex: '1', display: 'flex', gap: '10px', overflow: 'hidden' } },
                (c.props.tabs || []).map((t: any) =>
                  h('span', {
                    style: {
                      fontSize: '12px', padding: '3px 8px', borderRadius: '10px',
                      background: '#f3f4f6', whiteSpace: 'nowrap',
                    },
                  }, t.name),
                ),
              ),
              h('div', { style: { display: 'flex', gap: '6px', fontSize: '14px' } }, [
                c.props.showSearch ? h('span', {}, '🔍') : null,
                c.props.showBell ? h('span', {}, '🔔') : null,
                c.props.showSettings ? h('span', {}, '⚙️') : null,
                c.props.showAvatar ? h('span', {}, '👤') : null,
              ]),
            ]),
          ])
        case 'locationBar':
          return h('div', { style: { padding: '4px 12px' } }, [
            h('div', {
              style: {
                display: 'flex', alignItems: 'center', gap: '6px',
                padding: '8px 12px', background: 'linear-gradient(135deg,#eff6ff,#e0f2fe)',
                borderRadius: '10px', fontSize: '13px', color: '#1e40af', fontWeight: '500',
              },
            }, [
              c.props.showIcon ? h('span', {}, '📍') : null,
              h('span', { style: { flex: '1' } }, c.props.location || '洋湖水街'),
              c.props.clickable ? h('span', { style: { fontSize: '11px', opacity: '0.7' } }, '切换 →') : null,
            ]),
          ])
        case 'leftImageRightCards':
          return h('div', { style: { padding: '8px 12px' } }, [
            h('div', {
              style: { display: 'flex', gap: '10px', borderRadius: '12px', overflow: 'hidden' },
            }, [
              h('div', {
                style: {
                  width: '110px', height: '110px', flexShrink: '0',
                  background: c.props.image
                    ? `center/cover no-repeat url(${c.props.image})`
                    : 'linear-gradient(135deg,#f59e0b,#ef4444)',
                  borderRadius: '10px', display: 'flex', flexDirection: 'column',
                  alignItems: 'center', justifyContent: 'center', color: '#fff', padding: '8px',
                  boxSizing: 'border-box',
                },
              }, [
                h('div', { style: { fontSize: '13px', fontWeight: '700', textAlign: 'center' } }, c.props.title || '新店开业'),
                c.props.subtitle ? h('div', { style: { fontSize: '10px', marginTop: '2px', opacity: '0.9', textAlign: 'center' } }, c.props.subtitle) : null,
                h('div', { style: { fontSize: '10px', marginTop: '4px', padding: '2px 8px', background: 'rgba(255,255,255,0.25)', borderRadius: '10px' } }, c.props.actionText || '前往查看'),
              ]),
              h('div', { style: { flex: '1', display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '0' } },
                (c.props.cards || []).slice(0, 3).map((card: any) =>
                  h('div', {
                    style: {
                      background: card.bgColor || '#6366F1', borderRadius: '8px',
                      padding: '8px 10px', color: '#fff', display: 'flex',
                      flexDirection: 'column', minWidth: '0',
                    },
                  }, [
                    h('div', { style: { fontSize: '12px', fontWeight: '600', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' } }, card.title),
                    h('div', { style: { fontSize: '10px', opacity: '0.85', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' } }, [
                      card.subtitle,
                      card.tag ? h('span', { style: { marginLeft: '4px', padding: '1px 5px', background: 'rgba(255,255,255,0.25)', borderRadius: '4px', fontSize: '9px' } }, card.tag) : null,
                    ]),
                  ]),
                ),
              ),
            ]),
          ])
        case 'doubleBlock':
          return h('div', { style: { padding: '8px 12px' } }, [
            h('div', { style: { display: 'flex', gap: '10px' } }, [
              h('div', {
                style: {
                  flex: '1', background: c.props.left?.bgColor || 'linear-gradient(135deg,#6366F1,#8B5CF6)',
                  borderRadius: '12px', padding: '14px', color: '#fff',
                },
              }, [
                h('div', { style: { fontSize: '22px', marginBottom: '4px' } }, '🎁'),
                h('div', { style: { fontSize: '13px', fontWeight: '600' } }, c.props.left?.title || '左入口'),
                c.props.left?.points ? h('div', { style: { fontSize: '11px', opacity: '0.85', marginTop: '2px' } }, c.props.left.points) : null,
              ]),
              h('div', {
                style: {
                  flex: '1', background: c.props.right?.bgColor || 'linear-gradient(135deg,#F59E0B,#EF4444)',
                  borderRadius: '12px', padding: '14px', color: '#fff',
                },
              }, [
                h('div', { style: { fontSize: '22px', marginBottom: '4px' } }, '🪙'),
                h('div', { style: { fontSize: '13px', fontWeight: '600' } }, c.props.right?.title || '右入口'),
                c.props.right?.points ? h('div', { style: { fontSize: '11px', opacity: '0.85', marginTop: '2px' } }, c.props.right.points) : null,
              ]),
            ]),
          ])
        default:
          return h('div', { style: { padding: '12px', textAlign: 'center', color: '#999', fontSize: '12px' } }, c.name)
      }
    }
  },
}

// 初始化加载
loadPageData()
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

/* 左侧模块库 */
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

/* 中间画布 */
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

/* 右侧属性面板 */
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

.upload-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100px;
  height: 100px;
  border: 1px dashed #d9d9d9;
  border-radius: 4px;
  color: #999;
  cursor: pointer;
  gap: 4px;
  font-size: 12px;

  &:hover {
    border-color: #409eff;
    color: #409eff;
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
</style>
