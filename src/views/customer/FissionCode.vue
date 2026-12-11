<template>
  <div class="page-container">
    <!-- 列表页 -->
    <div v-if="!showCreatePage" class="list-page">
      <div class="filter-bar">
        <el-form :inline="true" class="filter-form">
          <el-form-item label="裂变群码名称">
            <el-input v-model="filter.codeName" placeholder="请输入" clearable style="width: 160px" />
          </el-form-item>
          <el-form-item label="已选群名称">
            <el-input v-model="filter.groupName" placeholder="请输入" clearable style="width: 160px" />
          </el-form-item>
          <el-form-item label="群主员工类型">
            <el-select v-model="filter.staffType" placeholder="全部" clearable style="width: 120px">
              <el-option label="全部" value="" />
              <el-option label="导购" value="guide" />
              <el-option label="客服" value="service" />
            </el-select>
          </el-form-item>
          <el-form-item label="归属业态">
            <el-select v-model="filter.businessType" placeholder="全部" clearable style="width: 120px">
              <el-option label="全部" value="" />
              <el-option label="购百" value="gb" />
              <el-option label="超市" value="cs" />
            </el-select>
          </el-form-item>
          <el-form-item label="归属门店">
            <el-select v-model="filter.storeName" placeholder="全部" clearable style="width: 140px">
              <el-option label="全部" value="" />
              <el-option label="瑞幸咖啡" value="瑞幸咖啡" />
              <el-option label="罗森" value="罗森" />
              <el-option label="麦当劳" value="麦当劳" />
              <el-option label="永和大王" value="永和大王" />
              <el-option label="海底捞火锅" value="海底捞火锅" />
            </el-select>
          </el-form-item>
          <el-form-item label="归属店铺">
            <el-select v-model="filter.shopName" placeholder="全部" clearable style="width: 140px">
              <el-option label="全部" value="" />
              <el-option label="一楼店铺" value="一楼店铺" />
              <el-option label="二楼店铺" value="二楼店铺" />
              <el-option label="三楼店铺" value="三楼店铺" />
            </el-select>
          </el-form-item>
          <el-form-item label="群主姓名">
            <el-input v-model="filter.ownerName" placeholder="请输入" clearable style="width: 120px" />
          </el-form-item>
          <el-form-item label="群主手机号">
            <el-input v-model="filter.ownerPhone" placeholder="请输入" clearable style="width: 140px" />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleFilter">筛选</el-button>
            <el-button @click="handleReset">重置</el-button>
          </el-form-item>
        </el-form>
      </div>

      <div class="action-bar">
        <el-button type="primary" @click="handleCreate">新建裂变群码</el-button>
        <el-button type="success" @click="handleExport">导出</el-button>
      </div>

      <el-table :data="filteredTableData" border stripe>
        <el-table-column prop="codeName" label="裂变群码名称" min-width="160" />
        <el-table-column prop="groupName" label="已选群名称" min-width="160" />
        <el-table-column prop="staffType" label="群主员工类型" width="120" />
        <el-table-column prop="businessType" label="归属业态" width="100" />
        <el-table-column prop="storeName" label="归属门店" width="120" />
        <el-table-column prop="shopName" label="归属店铺" width="120" />
        <el-table-column prop="ownerName" label="群主姓名" width="100" />
        <el-table-column prop="ownerPhone" label="群主手机号" width="130" />
        <el-table-column prop="status" label="状态" width="80" align="center">
          <template #default="{ row }">
            <el-tag :type="row.status === 1 ? 'success' : 'danger'">{{ row.status === 1 ? '启用' : '禁用' }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="260" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
            <el-button type="warning" link size="small" @click="handleEdit(row)">编辑</el-button>
            <el-button :type="row.status === 1 ? 'danger' : 'success'" link size="small" @click="handleToggleStatus(row)">{{ row.status === 1 ? '禁用' : '启用' }}</el-button>
            <el-button type="success" link size="small" @click="handleDownload(row)">下载</el-button>
            <el-button type="danger" link size="small" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination-wrapper">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :total="total"
          :page-sizes="[10, 20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          background
        />
      </div>
    </div>

    <!-- 新建/编辑独立页面 -->
    <div v-else class="create-page">
      <el-page-header icon="ArrowLeft" :content="isEdit ? '编辑裂变群码' : '新建裂变群码'" class="page-header" @back="handleBack" />

      <!-- 区域一：基础信息 -->
      <div class="form-section">
        <div class="section-title">基础信息</div>
        <el-form :model="form" label-width="140px" label-position="right" ref="formRef" :rules="rules">
          <el-form-item label="裂变群码名称" prop="codeName">
            <el-input v-model="form.codeName" placeholder="仅用于后台显示" maxlength="30" show-word-limit style="width: 400px" />
          </el-form-item>
          <el-form-item label="群码logo">
            <div class="logo-uploader">
              <el-upload
                :show-file-list="false"
                :before-upload="beforeLogoUpload"
                :on-success="handleLogoSuccess"
                accept="image/*"
                action="#"
              >
                <el-image v-if="form.logo" :src="form.logo" class="logo-preview" fit="cover" />
                <div v-else class="logo-placeholder">
                  <el-icon class="upload-icon"><Plus /></el-icon>
                  <div>上传图片</div>
                </div>
              </el-upload>
              <div v-if="form.logo" class="logo-remove">
                <el-button type="danger" link size="small" @click="removeLogo">移除</el-button>
              </div>
            </div>
          </el-form-item>
          <el-form-item label="使用说明">
            <el-input v-model="form.usageDesc" type="textarea" :rows="3" placeholder="请输入使用说明" style="width: 600px" />
          </el-form-item>
        </el-form>
      </div>

      <!-- 区域二：使用规则 -->
      <div class="form-section">
        <div class="section-title">使用规则</div>
        <el-form :model="form" label-width="140px" label-position="right">
          <el-form-item label="使用次数上限">
            <el-input-number v-model="form.maxUsage" :min="0" :max="999999" style="width: 200px" />
            <span style="margin-left: 8px; color: #909399">次，0表示不限</span>
          </el-form-item>
          <el-form-item label="每人扫码上限">
            <el-input-number v-model="form.maxPerPerson" :min="0" :max="999" style="width: 200px" />
            <span style="margin-left: 8px; color: #909399">单人群聊添加次数</span>
          </el-form-item>
          <el-form-item label="有效天数">
            <el-input-number v-model="form.validDays" :min="0" :max="3650" style="width: 200px" />
            <span style="margin-left: 8px; color: #909399">天，0表示永久有效</span>
          </el-form-item>
          <el-form-item label="生效时间范围">
            <el-date-picker
              v-model="form.effectiveRange"
              type="datetimerange"
              range-separator="至"
              start-placeholder="开始时间"
              end-placeholder="结束时间"
              value-format="YYYY-MM-DD HH:mm:ss"
              style="width: 420px"
            />
          </el-form-item>
          <el-form-item label="自动过期">
            <el-switch v-model="form.autoExpire" active-text="开启" inactive-text="关闭" />
            <span style="margin-left: 16px; color: #909399">开启后群人数满自动换下个群</span>
          </el-form-item>
          <el-form-item label="自动通过好友">
            <el-switch v-model="form.autoPassFriend" active-text="开启" inactive-text="关闭" />
          </el-form-item>
          <el-form-item label="备注">
            <el-input v-model="form.remark" type="textarea" :rows="3" placeholder="请输入备注" style="width: 600px" />
          </el-form-item>
        </el-form>
      </div>

      <!-- 区域三：绑定配置 -->
      <div class="form-section">
        <div class="section-title">绑定配置</div>
        <el-form :model="form" label-width="140px" label-position="right">
          <el-form-item label="绑定导购">
            <div class="bind-group">
              <el-button type="primary" @click="showStaffSelect = true">选择导购</el-button>
              <div class="selected-tags" v-if="form.selectedStaffs.length">
                <el-tag
                  v-for="(staff, idx) in form.selectedStaffs"
                  :key="idx"
                  closable
                  style="margin-right: 8px; margin-top: 8px"
                  @close="removeStaff(idx)"
                >
                  {{ staff.name }} - {{ staff.phone }}
                </el-tag>
              </div>
              <div v-else class="empty-tip">未选择导购</div>
            </div>
          </el-form-item>
          <el-form-item label="绑定门店">
            <div class="bind-group">
              <el-button type="primary" @click="showStoreSelect = true">选择门店</el-button>
              <div class="selected-tags" v-if="form.selectedStores.length">
                <el-tag
                  v-for="(store, idx) in form.selectedStores"
                  :key="idx"
                  closable
                  style="margin-right: 8px; margin-top: 8px"
                  @close="removeStore(idx)"
                >
                  {{ store }}
                </el-tag>
              </div>
              <div v-else class="empty-tip">未选择门店</div>
            </div>
          </el-form-item>
          <el-form-item label="绑定店铺">
            <div class="bind-group">
              <el-button type="primary" @click="showShopSelect = true">选择店铺</el-button>
              <div class="selected-tags" v-if="form.selectedShops.length">
                <el-tag
                  v-for="(shop, idx) in form.selectedShops"
                  :key="idx"
                  closable
                  style="margin-right: 8px; margin-top: 8px"
                  @close="removeShop(idx)"
                >
                  {{ shop }}
                </el-tag>
              </div>
              <div v-else class="empty-tip">未选择店铺</div>
            </div>
          </el-form-item>
          <el-form-item label="渠道来源">
            <el-select v-model="form.channelSource" placeholder="请选择渠道来源" style="width: 240px">
              <el-option label="线下门店" value="offline" />
              <el-option label="线上商城" value="online" />
              <el-option label="社群推广" value="community" />
              <el-option label="广告投放" value="ad" />
              <el-option label="其他" value="other" />
            </el-select>
          </el-form-item>
          <el-form-item label="群归属业态">
            <el-radio-group v-model="form.groupBusinessType">
              <el-radio label="gb">购百</el-radio>
              <el-radio label="cs">超市</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-form>
      </div>

      <!-- 区域四：高级设置 -->
      <div class="form-section">
        <div class="section-title">高级设置</div>
        <el-form :model="form" label-width="140px" label-position="right">
          <el-form-item label="二维码样式">
            <div class="qr-style-group">
              <div class="qr-style-row">
                <span class="style-label">颜色：</span>
                <div class="color-options">
                  <div
                    v-for="color in qrColors"
                    :key="color.value"
                    class="color-option"
                    :class="{ active: form.qrColor === color.value }"
                    :style="{ background: color.value }"
                    @click="form.qrColor = color.value"
                    :title="color.label"
                  />
                </div>
              </div>
              <div class="qr-style-row">
                <span class="style-label">尺寸：</span>
                <el-radio-group v-model="form.qrSize">
                  <el-radio-button label="small">小</el-radio-button>
                  <el-radio-button label="medium">中</el-radio-button>
                  <el-radio-button label="large">大</el-radio-button>
                </el-radio-group>
              </div>
            </div>
          </el-form-item>
          <el-form-item label="添加后群发">
            <el-switch v-model="form.enableGroupSend" active-text="开启" inactive-text="关闭" />
          </el-form-item>
          <div v-if="form.enableGroupSend" class="group-send-editor">
            <div class="editor-title">群发内容</div>
            <div class="editor-tip">支持文本、图片</div>
            <div class="message-list">
              <div v-for="(item, index) in groupSendMessages" :key="index" class="message-edit-item">
                <div class="item-header">
                  <span>内容 {{ index + 1 }}（{{ item.type === 'text' ? '文本' : '图片' }}）</span>
                  <el-button type="danger" link size="small" @click="removeGroupSendMessage(index)">删除</el-button>
                </div>
                <el-input v-if="item.type === 'text'" v-model="item.content" type="textarea" :rows="3" placeholder="请输入群发文本" />
                <el-upload v-else action="#" :show-file-list="false" :on-success="(res) => handleUploadSuccess(res, index)">
                  <el-image v-if="item.content" :src="item.content" fit="cover" class="upload-preview" />
                  <div v-else class="upload-placeholder">
                    <el-icon><Plus /></el-icon>
                    <div>点击上传</div>
                  </div>
                </el-upload>
              </div>
            </div>
            <div class="add-buttons">
              <el-button size="small" @click="addGroupSendMessage('text')">+ 文本</el-button>
              <el-button size="small" @click="addGroupSendMessage('image')">+ 图片</el-button>
            </div>
          </div>
          <el-form-item label="添加后欢迎语">
            <el-switch v-model="form.enableWelcome" active-text="开启" inactive-text="关闭" />
          </el-form-item>
          <div v-if="form.enableWelcome" class="welcome-editor">
            <div class="editor-title">欢迎语内容</div>
            <div class="editor-tip">请至少填写一条内容</div>
            <div class="message-list">
              <div v-for="(item, index) in welcomeMessages" :key="index" class="message-edit-item">
                <div class="item-header">
                  <span>内容 {{ index + 1 }}（{{ getMessageTypeName(item.type) }}）</span>
                  <el-button type="danger" link size="small" @click="removeWelcomeMessage(index)">删除</el-button>
                </div>
                <el-input v-if="item.type === 'text'" v-model="item.content" type="textarea" :rows="3" placeholder="请输入欢迎语文本" />
                <div v-else-if="item.type === 'image'" class="media-upload">
                  <el-upload action="#" :show-file-list="false" :on-success="(res) => handleUploadSuccess(res, index, 'welcome')">
                    <el-image v-if="item.content" :src="item.content" fit="cover" class="upload-preview" />
                    <div v-else class="upload-placeholder">
                      <el-icon><Plus /></el-icon>
                      <div>点击上传</div>
                    </div>
                  </el-upload>
                </div>
                <div v-else-if="item.type === 'link'" class="link-input">
                  <el-input v-model="item.title" placeholder="链接标题" style="margin-bottom: 8px" />
                  <el-input v-model="item.url" placeholder="链接地址URL" />
                </div>
                <div v-else-if="item.type === 'file'" class="media-upload">
                  <el-upload action="#" :show-file-list="false" :on-success="(res) => handleUploadSuccess(res, index, 'welcome')">
                    <div class="file-placeholder">
                      <el-icon><Document /></el-icon>
                      <div>{{ item.content ? '重新上传文件' : '点击上传文件' }}</div>
                    </div>
                  </el-upload>
                </div>
                <div v-else-if="item.type === 'video'" class="media-upload">
                  <el-upload action="#" :show-file-list="false" :on-success="(res) => handleUploadSuccess(res, index, 'welcome')" accept="video/*">
                    <div class="file-placeholder">
                      <el-icon><VideoCamera /></el-icon>
                      <div>{{ item.content ? '重新上传视频' : '点击上传视频' }}</div>
                    </div>
                  </el-upload>
                </div>
                <div v-else-if="item.type === 'miniapp'" class="miniapp-input">
                  <el-input v-model="item.title" placeholder="小程序标题" style="margin-bottom: 8px" />
                  <el-input v-model="item.appId" placeholder="小程序AppID" style="margin-bottom: 8px" />
                  <el-input v-model="item.pagePath" placeholder="小程序页面路径" />
                </div>
              </div>
            </div>
            <div class="insert-buttons">
              <el-button type="primary" link size="small" @click="insertNickname">插入会员昵称</el-button>
              <el-button type="primary" link size="small" @click="insertMaterialText">插入素材库文本</el-button>
            </div>
            <div class="add-buttons">
              <el-button size="small" @click="addWelcomeMessage('text')">+ 内容</el-button>
              <el-button size="small" @click="addWelcomeMessage('image')">+ 图片</el-button>
              <el-button size="small" @click="addWelcomeMessage('link')">+ 链接</el-button>
              <el-button size="small" @click="addWelcomeMessage('file')">+ 文件</el-button>
              <el-button size="small" @click="addWelcomeMessage('video')">+ 视频</el-button>
              <el-button size="small" @click="addWelcomeMessage('miniapp')">+ 小程序</el-button>
            </div>
          </div>
        </el-form>
      </div>

      <!-- 底部吸底按钮 -->
      <div class="form-footer">
        <el-button @click="handleBack">取消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
      </div>
    </div>

    <!-- 详情弹框 -->
    <el-dialog v-model="detailVisible" title="群码详情" width="800px">
      <div class="detail-content">
        <div class="detail-section">
          <div class="detail-section-title">基础信息</div>
          <el-descriptions :column="2" border size="small">
            <el-descriptions-item label="裂变群码名称" :span="2">{{ currentRow?.codeName }}</el-descriptions-item>
            <el-descriptions-item label="已选群名称" :span="2">{{ currentRow?.groupName }}</el-descriptions-item>
            <el-descriptions-item label="群主姓名">{{ currentRow?.ownerName }}</el-descriptions-item>
            <el-descriptions-item label="群主手机号">{{ currentRow?.ownerPhone }}</el-descriptions-item>
            <el-descriptions-item label="群主员工类型">{{ currentRow?.staffType }}</el-descriptions-item>
            <el-descriptions-item label="归属业态">{{ currentRow?.businessType }}</el-descriptions-item>
            <el-descriptions-item label="归属门店">{{ currentRow?.storeName }}</el-descriptions-item>
            <el-descriptions-item label="归属店铺">{{ currentRow?.shopName }}</el-descriptions-item>
            <el-descriptions-item label="状态">
              <el-tag :type="currentRow?.status === 1 ? 'success' : 'danger'">{{ currentRow?.status === 1 ? '启用' : '禁用' }}</el-tag>
            </el-descriptions-item>
          </el-descriptions>
        </div>
      </div>
      <template #footer>
        <el-button @click="detailVisible = false">关闭</el-button>
      </template>
    </el-dialog>

    <!-- 选择导购弹框 -->
    <el-dialog v-model="showStaffSelect" title="选择导购" width="900px">
      <div class="dialog-filter">
        <el-form :inline="true">
          <el-form-item label="员工姓名">
            <el-input v-model="staffFilter.name" placeholder="请输入" clearable style="width: 160px" />
          </el-form-item>
          <el-form-item label="手机号">
            <el-input v-model="staffFilter.phone" placeholder="请输入" clearable style="width: 160px" />
          </el-form-item>
          <el-form-item label="门店">
            <el-select v-model="staffFilter.store" placeholder="全部" clearable style="width: 140px">
              <el-option label="全部" value="" />
              <el-option label="瑞幸咖啡" value="瑞幸咖啡" />
              <el-option label="罗森" value="罗森" />
              <el-option label="麦当劳" value="麦当劳" />
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="filterStaffs">筛选</el-button>
            <el-button @click="resetStaffFilter">重置</el-button>
          </el-form-item>
        </el-form>
      </div>
      <el-table ref="staffTableRef" :data="filteredStaffList" border size="small" @selection-change="handleStaffSelectionChange">
        <el-table-column type="selection" width="55" />
        <el-table-column prop="name" label="员工姓名" min-width="120" />
        <el-table-column prop="phone" label="手机号" width="140" />
        <el-table-column prop="staffType" label="员工类型" width="100" />
        <el-table-column prop="store" label="归属门店" width="120" />
        <el-table-column prop="shop" label="归属店铺" width="120" />
      </el-table>
      <div class="pagination-wrapper">
        <el-pagination
          v-model:current-page="staffPage"
          v-model:page-size="staffPageSize"
          :total="staffTotal"
          :page-sizes="[10, 20, 50]"
          layout="total, sizes, prev, pager, next, jumper"
          background
          small
        />
      </div>
      <template #footer>
        <el-button @click="showStaffSelect = false">取消</el-button>
        <el-button type="primary" @click="confirmStaffSelect">确定</el-button>
      </template>
    </el-dialog>

    <!-- 选择门店弹框 -->
    <el-dialog v-model="showStoreSelect" title="选择门店" width="600px">
      <el-checkbox-group v-model="tempStoreSelect">
        <div class="store-checkbox-group">
          <el-checkbox v-for="store in storeOptions" :key="store" :label="store" border style="margin: 8px; min-width: 160px">{{ store }}</el-checkbox>
        </div>
      </el-checkbox-group>
      <template #footer>
        <el-button @click="showStoreSelect = false">取消</el-button>
        <el-button type="primary" @click="confirmStoreSelect">确定</el-button>
      </template>
    </el-dialog>

    <!-- 选择店铺弹框 -->
    <el-dialog v-model="showShopSelect" title="选择店铺" width="600px">
      <el-checkbox-group v-model="tempShopSelect">
        <div class="store-checkbox-group">
          <el-checkbox v-for="shop in shopOptions" :key="shop" :label="shop" border style="margin: 8px; min-width: 160px">{{ shop }}</el-checkbox>
        </div>
      </el-checkbox-group>
      <template #footer>
        <el-button @click="showShopSelect = false">取消</el-button>
        <el-button type="primary" @click="confirmShopSelect">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, nextTick } from 'vue'
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus'
import { Plus, Document, VideoCamera } from '@element-plus/icons-vue'

// ==================== 列表页状态 ====================
const showCreatePage = ref(false)
const isEdit = ref(false)

const filter = reactive({
  codeName: '',
  groupName: '',
  staffType: '',
  businessType: '',
  storeName: '',
  shopName: '',
  ownerName: '',
  ownerPhone: '',
})

const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(23)

interface FissionCodeItem {
  id: number
  codeName: string
  groupName: string
  staffType: string
  businessType: string
  storeName: string
  shopName: string
  ownerName: string
  ownerPhone: string
  status: number
}

const tableData = ref<FissionCodeItem[]>([
  { id: 1, codeName: '瑞幸咖啡会员裂变群码', groupName: '瑞幸咖啡会员福利群', staffType: '导购', businessType: '购百', storeName: '瑞幸咖啡', shopName: '一楼店铺', ownerName: '张伟', ownerPhone: '13800138001', status: 1 },
  { id: 2, codeName: '麦当劳活动群码', groupName: '麦当劳活动群', staffType: '导购', businessType: '购百', storeName: '麦当劳', shopName: '二楼店铺', ownerName: '李娜', ownerPhone: '13800138002', status: 1 },
  { id: 3, codeName: '罗森VIP群码', groupName: '罗森VIP会员群', staffType: '客服', businessType: '超市', storeName: '罗森', shopName: '一楼店铺', ownerName: '王芳', ownerPhone: '13800138003', status: 1 },
  { id: 4, codeName: '永和大王促销群码', groupName: '永和大王促销福利群', staffType: '导购', businessType: '购百', storeName: '永和大王', shopName: '三楼店铺', ownerName: '刘强', ownerPhone: '13800138004', status: 1 },
  { id: 5, codeName: '海底捞火锅新品群码', groupName: '海底捞火锅新品体验群', staffType: '客服', businessType: '超市', storeName: '海底捞火锅', shopName: '二楼店铺', ownerName: '陈静', ownerPhone: '13800138005', status: 0 },
  { id: 6, codeName: '区域联合活动群码', groupName: '华南区VIP会员群', staffType: '导购', businessType: '购百', storeName: '瑞幸咖啡', shopName: '一楼店铺', ownerName: '赵磊', ownerPhone: '13800138006', status: 1 },
])

const filteredTableData = computed(() => {
  let list = tableData.value
  if (filter.codeName) list = list.filter(i => i.codeName.includes(filter.codeName))
  if (filter.groupName) list = list.filter(i => i.groupName.includes(filter.groupName))
  if (filter.staffType) list = list.filter(i => i.staffType === (filter.staffType === 'guide' ? '导购' : '客服'))
  if (filter.businessType) list = list.filter(i => i.businessType === (filter.businessType === 'gb' ? '购百' : '超市'))
  if (filter.storeName) list = list.filter(i => i.storeName === filter.storeName)
  if (filter.shopName) list = list.filter(i => i.shopName === filter.shopName)
  if (filter.ownerName) list = list.filter(i => i.ownerName.includes(filter.ownerName))
  if (filter.ownerPhone) list = list.filter(i => i.ownerPhone.includes(filter.ownerPhone))
  return list
})

const detailVisible = ref(false)
const currentRow = ref<FissionCodeItem>()

function handleFilter() {
  ElMessage.success('筛选成功')
}

function handleReset() {
  filter.codeName = ''
  filter.groupName = ''
  filter.staffType = ''
  filter.businessType = ''
  filter.storeName = ''
  filter.shopName = ''
  filter.ownerName = ''
  filter.ownerPhone = ''
}

function handleExport() {
  ElMessage.success('正在导出群码数据')
}

function handleView(row: any) {
  currentRow.value = row as FissionCodeItem
  detailVisible.value = true
}

function handleDownload(row: any) {
  ElMessage.success(`正在下载群码：${(row as FissionCodeItem).codeName}`)
}

function handleToggleStatus(row: any) {
  const item = row as FissionCodeItem
  const action = item.status === 1 ? '禁用' : '启用'
  ElMessageBox.confirm(`确认${action}群码【${item.codeName}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      item.status = item.status === 1 ? 0 : 1
      ElMessage.success(`${action}成功`)
    })
    .catch(() => {})
}

function handleDelete(row: any) {
  const item = row as FissionCodeItem
  ElMessageBox.confirm(`确认删除群码【${item.codeName}】吗?`, '提示', { type: 'warning' })
    .then(() => {
      tableData.value = tableData.value.filter(it => it.id !== item.id)
      ElMessage.success('删除成功')
    })
    .catch(() => {})
}

// ==================== 新建/编辑页状态 ====================
const formRef = ref<FormInstance>()

interface SelectedStaff { name: string; phone: string; store?: string; shop?: string }
interface MessageItem { type: string; content: string; title?: string; url?: string; appId?: string; pagePath?: string }

const form = reactive({
  codeName: '',
  logo: '',
  usageDesc: '',
  maxUsage: 0,
  maxPerPerson: 0,
  validDays: 0,
  effectiveRange: [] as string[],
  autoExpire: false,
  autoPassFriend: false,
  remark: '',
  selectedStaffs: [] as SelectedStaff[],
  selectedStores: [] as string[],
  selectedShops: [] as string[],
  channelSource: 'offline',
  groupBusinessType: 'gb',
  qrColor: '#000000',
  qrSize: 'medium',
  enableGroupSend: false,
  enableWelcome: false,
})

const rules: FormRules = {
  codeName: [
    { required: true, message: '请输入裂变群码名称', trigger: 'blur' },
    { max: 30, message: '长度不能超过30个字符', trigger: 'blur' },
  ],
}

const qrColors = [
  { label: '黑色', value: '#000000' },
  { label: '深蓝色', value: '#1e40af' },
  { label: '天蓝色', value: '#0ea5e9' },
  { label: '绿色', value: '#22c55e' },
  { label: '橙色', value: '#f97316' },
  { label: '红色', value: '#ef4444' },
  { label: '紫色', value: '#a855f7' },
]

const groupSendMessages = ref<MessageItem[]>([])
const welcomeMessages = ref<MessageItem[]>([])

function beforeLogoUpload(file: File) {
  const isImage = file.type.startsWith('image/')
  if (!isImage) {
    ElMessage.error('只能上传图片文件')
    return false
  }
  const isLt5M = file.size / 1024 / 1024 < 5
  if (!isLt5M) {
    ElMessage.error('图片大小不能超过5MB')
    return false
  }
  return true
}

function handleLogoSuccess() {
  form.logo = 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=simple%20qr%20code%20logo%20icon%20minimalist&image_size=square'
  ElMessage.success('上传成功')
}

function removeLogo() {
  form.logo = ''
}

function handleCreate() {
  isEdit.value = false
  resetForm()
  showCreatePage.value = true
}

function handleEdit(row: any) {
  const item = row as FissionCodeItem
  isEdit.value = true
  currentRow.value = item
  resetForm()
  form.codeName = item.codeName
  form.selectedStores = item.storeName ? [item.storeName] : []
  form.selectedShops = item.shopName ? [item.shopName] : []
  form.groupBusinessType = item.businessType === '购百' ? 'gb' : 'cs'
  form.selectedStaffs = [{ name: item.ownerName, phone: item.ownerPhone, store: item.storeName, shop: item.shopName }]
  showCreatePage.value = true
}

function resetForm() {
  form.codeName = ''
  form.logo = ''
  form.usageDesc = ''
  form.maxUsage = 0
  form.maxPerPerson = 0
  form.validDays = 0
  form.effectiveRange = []
  form.autoExpire = false
  form.autoPassFriend = false
  form.remark = ''
  form.selectedStaffs = []
  form.selectedStores = []
  form.selectedShops = []
  form.channelSource = 'offline'
  form.groupBusinessType = 'gb'
  form.qrColor = '#000000'
  form.qrSize = 'medium'
  form.enableGroupSend = false
  form.enableWelcome = false
  groupSendMessages.value = []
  welcomeMessages.value = [{ type: 'text', content: '' }]
}

function handleBack() {
  ElMessageBox.confirm('确认离开当前页面？未保存的数据将丢失。', '提示', { type: 'warning' })
    .then(() => {
      showCreatePage.value = false
    })
    .catch(() => {})
}

async function handleSave() {
  await formRef.value?.validate((valid) => {
    if (!valid) return
    if (isEdit.value) {
      const index = tableData.value.findIndex(item => item.id === currentRow.value?.id)
      if (index !== -1) {
        tableData.value[index].codeName = form.codeName
        if (form.selectedStores.length) tableData.value[index].storeName = form.selectedStores[0]
        if (form.selectedShops.length) tableData.value[index].shopName = form.selectedShops[0]
        tableData.value[index].businessType = form.groupBusinessType === 'gb' ? '购百' : '超市'
        if (form.selectedStaffs.length) {
          tableData.value[index].ownerName = form.selectedStaffs[0].name
          tableData.value[index].ownerPhone = form.selectedStaffs[0].phone
        }
      }
      ElMessage.success('修改成功')
    } else {
      tableData.value.unshift({
        id: Date.now(),
        codeName: form.codeName,
        groupName: form.selectedStaffs.length ? `${form.selectedStaffs[0].name}的群` : '新群',
        staffType: '导购',
        businessType: form.groupBusinessType === 'gb' ? '购百' : '超市',
        storeName: form.selectedStores[0] || '',
        shopName: form.selectedShops[0] || '',
        ownerName: form.selectedStaffs[0]?.name || '',
        ownerPhone: form.selectedStaffs[0]?.phone || '',
        status: 1,
      })
      ElMessage.success('创建成功')
    }
    showCreatePage.value = false
  })
}

// ==================== 群发消息 ====================
function addGroupSendMessage(type: string) {
  groupSendMessages.value.push({ type, content: '' })
}

function removeGroupSendMessage(index: number) {
  groupSendMessages.value.splice(index, 1)
}

// ==================== 欢迎语消息 ====================
function addWelcomeMessage(type: string) {
  welcomeMessages.value.push({ type, content: '', title: '', url: '', appId: '', pagePath: '' })
}

function removeWelcomeMessage(index: number) {
  if (welcomeMessages.value.length <= 1) {
    ElMessage.warning('至少保留一条内容')
    return
  }
  welcomeMessages.value.splice(index, 1)
}

function getMessageTypeName(type: string) {
  const map: Record<string, string> = { text: '文本', image: '图片', link: '链接', file: '文件', video: '视频', miniapp: '小程序' }
  return map[type] || type
}

function insertNickname() {
  const last = welcomeMessages.value[welcomeMessages.value.length - 1]
  if (last?.type === 'text') {
    last.content += '{{会员昵称}}'
  } else {
    ElMessage.info('请先选中文本类型的内容')
  }
}

function insertMaterialText() {
  ElMessage.info('素材库文本插入功能开发中')
}

function handleUploadSuccess(_res: any, index: number, source: string = 'group') {
  const fakeUrl = 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=sample%20image%20upload%20placeholder&image_size=square'
  if (source === 'welcome') {
    welcomeMessages.value[index].content = fakeUrl
  } else {
    groupSendMessages.value[index].content = fakeUrl
  }
  ElMessage.success('上传成功')
}

// ==================== 选择导购弹框 ====================
const showStaffSelect = ref(false)
const staffTableRef = ref()
const staffFilter = reactive({ name: '', phone: '', store: '' })
const staffPage = ref(1)
const staffPageSize = ref(10)
const staffTotal = ref(35)
let tempStaffSelection: SelectedStaff[] = []

const staffList = ref([
  { name: '张伟', phone: '13800138001', staffType: '导购', store: '瑞幸咖啡', shop: '一楼店铺' },
  { name: '李娜', phone: '13800138002', staffType: '导购', store: '麦当劳', shop: '二楼店铺' },
  { name: '王芳', phone: '13800138003', staffType: '客服', store: '罗森', shop: '一楼店铺' },
  { name: '刘强', phone: '13800138004', staffType: '导购', store: '永和大王', shop: '三楼店铺' },
  { name: '陈静', phone: '13800138005', staffType: '客服', store: '海底捞火锅', shop: '二楼店铺' },
  { name: '赵磊', phone: '13800138006', staffType: '导购', store: '瑞幸咖啡', shop: '一楼店铺' },
])

const filteredStaffList = computed(() => {
  let list = staffList.value
  if (staffFilter.name) list = list.filter(s => s.name.includes(staffFilter.name))
  if (staffFilter.phone) list = list.filter(s => s.phone.includes(staffFilter.phone))
  if (staffFilter.store) list = list.filter(s => s.store === staffFilter.store)
  return list
})

function handleStaffSelectionChange(selection: any[]) {
  tempStaffSelection = selection.map(s => ({ name: s.name, phone: s.phone, store: s.store, shop: s.shop }))
}

function filterStaffs() {
  ElMessage.success('筛选成功')
}

function resetStaffFilter() {
  staffFilter.name = ''
  staffFilter.phone = ''
  staffFilter.store = ''
}

async function confirmStaffSelect() {
  if (tempStaffSelection.length === 0) {
    ElMessage.warning('请选择导购')
    return
  }
  const existing = new Set(form.selectedStaffs.map(s => s.phone))
  tempStaffSelection.forEach(s => {
    if (!existing.has(s.phone)) form.selectedStaffs.push(s)
  })
  showStaffSelect.value = false
  await nextTick()
  if (staffTableRef.value) staffTableRef.value.clearSelection()
  tempStaffSelection = []
}

function removeStaff(idx: number) {
  form.selectedStaffs.splice(idx, 1)
}

// ==================== 选择门店/店铺弹框 ====================
const showStoreSelect = ref(false)
const showShopSelect = ref(false)
const tempStoreSelect = ref<string[]>([])
const tempShopSelect = ref<string[]>([])

const storeOptions = ['瑞幸咖啡', '罗森', '麦当劳', '永和大王', '海底捞火锅']
const shopOptions = ['一楼店铺', '二楼店铺', '三楼店铺', '四楼店铺', '五楼店铺']

function confirmStoreSelect() {
  form.selectedStores = [...tempStoreSelect.value]
  showStoreSelect.value = false
}

function confirmShopSelect() {
  form.selectedShops = [...tempShopSelect.value]
  showShopSelect.value = false
}

function removeStore(idx: number) {
  form.selectedStores.splice(idx, 1)
}

function removeShop(idx: number) {
  form.selectedShops.splice(idx, 1)
}
</script>

<style scoped lang="scss">
.page-container {
  padding: 20px;
  min-height: 100%;
}

.filter-bar {
  background: #fff;
  padding: 16px 16px 0;
  margin-bottom: 16px;
  border-radius: 4px;
}

.action-bar {
  margin-bottom: 16px;
}

.pagination-wrapper {
  margin-top: 16px;
  display: flex;
  justify-content: flex-end;
}

.list-page {
  background: #f5f7fa;
  min-height: calc(100vh - 100px);
  padding: 0;
}

.create-page {
  background: #f5f7fa;
  min-height: calc(100vh - 100px);
  padding-bottom: 80px;
}

.page-header {
  background: #fff;
  padding: 16px 24px;
  margin-bottom: 16px;
}

.form-section {
  background: #fff;
  margin: 16px 24px;
  border-radius: 4px;
  padding: 24px;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 20px;
  padding-bottom: 12px;
  border-bottom: 1px solid #ebeef5;
}

.logo-uploader {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.logo-preview {
  width: 100px;
  height: 100px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
}

.logo-placeholder {
  width: 100px;
  height: 100px;
  border: 1px dashed #dcdfe6;
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #909399;
  font-size: 12px;

  .upload-icon {
    font-size: 24px;
    margin-bottom: 4px;
  }

  &:hover {
    border-color: #409eff;
    color: #409eff;
  }
}

.logo-remove {
  padding-top: 4px;
}

.bind-group {
  width: 100%;
  max-width: 700px;
}

.selected-tags {
  margin-top: 8px;
}

.empty-tip {
  margin-top: 8px;
  color: #909399;
  font-size: 13px;
}

.qr-style-group {
  .qr-style-row {
    display: flex;
    align-items: center;
    margin-bottom: 16px;

    &:last-child {
      margin-bottom: 0;
    }

    .style-label {
      width: 60px;
      color: #606266;
    }
  }

  .color-options {
    display: flex;
    gap: 10px;
  }

  .color-option {
    width: 28px;
    height: 28px;
    border-radius: 4px;
    cursor: pointer;
    border: 2px solid transparent;
    transition: all 0.2s;

    &.active {
      border-color: #409eff;
      transform: scale(1.1);
    }

    &:hover {
      transform: scale(1.05);
    }
  }
}

.group-send-editor,
.welcome-editor {
  margin-left: 140px;
  margin-bottom: 24px;
  background: #fafafa;
  border: 1px solid #ebeef5;
  border-radius: 6px;
  padding: 20px;
}

.editor-title {
  font-size: 14px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 8px;
}

.editor-tip {
  color: #909399;
  font-size: 12px;
  margin-bottom: 16px;
}

.message-list {
  margin-bottom: 16px;
}

.message-edit-item {
  background: #fff;
  padding: 12px;
  border-radius: 4px;
  margin-bottom: 12px;
  border: 1px solid #ebeef5;

  .item-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;
    font-size: 13px;
    color: #606266;
  }
}

.upload-preview {
  width: 120px;
  height: 120px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  display: block;
}

.upload-placeholder {
  width: 120px;
  height: 120px;
  border: 1px dashed #dcdfe6;
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #909399;
  font-size: 12px;

  &:hover {
    border-color: #409eff;
    color: #409eff;
  }
}

.file-placeholder {
  min-width: 200px;
  min-height: 80px;
  border: 1px dashed #dcdfe6;
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #909399;
  font-size: 12px;
  padding: 16px;

  .el-icon {
    font-size: 24px;
    margin-bottom: 4px;
  }

  &:hover {
    border-color: #409eff;
    color: #409eff;
  }
}

.link-input,
.miniapp-input,
.media-upload {
  width: 100%;
  max-width: 500px;
}

.add-buttons {
  margin-bottom: 12px;
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.insert-buttons {
  display: flex;
  gap: 16px;
  padding-top: 8px;
  border-top: 1px dashed #ebeef5;
}

.form-footer {
  background: #fff;
  padding: 16px 24px;
  margin: 16px 24px;
  border-radius: 4px;
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  position: sticky;
  bottom: 0;
  z-index: 100;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.06);
}

.detail-content {
  .detail-section {
    margin-bottom: 20px;

    &:last-child {
      margin-bottom: 0;
    }
  }

  .detail-section-title {
    font-size: 14px;
    font-weight: 600;
    color: #303133;
    margin-bottom: 12px;
    padding-left: 8px;
    border-left: 3px solid #409eff;
  }
}

.dialog-filter {
  background: #f5f7fa;
  padding: 12px;
  border-radius: 4px;
  margin-bottom: 16px;
}

.store-checkbox-group {
  display: flex;
  flex-wrap: wrap;
}
</style>
