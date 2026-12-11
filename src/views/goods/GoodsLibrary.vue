<template>
  <div class="goods-library">
    <div v-if="viewMode === 'list'" class="page-container">
      <div class="filter-bar">
        <el-form :inline="true" :model="filterForm" class="filter-form">
          <el-form-item label="商品名称">
            <el-input v-model="filterForm.name" placeholder="请输入商品名称" clearable style="width: 180px" />
          </el-form-item>
          <el-form-item label="商品编码">
            <el-input v-model="filterForm.code" placeholder="请输入商品编码" clearable style="width: 180px" />
          </el-form-item>
          <el-form-item label="商品条码">
            <el-input v-model="filterForm.barcode" placeholder="请输入商品条码" clearable style="width: 180px" />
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
          <el-form-item label="品牌编码">
            <el-input v-model="filterForm.brandCode" placeholder="请输入品牌编码" clearable style="width: 160px" />
          </el-form-item>
          <el-form-item label="创建人">
            <el-input v-model="filterForm.creator" placeholder="请输入创建人" clearable style="width: 160px" />
          </el-form-item>
          <el-form-item label="创建店铺">
            <el-select v-model="filterForm.createShop" placeholder="请选择创建店铺" clearable style="width: 180px">
              <el-option v-for="s in shopOptions" :key="s.value" :label="s.label" :value="s.label" />
            </el-select>
          </el-form-item>
          <el-form-item label="来源">
            <el-select v-model="filterForm.source" placeholder="请选择来源" clearable style="width: 160px">
              <el-option label="手工创建" value="手工创建" />
              <el-option label="批量导入" value="批量导入" />
              <el-option label="ERP同步" value="ERP同步" />
              <el-option label="第三方对接" value="第三方对接" />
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
          <el-button type="primary" @click="handleAdd">
            <el-icon><Plus /></el-icon>
            <span style="margin-left: 4px">新建商品</span>
          </el-button>
          <el-button @click="handleImport">
            <el-icon><Upload /></el-icon>
            <span style="margin-left: 4px">导入商品</span>
          </el-button>
          <el-button @click="handleExport">
            <el-icon><Download /></el-icon>
            <span style="margin-left: 4px">批量导出</span>
          </el-button>
          <el-button @click="handleExportHistory">
            <el-icon><Clock /></el-icon>
            <span style="margin-left: 4px">查看导出历史</span>
          </el-button>
          <el-button type="danger" :disabled="!selectedRows.length" @click="handleBatchDelete">
            <el-icon><Delete /></el-icon>
            <span style="margin-left: 4px">删除</span>
          </el-button>
        </div>

        <el-table
          :data="filteredTableData"
          border
          stripe
          style="width: 100%"
          @selection-change="handleSelectionChange"
        >
          <el-table-column type="selection" width="50" align="center" />
          <el-table-column type="index" label="序号" width="60" align="center" />
          <el-table-column label="商品图" width="90" align="center">
            <template #default="{ row }">
              <div class="goods-image-wrap">
                <img v-if="row.images && row.images[0]" :src="row.images[0]" class="goods-thumb" />
                <div v-else class="img-placeholder">暂无</div>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="name" label="商品名称" min-width="200" show-overflow-tooltip />
          <el-table-column prop="code" label="商品编码" min-width="140" show-overflow-tooltip />
          <el-table-column prop="barcode" label="商品条码" min-width="140" show-overflow-tooltip />
          <el-table-column label="建议销售价" width="120" align="right">
            <template #default="{ row }">
              <span class="price-value" v-if="row.specType === 'single' && row.singleSpec?.price != null">
                ¥{{ row.singleSpec.price.toFixed(2) }}
              </span>
              <span class="price-value" v-else-if="row.skuList?.length">
                ¥{{ Math.min(...row.skuList.map((s: any) => s.price).filter((p: any) => p != null)).toFixed(2) }} 起
              </span>
              <span v-else>-</span>
            </template>
          </el-table-column>
          <el-table-column prop="businessCategoryName" label="经营分类" min-width="120" show-overflow-tooltip />
          <el-table-column prop="mallCategoryName" label="商城分类" min-width="120" show-overflow-tooltip />
          <el-table-column prop="brandName" label="品牌" min-width="100" show-overflow-tooltip />
          <el-table-column prop="creator" label="创建人" width="100" show-overflow-tooltip />
          <el-table-column prop="createShop" label="创建店铺" min-width="140" show-overflow-tooltip />
          <el-table-column prop="source" label="来源" width="100" show-overflow-tooltip />
          <el-table-column prop="createTime" label="创建时间" width="170" />
          <el-table-column label="状态" width="90" align="center">
            <template #default="{ row }">
              <el-tag :type="row.status === '上架' ? 'success' : 'info'" size="small">
                {{ row.status }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="340" align="center" fixed="right">
            <template #default="{ row }">
              <el-button link type="primary" size="small" @click="handleView(row)">查看</el-button>
              <el-button link type="primary" size="small" @click="handleEdit(row)">编辑</el-button>
              <el-button link type="success" size="small" @click="handlePoster(row)">海报</el-button>
              <el-button link type="warning" size="small" @click="handlePublishToShop(row)">发布到店铺</el-button>
              <el-button
                link
                :type="row.status === '上架' ? 'danger' : 'success'"
                size="small"
                @click="handleToggleStatus(row)"
              >
                {{ row.status === '上架' ? '下架' : '上架' }}
              </el-button>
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

    <div v-else-if="viewMode === 'form'" class="page-container goods-form-page">
      <div class="form-header">
        <el-button link @click="goBack" class="back-btn">
          <el-icon><ArrowLeft /></el-icon>
          <span style="margin-left: 4px">返回列表</span>
        </el-button>
        <h2 class="form-title">{{ isEdit ? '编辑商品' : '新建商品' }}</h2>
      </div>

      <el-steps :active="currentStep - 1" finish-status="success" class="form-steps">
        <el-step title="新建商品信息" description="填写商品基础资料、规格、详情" />
        <el-step title="发布到店铺" description="选择发布的店铺渠道" />
      </el-steps>

      <div v-if="currentStep === 1" class="form-content">
        <el-card class="section-card" shadow="never">
          <template #header>
            <div class="card-header">
              <span class="card-title">基本信息</span>
            </div>
          </template>
          <el-form :model="goodsForm" :rules="baseRules" ref="baseFormRef" label-width="120px" class="section-form">
            <el-row :gutter="24">
              <el-col :span="12">
                <el-form-item label="商品编码" prop="code">
                  <el-input v-model="goodsForm.code" maxlength="32" show-word-limit placeholder="请输入商品编码" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="商品条码" prop="barcode">
                  <el-input v-model="goodsForm.barcode" placeholder="请输入商品条码" />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="商品名称" prop="name">
                  <el-input v-model="goodsForm.name" maxlength="100" show-word-limit placeholder="请输入商品名称" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="经营分类" prop="businessCategory">
                  <el-cascader
                    v-model="goodsForm.businessCategory"
                    :options="businessCategoryOptions"
                    placeholder="请选择经营分类"
                    style="width: 100%"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="商城分类" prop="mallCategory">
                  <el-cascader
                    v-model="goodsForm.mallCategory"
                    :options="mallCategoryOptions"
                    placeholder="请选择商城分类"
                    style="width: 100%"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="品牌" prop="brand">
                  <el-select v-model="goodsForm.brand" placeholder="请选择品牌" style="width: 100%">
                    <el-option v-for="b in brandOptions" :key="b.value" :label="b.label" :value="b.value" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="商品重量" prop="weight">
                  <el-input-number v-model="goodsForm.weight" :min="0" :precision="2" :step="0.1" style="width: 100%">
                    <template #append>kg</template>
                  </el-input-number>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="商品卖点" prop="sellingPoint">
                  <el-input
                    v-model="goodsForm.sellingPoint"
                    type="textarea"
                    :rows="3"
                    maxlength="200"
                    show-word-limit
                    placeholder="请输入商品卖点，最多200字"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="商品图片" prop="images">
                  <div class="goods-images-upload">
                    <div
                      v-for="(img, idx) in goodsForm.images"
                      :key="idx"
                      class="image-item"
                      :class="{ 'is-main': idx === 0 }"
                      draggable="true"
                      @dragstart="handleDragStart(idx, $event)"
                      @dragover="handleDragOver(idx, $event)"
                      @drop="handleDrop(idx, $event)"
                    >
                      <img :src="img" class="image-thumb" />
                      <div v-if="idx === 0" class="main-tag">主图</div>
                      <div class="image-actions">
                        <el-icon class="action-icon" @click="handlePreviewImage(img)"><ZoomIn /></el-icon>
                        <el-icon class="action-icon delete" @click="handleRemoveImage(idx)"><Close /></el-icon>
                      </div>
                    </div>
                    <div v-if="goodsForm.images.length < 5" class="image-uploader" @click="handleAddImage">
                      <el-icon class="uploader-icon"><Plus /></el-icon>
                      <div class="uploader-text">上传图片</div>
                      <div class="uploader-tip">最多5张，首张为主图</div>
                    </div>
                  </div>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </el-card>

        <el-card class="section-card" shadow="never">
          <template #header>
            <div class="card-header">
              <span class="card-title">规格信息</span>
            </div>
          </template>
          <el-form :model="goodsForm" label-width="120px" class="section-form">
            <el-form-item label="商品规格">
              <el-radio-group v-model="goodsForm.specType">
                <el-radio value="single">统一规格</el-radio>
                <el-radio value="multi">多规格</el-radio>
              </el-radio-group>
            </el-form-item>

            <div v-if="goodsForm.specType === 'single'" class="single-spec-wrap">
              <el-row :gutter="24">
                <el-col :span="8">
                  <el-form-item label="建议销售价" required>
                    <el-input-number v-model="goodsForm.singleSpec.price" :min="0" :precision="2" style="width: 100%" />
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="划线价">
                    <el-input-number v-model="goodsForm.singleSpec.originalPrice" :min="0" :precision="2" style="width: 100%" />
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="规格编码">
                    <el-input v-model="goodsForm.singleSpec.specCode" placeholder="请输入规格编码" />
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="规格条码">
                    <el-input v-model="goodsForm.singleSpec.specBarcode" placeholder="请输入规格条码" />
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="库存">
                    <el-input-number v-model="goodsForm.singleSpec.stock" :min="0" style="width: 100%" />
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="会员价">
                    <el-input-number v-model="goodsForm.singleSpec.memberPrice" :min="0" :precision="2" style="width: 100%" />
                  </el-form-item>
                </el-col>
              </el-row>
            </div>

            <div v-else class="multi-spec-wrap">
              <div class="spec-def-area">
                <div class="spec-def-item" v-for="(spec, sIdx) in goodsForm.specDefinitions" :key="sIdx">
                  <div class="spec-def-header">
                    <el-input v-model="spec.name" placeholder="规格名" style="width: 140px" />
                    <el-button link type="danger" class="remove-spec" @click="removeSpecDefinition(sIdx)">
                      删除规格
                    </el-button>
                  </div>
                  <div class="spec-def-values">
                    <el-tag
                      v-for="(val, vIdx) in spec.values"
                      :key="vIdx"
                      closable
                      class="spec-value-tag"
                      @close="removeSpecValue(sIdx, vIdx)"
                    >
                      {{ val }}
                    </el-tag>
                    <el-input
                      v-model="spec.newValue"
                      class="new-value-input"
                      placeholder="添加规格值，回车确认"
                      size="small"
                      @keyup.enter="addSpecValue(sIdx)"
                    />
                  </div>
                </div>
                <el-button type="primary" link class="add-spec-btn" @click="addSpecDefinition">
                  <el-icon><Plus /></el-icon>
                  <span>添加规格</span>
                </el-button>
              </div>

              <div class="sku-table-wrap">
                <div class="sku-table-header">
                  <span class="sku-count">共 {{ goodsForm.skuList.length }} 个SKU</span>
                  <div class="sku-batch-actions">
                    <el-popover placement="bottom" width="240" trigger="click">
                      <template #reference>
                        <el-button size="small">批量填充</el-button>
                      </template>
                      <div class="batch-fill-popover">
                        <el-form label-width="80px" size="small">
                          <el-form-item label="销售价">
                            <el-input-number v-model="batchFillForm.price" :min="0" :precision="2" controls-position="right" />
                          </el-form-item>
                          <el-form-item label="会员价">
                            <el-input-number v-model="batchFillForm.memberPrice" :min="0" :precision="2" controls-position="right" />
                          </el-form-item>
                          <el-form-item label="库存">
                            <el-input-number v-model="batchFillForm.stock" :min="0" controls-position="right" />
                          </el-form-item>
                        </el-form>
                        <div style="text-align: right; margin-top: 8px">
                          <el-button size="small" type="primary" @click="confirmBatchFill">确认填充</el-button>
                        </div>
                      </div>
                    </el-popover>
                    <el-button size="small" @click="handleBatchSet">批量设置</el-button>
                  </div>
                </div>
                <el-table :data="goodsForm.skuList" border size="small" class="sku-table">
                  <el-table-column type="index" label="#" width="50" align="center" />
                  <el-table-column
                    v-for="spec in goodsForm.specDefinitions"
                    :key="spec.name"
                    :label="spec.name"
                    min-width="100"
                  >
                    <template #default="{ row }">
                      <span>{{ row.specValues[spec.name] }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="建议销售价" width="130" align="right">
                    <template #default="{ row }">
                      <el-input-number v-model="row.price" :min="0" :precision="2" size="small" controls-position="right" />
                    </template>
                  </el-table-column>
                  <el-table-column label="划线价" width="130" align="right">
                    <template #default="{ row }">
                      <el-input-number v-model="row.originalPrice" :min="0" :precision="2" size="small" controls-position="right" />
                    </template>
                  </el-table-column>
                  <el-table-column label="会员价" width="130" align="right">
                    <template #default="{ row }">
                      <el-input-number v-model="row.memberPrice" :min="0" :precision="2" size="small" controls-position="right" />
                    </template>
                  </el-table-column>
                  <el-table-column label="库存" width="100" align="right">
                    <template #default="{ row }">
                      <el-input-number v-model="row.stock" :min="0" size="small" controls-position="right" />
                    </template>
                  </el-table-column>
                  <el-table-column label="预警值" width="100" align="right">
                    <template #default="{ row }">
                      <el-input-number v-model="row.warnStock" :min="0" size="small" controls-position="right" />
                    </template>
                  </el-table-column>
                  <el-table-column label="规格编码" min-width="130">
                    <template #default="{ row }">
                      <el-input v-model="row.specCode" size="small" placeholder="规格编码" />
                    </template>
                  </el-table-column>
                  <el-table-column label="规格条码" min-width="130">
                    <template #default="{ row }">
                      <el-input v-model="row.specBarcode" size="small" placeholder="规格条码" />
                    </template>
                  </el-table-column>
                  <el-table-column label="主图" width="100" align="center">
                    <template #default="{ row }">
                      <div class="sku-image" @click="handleSetSkuImage(row as SkuItem)">
                        <img v-if="row.image" :src="row.image" />
                        <el-icon v-else class="sku-add-icon"><Plus /></el-icon>
                      </div>
                    </template>
                  </el-table-column>
                </el-table>
              </div>
            </div>
          </el-form>
        </el-card>

        <el-card class="section-card" shadow="never">
          <template #header>
            <div class="card-header">
              <span class="card-title">图文详情</span>
            </div>
          </template>
          <el-form :model="goodsForm" label-width="120px" class="section-form">
            <el-form-item label="详情图">
              <div class="detail-images-upload">
                <div
                  v-for="(img, idx) in goodsForm.detailImages"
                  :key="idx"
                  class="detail-image-item"
                >
                  <img :src="img" class="detail-image-thumb" />
                  <div class="image-actions">
                    <el-icon class="action-icon" @click="handlePreviewImage(img)"><ZoomIn /></el-icon>
                    <el-icon class="action-icon delete" @click="handleRemoveDetailImage(idx)"><Close /></el-icon>
                  </div>
                </div>
                <div v-if="goodsForm.detailImages.length < 10" class="image-uploader detail-uploader" @click="handleAddDetailImage">
                  <el-icon class="uploader-icon"><Plus /></el-icon>
                  <div class="uploader-text">上传详情图</div>
                  <div class="uploader-tip">最多10张</div>
                </div>
              </div>
            </el-form-item>
            <el-form-item label="详情描述">
              <div class="detail-desc-wrap">
                <div class="editor-toolbar">
                  <el-button-group size="small">
                    <el-button><el-icon><Edit /></el-icon></el-button>
                    <el-button><b>B</b></el-button>
                    <el-button><i>I</i></el-button>
                    <el-button><u>U</u></el-button>
                    <el-button><el-icon><Picture /></el-icon></el-button>
                    <el-button><el-icon><Link /></el-icon></el-button>
                    <el-button>H1</el-button>
                    <el-button>H2</el-button>
                    <el-button>有序</el-button>
                    <el-button>无序</el-button>
                  </el-button-group>
                </div>
                <el-input
                  v-model="goodsForm.detailDesc"
                  type="textarea"
                  :rows="10"
                  maxlength="2000"
                  show-word-limit
                  placeholder="支持输入图文描述，可插入图片、文字样式等"
                />
                <div class="editor-tip">
                  <el-icon><InfoFilled /></el-icon>
                  支持输入图文描述，可使用工具栏设置文字样式、插入图片和链接
                </div>
              </div>
            </el-form-item>
          </el-form>
        </el-card>

        <el-card class="section-card" shadow="never">
          <template #header>
            <div class="card-header">
              <span class="card-title">其他设置</span>
            </div>
          </template>
          <el-form :model="goodsForm" label-width="120px" class="section-form">
            <div class="setting-group">
              <div class="setting-group-title">配送设置</div>
              <el-form-item label="是否包邮">
                <el-switch v-model="goodsForm.freeShipping" />
              </el-form-item>
              <el-form-item label="配送方式">
                <el-checkbox-group v-model="goodsForm.deliveryMethods">
                  <el-checkbox value="express">快递</el-checkbox>
                  <el-checkbox value="pickup">到店</el-checkbox>
                  <el-checkbox value="samecity">同城</el-checkbox>
                </el-checkbox-group>
              </el-form-item>
              <el-form-item label="运费模板">
                <el-select v-model="goodsForm.freightTemplate" placeholder="请选择运费模板" style="width: 320px">
                  <el-option
                    v-for="tpl in freightTemplateOptions"
                    :key="tpl.value"
                    :label="tpl.label"
                    :value="tpl.value"
                  />
                </el-select>
              </el-form-item>
            </div>

            <el-divider />

            <div class="setting-group">
              <div class="setting-group-title">售后设置</div>
              <el-form-item label="7天无理由">
                <el-switch v-model="goodsForm.support7DayReturn" />
              </el-form-item>
              <el-form-item label="是否支持换货">
                <el-switch v-model="goodsForm.supportExchange" />
              </el-form-item>
              <el-form-item label="售后说明">
                <el-input
                  v-model="goodsForm.afterSaleNote"
                  type="textarea"
                  :rows="4"
                  maxlength="500"
                  show-word-limit
                  placeholder="请输入售后说明"
                />
              </el-form-item>
            </div>
          </el-form>
        </el-card>
      </div>

      <div v-else-if="currentStep === 2" class="form-content">
        <el-card class="section-card" shadow="never">
          <template #header>
            <div class="card-header">
              <span class="card-title">发布到店铺</span>
            </div>
          </template>
          <el-form :model="goodsForm" label-width="120px" class="section-form">
            <el-form-item label="选择渠道">
              <el-radio-group v-model="goodsForm.publishChannel">
                <el-radio value="all">全部店铺</el-radio>
                <el-radio value="selected">指定店铺</el-radio>
              </el-radio-group>
            </el-form-item>
            <el-form-item v-if="goodsForm.publishChannel === 'selected'" label="指定店铺">
              <el-select
                v-model="goodsForm.selectedShops"
                multiple
                collapse-tags
                collapse-tags-tooltip
                placeholder="请选择要发布的店铺"
                style="width: 100%; max-width: 600px"
              >
                <el-option
                  v-for="shop in shopOptions"
                  :key="shop.value"
                  :label="shop.label"
                  :value="shop.value"
                />
              </el-select>
            </el-form-item>
            <el-form-item label="上架时间">
              <el-radio-group v-model="goodsForm.publishTimeType">
                <el-radio value="immediate">立即上架</el-radio>
                <el-radio value="scheduled">定时上架</el-radio>
              </el-radio-group>
            </el-form-item>
            <el-form-item v-if="goodsForm.publishTimeType === 'scheduled'" label="定时时间">
              <el-date-picker
                v-model="goodsForm.scheduledTime"
                type="datetime"
                placeholder="选择上架时间"
                style="width: 320px"
              />
            </el-form-item>
          </el-form>
        </el-card>

        <el-card class="section-card preview-card" shadow="never">
          <template #header>
            <div class="card-header">
              <span class="card-title">商品预览</span>
            </div>
          </template>
          <div class="shop-preview-wrap">
            <div class="phone-frame">
              <div class="phone-notch"></div>
              <div class="phone-content">
                <div class="preview-slider">
                  <div
                    v-for="(img, idx) in goodsForm.images.slice(0, 5)"
                    :key="idx"
                    class="preview-slide"
                  >
                    <img :src="img" />
                  </div>
                  <div v-if="!goodsForm.images.length" class="preview-slide empty-slide">
                    <span>暂无商品图</span>
                  </div>
                </div>
                <div class="preview-info">
                  <div class="preview-price">
                    <span class="price-symbol">¥</span>
                    <span class="price-num">
                      {{ goodsForm.specType === 'single' ? (goodsForm.singleSpec.price || '--') : (getMinSkuPrice() || '--') }}
                    </span>
                    <span v-if="goodsForm.specType === 'single' && goodsForm.singleSpec.originalPrice" class="origin-price">
                      ¥{{ goodsForm.singleSpec.originalPrice }}
                    </span>
                  </div>
                  <div class="preview-name">{{ goodsForm.name || '商品名称' }}</div>
                  <div v-if="goodsForm.sellingPoint" class="preview-selling-point">{{ goodsForm.sellingPoint }}</div>
                </div>
                <div class="preview-detail-imgs">
                  <img v-for="(img, idx) in goodsForm.detailImages.slice(0, 3)" :key="idx" :src="img" />
                </div>
              </div>
            </div>
          </div>
        </el-card>
      </div>

      <div class="form-footer">
        <div class="footer-left">
          <el-button @click="handlePreviewMobile">
            <el-icon><Iphone /></el-icon>
            <span style="margin-left: 4px">预览手机端效果</span>
          </el-button>
        </div>
        <div class="footer-right">
          <el-button v-if="currentStep > 1" @click="prevStep">上一步</el-button>
          <el-button @click="goBack">取消</el-button>
          <el-button type="primary" plain @click="handleSave">保存</el-button>
          <el-button v-if="currentStep < 2" type="primary" @click="nextStep">下一步</el-button>
          <el-button v-else type="primary" @click="handleSaveAndPublish">保存并发布到店铺</el-button>
        </div>
      </div>
    </div>

    <el-dialog
      v-model="detailDialogVisible"
      title="商品详情"
      width="900px"
      class="goods-detail-dialog"
      destroy-on-close
    >
      <div class="detail-content" v-if="currentDetailRow">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="商品图" :span="2">
            <div class="detail-thumbs">
              <img v-for="(img, idx) in (currentDetailRow.images || [])" :key="idx" :src="img" class="detail-thumb" />
              <span v-if="!currentDetailRow.images?.length" class="text-muted">暂无图片</span>
            </div>
          </el-descriptions-item>
          <el-descriptions-item label="商品名称">{{ currentDetailRow.name }}</el-descriptions-item>
          <el-descriptions-item label="商品编码">{{ currentDetailRow.code }}</el-descriptions-item>
          <el-descriptions-item label="商品条码">{{ currentDetailRow.barcode || '-' }}</el-descriptions-item>
          <el-descriptions-item label="经营分类">{{ currentDetailRow.businessCategoryName || '-' }}</el-descriptions-item>
          <el-descriptions-item label="商城分类">{{ currentDetailRow.mallCategoryName || '-' }}</el-descriptions-item>
          <el-descriptions-item label="品牌">{{ currentDetailRow.brandName || '-' }}</el-descriptions-item>
          <el-descriptions-item label="商品重量">{{ currentDetailRow.weight ? currentDetailRow.weight + 'kg' : '-' }}</el-descriptions-item>
          <el-descriptions-item label="创建人">{{ currentDetailRow.creator }}</el-descriptions-item>
          <el-descriptions-item label="创建店铺">{{ currentDetailRow.createShop }}</el-descriptions-item>
          <el-descriptions-item label="来源">{{ currentDetailRow.source }}</el-descriptions-item>
          <el-descriptions-item label="创建时间">{{ currentDetailRow.createTime }}</el-descriptions-item>
          <el-descriptions-item label="商品状态">
            <el-tag :type="currentDetailRow.status === '上架' ? 'success' : 'info'" size="small">
              {{ currentDetailRow.status }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="商品卖点" :span="2">
            {{ currentDetailRow.sellingPoint || '-' }}
          </el-descriptions-item>
        </el-descriptions>

        <el-divider content-position="left">规格信息</el-divider>
        <el-descriptions :column="2" border v-if="currentDetailRow.specType === 'single'">
          <el-descriptions-item label="建议销售价">¥{{ currentDetailRow.singleSpec?.price?.toFixed(2) || '-' }}</el-descriptions-item>
          <el-descriptions-item label="划线价">{{ currentDetailRow.singleSpec?.originalPrice ? '¥' + currentDetailRow.singleSpec.originalPrice.toFixed(2) : '-' }}</el-descriptions-item>
          <el-descriptions-item label="库存">{{ currentDetailRow.singleSpec?.stock ?? '-' }}</el-descriptions-item>
          <el-descriptions-item label="会员价">{{ currentDetailRow.singleSpec?.memberPrice ? '¥' + currentDetailRow.singleSpec.memberPrice.toFixed(2) : '-' }}</el-descriptions-item>
          <el-descriptions-item label="规格编码">{{ currentDetailRow.singleSpec?.specCode || '-' }}</el-descriptions-item>
          <el-descriptions-item label="规格条码">{{ currentDetailRow.singleSpec?.specBarcode || '-' }}</el-descriptions-item>
        </el-descriptions>
        <el-table v-else :data="currentDetailRow.skuList || []" border size="small">
          <el-table-column type="index" label="#" width="50" align="center" />
          <el-table-column label="规格组合" min-width="160">
            <template #default="{ row }">
              <span v-for="(v, k) in row.specValues" :key="k" class="spec-comb-tag">
                {{ k }}: {{ v }}
              </span>
            </template>
          </el-table-column>
          <el-table-column label="销售价" width="100" align="right">
            <template #default="{ row }">¥{{ row.price?.toFixed(2) }}</template>
          </el-table-column>
          <el-table-column label="划线价" width="100" align="right">
            <template #default="{ row }">{{ row.originalPrice ? '¥' + row.originalPrice.toFixed(2) : '-' }}</template>
          </el-table-column>
          <el-table-column label="会员价" width="100" align="right">
            <template #default="{ row }">{{ row.memberPrice ? '¥' + row.memberPrice.toFixed(2) : '-' }}</template>
          </el-table-column>
          <el-table-column prop="stock" label="库存" width="80" align="right" />
          <el-table-column prop="warnStock" label="预警值" width="80" align="right" />
          <el-table-column prop="specCode" label="规格编码" min-width="120" />
          <el-table-column prop="specBarcode" label="规格条码" min-width="120" />
        </el-table>

        <el-divider content-position="left">配送与售后</el-divider>
        <el-descriptions :column="2" border>
          <el-descriptions-item label="是否包邮">
            <el-tag size="small" :type="currentDetailRow.freeShipping ? 'success' : 'info'">
              {{ currentDetailRow.freeShipping ? '是' : '否' }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="配送方式">
            {{ currentDetailRow.deliveryMethods?.length ? currentDetailRow.deliveryMethods.map((m: string) => deliveryMethodMap[m]).join('、') : '-' }}
          </el-descriptions-item>
          <el-descriptions-item label="运费模板">{{ currentDetailRow.freightTemplateName || '-' }}</el-descriptions-item>
          <el-descriptions-item label="7天无理由">
            <el-tag size="small" :type="currentDetailRow.support7DayReturn ? 'success' : 'info'">
              {{ currentDetailRow.support7DayReturn ? '支持' : '不支持' }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="支持换货">
            <el-tag size="small" :type="currentDetailRow.supportExchange ? 'success' : 'info'">
              {{ currentDetailRow.supportExchange ? '支持' : '不支持' }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="售后说明" :span="2">
            {{ currentDetailRow.afterSaleNote || '-' }}
          </el-descriptions-item>
        </el-descriptions>
      </div>
      <template #footer>
        <el-button @click="detailDialogVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, watch, onMounted } from 'vue'
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus'
import {
  Search,
  Refresh,
  Plus,
  Upload,
  Download,
  Clock,
  Delete,
  ArrowLeft,
  ZoomIn,
  Close,
  Edit,
  Picture,
  Link,
  InfoFilled,
  Iphone,
} from '@element-plus/icons-vue'

type ViewMode = 'list' | 'form'

const viewMode = ref<ViewMode>('list')
const currentStep = ref(1)
const isEdit = ref(false)
const editingId = ref<number | null>(null)
const detailDialogVisible = ref(false)
const currentDetailRow = ref<any>(null)
const baseFormRef = ref<FormInstance>()
const selectedRows = ref<any[]>([])
const currentPage = ref(1)
const pageSize = ref(20)

const deliveryMethodMap: Record<string, string> = {
  express: '快递',
  pickup: '到店',
  samecity: '同城',
}

const filterForm = reactive({
  name: '',
  code: '',
  barcode: '',
  businessCategory: [] as string[],
  mallCategory: [] as string[],
  brand: '',
  brandCode: '',
  creator: '',
  createShop: '',
  source: '',
  createTime: [] as string[],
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

const freightTemplateOptions = [
  { value: 'tpl1', label: '全国包邮模板' },
  { value: 'tpl2', label: '偏远地区加价模板' },
  { value: 'tpl3', label: '同城配送模板' },
  { value: 'tpl4', label: '满99包邮模板' },
]

const shopOptions = [
  { value: 'shop1', label: '天心阁古玩城-CoCo都可茶饮' },
  { value: 'shop2', label: '洋湖水街-福田店' },
  { value: 'shop3', label: '天心阁古玩城-罗湖店' },
  { value: 'shop4', label: '洋湖水街-肯德基' },
  { value: 'shop5', label: '天心阁古玩城-便利店-科技园店' },
  { value: 'shop6', label: '天心阁古玩城-便利店-后海店' },
]

const sampleImages = [
  'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1607301406259-dfb11868b8d8?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=400&h=400&fit=crop',
]

interface SingleSpec {
  price: number | null
  originalPrice: number | null
  memberPrice: number | null
  stock: number
  warnStock: number
  specCode: string
  specBarcode: string
}

interface SpecDefinition {
  name: string
  values: string[]
  newValue: string
}

interface SkuItem {
  specValues: Record<string, string>
  price: number | null
  originalPrice: number | null
  memberPrice: number | null
  stock: number
  warnStock: number
  specCode: string
  specBarcode: string
  image: string
}

interface GoodsForm {
  code: string
  barcode: string
  name: string
  businessCategory: string[]
  mallCategory: string[]
  brand: string
  sellingPoint: string
  weight: number | null
  images: string[]
  specType: 'single' | 'multi'
  singleSpec: SingleSpec
  specDefinitions: SpecDefinition[]
  skuList: SkuItem[]
  detailImages: string[]
  detailDesc: string
  freeShipping: boolean
  deliveryMethods: string[]
  freightTemplate: string
  support7DayReturn: boolean
  supportExchange: boolean
  afterSaleNote: string
  publishChannel: 'all' | 'selected'
  selectedShops: string[]
  publishTimeType: 'immediate' | 'scheduled'
  scheduledTime: string | null
}

function createEmptyGoodsForm(): GoodsForm {
  return {
    code: '',
    barcode: '',
    name: '',
    businessCategory: [],
    mallCategory: [],
    brand: '',
    sellingPoint: '',
    weight: null,
    images: [],
    specType: 'single',
    singleSpec: {
      price: null,
      originalPrice: null,
      memberPrice: null,
      stock: 0,
      warnStock: 0,
      specCode: '',
      specBarcode: '',
    },
    specDefinitions: [
      { name: '颜色', values: ['红色', '黄色', '蓝色'], newValue: '' },
      { name: '尺码', values: ['S', 'M', 'L', 'XL'], newValue: '' },
    ],
    skuList: [],
    detailImages: [],
    detailDesc: '',
    freeShipping: false,
    deliveryMethods: ['express'],
    freightTemplate: '',
    support7DayReturn: true,
    supportExchange: true,
    afterSaleNote: '',
    publishChannel: 'all',
    selectedShops: [],
    publishTimeType: 'immediate',
    scheduledTime: null,
  }
}

const goodsForm = reactive<GoodsForm>(createEmptyGoodsForm())

const baseRules: FormRules = {
  code: [{ required: true, message: '请输入商品编码', trigger: 'blur' }],
  name: [{ required: true, message: '请输入商品名称', trigger: 'blur' }],
  businessCategory: [{ required: true, message: '请选择经营分类', trigger: 'change' }],
  mallCategory: [{ required: true, message: '请选择商城分类', trigger: 'change' }],
  brand: [{ required: true, message: '请选择品牌', trigger: 'change' }],
}

const batchFillForm = reactive({
  price: null as number | null,
  memberPrice: null as number | null,
  stock: null as number | null,
})

function getCategoryName(options: any[], vals: string[]): string {
  if (!vals?.length) return ''
  let current = options
  const names: string[] = []
  for (const v of vals) {
    const found = current.find((o: any) => o.value === v)
    if (found) {
      names.push(found.label)
      current = found.children || []
    }
  }
  return names.join(' / ')
}

function getBrandName(val: string): string {
  return brandOptions.find((b) => b.value === val)?.label || ''
}

const tableData = ref<any[]>([
  {
    id: 1,
    code: 'SP20240001',
    barcode: '6901234567890',
    name: '伊利纯牛奶 250ml*12盒 整箱装',
    businessCategory: ['food', 'dairy'],
    businessCategoryName: '食品饮料 / 乳制品',
    mallCategory: ['hot', 'hot-sale'],
    mallCategoryName: '热门推荐 / 热销商品',
    brand: 'yili',
    brandName: '伊利',
    sellingPoint: '优质奶源，营养丰富，全家共享',
    weight: 3.2,
    images: [sampleImages[0]],
    specType: 'single',
    singleSpec: { price: 52.9, originalPrice: 59.9, memberPrice: 49.9, stock: 320, warnStock: 50, specCode: 'SP20240001-01', specBarcode: '6901234567890' },
    creator: '张三',
    createShop: '天心阁古玩城-CoCo都可茶饮',
    source: '手工创建',
    createTime: '2024-01-15 10:30:25',
    status: '上架',
    freeShipping: true,
    deliveryMethods: ['express', 'pickup'],
    freightTemplate: 'tpl1',
    freightTemplateName: '全国包邮模板',
    support7DayReturn: true,
    supportExchange: true,
    afterSaleNote: '请收到货后及时检查，如有质量问题请凭小票联系客服',
    detailImages: [sampleImages[2], sampleImages[3]],
    detailDesc: '来自内蒙古优质牧场的伊利纯牛奶，采用高温灭菌工艺，保留牛奶的天然营养。适合全家人日常饮用。',
  },
  {
    id: 2,
    code: 'SP20240002',
    barcode: '6901234567891',
    name: '蒙牛特仑苏 有机纯牛奶 250ml*12盒',
    businessCategory: ['food', 'dairy'],
    businessCategoryName: '食品饮料 / 乳制品',
    mallCategory: ['hot', 'new'],
    mallCategoryName: '热门推荐 / 新品上市',
    brand: 'mengniu',
    brandName: '蒙牛',
    sellingPoint: '有机认证，高端品质，送礼佳品',
    weight: 3.2,
    images: [sampleImages[1]],
    specType: 'single',
    singleSpec: { price: 62.0, originalPrice: 72.0, memberPrice: 58.0, stock: 210, warnStock: 30, specCode: 'SP20240002-01', specBarcode: '6901234567891' },
    creator: '李四',
    createShop: '洋湖水街-福田店',
    source: '手工创建',
    createTime: '2024-01-18 14:22:10',
    status: '上架',
    freeShipping: false,
    deliveryMethods: ['express'],
    freightTemplate: 'tpl4',
    freightTemplateName: '满99包邮模板',
    support7DayReturn: true,
    supportExchange: false,
    afterSaleNote: '',
    detailImages: [],
    detailDesc: '',
  },
  {
    id: 3,
    code: 'SP20240003',
    barcode: '6901234567892',
    name: '金龙鱼 浓香花生油 5L桶装',
    businessCategory: ['food', 'grain'],
    businessCategoryName: '食品饮料 / 粮油调味',
    mallCategory: ['mall-food', 'instant'],
    mallCategoryName: '美食天地 / 方便速食',
    brand: 'jinlongyu',
    brandName: '金龙鱼',
    sellingPoint: '非转基因，物理压榨，浓香四溢',
    weight: 4.7,
    images: [sampleImages[2]],
    specType: 'single',
    singleSpec: { price: 99.0, originalPrice: 119.0, memberPrice: 95.0, stock: 85, warnStock: 20, specCode: 'SP20240003-01', specBarcode: '6901234567892' },
    creator: '王五',
    createShop: '天心阁古玩城-罗湖店',
    source: '手工创建',
    createTime: '2024-02-02 09:15:33',
    status: '上架',
    freeShipping: false,
    deliveryMethods: ['express', 'samecity'],
    freightTemplate: 'tpl2',
    freightTemplateName: '偏远地区加价模板',
    support7DayReturn: false,
    supportExchange: false,
    afterSaleNote: '食品类非质量问题不支持退换',
    detailImages: [],
    detailDesc: '',
  },
  {
    id: 4,
    code: 'SP20240004',
    barcode: '6901234567893',
    name: '五常大米 稻花香2号 5kg装',
    businessCategory: ['food', 'grain'],
    businessCategoryName: '食品饮料 / 粮油调味',
    mallCategory: ['hot', 'discount'],
    mallCategoryName: '热门推荐 / 特价专区',
    brand: 'wuchang',
    brandName: '五常',
    sellingPoint: '东北五常核心产区，一年一季，香糯可口',
    weight: 5.0,
    images: [sampleImages[3]],
    specType: 'single',
    singleSpec: { price: 69.9, originalPrice: 89.9, memberPrice: 65.9, stock: 0, warnStock: 10, specCode: 'SP20240004-01', specBarcode: '6901234567893' },
    creator: '赵六',
    createShop: '洋湖水街-肯德基',
    source: '手工创建',
    createTime: '2024-02-10 16:45:12',
    status: '下架',
    freeShipping: true,
    deliveryMethods: ['express', 'pickup'],
    freightTemplate: 'tpl1',
    freightTemplateName: '全国包邮模板',
    support7DayReturn: true,
    supportExchange: true,
    afterSaleNote: '',
    detailImages: [],
    detailDesc: '',
  },
  {
    id: 5,
    code: 'SP20240005',
    barcode: '6901234567894',
    name: '可口可乐 经典罐装 330ml*24罐',
    businessCategory: ['food', 'drink'],
    businessCategoryName: '食品饮料 / 饮料',
    mallCategory: ['hot', 'hot-sale'],
    mallCategoryName: '热门推荐 / 热销商品',
    brand: 'coca-cola',
    brandName: '可口可乐',
    sellingPoint: '百年经典配方，畅爽解渴',
    weight: 8.5,
    images: [sampleImages[4]],
    specType: 'single',
    singleSpec: { price: 45.0, originalPrice: 52.0, memberPrice: 42.0, stock: 500, warnStock: 80, specCode: 'SP20240005-01', specBarcode: '6901234567894' },
    creator: '张三',
    createShop: '天心阁古玩城-CoCo都可茶饮',
    source: '手工创建',
    createTime: '2024-02-20 11:08:55',
    status: '上架',
    freeShipping: false,
    deliveryMethods: ['express'],
    freightTemplate: 'tpl4',
    freightTemplateName: '满99包邮模板',
    support7DayReturn: true,
    supportExchange: false,
    afterSaleNote: '',
    detailImages: [],
    detailDesc: '',
  },
  {
    id: 6,
    code: 'SP20240006',
    barcode: '6901234567895',
    name: '乐事 原味薯片 75g 膨化零食',
    businessCategory: ['food', 'snack'],
    businessCategoryName: '食品饮料 / 休闲零食',
    mallCategory: ['mall-food', 'candy'],
    mallCategoryName: '美食天地 / 糖果巧克力',
    brand: 'lays',
    brandName: '乐事',
    sellingPoint: '新鲜土豆原切，薄脆美味',
    weight: 0.08,
    images: [],
    specType: 'single',
    singleSpec: { price: 6.9, originalPrice: 8.5, memberPrice: 6.5, stock: 1200, warnStock: 200, specCode: 'SP20240006-01', specBarcode: '6901234567895' },
    creator: '李四',
    createShop: '天心阁古玩城-便利店-科技园店',
    source: '手工创建',
    createTime: '2024-02-25 13:22:40',
    status: '上架',
    freeShipping: false,
    deliveryMethods: ['express', 'pickup', 'samecity'],
    freightTemplate: 'tpl4',
    freightTemplateName: '满99包邮模板',
    support7DayReturn: true,
    supportExchange: true,
    afterSaleNote: '',
    detailImages: [],
    detailDesc: '',
  },
  {
    id: 7,
    code: 'SP20240007',
    barcode: '6901234567896',
    name: '奥利奥 经典原味夹心饼干 116g',
    businessCategory: ['food', 'snack'],
    businessCategoryName: '食品饮料 / 休闲零食',
    mallCategory: ['mall-food', 'bakery'],
    mallCategoryName: '美食天地 / 烘焙糕点',
    brand: 'oreo',
    brandName: '奥利奥',
    sellingPoint: '扭一扭，舔一舔，泡一泡',
    weight: 0.12,
    images: [],
    specType: 'single',
    singleSpec: { price: 9.9, originalPrice: 12.0, memberPrice: 8.9, stock: 0, warnStock: 50, specCode: 'SP20240007-01', specBarcode: '6901234567896' },
    creator: '王五',
    createShop: '天心阁古玩城-便利店-后海店',
    source: '手工创建',
    createTime: '2024-03-01 08:55:18',
    status: '下架',
    freeShipping: false,
    deliveryMethods: ['express', 'pickup'],
    freightTemplate: 'tpl4',
    freightTemplateName: '满99包邮模板',
    support7DayReturn: true,
    supportExchange: true,
    afterSaleNote: '',
    detailImages: [],
    detailDesc: '',
  },
  {
    id: 8,
    code: 'SP20240008',
    barcode: '6901234567897',
    name: '蓝月亮 深层洁净洗衣液 2kg瓶装',
    businessCategory: ['daily', 'clean'],
    businessCategoryName: '日用百货 / 清洁用品',
    mallCategory: ['home', 'kitchen'],
    mallCategoryName: '家居生活 / 厨房用品',
    brand: 'bluemoon',
    brandName: '蓝月亮',
    sellingPoint: '深层洁净，低泡易漂，温和不伤手',
    weight: 2.1,
    images: [],
    specType: 'single',
    singleSpec: { price: 35.8, originalPrice: 42.0, memberPrice: 32.8, stock: 150, warnStock: 30, specCode: 'SP20240008-01', specBarcode: '6901234567897' },
    creator: '赵六',
    createShop: '天心阁古玩城-CoCo都可茶饮',
    source: '手工创建',
    createTime: '2024-03-08 15:30:00',
    status: '上架',
    freeShipping: true,
    deliveryMethods: ['express'],
    freightTemplate: 'tpl1',
    freightTemplateName: '全国包邮模板',
    support7DayReturn: true,
    supportExchange: false,
    afterSaleNote: '',
    detailImages: [],
    detailDesc: '',
  },
  {
    id: 9,
    code: 'SP20240009',
    barcode: '6901234567898',
    name: '维达 超韧抽纸 3层130抽*6包',
    businessCategory: ['daily', 'paper'],
    businessCategoryName: '日用百货 / 纸品',
    mallCategory: ['home', 'storage'],
    mallCategoryName: '家居生活 / 收纳整理',
    brand: 'vinda',
    brandName: '维达',
    sellingPoint: '超韧不易破，湿水更柔韧',
    weight: 1.0,
    images: [],
    specType: 'single',
    singleSpec: { price: 19.9, originalPrice: 25.0, memberPrice: 17.9, stock: 400, warnStock: 80, specCode: 'SP20240009-01', specBarcode: '6901234567898' },
    creator: '张三',
    createShop: '洋湖水街-福田店',
    source: '手工创建',
    createTime: '2024-03-12 10:18:45',
    status: '上架',
    freeShipping: false,
    deliveryMethods: ['express', 'pickup'],
    freightTemplate: 'tpl4',
    freightTemplateName: '满99包邮模板',
    support7DayReturn: true,
    supportExchange: true,
    afterSaleNote: '',
    detailImages: [],
    detailDesc: '',
  },
  {
    id: 10,
    code: 'SP20240010',
    barcode: '6901234567899',
    name: '农夫山泉 天然饮用水 550ml*24瓶',
    businessCategory: ['food', 'drink'],
    businessCategoryName: '食品饮料 / 饮料',
    mallCategory: ['hot', 'hot-sale'],
    mallCategoryName: '热门推荐 / 热销商品',
    brand: 'nongfu',
    brandName: '农夫山泉',
    sellingPoint: '天然弱碱性水，来自千岛湖水源地',
    weight: 13.5,
    images: [],
    specType: 'single',
    singleSpec: { price: 28.9, originalPrice: 35.0, memberPrice: 26.9, stock: 600, warnStock: 100, specCode: 'SP20240010-01', specBarcode: '6901234567899' },
    creator: '李四',
    createShop: '洋湖水街-肯德基',
    source: '手工创建',
    createTime: '2024-03-18 09:42:20',
    status: '上架',
    freeShipping: false,
    deliveryMethods: ['express', 'samecity'],
    freightTemplate: 'tpl2',
    freightTemplateName: '偏远地区加价模板',
    support7DayReturn: true,
    supportExchange: false,
    afterSaleNote: '',
    detailImages: [],
    detailDesc: '',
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
  if (filterForm.brandCode) {
    list = list.filter((r) => r.brand?.includes(filterForm.brandCode))
  }
  if (filterForm.creator) {
    list = list.filter((r) => r.creator.includes(filterForm.creator))
  }
  if (filterForm.createShop) {
    list = list.filter((r) => r.createShop === filterForm.createShop)
  }
  if (filterForm.source) {
    list = list.filter((r) => r.source === filterForm.source)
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

onMounted(() => {
  generateSkuList()
})

watch(
  () => [goodsForm.specDefinitions, goodsForm.specType],
  () => {
    if (goodsForm.specType === 'multi') {
      generateSkuList()
    }
  },
  { deep: true }
)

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
  filterForm.brandCode = ''
  filterForm.creator = ''
  filterForm.createShop = ''
  filterForm.source = ''
  filterForm.createTime = []
  currentPage.value = 1
  ElMessage.success('已重置筛选条件')
}

function handleSelectionChange(rows: any[]) {
  selectedRows.value = rows
}

function handleAdd() {
  isEdit.value = false
  editingId.value = null
  Object.assign(goodsForm, createEmptyGoodsForm())
  goodsForm.images = [sampleImages[0]]
  goodsForm.detailImages = [sampleImages[2], sampleImages[3], sampleImages[4]]
  currentStep.value = 1
  viewMode.value = 'form'
}

function handleImport() {
  ElMessage.info('导入商品功能开发中...')
}

function handleExport() {
  ElMessage.success('已提交批量导出任务，请到「查看导出历史」中下载')
}

function handleExportHistory() {
  ElMessage.info('查看导出历史功能开发中...')
}

function handleBatchDelete() {
  ElMessageBox.confirm(
    `确定要删除选中的 ${selectedRows.value.length} 个商品吗？此操作不可恢复。`,
    '删除确认',
    { type: 'warning', confirmButtonText: '删除', cancelButtonText: '取消' }
  )
    .then(() => {
      const ids = selectedRows.value.map((r) => r.id)
      tableData.value = tableData.value.filter((r) => !ids.includes(r.id))
      selectedRows.value = []
      ElMessage.success('批量删除成功')
    })
    .catch(() => {})
}

function handleView(row: any) {
  currentDetailRow.value = row
  detailDialogVisible.value = true
}

function handleEdit(row: any) {
  isEdit.value = true
  editingId.value = row.id
  Object.assign(goodsForm, createEmptyGoodsForm())
  Object.assign(goodsForm, JSON.parse(JSON.stringify(row)))
  if (goodsForm.specType === 'multi') {
    generateSkuList()
  }
  currentStep.value = 1
  viewMode.value = 'form'
}

function handleToggleStatus(row: any) {
  const newStatus = row.status === '上架' ? '下架' : '上架'
  ElMessageBox.confirm(`确定要将商品【${row.name}】${newStatus === '上架' ? '上架' : '下架'}吗？`, '操作确认', {
    type: 'warning',
  })
    .then(() => {
      row.status = newStatus
      ElMessage.success(`商品【${row.name}】已${newStatus}`)
    })
    .catch(() => {})
}

function handlePoster(row: any) {
  ElMessage.info(`生成商品海报：${row.name}，支持复制小程序路径、小程序链接`)
}

function handlePublishToShop(row: any) {
  ElMessage.info(`发布到店铺：${row.name}，请选择需要上架的店铺`)
}

function goBack() {
  ElMessageBox.confirm('确定要离开当前页面吗？未保存的数据将丢失。', '提示', {
    type: 'info',
    confirmButtonText: '确定离开',
    cancelButtonText: '继续编辑',
  })
    .then(() => {
      viewMode.value = 'list'
    })
    .catch(() => {})
}

function handleDragStart(idx: number, e: DragEvent) {
  ;(e as any).dataTransfer.setData('text/plain', String(idx))
}

function handleDragOver(_idx: number, e: DragEvent) {
  e.preventDefault()
}

function handleDrop(targetIdx: number, e: DragEvent) {
  e.preventDefault()
  const srcIdx = Number((e as any).dataTransfer.getData('text/plain'))
  if (srcIdx === targetIdx) return
  const tmp = goodsForm.images[srcIdx]
  goodsForm.images.splice(srcIdx, 1)
  goodsForm.images.splice(targetIdx, 0, tmp)
}

function handlePreviewImage(src: string) {
  ElMessageBox.alert(`<img src="${src}" style="max-width: 100%; max-height: 80vh;" />`, '图片预览', {
    dangerouslyUseHTMLString: true,
    showCancelButton: false,
    confirmButtonText: '关闭',
  })
}

function handleRemoveImage(idx: number) {
  goodsForm.images.splice(idx, 1)
}

function handleAddImage() {
  const available = sampleImages.filter((i) => !goodsForm.images.includes(i))
  if (available.length) {
    goodsForm.images.push(available[0])
  } else {
    goodsForm.images.push(sampleImages[goodsForm.images.length % sampleImages.length])
  }
}

function handleRemoveDetailImage(idx: number) {
  goodsForm.detailImages.splice(idx, 1)
}

function handleAddDetailImage() {
  const available = sampleImages.filter((i) => !goodsForm.detailImages.includes(i))
  if (available.length) {
    goodsForm.detailImages.push(available[0])
  } else {
    goodsForm.detailImages.push(sampleImages[goodsForm.detailImages.length % sampleImages.length])
  }
}

function addSpecDefinition() {
  goodsForm.specDefinitions.push({
    name: '规格' + (goodsForm.specDefinitions.length + 1),
    values: ['默认值'],
    newValue: '',
  })
}

function removeSpecDefinition(idx: number) {
  goodsForm.specDefinitions.splice(idx, 1)
}

function addSpecValue(sIdx: number) {
  const spec = goodsForm.specDefinitions[sIdx]
  const v = spec.newValue.trim()
  if (v && !spec.values.includes(v)) {
    spec.values.push(v)
  }
  spec.newValue = ''
}

function removeSpecValue(sIdx: number, vIdx: number) {
  goodsForm.specDefinitions[sIdx].values.splice(vIdx, 1)
}

function generateSkuList() {
  const specs = goodsForm.specDefinitions.filter((s) => s.name && s.values.length)
  if (!specs.length) {
    goodsForm.skuList = []
    return
  }
  const combinations: Record<string, string>[] = [{}]
  for (const spec of specs) {
    const next: Record<string, string>[] = []
    for (const comb of combinations) {
      for (const val of spec.values) {
        next.push({ ...comb, [spec.name]: val })
      }
    }
    combinations.splice(0, combinations.length, ...next)
  }
  const oldMap = new Map<string, SkuItem>()
  for (const sku of goodsForm.skuList) {
    oldMap.set(JSON.stringify(sku.specValues), sku)
  }
  goodsForm.skuList = combinations.map((comb) => {
    const key = JSON.stringify(comb)
    const old = oldMap.get(key)
    return (
      old || {
        specValues: comb,
        price: null,
        originalPrice: null,
        memberPrice: null,
        stock: 0,
        warnStock: 0,
        specCode: '',
        specBarcode: '',
        image: '',
      }
    )
  })
}

function confirmBatchFill() {
  for (const sku of goodsForm.skuList) {
    if (batchFillForm.price != null) sku.price = batchFillForm.price
    if (batchFillForm.memberPrice != null) sku.memberPrice = batchFillForm.memberPrice
    if (batchFillForm.stock != null) sku.stock = batchFillForm.stock
  }
  batchFillForm.price = null
  batchFillForm.memberPrice = null
  batchFillForm.stock = null
  ElMessage.success('批量填充完成')
}

function handleBatchSet() {
  ElMessage.info('批量设置功能开发中...')
}

function handleSetSkuImage(row: SkuItem) {
  row.image = sampleImages[Math.floor(Math.random() * sampleImages.length)]
}

function nextStep() {
  if (currentStep.value === 1) {
    baseFormRef.value?.validate((valid) => {
      if (!valid) {
        ElMessage.warning('请完善基本信息中的必填项')
        return
      }
      if (goodsForm.specType === 'single' && (goodsForm.singleSpec.price == null || goodsForm.singleSpec.price <= 0)) {
        ElMessage.warning('请填写有效的建议销售价')
        return
      }
      if (goodsForm.specType === 'multi' && goodsForm.skuList.some((s) => s.price == null || s.price <= 0)) {
        ElMessage.warning('请完善所有SKU的建议销售价')
        return
      }
      currentStep.value = 2
    })
  }
}

function prevStep() {
  if (currentStep.value > 1) currentStep.value--
}

function buildSavePayload() {
  return {
    ...JSON.parse(JSON.stringify(goodsForm)),
    businessCategoryName: getCategoryName(businessCategoryOptions, goodsForm.businessCategory),
    mallCategoryName: getCategoryName(mallCategoryOptions, goodsForm.mallCategory),
    brandName: getBrandName(goodsForm.brand),
    freightTemplateName: freightTemplateOptions.find((t) => t.value === goodsForm.freightTemplate)?.label || '',
  }
}

function handleSave() {
  const payload = buildSavePayload()
  if (isEdit.value && editingId.value) {
    const idx = tableData.value.findIndex((r) => r.id === editingId.value)
    if (idx > -1) {
      tableData.value[idx] = { ...tableData.value[idx], ...payload }
      ElMessage.success('商品保存成功')
      viewMode.value = 'list'
    }
  } else {
    const newId = Math.max(...tableData.value.map((r) => r.id)) + 1
    tableData.value.unshift({
      id: newId,
      ...payload,
      creator: '当前用户',
      createShop: '天心阁古玩城-CoCo都可茶饮',
      source: '手工创建',
      createTime: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
      status: '下架',
    })
    ElMessage.success('商品创建成功')
    viewMode.value = 'list'
  }
}

function handleSaveAndPublish() {
  ElMessageBox.confirm('保存并发布到店铺后，商品将在所选渠道上架，是否继续？', '发布确认', {
    type: 'warning',
    confirmButtonText: '确认发布',
  })
    .then(() => {
      const payload = buildSavePayload()
      if (isEdit.value && editingId.value) {
        const idx = tableData.value.findIndex((r) => r.id === editingId.value)
        if (idx > -1) {
          tableData.value[idx] = { ...tableData.value[idx], ...payload, status: '上架' }
        }
      } else {
        const newId = Math.max(...tableData.value.map((r) => r.id)) + 1
        tableData.value.unshift({
          id: newId,
          ...payload,
          creator: '当前用户',
          createShop: '天心阁古玩城-CoCo都可茶饮',
          source: '手工创建',
          createTime: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
          status: '上架',
        })
      }
      ElMessage.success('商品发布成功')
      viewMode.value = 'list'
    })
    .catch(() => {})
}

function handlePreviewMobile() {
  ElMessage.info('手机端预览功能开发中...')
}

function getMinSkuPrice() {
  const prices = goodsForm.skuList.map((s) => s.price).filter((p) => p != null && p > 0) as number[]
  if (!prices.length) return null
  return Math.min(...prices).toFixed(2)
}
</script>

<style scoped lang="scss">
.goods-library {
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

.goods-image-wrap {
  display: inline-block;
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

.pagination-wrap {
  margin-top: 16px;
  display: flex;
  justify-content: flex-end;
}

.goods-form-page {
  padding-bottom: 80px;
  position: relative;
}

.form-header {
  background: #fff;
  padding: 12px 20px;
  border-radius: 6px;
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
}

.back-btn {
  font-size: 14px;
  padding: 0;
  color: #606266;
}

.form-title {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #303133;
}

.form-steps {
  background: #fff;
  padding: 20px 32px;
  border-radius: 6px;
  margin-bottom: 16px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
}

.form-content {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.section-card {
  border-radius: 6px;

  :deep(.el-card__header) {
    padding: 14px 20px;
    border-bottom: 1px solid #ebeef5;
    background: #fafafa;
  }

  :deep(.el-card__body) {
    padding: 24px 20px;
  }
}

.card-header {
  display: flex;
  align-items: center;
}

.card-title {
  font-size: 16px;
  font-weight: 600;
  color: #303133;
  position: relative;
  padding-left: 10px;

  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 50%;
    transform: translateY(-50%);
    width: 3px;
    height: 16px;
    background: #409eff;
    border-radius: 2px;
  }
}

.section-form {
  max-width: 1200px;
}

.goods-images-upload,
.detail-images-upload {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.image-item,
.detail-image-item {
  position: relative;
  width: 100px;
  height: 100px;
  border: 1px solid #dcdfe6;
  border-radius: 6px;
  overflow: hidden;
  cursor: move;
  transition: border-color 0.2s;

  &:hover {
    border-color: #409eff;

    .image-actions {
      opacity: 1;
    }
  }

  &.is-main {
    border-color: #409eff;
    border-width: 2px;
  }
}

.image-thumb,
.detail-image-thumb {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.main-tag {
  position: absolute;
  top: 0;
  left: 0;
  background: #409eff;
  color: #fff;
  font-size: 12px;
  padding: 2px 6px;
  border-radius: 0 0 4px 0;
  z-index: 1;
}

.image-actions {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  opacity: 0;
  transition: opacity 0.2s;
}

.action-icon {
  color: #fff;
  font-size: 18px;
  cursor: pointer;

  &:hover {
    color: #409eff;
  }

  &.delete:hover {
    color: #f56c6c;
  }
}

.image-uploader {
  width: 100px;
  height: 100px;
  border: 1px dashed #dcdfe6;
  border-radius: 6px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  background: #fafafa;
  transition: all 0.2s;

  &:hover {
    border-color: #409eff;
    background: #ecf5ff;

    .uploader-icon,
    .uploader-text {
      color: #409eff;
    }
  }

  &.detail-uploader {
    width: 120px;
    height: 120px;
  }
}

.uploader-icon {
  font-size: 28px;
  color: #8c939d;
}

.uploader-text {
  font-size: 12px;
  color: #8c939d;
  margin-top: 4px;
}

.uploader-tip {
  font-size: 10px;
  color: #c0c4cc;
  margin-top: 2px;
}

.single-spec-wrap {
  background: #fafbfc;
  padding: 16px;
  border-radius: 6px;
}

.multi-spec-wrap {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.spec-def-area {
  background: #fafbfc;
  padding: 16px;
  border-radius: 6px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.spec-def-item {
  background: #fff;
  border: 1px solid #ebeef5;
  border-radius: 6px;
  padding: 12px 16px;
}

.spec-def-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.remove-spec {
  font-size: 12px;
}

.spec-def-values {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.spec-value-tag {
  margin: 0;
}

.new-value-input {
  width: 180px;
}

.add-spec-btn {
  align-self: flex-start;
  padding-left: 0;
}

.sku-table-wrap {
  border: 1px solid #ebeef5;
  border-radius: 6px;
  overflow: hidden;
}

.sku-table-header {
  background: #fafafa;
  padding: 12px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #ebeef5;
}

.sku-count {
  font-size: 13px;
  color: #606266;
  font-weight: 500;
}

.sku-batch-actions {
  display: flex;
  gap: 8px;
}

.batch-fill-popover {
  padding: 4px 0;
}

.sku-table {
  margin: 0;

  :deep(.el-input-number) {
    width: 100%;
  }
}

.sku-image {
  width: 54px;
  height: 54px;
  margin: 0 auto;
  border: 1px dashed #dcdfe6;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  overflow: hidden;
  background: #fafafa;
  transition: border-color 0.2s;

  &:hover {
    border-color: #409eff;
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.sku-add-icon {
  font-size: 22px;
  color: #c0c4cc;
}

.detail-desc-wrap {
  width: 100%;
  max-width: 900px;
}

.editor-toolbar {
  background: #fafafa;
  border: 1px solid #ebeef5;
  border-bottom: none;
  padding: 8px 12px;
  border-radius: 6px 6px 0 0;
}

.editor-tip {
  margin-top: 8px;
  font-size: 12px;
  color: #909399;
  display: flex;
  align-items: center;
  gap: 4px;
}

.setting-group {
  padding: 4px 0;
}

.setting-group-title {
  font-size: 14px;
  font-weight: 600;
  color: #606266;
  margin-bottom: 16px;
  padding-left: 8px;
  border-left: 3px solid #e4e7ed;
}

.form-footer {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  background: #fff;
  border-top: 1px solid #ebeef5;
  padding: 12px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  z-index: 100;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.06);
}

.footer-left,
.footer-right {
  display: flex;
  gap: 10px;
  align-items: center;
}

.preview-card {
  .shop-preview-wrap {
    display: flex;
    justify-content: center;
    padding: 20px 0;
  }
}

.phone-frame {
  width: 300px;
  height: 600px;
  border: 10px solid #1f2937;
  border-radius: 36px;
  background: #fff;
  overflow: hidden;
  position: relative;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
}

.phone-notch {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 120px;
  height: 20px;
  background: #1f2937;
  border-radius: 0 0 14px 14px;
  z-index: 10;
}

.phone-content {
  height: 100%;
  overflow-y: auto;
  padding-top: 24px;
  background: #f5f5f5;
}

.preview-slider {
  width: 100%;
  background: #fff;
}

.preview-slide {
  width: 100%;
  height: 300px;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  &.empty-slide {
    display: flex;
    align-items: center;
    justify-content: center;
    color: #c0c4cc;
    font-size: 14px;
    background: #fafafa;
  }
}

.preview-info {
  background: #fff;
  padding: 12px 14px;
  margin-top: 8px;
}

.preview-price {
  display: flex;
  align-items: baseline;
  gap: 4px;
  margin-bottom: 8px;

  .price-symbol {
    color: #f56c6c;
    font-size: 14px;
    font-weight: 600;
  }

  .price-num {
    color: #f56c6c;
    font-size: 22px;
    font-weight: 700;
  }

  .origin-price {
    color: #909399;
    font-size: 12px;
    text-decoration: line-through;
    margin-left: 6px;
  }
}

.preview-name {
  font-size: 15px;
  font-weight: 600;
  color: #303133;
  line-height: 1.4;
  margin-bottom: 6px;
}

.preview-selling-point {
  font-size: 12px;
  color: #f56c6c;
  background: #fef0f0;
  padding: 4px 8px;
  border-radius: 4px;
  display: inline-block;
}

.preview-detail-imgs {
  background: #fff;
  margin-top: 8px;
  padding: 8px;

  img {
    width: 100%;
    display: block;
    margin-bottom: 4px;
    border-radius: 4px;
  }
}

.detail-thumbs {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.detail-thumb {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 4px;
  border: 1px solid #ebeef5;
}

.text-muted {
  color: #909399;
  font-size: 13px;
}

.spec-comb-tag {
  display: inline-block;
  background: #ecf5ff;
  color: #409eff;
  font-size: 12px;
  padding: 2px 6px;
  border-radius: 3px;
  margin-right: 4px;
}

.price-value {
  color: #f56c6c;
  font-weight: 600;
}
</style>
