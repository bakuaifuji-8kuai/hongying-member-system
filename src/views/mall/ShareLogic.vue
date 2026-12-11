<template>
  <div class="page-container">
    <div class="page-header-card">
      <div class="page-title">商城分享逻辑配置</div>
      <div class="page-desc">配置商城各场景下的分享内容，用户通过分享链接进入时将展示对应内容</div>
      <div class="logic-rules">
        <div class="logic-rule-item"><strong>1、门店首页：</strong>带门店参数。顾客分享A门店首页时，被分享人无论身处何处，通过分享链接进入小程序，展示的小程序首页为A门店首页。</div>
        <div class="logic-rule-item"><strong>2、子页面（非共享）：</strong>带门店参数。顾客分享A门店子页面（非共享），被分享人通过分享链接进入小程序，展示为A门店的子页面。</div>
        <div class="logic-rule-item"><strong>3、子页面（共享）：</strong>带门店参数时，展示A门店子页面；不带门店参数时，优先距离最近的门店，将根据被分享人当前LBS定位信息展示距离最近的门店子页面。</div>
        <div class="logic-rule-item"><strong>4、商品：</strong>带门店参数。顾客分享A门店商品时，被分享人通过分享链接查看商品，展示的商品始终为A门店商品。</div>
        <div class="logic-rule-item"><strong>5、商品促销活动：</strong>带门店参数。顾客分享A门店商品促销活动时，被分享人通过分享链接查看的商品促销活动始终为A门店商品促销活动。</div>
      </div>
    </div>

    <div class="tabs-card">
      <el-tabs v-model="activeTab" class="share-tabs">
        <el-tab-pane label="活动分享" name="activity">
          <div class="section-header">
            <div class="section-title-text">活动分享配置</div>
            <el-tag type="primary" effect="light">共 {{ activityList.length }} 条活动</el-tag>
          </div>
          <div class="filter-bar-inline">
            <el-form :inline="true" :model="activityFilter">
              <el-form-item label="活动名称">
                <el-input v-model="activityFilter.name" placeholder="请输入活动名称" clearable style="width: 200px" />
              </el-form-item>
              <el-form-item label="活动类型">
                <el-select v-model="activityFilter.type" placeholder="全部" clearable style="width: 160px">
                  <el-option label="满减活动" value="满减活动" />
                  <el-option label="限时秒杀" value="限时秒杀" />
                  <el-option label="拼团活动" value="拼团活动" />
                  <el-option label="抽奖活动" value="抽奖活动" />
                  <el-option label="优惠券发放" value="优惠券发放" />
                </el-select>
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="ElMessage.success('筛选成功')">筛选</el-button>
                <el-button @click="activityFilter.name=''; activityFilter.type=''">重置</el-button>
              </el-form-item>
            </el-form>
            <el-button type="primary" @click="handleAddActivity"><el-icon><Plus /></el-icon>新增活动分享</el-button>
          </div>
          <el-table :data="activityList" border stripe style="width: 100%">
            <el-table-column type="index" label="序号" width="60" align="center" />
            <el-table-column label="分享图片" width="110" align="center">
              <template #default="{ row }">
                <el-image :src="row.image" fit="cover" style="width: 60px; height: 60px; border-radius: 4px" />
              </template>
            </el-table-column>
            <el-table-column prop="name" label="活动名称" min-width="160" />
            <el-table-column prop="type" label="活动类型" width="120">
              <template #default="{ row }">
                <el-tag size="small" :type="getTypeTag(row.type)">{{ row.type }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column label="分享标题" min-width="200">
              <template #default="{ row }">
                <el-tooltip :content="row.title" placement="top" :show-after="300">
                  <span class="text-ellipsis-block">{{ row.title }}</span>
                </el-tooltip>
              </template>
            </el-table-column>
            <el-table-column label="分享描述" min-width="220">
              <template #default="{ row }">
                <el-tooltip :content="row.desc" placement="top" :show-after="300">
                  <span class="text-ellipsis-block">{{ row.desc }}</span>
                </el-tooltip>
              </template>
            </el-table-column>
            <el-table-column prop="link" label="分享链接" min-width="200">
              <template #default="{ row }">
                <el-link :href="row.link" type="primary" target="_blank">{{ row.link }}</el-link>
              </template>
            </el-table-column>
            <el-table-column prop="status" label="状态" width="90" align="center">
              <template #default="{ row }">
                <el-tag :type="row.status === '启用' ? 'success' : 'info'" size="small">{{ row.status }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="updateTime" label="更新时间" width="170" />
            <el-table-column label="操作" width="230" align="center" fixed="right">
              <template #default="{ row }">
                <el-button type="primary" link size="small" @click="handlePreview(row as any)">预览</el-button>
                <el-button type="warning" link size="small" @click="handleEditActivity(row as any)">编辑</el-button>
                <el-button :type="row.status === '启用' ? 'danger' : 'success'" link size="small" @click="handleToggleStatus(row as any)">
                  {{ row.status === '启用' ? '停用' : '启用' }}
                </el-button>
                <el-button type="danger" link size="small" @click="handleDelete(row as any)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>

        <el-tab-pane label="会员分享" name="member">
          <div class="form-card">
            <div class="section-header">
              <div class="section-title-text">会员邀请分享配置</div>
              <el-tag type="success" effect="light">配置会员分享给好友的内容</el-tag>
            </div>
            <el-form :model="memberForm" label-width="110px" label-position="right" class="share-form">
              <div class="form-row">
                <div class="form-left">
                  <el-form-item label="分享标题" required>
                    <el-input v-model="memberForm.title" placeholder="请输入分享标题，不超过30字" maxlength="30" show-word-limit />
                  </el-form-item>
                  <el-form-item label="分享描述" required>
                    <el-input v-model="memberForm.desc" type="textarea" :rows="3" placeholder="请输入分享描述，不超过80字" maxlength="80" show-word-limit />
                  </el-form-item>
                  <el-form-item label="分享链接" required>
                    <el-input v-model="memberForm.link" placeholder="请输入分享跳转链接" />
                  </el-form-item>
                  <el-form-item label="分享图片" required>
                    <div class="upload-wrap">
                      <el-upload :auto-upload="false" :show-file-list="false" :on-change="(f) => handleImageUpload(f, memberForm)" accept="image/*">
                        <div v-if="memberForm.image" class="image-preview">
                          <el-image :src="memberForm.image" fit="cover" style="width: 100%; height: 100%" />
                          <div class="image-mask">
                            <el-icon><Refresh /></el-icon>
                            <span>重新上传</span>
                          </div>
                        </div>
                        <div v-else class="image-uploader">
                          <el-icon :size="36" color="#c0c4cc"><Picture /></el-icon>
                          <div>上传分享图片</div>
                          <div class="hint">建议尺寸 500x400px，不超过 2MB</div>
                        </div>
                      </el-upload>
                    </div>
                  </el-form-item>
                  <el-form-item label="分享奖励">
                    <el-switch v-model="memberForm.hasReward" active-text="开启" inactive-text="关闭" />
                    <span class="form-tip">开启后，邀请成功可获得奖励</span>
                  </el-form-item>
                  <el-form-item v-if="memberForm.hasReward" label="奖励内容">
                    <el-input v-model="memberForm.reward" placeholder="例如：获得50积分+10元优惠券" />
                  </el-form-item>
                </div>
                <div class="form-right">
                  <div class="share-preview-label">分享卡片预览</div>
                  <div class="share-card-preview">
                    <div class="sc-image">
                      <el-image v-if="memberForm.image" :src="memberForm.image" fit="cover" style="width: 100%; height: 100%" />
                      <div v-else class="sc-image-placeholder"><el-icon><Picture /></el-icon></div>
                    </div>
                    <div class="sc-body">
                      <div class="sc-title">{{ memberForm.title || '分享标题' }}</div>
                      <div class="sc-desc">{{ memberForm.desc || '分享描述文案，吸引用户点击' }}</div>
                    </div>
                    <div class="sc-footer">
                      <div class="sc-brand">泓盈小程序</div>
                      <el-button size="small" type="primary" plain>立即查看</el-button>
                    </div>
                  </div>
                </div>
              </div>
              <div class="form-footer-inline">
                <el-button @click="handleResetMember">重置</el-button>
                <el-button type="primary" @click="handleSave('会员分享')">保存配置</el-button>
              </div>
            </el-form>
          </div>
        </el-tab-pane>

        <el-tab-pane label="海报分享" name="poster">
          <div class="section-header">
            <div class="section-title-text">海报分享模板</div>
            <el-button type="primary" @click="handleAddPoster"><el-icon><Plus /></el-icon>新增海报模板</el-button>
          </div>
          <div class="poster-grid">
            <div v-for="(item, idx) in posterList" :key="idx" class="poster-card">
              <div class="poster-image">
                <el-image :src="item.image" fit="cover" style="width: 100%; height: 100%" />
                <div class="poster-tags">
                  <el-tag v-if="item.default" type="danger" size="small" effect="dark">默认</el-tag>
                  <el-tag :type="item.status === '启用' ? 'success' : 'info'" size="small">{{ item.status }}</el-tag>
                </div>
              </div>
              <div class="poster-body">
                <div class="poster-name">{{ item.name }}</div>
                <div class="poster-scene">适用场景：{{ item.scene }}</div>
                <div class="poster-size">尺寸：{{ item.size }}</div>
              </div>
              <div class="poster-actions">
                <el-button size="small" @click="handlePreviewPoster(item)">预览</el-button>
                <el-button size="small" type="primary" @click="handleEditPoster(item)">编辑</el-button>
                <el-button size="small" type="danger" link @click="handleDeletePoster(item)">删除</el-button>
              </div>
            </div>
          </div>
        </el-tab-pane>

        <el-tab-pane label="商城首页分享" name="home">
          <div class="form-card">
            <div class="section-header">
              <div class="section-title-text">商城首页分享配置</div>
              <el-tag type="warning" effect="light">用户分享商城首页时展示的内容</el-tag>
            </div>
            <el-form :model="homeForm" label-width="110px" label-position="right" class="share-form">
              <div class="form-row">
                <div class="form-left">
                  <el-form-item label="分享标题" required>
                    <el-input v-model="homeForm.title" placeholder="请输入分享标题" maxlength="30" show-word-limit />
                  </el-form-item>
                  <el-form-item label="分享描述" required>
                    <el-input v-model="homeForm.desc" type="textarea" :rows="3" placeholder="请输入分享描述" maxlength="80" show-word-limit />
                  </el-form-item>
                  <el-form-item label="分享链接" required>
                    <el-input v-model="homeForm.link" placeholder="请输入商城首页链接" />
                  </el-form-item>
                  <el-form-item label="分享图片" required>
                    <div class="upload-wrap">
                      <el-upload :auto-upload="false" :show-file-list="false" :on-change="(f) => handleImageUpload(f, homeForm)" accept="image/*">
                        <div v-if="homeForm.image" class="image-preview">
                          <el-image :src="homeForm.image" fit="cover" style="width: 100%; height: 100%" />
                          <div class="image-mask">
                            <el-icon><Refresh /></el-icon>
                            <span>重新上传</span>
                          </div>
                        </div>
                        <div v-else class="image-uploader">
                          <el-icon :size="36" color="#c0c4cc"><Picture /></el-icon>
                          <div>上传分享图片</div>
                          <div class="hint">建议尺寸 500x400px</div>
                        </div>
                      </el-upload>
                    </div>
                  </el-form-item>
                </div>
                <div class="form-right">
                  <div class="share-preview-label">分享卡片预览</div>
                  <div class="share-card-preview">
                    <div class="sc-image">
                      <el-image v-if="homeForm.image" :src="homeForm.image" fit="cover" style="width: 100%; height: 100%" />
                      <div v-else class="sc-image-placeholder"><el-icon><Picture /></el-icon></div>
                    </div>
                    <div class="sc-body">
                      <div class="sc-title">{{ homeForm.title || '商城首页标题' }}</div>
                      <div class="sc-desc">{{ homeForm.desc || '商城首页分享描述' }}</div>
                    </div>
                    <div class="sc-footer">
                      <div class="sc-brand">泓盈小程序</div>
                      <el-button size="small" type="primary" plain>立即查看</el-button>
                    </div>
                  </div>
                </div>
              </div>
              <div class="form-footer-inline">
                <el-button @click="handleResetHome">重置</el-button>
                <el-button type="primary" @click="handleSave('商城首页分享')">保存配置</el-button>
              </div>
            </el-form>
          </div>
        </el-tab-pane>

        <el-tab-pane label="商品分享" name="goods">
          <div class="form-card">
            <div class="section-header">
              <div class="section-title-text">商品分享默认配置</div>
              <el-tag effect="light">如商品未单独设置分享内容，则使用默认配置</el-tag>
            </div>
            <el-form :model="goodsForm" label-width="110px" label-position="right" class="share-form">
              <div class="form-row">
                <div class="form-left">
                  <el-form-item label="分享标题模板">
                    <el-input v-model="goodsForm.title" placeholder="可用变量：{商品名称} {价格} {原价} {店铺}" />
                  </el-form-item>
                  <el-form-item label="分享描述模板">
                    <el-input v-model="goodsForm.desc" type="textarea" :rows="3" placeholder="可用变量：{商品名称} {价格} {优惠信息}" />
                  </el-form-item>
                  <el-form-item label="默认分享图">
                    <div class="upload-wrap">
                      <el-upload :auto-upload="false" :show-file-list="false" :on-change="(f) => handleImageUpload(f, goodsForm)" accept="image/*">
                        <div v-if="goodsForm.image" class="image-preview">
                          <el-image :src="goodsForm.image" fit="cover" style="width: 100%; height: 100%" />
                          <div class="image-mask">
                            <el-icon><Refresh /></el-icon>
                            <span>重新上传</span>
                          </div>
                        </div>
                        <div v-else class="image-uploader">
                          <el-icon :size="36" color="#c0c4cc"><Picture /></el-icon>
                          <div>上传默认分享图</div>
                          <div class="hint">未设置商品图片时使用</div>
                        </div>
                      </el-upload>
                    </div>
                  </el-form-item>
                  <el-form-item label="商品分享后缀">
                    <el-switch v-model="goodsForm.appendParams" active-text="开启" inactive-text="关闭" />
                    <span class="form-tip">分享链接后自动追加分享人信息参数</span>
                  </el-form-item>
                </div>
                <div class="form-right">
                  <div class="share-preview-label">分享卡片预览</div>
                  <div class="share-card-preview">
                    <div class="sc-image">
                      <el-image v-if="goodsForm.image" :src="goodsForm.image" fit="cover" style="width: 100%; height: 100%" />
                      <div v-else class="sc-image-placeholder"><el-icon><Goods /></el-icon></div>
                    </div>
                    <div class="sc-body">
                      <div class="sc-title">{{ goodsForm.title || '{商品名称} 限时特惠' }}</div>
                      <div class="sc-price">{{ goodsForm.price || '¥99.00' }} <span class="sc-origin">{{ goodsForm.originalPrice || '¥199.00' }}</span></div>
                      <div class="sc-desc">{{ goodsForm.desc || '超值优惠，点击查看详情' }}</div>
                    </div>
                    <div class="sc-footer">
                      <div class="sc-brand">泓盈小程序</div>
                      <el-button size="small" type="danger" plain>立即购买</el-button>
                    </div>
                  </div>
                </div>
              </div>
              <div class="form-footer-inline">
                <el-button @click="handleResetGoods">重置</el-button>
                <el-button type="primary" @click="handleSave('商品分享')">保存配置</el-button>
              </div>
            </el-form>
          </div>
        </el-tab-pane>
      </el-tabs>
    </div>

    <el-dialog v-model="activityDialogVisible" :title="activityIsEdit ? '编辑活动分享' : '新增活动分享'" width="640px">
      <el-form :model="activityFormState" label-width="100px" label-position="right">
        <el-form-item label="活动名称" required>
          <el-input v-model="activityFormState.name" placeholder="请输入活动名称" maxlength="50" show-word-limit />
        </el-form-item>
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="活动类型" required>
              <el-select v-model="activityFormState.type" placeholder="请选择活动类型" style="width: 100%">
                <el-option label="满减活动" value="满减活动" />
                <el-option label="限时秒杀" value="限时秒杀" />
                <el-option label="拼团活动" value="拼团活动" />
                <el-option label="抽奖活动" value="抽奖活动" />
                <el-option label="优惠券发放" value="优惠券发放" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="活动状态">
              <el-radio-group v-model="activityFormState.status">
                <el-radio value="启用">启用</el-radio>
                <el-radio value="停用">停用</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="分享标题" required>
          <el-input v-model="activityFormState.title" placeholder="请输入分享标题" maxlength="30" show-word-limit />
        </el-form-item>
        <el-form-item label="分享描述" required>
          <el-input v-model="activityFormState.desc" type="textarea" :rows="3" placeholder="请输入分享描述" maxlength="80" show-word-limit />
        </el-form-item>
        <el-form-item label="分享链接" required>
          <el-input v-model="activityFormState.link" placeholder="请输入活动分享链接" />
        </el-form-item>
        <el-form-item label="分享图片" required>
          <el-upload :auto-upload="false" :show-file-list="false" :on-change="(f) => handleImageUpload(f, activityFormState)" accept="image/*">
            <div v-if="activityFormState.image" class="dialog-image-preview">
              <el-image :src="activityFormState.image" fit="cover" style="width: 100%; height: 100%" />
            </div>
            <div v-else class="dialog-image-uploader">
              <el-icon :size="28" color="#c0c4cc"><Plus /></el-icon>
              <div>点击上传图片</div>
            </div>
          </el-upload>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="activityDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSaveActivity">{{ activityIsEdit ? '保存修改' : '确定新增' }}</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="previewVisible" title="分享预览" width="420px">
      <div class="preview-wrap">
        <div class="share-card-preview big">
          <div class="sc-image">
            <el-image v-if="previewData.image" :src="previewData.image" fit="cover" style="width: 100%; height: 100%" />
            <div v-else class="sc-image-placeholder"><el-icon><Picture /></el-icon></div>
          </div>
          <div class="sc-body">
            <div class="sc-title">{{ previewData.title }}</div>
            <div class="sc-desc">{{ previewData.desc }}</div>
          </div>
          <div class="sc-footer">
            <div class="sc-brand">泓盈小程序</div>
            <el-button size="small" type="primary" plain>立即查看</el-button>
          </div>
        </div>
        <div class="preview-link">
          <div class="link-label">分享链接：</div>
          <el-input :model-value="previewData.link" readonly>
            <template #append>
              <el-button @click="handleCopyLink(previewData.link)">复制</el-button>
            </template>
          </el-input>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus, Picture, Refresh, Goods, CopyDocument } from '@element-plus/icons-vue'

interface ActivityItem {
  id: number
  name: string
  type: string
  title: string
  desc: string
  link: string
  image: string
  status: string
  updateTime: string
}

interface PosterItem {
  id: number
  name: string
  scene: string
  size: string
  image: string
  status: string
  default: boolean
}

const activeTab = ref('activity')

const activityFilter = reactive({ name: '', type: '' })

const activityList = ref<ActivityItem[]>([
  { id: 1, name: '国庆大促满300减50', type: '满减活动', title: '国庆狂欢丨全场满300减50，叠加会员更优惠', desc: '泓盈商城国庆大促火热进行中，全场满300减50，会员额外享9折，点击立即抢购！', link: 'https://www.hongying.cn/activity/guoqing', image: 'https://placehold.co/500x400/FF4D4F/FFFFFF?text=国庆满减', status: '启用', updateTime: '2026-09-25 10:30:00' },
  { id: 2, name: '周二会员秒杀日', type: '限时秒杀', title: '会员专享秒杀丨爆款低至1折起', desc: '每周二会员秒杀日，精选爆款商品1折抢购，数量有限，先到先得。', link: 'https://www.hongying.cn/activity/seckill', image: 'https://placehold.co/500x400/E6A23C/FFFFFF?text=限时秒杀', status: '启用', updateTime: '2026-09-28 09:15:00' },
  { id: 3, name: '新人50元优惠券礼包', type: '优惠券发放', title: '新人专享丨注册即领50元优惠券', desc: '立即注册泓盈会员，即可领取50元新人优惠券，首单立减！', link: 'https://www.hongying.cn/activity/newuser', image: 'https://placehold.co/500x400/67C23A/FFFFFF?text=新人礼包', status: '启用', updateTime: '2026-09-20 14:20:00' },
  { id: 4, name: '双11拼团活动', type: '拼团活动', title: '双11拼团来袭丨3人成团低至5折', desc: '呼朋唤友来拼团，3人即可成团，爆款商品低至5折，省到就是赚到！', link: 'https://www.hongying.cn/activity/pintuan', image: 'https://placehold.co/500x400/409EFF/FFFFFF?text=拼团5折', status: '停用', updateTime: '2026-09-15 16:45:00' },
  { id: 5, name: '幸运大抽奖活动', type: '抽奖活动', title: '幸运抽奖丨100%中奖，大奖等你拿', desc: '购物满200元即可参与抽奖，100%中奖，最高赢取iPhone大奖！', link: 'https://www.hongying.cn/activity/lottery', image: 'https://placehold.co/500x400/909399/FFFFFF?text=幸运抽奖', status: '启用', updateTime: '2026-09-22 11:10:00' },
])

const memberForm = reactive({
  title: '邀请您加入泓盈会员，享专属福利',
  desc: '注册泓盈会员，即可领取新人9折券，购物还能累积积分，积分可兑换优惠券和精美礼品！',
  link: 'https://www.hongying.cn/invite',
  image: 'https://placehold.co/500x400/9B59B6/FFFFFF?text=会员邀请',
  hasReward: true,
  reward: '邀请好友成功注册，您和好友各得50积分',
})

const homeForm = reactive({
  title: '泓盈商城 - 精选好货，品质生活',
  desc: '泓盈商城，线上线下一体化购物体验，新品首发、会员专享、满减优惠，尽在泓盈。',
  link: 'https://www.hongying.cn/home',
  image: 'https://placehold.co/500x400/16A085/FFFFFF?text=泓盈商城',
})

const goodsForm = reactive({
  title: '{商品名称} 限时特惠中',
  desc: '{商品名称} 仅售{价格}，原价{原价}，超值优惠，点击立即抢购！',
  image: 'https://placehold.co/500x400/2C3E50/FFFFFF?text=泓盈精选',
  price: '¥99.00',
  originalPrice: '¥199.00',
  appendParams: true,
})

const posterList = ref<PosterItem[]>([
  { id: 1, name: '会员邀请通用海报', scene: '会员邀请', size: '750x1334px', image: 'https://placehold.co/300x533/3498DB/FFFFFF?text=会员邀请', status: '启用', default: true },
  { id: 2, name: '活动促销海报', scene: '促销活动', size: '750x1334px', image: 'https://placehold.co/300x533/E74C3C/FFFFFF?text=活动促销', status: '启用', default: false },
  { id: 3, name: '商品推广海报', scene: '商品分享', size: '750x1334px', image: 'https://placehold.co/300x533/27AE60/FFFFFF?text=商品推广', status: '启用', default: false },
  { id: 4, name: '双11大促专属海报', scene: '促销活动', size: '750x1334px', image: 'https://placehold.co/300x533/8E44AD/FFFFFF?text=双11大促', status: '停用', default: false },
])

const activityDialogVisible = ref(false)
const activityIsEdit = ref(false)
const activityCurrentRow = ref<ActivityItem>()
const activityFormState = reactive({
  name: '', type: '', title: '', desc: '', link: '', image: '', status: '启用',
})

const previewVisible = ref(false)
const previewData = reactive({ image: '', title: '', desc: '', link: '' })

function getTypeTag(type: string): 'primary' | 'success' | 'info' | 'warning' | 'danger' {
  const map: Record<string, any> = { '满减活动': 'danger', '限时秒杀': 'warning', '拼团活动': 'success', '抽奖活动': 'primary', '优惠券发放': 'info' }
  return map[type] || 'info'
}

function handleAddActivity() {
  activityIsEdit.value = false
  Object.assign(activityFormState, { name: '', type: '', title: '', desc: '', link: '', image: '', status: '启用' })
  activityDialogVisible.value = true
}

function handleEditActivity(row: ActivityItem) {
  activityIsEdit.value = true
  activityCurrentRow.value = row
  Object.assign(activityFormState, { name: row.name, type: row.type, title: row.title, desc: row.desc, link: row.link, image: row.image, status: row.status })
  activityDialogVisible.value = true
}

function handleSaveActivity() {
  if (!activityFormState.name.trim()) { ElMessage.warning('请输入活动名称'); return }
  if (!activityFormState.type) { ElMessage.warning('请选择活动类型'); return }
  if (!activityFormState.title.trim()) { ElMessage.warning('请输入分享标题'); return }
  if (!activityFormState.desc.trim()) { ElMessage.warning('请输入分享描述'); return }
  if (!activityFormState.link.trim()) { ElMessage.warning('请输入分享链接'); return }
  if (!activityFormState.image) { ElMessage.warning('请上传分享图片'); return }
  if (activityIsEdit.value && activityCurrentRow.value) {
    const idx = activityList.value.findIndex(i => i.id === activityCurrentRow.value!.id)
    if (idx > -1) {
      activityList.value[idx] = { ...activityList.value[idx], ...activityFormState, updateTime: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-') }
    }
    ElMessage.success('活动分享编辑成功')
  } else {
    activityList.value.unshift({
      id: Date.now(), ...activityFormState, updateTime: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
    } as ActivityItem)
    ElMessage.success('活动分享新增成功')
  }
  activityDialogVisible.value = false
}

function handleToggleStatus(row: ActivityItem) {
  const action = row.status === '启用' ? '停用' : '启用'
  ElMessageBox.confirm(`确认${action}活动【${row.name}】吗?`, '提示', { type: 'warning' }).then(() => {
    row.status = row.status === '启用' ? '停用' : '启用'
    row.updateTime = new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-')
    ElMessage.success(`${action}成功`)
  }).catch(() => {})
}

function handleDelete(row: ActivityItem) {
  ElMessageBox.confirm(`确认删除活动【${row.name}】吗?`, '提示', { type: 'warning' }).then(() => {
    activityList.value = activityList.value.filter(i => i.id !== row.id)
    ElMessage.success('删除成功')
  }).catch(() => {})
}

function handlePreview(row: ActivityItem) {
  Object.assign(previewData, { image: row.image, title: row.title, desc: row.desc, link: row.link })
  previewVisible.value = true
}

function handleImageUpload(file: any, target: any) {
  const reader = new FileReader()
  reader.onload = (e: any) => { target.image = e.target.result }
  reader.readAsDataURL(file.raw)
}

function handleCopyLink(link: string) {
  navigator.clipboard?.writeText(link)
  ElMessage.success('链接已复制到剪贴板')
}

function handleAddPoster() {
  ElMessage.success('跳转到海报编辑器（占位）')
}
function handleEditPoster(item: PosterItem) { ElMessage.info(`编辑海报：${item.name}`) }
function handleDeletePoster(item: PosterItem) {
  ElMessageBox.confirm(`确认删除海报【${item.name}】吗?`, '提示', { type: 'warning' }).then(() => {
    posterList.value = posterList.value.filter(i => i.id !== item.id)
    ElMessage.success('删除成功')
  }).catch(() => {})
}
function handlePreviewPoster(item: PosterItem) {
  Object.assign(previewData, { image: item.image, title: item.name, desc: item.scene, link: 'https://www.hongying.cn/poster/' + item.id })
  previewVisible.value = true
}

function handleResetMember() {
  Object.assign(memberForm, {
    title: '邀请您加入泓盈会员，享专属福利',
    desc: '注册泓盈会员，即可领取新人9折券，购物还能累积积分，积分可兑换优惠券和精美礼品！',
    link: 'https://www.hongying.cn/invite',
    image: 'https://placehold.co/500x400/9B59B6/FFFFFF?text=会员邀请',
    hasReward: true,
    reward: '邀请好友成功注册，您和好友各得50积分',
  })
  ElMessage.info('已重置')
}
function handleResetHome() {
  Object.assign(homeForm, {
    title: '泓盈商城 - 精选好货，品质生活',
    desc: '泓盈商城，线上线下一体化购物体验，新品首发、会员专享、满减优惠，尽在泓盈。',
    link: 'https://www.hongying.cn/home',
    image: 'https://placehold.co/500x400/16A085/FFFFFF?text=泓盈商城',
  })
  ElMessage.info('已重置')
}
function handleResetGoods() {
  Object.assign(goodsForm, {
    title: '{商品名称} 限时特惠中',
    desc: '{商品名称} 仅售{价格}，原价{原价}，超值优惠，点击立即抢购！',
    image: 'https://placehold.co/500x400/2C3E50/FFFFFF?text=泓盈精选',
    price: '¥99.00',
    originalPrice: '¥199.00',
    appendParams: true,
  })
  ElMessage.info('已重置')
}
function handleSave(type: string) {
  ElMessage.success(`${type}配置保存成功`)
}
</script>

<style scoped lang="scss">
.page-container {
  padding: 20px;
  min-height: 100vh;
  background: #f5f7fa;
}

.page-header-card {
  background: #fff;
  border-radius: 4px;
  padding: 20px 24px;
  margin-bottom: 16px;

  .page-title {
    font-size: 18px;
    font-weight: 600;
    color: #303133;
    margin-bottom: 6px;
  }

  .page-desc {
    font-size: 13px;
    color: #909399;
  }

  .logic-rules {
    margin-top: 12px;
    padding: 12px 16px;
    background: #f5f7fa;
    border-radius: 4px;
    border-left: 3px solid #409eff;

    .logic-rule-item {
      font-size: 12px;
      color: #606266;
      line-height: 1.8;
    }
  }
}

.tabs-card {
  background: #fff;
  border-radius: 4px;
  padding: 16px 24px 24px;

  :deep(.el-tabs__item) {
    font-size: 14px;
  }
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 16px 0 20px;
  padding-bottom: 12px;
  border-bottom: 1px solid #ebeef5;

  .section-title-text {
    font-size: 16px;
    font-weight: 600;
    color: #303133;
  }
}

.filter-bar-inline {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 16px;
  flex-wrap: wrap;
  gap: 12px;
}

.text-ellipsis-block {
  display: block;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.form-card {
  margin-top: 8px;
}

.share-form {
  .form-row {
    display: flex;
    gap: 40px;
    align-items: flex-start;
  }

  .form-left {
    flex: 1;
    min-width: 0;
  }

  .form-right {
    width: 320px;
    min-width: 320px;
    padding-top: 8px;
  }

  .share-preview-label {
    font-size: 13px;
    font-weight: 500;
    color: #606266;
    margin-bottom: 12px;
    text-align: center;
  }

  .form-tip {
    margin-left: 12px;
    font-size: 12px;
    color: #909399;
  }

  .form-footer-inline {
    padding: 20px 0 0;
    display: flex;
    justify-content: flex-end;
    gap: 12px;
    border-top: 1px solid #ebeef5;
    margin-top: 24px;
  }
}

.upload-wrap {
  .image-preview {
    width: 200px;
    height: 160px;
    border-radius: 4px;
    overflow: hidden;
    position: relative;
    cursor: pointer;
    border: 1px solid #ebeef5;

    .image-mask {
      position: absolute;
      top: 0; left: 0; right: 0; bottom: 0;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      color: #fff;
      gap: 4px;
      opacity: 0;
      transition: opacity 0.3s;
      font-size: 12px;
    }
    &:hover .image-mask { opacity: 1; }
  }

  .image-uploader {
    width: 200px;
    height: 160px;
    border: 1px dashed #dcdfe6;
    border-radius: 4px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    gap: 6px;
    color: #606266;
    font-size: 13px;
    transition: border-color 0.3s;

    &:hover { border-color: #409eff; }

    .hint {
      font-size: 11px;
      color: #909399;
    }
  }
}

.share-card-preview {
  background: #fff;
  border: 1px solid #ebeef5;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);

  &.big {
    width: 100%;
  }

  .sc-image {
    width: 100%;
    aspect-ratio: 5 / 4;
    background: #f5f7fa;
    overflow: hidden;

    .sc-image-placeholder {
      width: 100%; height: 100%;
      display: flex; align-items: center; justify-content: center;
      color: #c0c4cc;
      font-size: 48px;
    }
  }

  .sc-body {
    padding: 12px;

    .sc-title {
      font-size: 14px;
      font-weight: 500;
      color: #303133;
      line-height: 1.4;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
      overflow: hidden;
    }

    .sc-price {
      color: #f56c6c;
      font-size: 16px;
      font-weight: 600;
      margin: 6px 0;

      .sc-origin {
        font-size: 12px;
        color: #909399;
        text-decoration: line-through;
        margin-left: 8px;
        font-weight: normal;
      }
    }

    .sc-desc {
      font-size: 12px;
      color: #909399;
      line-height: 1.4;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
      overflow: hidden;
    }
  }

  .sc-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 8px 12px;
    border-top: 1px solid #f5f5f5;

    .sc-brand {
      font-size: 11px;
      color: #909399;
      display: flex;
      align-items: center;
      gap: 4px;
    }
  }
}

.poster-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 16px;
}

.poster-card {
  background: #fff;
  border: 1px solid #ebeef5;
  border-radius: 6px;
  overflow: hidden;
  transition: box-shadow 0.3s, transform 0.3s;

  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    transform: translateY(-2px);
  }

  .poster-image {
    position: relative;
    aspect-ratio: 9 / 16;
    background: #f5f7fa;
    overflow: hidden;

    .poster-tags {
      position: absolute;
      top: 8px;
      left: 8px;
      display: flex;
      gap: 6px;
    }
  }

  .poster-body {
    padding: 12px 14px;

    .poster-name {
      font-size: 14px;
      font-weight: 500;
      color: #303133;
      margin-bottom: 6px;
    }

    .poster-scene, .poster-size {
      font-size: 12px;
      color: #909399;
      line-height: 1.6;
    }
  }

  .poster-actions {
    display: flex;
    justify-content: space-between;
    padding: 10px 14px;
    border-top: 1px solid #f5f5f5;
    gap: 6px;

    .el-button { flex: 1; }
  }
}

.preview-wrap {
  .share-card-preview {
    max-width: 360px;
    margin: 0 auto 20px;
  }

  .preview-link {
    .link-label {
      font-size: 13px;
      color: #606266;
      margin-bottom: 8px;
      font-weight: 500;
    }
  }
}

.dialog-image-preview {
  width: 200px;
  height: 160px;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  overflow: hidden;
}

.dialog-image-uploader {
  width: 200px;
  height: 160px;
  border: 1px dashed #dcdfe6;
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  gap: 6px;
  color: #909399;
  font-size: 13px;
  &:hover { border-color: #409eff; }
}
</style>
