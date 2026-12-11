/**
 * COS 浏览器端直传工具
 * ──────────────────────────────────────────────
 * 演示项目专用：客户端签名直传 COS，SecretId/SecretKey 从 .env 读取
 * 生产环境应改为后端代理签名，避免密钥暴露
 *
 * 使用方式：
 *   import { uploadImageToCOS } from '@/utils/cosUpload'
 *   const url = await uploadImageToCOS(file, 'property/')
 */
import COS from 'cos-js-sdk-v5'

const SECRET_ID = import.meta.env.VITE_COS_SECRET_ID || 'AKIDvkMCwTmpVzHLBd6PfliTATemnx6YxFNI'
const SECRET_KEY = import.meta.env.VITE_COS_SECRET_KEY || 'IlcibPPRLF9iA1nOsl5kCmFWZOj5HGd'
const BUCKET = import.meta.env.VITE_COS_BUCKET || 'hwhy2-1306169712'
const REGION = import.meta.env.VITE_COS_REGION || 'ap-guangzhou'

// 初始化（演示项目客户端签名）
const cos = new COS({
  getAuthorization: function (options: any, callback: Function) {
    callback({
      TmpSecretId: SECRET_ID,
      TmpSecretKey: SECRET_KEY,
      ExpiredTime: Math.floor(Date.now() / 1000) + 3600,
      StartTime: Math.floor(Date.now() / 1000),
    })
  },
})

/**
 * 上传单个文件到 COS
 * @param file      浏览器 File 对象
 * @param directory 目标目录（如 'property/' 'banner/' 'mall/'）
 * @returns         完整可访问的 HTTPS URL
 */
export function uploadImageToCOS(
  file: File,
  directory: string = 'property/',
): Promise<string> {
  return new Promise((resolve, reject) => {
    // 生成唯一 key：目录 + 时间戳 + 原始文件名（去空格）
    const ext = (file.name.split('.').pop() || 'jpg').toLowerCase()
    const safeName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`
    const key = `${directory}${safeName}`

    cos.uploadFile(
      {
        Bucket: BUCKET,
        Region: REGION,
        Key: key,
        Body: file,
        ContentType: file.type || 'image/jpeg',
      },
      function (err: any, data: any) {
        if (err) {
          console.error('[cosUpload] 上传失败:', err)
          reject(err)
          return
        }
        const url = `https://${BUCKET}.cos.${REGION}.myqcloud.com/${data.key}`
        console.log('[cosUpload] ✅', url)
        resolve(url)
      },
    )
  })
}

/**
 * 批量上传（按顺序上传，返回 URL 数组）
 */
export async function uploadImagesToCOS(
  files: FileList | File[],
  directory: string = 'property/',
): Promise<string[]> {
  const arr = Array.from(files)
  const urls: string[] = []
  for (const f of arr) {
    const url = await uploadImageToCOS(f, directory)
    urls.push(url)
  }
  return urls
}
