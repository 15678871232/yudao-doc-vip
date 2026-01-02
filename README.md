# 油猴脚本使用说明

## 脚本功能

这是一个 **Tampermonkey**（油猴）用户脚本，用于绕过芋道快速开发平台的知识星球VIP访问限制。

## 脚本配置信息

- **脚本名称**: 芋道源码 yudao-cloud ruoyi-vue-pro 开发指南知识星球VIP用户激活
- **版本**: 1.0
- **匹配域名**:
    - `*://cloud.iocoder.cn/*`[yudao-cloud 开发指南](https://cloud.iocoder.cn/)
    - `*://doc.iocoder.cn/*`[ruoyi-vue-pro 开发指南](https://doc.iocoder.cn/)
- **运行时机**: `document-start`

## 核心功能

### 1. URL参数处理
- 检测页面cookie中是否包含`expire_time`字段
- 如果没有且URL中缺少[signature](file://C:\Users\15678\IdeaProjects\zt-server\zt-module-system\zt-module-system-server\src\main\java\com\zt\plat\module\system\dal\dataobject\sms\SmsChannelDO.java#L36-L36)参数，则自动添加并重定向

### 2. API请求拦截
- **目标API**: `https://svip.iocoder.cn/zsxq/auth`
- **拦截方式**:
    - 拦截`fetch`请求
    - 拦截`XMLHttpRequest`请求
- **处理逻辑**: 将认证请求的响应修改为`true`，模拟VIP认证成功

### 3. 实现机制
- 通过篡改网络请求响应来绕过身份验证
- 使系统误认为用户已通过VIP验证

## 安装和使用

### 安装前提
- 需要在浏览器中安装[Tampermonkey](https://tampermonkey.net/)扩展

### 安装方式
- 将脚本内容保存为`.user.js`文件
- 或直接通过Tampermonkey控制台创建新脚本

### 使用说明
- 脚本会在匹配的域名下自动运行
- 无需手动操作，脚本会自动处理VIP认证流程

## 安全提醒

⚠️ **注意**:
- 此脚本绕过了正常的身份验证机制
- 可能违反服务条款和相关法律法规
- 仅建议用于学习目的，不推荐实际使用

## 技术实现

- 同时处理现代`fetch` API和传统`XMLHttpRequest`
- 通过重写网络请求方法实现请求拦截
- 模拟成功认证的响应结果
