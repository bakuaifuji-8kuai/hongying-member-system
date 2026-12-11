<template>
  <div class="page-container">
    <div class="app-center-page">
      <div class="section-title">渠道玩法</div>
      <el-row :gutter="16">
        <el-col v-for="app in channelApps" :key="app.name" :xs="24" :sm="12" :md="8" :lg="6">
          <el-card class="app-card" shadow="hover" @click="handleEnter(app)">
            <div class="app-card-inner">
              <div class="app-left">
                <div class="app-icon" :style="{ background: app.color }">
                  <el-icon :size="24"><component :is="app.icon" /></el-icon>
                </div>
                <div class="app-info">
                  <div class="app-name">{{ app.name }}</div>
                  <div class="app-desc">{{ app.desc }}</div>
                </div>
              </div>
              <el-icon class="app-arrow"><ArrowRight /></el-icon>
            </div>
          </el-card>
        </el-col>
      </el-row>

      <div class="section-title">营销玩法 - 优惠券类</div>
      <el-row :gutter="16">
        <el-col v-for="app in couponApps" :key="app.name" :xs="24" :sm="12" :md="8" :lg="6">
          <el-card class="app-card" shadow="hover" @click="handleEnter(app)">
            <div class="app-card-inner">
              <div class="app-left">
                <div class="app-icon" :style="{ background: app.color }">
                  <el-icon :size="24"><component :is="app.icon" /></el-icon>
                </div>
                <div class="app-info">
                  <div class="app-name">{{ app.name }}</div>
                  <div class="app-desc">{{ app.desc }}</div>
                </div>
              </div>
              <el-icon class="app-arrow"><ArrowRight /></el-icon>
            </div>
          </el-card>
        </el-col>
      </el-row>

      <div class="section-title">营销玩法 - 促销玩法类</div>
      <el-row :gutter="16">
        <el-col v-for="app in promoApps" :key="app.name" :xs="24" :sm="12" :md="8" :lg="6">
          <el-card class="app-card" shadow="hover" @click="handleEnter(app)">
            <div class="app-card-inner">
              <div class="app-left">
                <div class="app-icon" :style="{ background: app.color }">
                  <el-icon :size="24"><component :is="app.icon" /></el-icon>
                </div>
                <div class="app-info">
                  <div class="app-name">{{ app.name }}</div>
                  <div class="app-desc">{{ app.desc }}</div>
                </div>
              </div>
              <el-icon class="app-arrow"><ArrowRight /></el-icon>
            </div>
          </el-card>
        </el-col>
      </el-row>

      <div class="section-title">营销玩法 - 互动活动类</div>
      <el-row :gutter="16">
        <el-col v-for="app in interactiveApps" :key="app.name" :xs="24" :sm="12" :md="8" :lg="6">
          <el-card class="app-card" shadow="hover" @click="handleEnter(app)">
            <div class="app-card-inner">
              <div class="app-left">
                <div class="app-icon" :style="{ background: app.color }">
                  <el-icon :size="24"><component :is="app.icon" /></el-icon>
                </div>
                <div class="app-info">
                  <div class="app-name">{{ app.name }}</div>
                  <div class="app-desc">{{ app.desc }}</div>
                </div>
              </div>
              <el-icon class="app-arrow"><ArrowRight /></el-icon>
            </div>
          </el-card>
        </el-col>
      </el-row>

      <div class="section-title">营销玩法 - 积分活动类</div>
      <el-row :gutter="16">
        <el-col v-for="app in pointApps" :key="app.name" :xs="24" :sm="12" :md="8" :lg="6">
          <el-card class="app-card" shadow="hover" @click="handleEnter(app)">
            <div class="app-card-inner">
              <div class="app-left">
                <div class="app-icon" :style="{ background: app.color }">
                  <el-icon :size="24"><component :is="app.icon" /></el-icon>
                </div>
                <div class="app-info">
                  <div class="app-name">{{ app.name }}</div>
                  <div class="app-desc">{{ app.desc }}</div>
                </div>
              </div>
              <el-icon class="app-arrow"><ArrowRight /></el-icon>
            </div>
          </el-card>
        </el-col>
      </el-row>

      <div class="section-title">营销玩法 - 拉新推广类</div>
      <el-row :gutter="16">
        <el-col v-for="app in referralApps" :key="app.name" :xs="24" :sm="12" :md="8" :lg="6">
          <el-card class="app-card" shadow="hover" @click="handleEnter(app)">
            <div class="app-card-inner">
              <div class="app-left">
                <div class="app-icon" :style="{ background: app.color }">
                  <el-icon :size="24"><component :is="app.icon" /></el-icon>
                </div>
                <div class="app-info">
                  <div class="app-name">{{ app.name }}</div>
                  <div class="app-desc">{{ app.desc }}</div>
                </div>
              </div>
              <el-icon class="app-arrow"><ArrowRight /></el-icon>
            </div>
          </el-card>
        </el-col>
      </el-row>

      <div class="section-title">营销配套工具</div>
      <el-row :gutter="16">
        <el-col v-for="app in toolApps" :key="app.name" :xs="24" :sm="12" :md="8" :lg="6">
          <el-card class="app-card" shadow="hover" @click="handleEnter(app)">
            <div class="app-card-inner">
              <div class="app-left">
                <div class="app-icon" :style="{ background: app.color }">
                  <el-icon :size="24"><component :is="app.icon" /></el-icon>
                </div>
                <div class="app-info">
                  <div class="app-name">{{ app.name }}</div>
                  <div class="app-desc">{{ app.desc }}</div>
                </div>
              </div>
              <el-icon class="app-arrow"><ArrowRight /></el-icon>
            </div>
          </el-card>
        </el-col>
      </el-row>

      <div class="section-title">会员群维护 - 加好友</div>
      <el-row :gutter="16">
        <el-col v-for="app in addBuddyApps" :key="app.name" :xs="24" :sm="12" :md="8" :lg="6">
          <el-card class="app-card" shadow="hover" @click="handleEnter(app)">
            <div class="app-card-inner">
              <div class="app-left">
                <div class="app-icon" :style="{ background: app.color }">
                  <el-icon :size="24"><component :is="app.icon" /></el-icon>
                </div>
                <div class="app-info">
                  <div class="app-name">{{ app.name }}</div>
                  <div class="app-desc">{{ app.desc }}</div>
                </div>
              </div>
              <el-icon class="app-arrow"><ArrowRight /></el-icon>
            </div>
          </el-card>
        </el-col>
      </el-row>

      <div class="section-title">会员群维护 - 欢迎语</div>
      <el-row :gutter="16">
        <el-col v-for="app in welcomeApps" :key="app.name" :xs="24" :sm="12" :md="8" :lg="6">
          <el-card class="app-card" shadow="hover" @click="handleEnter(app)">
            <div class="app-card-inner">
              <div class="app-left">
                <div class="app-icon" :style="{ background: app.color }">
                  <el-icon :size="24"><component :is="app.icon" /></el-icon>
                </div>
                <div class="app-info">
                  <div class="app-name">{{ app.name }}</div>
                  <div class="app-desc">{{ app.desc }}</div>
                </div>
              </div>
              <el-icon class="app-arrow"><ArrowRight /></el-icon>
            </div>
          </el-card>
        </el-col>
      </el-row>

      <div class="section-title">会员群维护 - 话术与群发</div>
      <el-row :gutter="16">
        <el-col v-for="app in talkSendApps" :key="app.name" :xs="24" :sm="12" :md="8" :lg="6">
          <el-card class="app-card" shadow="hover" @click="handleEnter(app)">
            <div class="app-card-inner">
              <div class="app-left">
                <div class="app-icon" :style="{ background: app.color }">
                  <el-icon :size="24"><component :is="app.icon" /></el-icon>
                </div>
                <div class="app-info">
                  <div class="app-name">{{ app.name }}</div>
                  <div class="app-desc">{{ app.desc }}</div>
                </div>
              </div>
              <el-icon class="app-arrow"><ArrowRight /></el-icon>
            </div>
          </el-card>
        </el-col>
      </el-row>

      <div class="section-title">大会员管理 - 会员管理</div>
      <el-row :gutter="16">
        <el-col v-for="app in vipManageApps" :key="app.name" :xs="24" :sm="12" :md="8" :lg="6">
          <el-card class="app-card" shadow="hover" @click="handleEnter(app)">
            <div class="app-card-inner">
              <div class="app-left">
                <div class="app-icon" :style="{ background: app.color }">
                  <el-icon :size="24"><component :is="app.icon" /></el-icon>
                </div>
                <div class="app-info">
                  <div class="app-name">{{ app.name }}</div>
                  <div class="app-desc">{{ app.desc }}</div>
                </div>
              </div>
              <el-icon class="app-arrow"><ArrowRight /></el-icon>
            </div>
          </el-card>
        </el-col>
      </el-row>

      <div class="section-title">大会员管理 - 维护记录</div>
      <el-row :gutter="16">
        <el-col v-for="app in vipRecordApps" :key="app.name" :xs="24" :sm="12" :md="8" :lg="6">
          <el-card class="app-card" shadow="hover" @click="handleEnter(app)">
            <div class="app-card-inner">
              <div class="app-left">
                <div class="app-icon" :style="{ background: app.color }">
                  <el-icon :size="24"><component :is="app.icon" /></el-icon>
                </div>
                <div class="app-info">
                  <div class="app-name">{{ app.name }}</div>
                  <div class="app-desc">{{ app.desc }}</div>
                </div>
              </div>
              <el-icon class="app-arrow"><ArrowRight /></el-icon>
            </div>
          </el-card>
        </el-col>
      </el-row>

      <div class="section-title">大会员管理 - 销售与售后</div>
      <el-row :gutter="16">
        <el-col v-for="app in vipSalesApps" :key="app.name" :xs="24" :sm="12" :md="8" :lg="6">
          <el-card class="app-card" shadow="hover" @click="handleEnter(app)">
            <div class="app-card-inner">
              <div class="app-left">
                <div class="app-icon" :style="{ background: app.color }">
                  <el-icon :size="24"><component :is="app.icon" /></el-icon>
                </div>
                <div class="app-info">
                  <div class="app-name">{{ app.name }}</div>
                  <div class="app-desc">{{ app.desc }}</div>
                </div>
              </div>
              <el-icon class="app-arrow"><ArrowRight /></el-icon>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { ArrowRight } from '@element-plus/icons-vue'
import {
  channelApps,
  couponApps,
  promoApps,
  interactiveApps,
  pointApps,
  referralApps,
  toolApps,
  addBuddyApps,
  welcomeApps,
  talkSendApps,
  vipManageApps,
  vipRecordApps,
  vipSalesApps,
  type AppItem
} from './appConfig'

const router = useRouter()

function handleEnter(app: AppItem) {
  if (app.route) {
    router.push(app.route)
  }
}
</script>

<style scoped lang="scss">
.app-center-page {
  padding: 0 8px;
}
.section-title {
  font-size: 16px;
  font-weight: 600;
  color: #303133;
  margin: 24px 0 16px;
  padding-left: 8px;
  border-left: 4px solid #409EFF;
}
.app-card {
  margin-bottom: 16px;
  cursor: pointer;
  transition: all 0.2s;
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }
  :deep(.el-card__body) {
    padding: 16px;
  }
}
.app-card-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.app-left {
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
  min-width: 0;
}
.app-icon {
  width: 48px;
  height: 48px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  flex-shrink: 0;
}
.app-info {
  flex: 1;
  min-width: 0;
}
.app-name {
  font-size: 15px;
  font-weight: 600;
  color: #303133;
  line-height: 1.4;
}
.app-desc {
  font-size: 12px;
  color: #909399;
  margin-top: 4px;
  line-height: 1.4;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.app-arrow {
  color: #c0c4cc;
  font-size: 16px;
  flex-shrink: 0;
  margin-left: 8px;
}
</style>
