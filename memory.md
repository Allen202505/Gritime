# Memory（项目过程记录）

> 用途：记录每一步做了什么，便于后续继续。
> 规则：每次关键操作后追加更新。

## 基本信息
- 项目路径：`/Users/zxiansheng/Desktop/Gritime`
- 项目类型：`Web (Vite + React) + Capacitor`
- 上架目标：小米应用商店（Android）

## 进度记录

### 2026-03-25
1. 发现 Android Studio 的 `Generate Signed Bundle / APK` 是灰色。
   - 原因：打开的是 Web 根项目，不是 Android 原生工程。

2. 确认项目已包含 Capacitor 配置。
   - `capacitor.config.ts` 存在，`webDir=dist`，`appId=com.timegrid.app`。
   - `package.json` 已有 `cap:add-android` / `cap:sync` / `cap:open-android` 脚本。

3. 处理依赖安装问题。
   - 遇到 `ENOTEMPTY`（node_modules 目录冲突）后重新安装依赖。
   - `npm run build` 成功，生成 `dist/`。

4. 添加 Android 平台成功。
   - 执行 `npm run cap:add-android` 成功。
   - 期间终端提示 Java Runtime 问题，但不影响平台目录生成。

5. 处理路径乱码导致 IDE 启动失败。
   - 将项目目录从中文改为英文：
     - 旧：`/Users/zxiansheng/Desktop/时间格子-(Gritime)`
     - 新：`/Users/zxiansheng/Desktop/Gritime`

6. 成功打开 Android 原生工程。
   - 已打开目录：`/Users/zxiansheng/Desktop/Gritime/android`。

7. 处理 Android Studio 右下角无 Gradle Sync 提示。
   - 现象：未看到持续显示的 `Gradle Sync` 提示条。
   - 结论：该提示可能已自动消失，不代表失败。

8. 手动触发同步并验证结果。
   - 执行：`File -> Sync Project with Gradle Files`。
   - 结果：同步无报错，Gradle 环境可用，可继续签名打包流程。

9. 创建签名信息（Keystore）。
   - 在 Android Studio 的 `Generate Signed Bundle / APK` 向导中完成 `New Key Store` 表单填写。
   - 已设置 keystore 路径、alias、密码与证书信息。

10. 提交构建任务。
   - 在 `Generate Signed App Bundle or APK` 页面选择 `release`。
   - 已点击 `Create`，提交 AAB 构建流程。

11. AAB 构建成功。
   - Android Studio 提示：`Generate Signed Bundle` 成功（`generated successfully`）。
   - 已确认 `release` 构建完成，可通过 `locate` 打开产物目录。

12. 已在产物目录看到 `app-release.aab`。
   - 文件位置为 `release` 目录下。
   - 说明本次用于上架的小米包已生成可用。

13. 已进行本地备份操作。
   - 在 `release` 目录内新增按日期命名的备份文件夹（如 `2026/03/25`）用于留档。

14. 已记录签名关键信息。
   - 用户已将 `.jks`、`alias`、`keystore 密码`、`key 密码`记录到本机记事本，后续可快速查询。

15. 额外校验尝试（keytool）。
   - 终端执行 `keytool -list -v -keystore "/你的路径/xxx.jks"` 报错：未找到 Java Runtime。
   - 结论：当前不影响已完成的 AAB 打包与后续上架流程。

16. 上架渠道调整。
   - 由于小米开发者注册/上架条件受限，决定先转为上架华为应用市场（AppGallery）。

17. 在华为 AppGallery Connect 遇到 AAB 签名前置要求。
   - 页面提示：发布 AAB 必须先配置“应用签名服务”。
   - 当前已在“应用签名”页面，选择 `方式二（AppGallery Connect仅管理开发者上传的签名密钥）`。

18. 已确定下一步处理方案并执行。
   - 已将 `pepk.jar` 放置到桌面。
   - 首次执行 PEPK 命令时因 `encryptionkey` 参数误包含 `--include-cert` 导致报错（Hex length 异常）。
   - 修正命令后再次执行成功，已生成签名密钥包：`/Users/zxiansheng/Desktop/sign.zip`。

19. 华为应用签名服务步骤已完成并继续到版本提交流程。
   - 前序签名相关卡点已处理完成，已进入 `新版本-准备提交` 页面。

20. 当前新卡点：版权信息资质。
   - 在版本提交中出现 `版权信息` 必填项。
   - 需上传 `应用版权证书或代理证书`（图片）；若有 `电子版权证书` 可同时上传 PDF。

21. 上架策略调整（避免软著成本）。
   - 评估后决定暂不继续华为商店资质办理，转为“先上线 Web + 提供 APK 下载”的快速发布路线。

22. Web 打包首次执行报错并定位原因。
   - 在用户主目录 `~` 执行 `npm run build` 报错 `ENOENT`（缺少 `/Users/zxiansheng/package.json`）。
   - 原因：命令未在项目根目录执行。
   - 已给出修正命令：`npm --prefix "/Users/zxiansheng/Desktop/Gritime" run build`。

## 下一步待办
1. 在项目根目录执行打包：`npm --prefix "/Users/zxiansheng/Desktop/Gritime" run build`。
2. 构建成功后将 `dist/` 部署到公网（优先 Netlify/Vercel）。
3. 如需安卓直装，再生成 `release APK` 并提供下载链接。
