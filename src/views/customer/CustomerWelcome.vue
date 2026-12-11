<template>
  <div class="page-container">
    <!-- 基本设置 -->
    <div class="form-section">
      <div class="section-title">基本设置</div>
      <el-form :model="baseForm" label-width="120px" label-position="right">
        <el-form-item label="启用会员欢迎语">
          <el-switch v-model="baseForm.enabled" active-text="开启" inactive-text="关闭" />
          <span class="form-tip">开启后，会员添加导购好友后将自动发送欢迎语</span>
        </el-form-item>
        <el-form-item label="发送时段">
          <el-radio-group v-model="baseForm.sendMode">
            <el-radio value="immediately">立即发送</el-radio>
            <el-radio value="schedule">指定时段发送</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item v-if="baseForm.sendMode === 'schedule'" label="发送时间">
          <el-time-picker v-model="baseForm.startTime" placeholder="开始时间" format="HH:mm" value-format="HH:mm" style="width: 150px" />
          <span style="margin: 0 8px">至</span>
          <el-time-picker v-model="baseForm.endTime" placeholder="结束时间" format="HH:mm" value-format="HH:mm" style="width: 150px" />
          <span class="form-tip">不在时段内的好友申请将在次日该时段发送</span>
        </el-form-item>
        <el-form-item label="发送间隔">
          <el-input-number v-model="baseForm.interval" :min="1" :max="300" style="width: 140px" />
          <span class="form-tip">秒，欢迎语各条内容之间的发送间隔</span>
        </el-form-item>
      </el-form>
    </div>

    <!-- 会员欢迎语 -->
    <div class="form-section">
      <div class="section-title">
        <span>会员欢迎语</span>
        <el-tag size="small" type="success" effect="light">已添加 {{ memberMessages.length }} 条内容</el-tag>
      </div>
      <div class="section-tip">会员添加好友后系统自动判断为会员时发送，支持多内容组合</div>
      <div class="welcome-editor">
        <div class="editor-area">
          <div class="message-list">
            <div v-for="(item, index) in memberMessages" :key="'m-'+index" class="message-edit-item">
              <div class="item-header">
                <div class="item-title">
                  <el-select v-model="item.type" size="small" style="width: 110px; margin-right: 12px" @change="handleTypeChange(item)">
                    <el-option label="文本" value="text" />
                    <el-option label="图片" value="image" />
                    <el-option label="链接" value="link" />
                    <el-option label="文件" value="file" />
                    <el-option label="视频" value="video" />
                    <el-option label="小程序" value="miniprogram" />
                    <el-option label="卡片" value="card" />
                  </el-select>
                  <span>内容 {{ index + 1 }}</span>
                </div>
                <el-button type="danger" link size="small" @click="removeMessage('member', index)" v-if="memberMessages.length > 1">删除</el-button>
              </div>
              <template v-if="item.type === 'text'">
                <el-input v-model="item.content" type="textarea" :rows="4" placeholder="请输入欢迎语文本内容" maxlength="500" show-word-limit />
                <div class="insert-buttons">
                  <el-button type="primary" link size="small" @click="insertVariable(item, '会员昵称')">插入会员昵称</el-button>
                  <el-button type="primary" link size="small" @click="insertVariable(item, '会员等级')">插入会员等级</el-button>
                  <el-button type="primary" link size="small" @click="insertVariable(item, '可用积分')">插入可用积分</el-button>
                  <el-button type="primary" link size="small" @click="insertVariable(item, '导购姓名')">插入导购姓名</el-button>
                </div>
              </template>
              <template v-else-if="item.type === 'image'" class="type-upload">
                <el-upload :auto-upload="false" :show-file-list="false" :on-change="(file: any) => handleUploadChange(file, item, 'image')" accept="image/*">
                  <div v-if="item.imageUrl" class="upload-preview image">
                    <el-image :src="item.imageUrl" fit="cover" style="width: 100%; height: 100%" />
                    <div class="upload-mask">
                      <el-icon class="mask-icon"><Refresh /></el-icon>
                      <span>重新上传</span>
                    </div>
                  </div>
                  <div v-else class="upload-placeholder">
                    <el-icon class="upload-icon"><Plus /></el-icon>
                    <div>点击上传图片</div>
                    <div class="upload-tip">支持 jpg、png、gif 格式</div>
                  </div>
                </el-upload>
                <el-input v-if="item.imageUrl" v-model="item.description" placeholder="请输入图片描述（选填）" style="margin-top: 10px; max-width: 300px;" />
              </template>
              <template v-else-if="item.type === 'link'" class="link-form">
                <el-form-item label="链接标题" label-width="90px" required>
                  <el-input v-model="item.linkTitle" placeholder="请输入链接标题" maxlength="50" show-word-limit style="width: 400px" />
                </el-form-item>
                <el-form-item label="链接地址" label-width="90px" required>
                  <el-input v-model="item.linkUrl" placeholder="请输入链接地址，以 http:// 或 https:// 开头" style="width: 400px" />
                </el-form-item>
                <el-form-item label="封面图片" label-width="90px">
                  <el-upload class="upload-demo-inline" :auto-upload="false" :show-file-list="false" :on-change="(file: any) => handleUploadChange(file, item, 'linkImage')" accept="image/*">
                    <div v-if="item.linkImage" class="upload-preview small">
                      <el-image :src="item.linkImage" fit="cover" style="width: 100%; height: 100%" />
                    </div>
                    <div v-else class="upload-placeholder small">
                      <el-icon class="upload-icon"><Plus /></el-icon>
                    </div>
                  </el-upload>
                </el-form-item>
              </template>
              <template v-else-if="item.type === 'file'" class="type-upload">
                <el-upload :auto-upload="false" :show-file-list="false" :on-change="(file: any) => handleFileUpload(file, item)">
                  <div v-if="item.fileName" class="file-card">
                    <div class="file-icon">
                      <el-icon><Document /></el-icon>
                    </div>
                    <div class="file-info">
                      <div class="file-name">{{ item.fileName }}</div>
                      <div class="file-size">{{ item.fileSize }}</div>
                    </div>
                    <el-button type="danger" link size="small" @click.stop="item.fileName = ''; item.fileSize = ''">移除</el-button>
                  </div>
                  <div v-else class="upload-placeholder">
                    <el-icon class="upload-icon"><Upload /></el-icon>
                    <div>点击上传文件</div>
                    <div class="upload-tip">支持 pdf、doc、docx、xls、xlsx 格式，不超过 20MB</div>
                  </div>
                </el-upload>
              </template>
              <template v-else-if="item.type === 'video'" class="type-upload">
                <el-upload :auto-upload="false" :show-file-list="false" :on-change="(file: any) => handleVideoUpload(file, item)" accept="video/*">
                  <div v-if="item.videoUrl" class="video-preview">
                    <video :src="item.videoUrl" style="width: 300px; max-height: 200px" controls />
                    <el-button type="danger" link size="small" style="margin-top: 8px" @click.stop="item.videoUrl = ''">移除视频</el-button>
                  </div>
                  <div v-else class="upload-placeholder">
                    <el-icon class="upload-icon"><VideoPlay /></el-icon>
                    <div>点击上传视频</div>
                    <div class="upload-tip">支持 mp4、mov 格式，不超过 100MB</div>
                  </div>
                </el-upload>
              </template>
              <template v-else-if="item.type === 'miniprogram'" class="miniprogram-form">
                <el-form-item label="小程序标题" label-width="100px" required>
                  <el-input v-model="item.mpTitle" placeholder="请输入小程序标题" maxlength="30" show-word-limit style="width: 400px" />
                </el-form-item>
                <el-form-item label="AppID" label-width="100px" required>
                  <el-input v-model="item.mpAppId" placeholder="请输入小程序 AppID" style="width: 400px" />
                </el-form-item>
                <el-form-item label="页面路径" label-width="100px" required>
                  <el-input v-model="item.mpPath" placeholder="例如：pages/index/index" style="width: 400px" />
                </el-form-item>
                <el-form-item label="封面图片" label-width="100px">
                  <el-upload class="upload-demo-inline" :auto-upload="false" :show-file-list="false" :on-change="(file: any) => handleUploadChange(file, item, 'mpImage')" accept="image/*">
                    <div v-if="item.mpImage" class="upload-preview small">
                      <el-image :src="item.mpImage" fit="cover" style="width: 100%; height: 100%" />
                    </div>
                    <div v-else class="upload-placeholder small">
                      <el-icon class="upload-icon"><Plus /></el-icon>
                    </div>
                  </el-upload>
                  <span class="form-tip" style="margin-left: 12px">建议尺寸 5:4，不超过 2MB</span>
                </el-form-item>
              </template>
              <template v-else-if="item.type === 'card'" class="card-form">
                <el-form-item label="卡片标题" label-width="90px" required>
                  <el-input v-model="item.cardTitle" placeholder="请输入卡片标题" style="width: 400px" />
                </el-form-item>
                <el-form-item label="卡片描述" label-width="90px">
                  <el-input v-model="item.cardDesc" type="textarea" :rows="2" placeholder="请输入卡片描述（选填）" style="width: 400px" />
                </el-form-item>
                <el-form-item label="跳转链接" label-width="90px">
                  <el-input v-model="item.cardLink" placeholder="请输入点击卡片后的跳转链接" style="width: 400px" />
                </el-form-item>
                <el-form-item label="卡片图片" label-width="90px">
                  <el-upload class="upload-demo-inline" :auto-upload="false" :show-file-list="false" :on-change="(file: any) => handleUploadChange(file, item, 'cardImage')" accept="image/*">
                    <div v-if="item.cardImage" class="upload-preview small">
                      <el-image :src="item.cardImage" fit="cover" style="width: 100%; height: 100%" />
                    </div>
                    <div v-else class="upload-placeholder small">
                      <el-icon class="upload-icon"><Plus /></el-icon>
                    </div>
                  </el-upload>
                </el-form-item>
              </template>
            </div>
          </div>
          <div class="add-buttons">
            <el-button size="small" @click="addMessage('member', 'text')">+ 内容</el-button>
            <el-button size="small" @click="addMessage('member', 'image')">+ 图片</el-button>
            <el-button size="small" @click="addMessage('member', 'link')">+ 链接</el-button>
            <el-button size="small" @click="addMessage('member', 'file')">+ 文件</el-button>
            <el-button size="small" @click="addMessage('member', 'video')">+ 视频</el-button>
            <el-button size="small" @click="addMessage('member', 'miniprogram')">+ 小程序</el-button>
            <el-button size="small" @click="addMessage('member', 'card')">+ 卡片</el-button>
          </div>
        </div>
        <div class="phone-preview-wrapper">
          <div class="preview-label">会员欢迎语手机预览</div>
          <div class="phone-preview">
            <div class="phone-header">
              <span class="time">09:41</span>
              <div class="status-icons">
                <el-icon><Connection /></el-icon>
                <span style="font-size: 12px">&#128267;</span>
              </div>
            </div>
            <div class="phone-content">
              <div class="chat-header">单聊</div>
              <div class="chat-title">会员 - 张小明</div>
              <div class="message-area">
                <div v-for="(item, index) in memberMessages" :key="'mp-'+index" class="message-item">
                  <template v-if="item.type === 'text'">
                    <div class="message-bubble">{{ item.content || '（请输入文本内容）' }}</div>
                  </template>
                  <template v-else-if="item.type === 'image'">
                    <div class="message-image">
                      <el-image v-if="item.imageUrl" :src="item.imageUrl" fit="cover" style="width: 140px; height: 140px" />
                      <div v-else class="placeholder-message">[图片]</div>
                      <div v-if="item.description" class="message-desc">{{ item.description }}</div>
                    </div>
                  </template>
                  <template v-else-if="item.type === 'link'">
                    <div class="message-link">
                      <div class="link-cover">
                        <el-image v-if="item.linkImage" :src="item.linkImage" fit="cover" style="width: 100%; height: 100%" />
                        <div v-else class="default-cover"><el-icon><Link /></el-icon></div>
                      </div>
                      <div class="link-content">
                        <div class="link-title">{{ item.linkTitle || '（请输入链接标题）' }}</div>
                        <div class="link-url">{{ item.linkUrl || '链接地址' }}</div>
                      </div>
                    </div>
                  </template>
                  <template v-else-if="item.type === 'file'">
                    <div class="message-file">
                      <div class="file-icon-box">
                        <el-icon><Document /></el-icon>
                      </div>
                      <div class="file-content">
                        <div class="file-name">{{ item.fileName || '（请上传文件）' }}</div>
                        <div class="file-size-info">{{ item.fileSize || '文件大小' }}</div>
                      </div>
                    </div>
                  </template>
                  <template v-else-if="item.type === 'video'">
                    <div class="message-video">
                      <video v-if="item.videoUrl" :src="item.videoUrl" style="width: 180px; max-height: 140px" />
                      <div v-else class="placeholder-message">[视频]</div>
                    </div>
                  </template>
                  <template v-else-if="item.type === 'miniprogram'">
                    <div class="message-miniprogram">
                      <div class="mp-header">
                        <div class="mp-badge">小程序</div>
                      </div>
                      <div class="mp-body">
                        <div class="mp-image">
                          <el-image v-if="item.mpImage" :src="item.mpImage" fit="cover" style="width: 100%; height: 100%" />
                          <div v-else class="default-mp"><el-icon><Cpu /></el-icon></div>
                        </div>
                        <div class="mp-title">{{ item.mpTitle || '（请输入小程序标题）' }}</div>
                      </div>
                      <div class="mp-footer">
                        <el-icon><Promotion /></el-icon>
                        <span>泓盈小程序</span>
                      </div>
                    </div>
                  </template>
                  <template v-else-if="item.type === 'card'">
                    <div class="message-card">
                      <div class="card-cover">
                        <el-image v-if="item.cardImage" :src="item.cardImage" fit="cover" style="width: 100%; height: 100%" />
                        <div v-else class="default-card"><el-icon><CreditCard /></el-icon></div>
                      </div>
                      <div class="card-body">
                        <div class="card-title">{{ item.cardTitle || '（请输入卡片标题）' }}</div>
                        <div v-if="item.cardDesc" class="card-desc">{{ item.cardDesc }}</div>
                      </div>
                    </div>
                  </template>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 非会员欢迎语 -->
    <div class="form-section">
      <div class="section-title">
        <span>非会员欢迎语</span>
        <el-tag size="small" type="warning" effect="light">已添加 {{ nonMemberMessages.length }} 条内容</el-tag>
      </div>
      <div class="section-tip">会员添加好友后系统自动判断为非会员时发送，可引导注册会员</div>
      <div class="welcome-editor">
        <div class="editor-area">
          <div class="message-list">
            <div v-for="(item, index) in nonMemberMessages" :key="'n-'+index" class="message-edit-item">
              <div class="item-header">
                <div class="item-title">
                  <el-select v-model="item.type" size="small" style="width: 110px; margin-right: 12px" @change="handleTypeChange(item)">
                    <el-option label="文本" value="text" />
                    <el-option label="图片" value="image" />
                    <el-option label="链接" value="link" />
                    <el-option label="文件" value="file" />
                    <el-option label="视频" value="video" />
                    <el-option label="小程序" value="miniprogram" />
                    <el-option label="卡片" value="card" />
                  </el-select>
                  <span>内容 {{ index + 1 }}</span>
                </div>
                <el-button type="danger" link size="small" @click="removeMessage('nonmember', index)" v-if="nonMemberMessages.length > 1">删除</el-button>
              </div>
              <template v-if="item.type === 'text'">
                <el-input v-model="item.content" type="textarea" :rows="4" placeholder="请输入欢迎语文本内容" maxlength="500" show-word-limit />
                <div class="insert-buttons">
                  <el-button type="primary" link size="small" @click="insertVariable(item, '会员昵称')">插入会员昵称</el-button>
                  <el-button type="primary" link size="small" @click="insertVariable(item, '导购姓名')">插入导购姓名</el-button>
                </div>
              </template>
              <template v-else-if="item.type === 'image'" class="type-upload">
                <el-upload :auto-upload="false" :show-file-list="false" :on-change="(file: any) => handleUploadChange(file, item, 'image')" accept="image/*">
                  <div v-if="item.imageUrl" class="upload-preview image">
                    <el-image :src="item.imageUrl" fit="cover" style="width: 100%; height: 100%" />
                    <div class="upload-mask">
                      <el-icon class="mask-icon"><Refresh /></el-icon>
                      <span>重新上传</span>
                    </div>
                  </div>
                  <div v-else class="upload-placeholder">
                    <el-icon class="upload-icon"><Plus /></el-icon>
                    <div>点击上传图片</div>
                    <div class="upload-tip">支持 jpg、png、gif 格式</div>
                  </div>
                </el-upload>
                <el-input v-if="item.imageUrl" v-model="item.description" placeholder="请输入图片描述（选填）" style="margin-top: 10px; max-width: 300px;" />
              </template>
              <template v-else-if="item.type === 'link'" class="link-form">
                <el-form-item label="链接标题" label-width="90px" required>
                  <el-input v-model="item.linkTitle" placeholder="请输入链接标题" maxlength="50" show-word-limit style="width: 400px" />
                </el-form-item>
                <el-form-item label="链接地址" label-width="90px" required>
                  <el-input v-model="item.linkUrl" placeholder="请输入链接地址，以 http:// 或 https:// 开头" style="width: 400px" />
                </el-form-item>
                <el-form-item label="封面图片" label-width="90px">
                  <el-upload class="upload-demo-inline" :auto-upload="false" :show-file-list="false" :on-change="(file: any) => handleUploadChange(file, item, 'linkImage')" accept="image/*">
                    <div v-if="item.linkImage" class="upload-preview small">
                      <el-image :src="item.linkImage" fit="cover" style="width: 100%; height: 100%" />
                    </div>
                    <div v-else class="upload-placeholder small">
                      <el-icon class="upload-icon"><Plus /></el-icon>
                    </div>
                  </el-upload>
                </el-form-item>
              </template>
              <template v-else-if="item.type === 'file'" class="type-upload">
                <el-upload :auto-upload="false" :show-file-list="false" :on-change="(file: any) => handleFileUpload(file, item)">
                  <div v-if="item.fileName" class="file-card">
                    <div class="file-icon">
                      <el-icon><Document /></el-icon>
                    </div>
                    <div class="file-info">
                      <div class="file-name">{{ item.fileName }}</div>
                      <div class="file-size">{{ item.fileSize }}</div>
                    </div>
                    <el-button type="danger" link size="small" @click.stop="item.fileName = ''; item.fileSize = ''">移除</el-button>
                  </div>
                  <div v-else class="upload-placeholder">
                    <el-icon class="upload-icon"><Upload /></el-icon>
                    <div>点击上传文件</div>
                    <div class="upload-tip">支持 pdf、doc、docx、xls、xlsx 格式，不超过 20MB</div>
                  </div>
                </el-upload>
              </template>
              <template v-else-if="item.type === 'video'" class="type-upload">
                <el-upload :auto-upload="false" :show-file-list="false" :on-change="(file: any) => handleVideoUpload(file, item)" accept="video/*">
                  <div v-if="item.videoUrl" class="video-preview">
                    <video :src="item.videoUrl" style="width: 300px; max-height: 200px" controls />
                    <el-button type="danger" link size="small" style="margin-top: 8px" @click.stop="item.videoUrl = ''">移除视频</el-button>
                  </div>
                  <div v-else class="upload-placeholder">
                    <el-icon class="upload-icon"><VideoPlay /></el-icon>
                    <div>点击上传视频</div>
                    <div class="upload-tip">支持 mp4、mov 格式，不超过 100MB</div>
                  </div>
                </el-upload>
              </template>
              <template v-else-if="item.type === 'miniprogram'" class="miniprogram-form">
                <el-form-item label="小程序标题" label-width="100px" required>
                  <el-input v-model="item.mpTitle" placeholder="请输入小程序标题" maxlength="30" show-word-limit style="width: 400px" />
                </el-form-item>
                <el-form-item label="AppID" label-width="100px" required>
                  <el-input v-model="item.mpAppId" placeholder="请输入小程序 AppID" style="width: 400px" />
                </el-form-item>
                <el-form-item label="页面路径" label-width="100px" required>
                  <el-input v-model="item.mpPath" placeholder="例如：pages/index/index" style="width: 400px" />
                </el-form-item>
                <el-form-item label="封面图片" label-width="100px">
                  <el-upload class="upload-demo-inline" :auto-upload="false" :show-file-list="false" :on-change="(file: any) => handleUploadChange(file, item, 'mpImage')" accept="image/*">
                    <div v-if="item.mpImage" class="upload-preview small">
                      <el-image :src="item.mpImage" fit="cover" style="width: 100%; height: 100%" />
                    </div>
                    <div v-else class="upload-placeholder small">
                      <el-icon class="upload-icon"><Plus /></el-icon>
                    </div>
                  </el-upload>
                  <span class="form-tip" style="margin-left: 12px">建议尺寸 5:4，不超过 2MB</span>
                </el-form-item>
              </template>
              <template v-else-if="item.type === 'card'" class="card-form">
                <el-form-item label="卡片标题" label-width="90px" required>
                  <el-input v-model="item.cardTitle" placeholder="请输入卡片标题" style="width: 400px" />
                </el-form-item>
                <el-form-item label="卡片描述" label-width="90px">
                  <el-input v-model="item.cardDesc" type="textarea" :rows="2" placeholder="请输入卡片描述（选填）" style="width: 400px" />
                </el-form-item>
                <el-form-item label="跳转链接" label-width="90px">
                  <el-input v-model="item.cardLink" placeholder="请输入点击卡片后的跳转链接" style="width: 400px" />
                </el-form-item>
                <el-form-item label="卡片图片" label-width="90px">
                  <el-upload class="upload-demo-inline" :auto-upload="false" :show-file-list="false" :on-change="(file: any) => handleUploadChange(file, item, 'cardImage')" accept="image/*">
                    <div v-if="item.cardImage" class="upload-preview small">
                      <el-image :src="item.cardImage" fit="cover" style="width: 100%; height: 100%" />
                    </div>
                    <div v-else class="upload-placeholder small">
                      <el-icon class="upload-icon"><Plus /></el-icon>
                    </div>
                  </el-upload>
                </el-form-item>
              </template>
            </div>
          </div>
          <div class="add-buttons">
            <el-button size="small" @click="addMessage('nonmember', 'text')">+ 内容</el-button>
            <el-button size="small" @click="addMessage('nonmember', 'image')">+ 图片</el-button>
            <el-button size="small" @click="addMessage('nonmember', 'link')">+ 链接</el-button>
            <el-button size="small" @click="addMessage('nonmember', 'file')">+ 文件</el-button>
            <el-button size="small" @click="addMessage('nonmember', 'video')">+ 视频</el-button>
            <el-button size="small" @click="addMessage('nonmember', 'miniprogram')">+ 小程序</el-button>
            <el-button size="small" @click="addMessage('nonmember', 'card')">+ 卡片</el-button>
          </div>
        </div>
        <div class="phone-preview-wrapper">
          <div class="preview-label">非会员欢迎语手机预览</div>
          <div class="phone-preview">
            <div class="phone-header">
              <span class="time">09:41</span>
              <div class="status-icons">
                <el-icon><Connection /></el-icon>
                <span style="font-size: 12px">&#128267;</span>
              </div>
            </div>
            <div class="phone-content">
              <div class="chat-header">单聊</div>
              <div class="chat-title">非会员 - 李女士</div>
              <div class="message-area">
                <div v-for="(item, index) in nonMemberMessages" :key="'np-'+index" class="message-item">
                  <template v-if="item.type === 'text'">
                    <div class="message-bubble">{{ item.content || '（请输入文本内容）' }}</div>
                  </template>
                  <template v-else-if="item.type === 'image'">
                    <div class="message-image">
                      <el-image v-if="item.imageUrl" :src="item.imageUrl" fit="cover" style="width: 140px; height: 140px" />
                      <div v-else class="placeholder-message">[图片]</div>
                      <div v-if="item.description" class="message-desc">{{ item.description }}</div>
                    </div>
                  </template>
                  <template v-else-if="item.type === 'link'">
                    <div class="message-link">
                      <div class="link-cover">
                        <el-image v-if="item.linkImage" :src="item.linkImage" fit="cover" style="width: 100%; height: 100%" />
                        <div v-else class="default-cover"><el-icon><Link /></el-icon></div>
                      </div>
                      <div class="link-content">
                        <div class="link-title">{{ item.linkTitle || '（请输入链接标题）' }}</div>
                        <div class="link-url">{{ item.linkUrl || '链接地址' }}</div>
                      </div>
                    </div>
                  </template>
                  <template v-else-if="item.type === 'file'">
                    <div class="message-file">
                      <div class="file-icon-box">
                        <el-icon><Document /></el-icon>
                      </div>
                      <div class="file-content">
                        <div class="file-name">{{ item.fileName || '（请上传文件）' }}</div>
                        <div class="file-size-info">{{ item.fileSize || '文件大小' }}</div>
                      </div>
                    </div>
                  </template>
                  <template v-else-if="item.type === 'video'">
                    <div class="message-video">
                      <video v-if="item.videoUrl" :src="item.videoUrl" style="width: 180px; max-height: 140px" />
                      <div v-else class="placeholder-message">[视频]</div>
                    </div>
                  </template>
                  <template v-else-if="item.type === 'miniprogram'">
                    <div class="message-miniprogram">
                      <div class="mp-header">
                        <div class="mp-badge">小程序</div>
                      </div>
                      <div class="mp-body">
                        <div class="mp-image">
                          <el-image v-if="item.mpImage" :src="item.mpImage" fit="cover" style="width: 100%; height: 100%" />
                          <div v-else class="default-mp"><el-icon><Cpu /></el-icon></div>
                        </div>
                        <div class="mp-title">{{ item.mpTitle || '（请输入小程序标题）' }}</div>
                      </div>
                      <div class="mp-footer">
                        <el-icon><Promotion /></el-icon>
                        <span>泓盈小程序</span>
                      </div>
                    </div>
                  </template>
                  <template v-else-if="item.type === 'card'">
                    <div class="message-card">
                      <div class="card-cover">
                        <el-image v-if="item.cardImage" :src="item.cardImage" fit="cover" style="width: 100%; height: 100%" />
                        <div v-else class="default-card"><el-icon><CreditCard /></el-icon></div>
                      </div>
                      <div class="card-body">
                        <div class="card-title">{{ item.cardTitle || '（请输入卡片标题）' }}</div>
                        <div v-if="item.cardDesc" class="card-desc">{{ item.cardDesc }}</div>
                      </div>
                    </div>
                  </template>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="form-footer">
      <el-button @click="handleReset">重置</el-button>
      <el-button type="primary" @click="handleSave">保存配置</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import { Connection, Plus, Refresh, Upload, Document, VideoPlay, Link, Cpu, Promotion, CreditCard } from '@element-plus/icons-vue'

type MessageType = 'text' | 'image' | 'link' | 'file' | 'video' | 'miniprogram' | 'card'

interface WelcomeMessage {
  type: MessageType
  content: string
  description: string
  imageUrl: string
  linkTitle: string
  linkUrl: string
  linkImage: string
  fileName: string
  fileSize: string
  videoUrl: string
  mpTitle: string
  mpAppId: string
  mpPath: string
  mpImage: string
  cardTitle: string
  cardDesc: string
  cardLink: string
  cardImage: string
}

function createEmptyMessage(type: MessageType): WelcomeMessage {
  return {
    type,
    content: '',
    description: '',
    imageUrl: '',
    linkTitle: '',
    linkUrl: '',
    linkImage: '',
    fileName: '',
    fileSize: '',
    videoUrl: '',
    mpTitle: '',
    mpAppId: '',
    mpPath: '',
    mpImage: '',
    cardTitle: '',
    cardDesc: '',
    cardLink: '',
    cardImage: '',
  }
}

const baseForm = reactive({
  enabled: true,
  sendMode: 'immediately',
  startTime: '09:00',
  endTime: '21:00',
  interval: 3,
})

const memberMessages = ref<WelcomeMessage[]>([
  {
    ...createEmptyMessage('text'),
    content: '您好{{会员昵称}}，欢迎添加泓盈专属导购{{导购姓名}}！您是我们的{{会员等级}}会员，当前可用积分{{可用积分}}分，期待为您服务！',
  },
  {
    ...createEmptyMessage('card'),
    cardTitle: '泓盈会员中心',
    cardDesc: '点击查看您的专属会员权益',
    cardLink: 'https://www.hongying.cn/member',
    cardImage: 'https://placehold.co/300x180/409EFF/FFFFFF?text=VIP',
  },
])

const nonMemberMessages = ref<WelcomeMessage[]>([
  {
    ...createEmptyMessage('text'),
    content: '您好{{会员昵称}}，我是泓盈的导购{{导购姓名}}，很高兴认识您！现在注册泓盈会员可享受新人专属9折优惠券，点击下方卡片立即注册吧~',
  },
  {
    ...createEmptyMessage('link'),
    linkTitle: '立即注册泓盈会员，领新人9折券',
    linkUrl: 'https://www.hongying.cn/register',
    linkImage: 'https://placehold.co/300x180/67C23A/FFFFFF?text=New',
  },
])

function handleTypeChange(item: WelcomeMessage) {
  const t = item.type
  Object.assign(item, createEmptyMessage(t))
  item.type = t
}

function addMessage(target: 'member' | 'nonmember', type: MessageType) {
  const list = target === 'member' ? memberMessages.value : nonMemberMessages.value
  if (list.length >= 9) {
    ElMessage.warning('最多添加9条内容')
    return
  }
  list.push(createEmptyMessage(type))
}

function removeMessage(target: 'member' | 'nonmember', index: number) {
  const list = target === 'member' ? memberMessages.value : nonMemberMessages.value
  if (list.length <= 1) {
    ElMessage.warning('至少需要保留一条内容')
    return
  }
  list.splice(index, 1)
}

function insertVariable(item: WelcomeMessage, variable: string) {
  if (item.type !== 'text') {
    ElMessage.warning('仅文本类型支持插入变量')
    return
  }
  item.content += `{{${variable}}}`
  ElMessage.success(`已插入${variable}变量`)
}

function handleUploadChange(file: any, item: WelcomeMessage, field: string) {
  const reader = new FileReader()
  reader.onload = (e: any) => {
    ;(item as any)[field] = e.target.result
  }
  reader.readAsDataURL(file.raw)
}

function handleFileUpload(file: any, item: WelcomeMessage) {
  const size = file.size
  let sizeStr = ''
  if (size < 1024) sizeStr = size + ' B'
  else if (size < 1024 * 1024) sizeStr = (size / 1024).toFixed(2) + ' KB'
  else sizeStr = (size / 1024 / 1024).toFixed(2) + ' MB'
  item.fileName = file.name
  item.fileSize = sizeStr
}

function handleVideoUpload(file: any, item: WelcomeMessage) {
  const reader = new FileReader()
  reader.onload = (e: any) => {
    item.videoUrl = e.target.result
  }
  reader.readAsDataURL(file.raw)
}

function handleReset() {
  baseForm.enabled = true
  baseForm.sendMode = 'immediately'
  baseForm.startTime = '09:00'
  baseForm.endTime = '21:00'
  baseForm.interval = 3
  memberMessages.value = [
    {
      ...createEmptyMessage('text'),
      content: '您好{{会员昵称}}，欢迎添加泓盈专属导购{{导购姓名}}！您是我们的{{会员等级}}会员，当前可用积分{{可用积分}}分，期待为您服务！',
    },
  ]
  nonMemberMessages.value = [
    {
      ...createEmptyMessage('text'),
      content: '您好{{会员昵称}}，我是泓盈的导购{{导购姓名}}，很高兴认识您！现在注册泓盈会员可享受新人专属9折优惠券。',
    },
  ]
  ElMessage.info('已重置')
}

function handleSave() {
  ElMessage.success('会员欢迎语配置保存成功')
}
</script>

<style scoped lang="scss">
.page-container {
  padding: 20px;
  min-height: 100vh;
  background: #f5f7fa;
}

.form-section {
  background: #fff;
  margin-bottom: 16px;
  border-radius: 4px;
  padding: 24px;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 8px;
  padding-bottom: 12px;
  border-bottom: 1px solid #ebeef5;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.section-tip {
  color: #909399;
  font-size: 12px;
  margin-bottom: 20px;
}

.form-tip {
  margin-left: 12px;
  color: #909399;
  font-size: 12px;
}

.welcome-editor {
  display: flex;
  gap: 24px;
  align-items: flex-start;
}

.editor-area {
  flex: 1;
  min-width: 0;

  .editor-tip {
    color: #909399;
    font-size: 12px;
    margin-bottom: 16px;
  }

  .message-list {
    margin-bottom: 16px;
  }

  .message-edit-item {
    background: #fafafa;
    padding: 16px;
    border-radius: 6px;
    margin-bottom: 16px;
    border: 1px solid #ebeef5;

    .item-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 12px;
      font-size: 13px;
      color: #606266;

      .item-title {
        display: flex;
        align-items: center;
        font-weight: 500;
      }
    }

    .insert-buttons {
      display: flex;
      gap: 16px;
      margin-top: 8px;
      flex-wrap: wrap;
    }

    .type-upload {
      .upload-placeholder {
        width: 220px;
        height: 180px;
        border: 1px dashed #dcdfe6;
        border-radius: 6px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        cursor: pointer;
        background: #fff;
        transition: border-color 0.3s;

        &:hover {
          border-color: #409eff;
        }

        &.small {
          width: 80px;
          height: 80px;
        }

        .upload-icon {
          font-size: 28px;
          color: #c0c4cc;
          margin-bottom: 8px;
        }

        > div {
          color: #606266;
          font-size: 13px;
        }

        .upload-tip {
          font-size: 12px;
          color: #909399;
          margin-top: 6px;
        }
      }

      .upload-preview {
        width: 220px;
        height: 180px;
        border-radius: 6px;
        overflow: hidden;
        position: relative;
        cursor: pointer;

        &.small {
          width: 80px;
          height: 80px;
          border: 1px solid #ebeef5;
        }

        .upload-mask {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          color: #fff;
          font-size: 13px;
          opacity: 0;
          transition: opacity 0.3s;

          .mask-icon {
            font-size: 24px;
            margin-bottom: 6px;
          }
        }

        &:hover .upload-mask {
          opacity: 1;
        }
      }

      .file-card {
        display: flex;
        align-items: center;
        padding: 12px 16px;
        background: #fff;
        border: 1px solid #ebeef5;
        border-radius: 6px;
        max-width: 420px;

        .file-icon {
          width: 44px;
          height: 44px;
          background: #ecf5ff;
          border-radius: 6px;
          display: flex;
          justify-content: center;
          align-items: center;
          color: #409eff;
          font-size: 22px;
          margin-right: 12px;
        }

        .file-info {
          flex: 1;
          min-width: 0;

          .file-name {
            font-size: 14px;
            color: #303133;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }

          .file-size {
            font-size: 12px;
            color: #909399;
            margin-top: 2px;
          }
        }
      }
    }

    .link-form,
    .miniprogram-form,
    .card-form {
      :deep(.el-form-item) {
        margin-bottom: 16px;
      }
    }
  }

  .add-buttons {
    margin-bottom: 12px;
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
  }
}

.upload-demo-inline {
  display: inline-block;
  vertical-align: middle;
}

.video-preview {
  max-width: 320px;
}

.phone-preview-wrapper {
  width: 340px;
  min-width: 340px;

  .preview-label {
    text-align: center;
    font-size: 13px;
    color: #606266;
    margin-bottom: 10px;
    font-weight: 500;
  }
}

.phone-preview {
  background: #f5f7fa;
  border: 1px solid #e4e7ed;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  position: sticky;
  top: 20px;

  .phone-header {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: #fff;
    padding: 10px 16px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 13px;

    .status-icons {
      display: flex;
      gap: 4px;
      align-items: center;
    }
  }

  .phone-content {
    background: #ededed;
    min-height: 460px;

    .chat-header {
      background: #ededed;
      padding: 10px;
      text-align: center;
      color: #000;
      font-size: 14px;
      font-weight: 500;
    }

    .chat-title {
      background: #fff;
      padding: 12px;
      text-align: center;
      font-size: 13px;
      color: #333;
      border-bottom: 1px solid #ebeef5;
    }

    .message-area {
      padding: 16px;
      min-height: 380px;
    }

    .message-item {
      margin-bottom: 14px;
    }

    .message-bubble {
      background: #fff;
      padding: 10px 12px;
      border-radius: 8px;
      max-width: 230px;
      font-size: 13px;
      line-height: 1.5;
      word-break: break-all;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
    }

    .message-image {
      max-width: 160px;

      .message-desc {
        margin-top: 4px;
        font-size: 12px;
        color: #606266;
      }
    }

    .placeholder-message {
      background: #fff;
      padding: 14px 16px;
      border-radius: 8px;
      max-width: 180px;
      font-size: 13px;
      color: #909399;
      text-align: center;
    }

    .message-link {
      max-width: 240px;
      background: #fff;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);

      .link-cover {
        width: 100%;
        height: 110px;
        background: #f5f7fa;
        overflow: hidden;

        .default-cover {
          width: 100%;
          height: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 36px;
          color: #c0c4cc;
        }
      }

      .link-content {
        padding: 10px 12px;

        .link-title {
          font-size: 13px;
          color: #303133;
          line-height: 1.4;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .link-url {
          font-size: 11px;
          color: #909399;
          margin-top: 4px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
      }
    }

    .message-file {
      max-width: 240px;
      background: #fff;
      border-radius: 8px;
      padding: 12px;
      display: flex;
      align-items: center;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);

      .file-icon-box {
        width: 40px;
        height: 40px;
        background: #ecf5ff;
        border-radius: 6px;
        display: flex;
        justify-content: center;
        align-items: center;
        color: #409eff;
        font-size: 20px;
        margin-right: 10px;
      }

      .file-content {
        flex: 1;
        min-width: 0;

        .file-name {
          font-size: 13px;
          color: #303133;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .file-size-info {
          font-size: 11px;
          color: #909399;
          margin-top: 2px;
        }
      }
    }

    .message-video {
      max-width: 200px;

      .video-box {
        border-radius: 8px;
        overflow: hidden;
      }
    }

    .message-miniprogram {
      max-width: 240px;
      background: #fff;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);

      .mp-header {
        padding: 8px 12px 0;

        .mp-badge {
          display: inline-block;
          padding: 2px 8px;
          background: #f2f6ec;
          color: #7cb305;
          font-size: 11px;
          border-radius: 4px;
        }
      }

      .mp-body {
        padding: 8px 12px 10px;

        .mp-image {
          width: 100%;
          height: 120px;
          background: #f5f7fa;
          border-radius: 6px;
          overflow: hidden;
          margin-bottom: 8px;

          .default-mp {
            width: 100%;
            height: 100%;
            display: flex;
            justify-content: center;
            align-items: center;
            font-size: 36px;
            color: #c0c4cc;
          }
        }

        .mp-title {
          font-size: 14px;
          color: #303133;
          font-weight: 500;
          line-height: 1.4;
        }
      }

      .mp-footer {
        padding: 8px 12px;
        border-top: 1px solid #f5f5f5;
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 11px;
        color: #909399;
      }
    }

    .message-card {
      max-width: 240px;
      background: #fff;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);

      .card-cover {
        width: 100%;
        height: 120px;
        background: #f5f7fa;
        overflow: hidden;

        .default-card {
          width: 100%;
          height: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 40px;
          color: #c0c4cc;
        }
      }

      .card-body {
        padding: 10px 12px;

        .card-title {
          font-size: 14px;
          color: #303133;
          font-weight: 500;
          line-height: 1.4;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .card-desc {
          margin-top: 4px;
          font-size: 12px;
          color: #909399;
          line-height: 1.4;
        }
      }
    }
  }
}

.form-footer {
  background: #fff;
  padding: 16px 24px;
  border-radius: 4px;
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  position: sticky;
  bottom: 0;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.04);
  z-index: 10;
}
</style>
