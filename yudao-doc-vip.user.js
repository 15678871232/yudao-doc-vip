// ==UserScript==
// @name         芋道源码 yudao-cloud ruoyi-vue-pro 开发指南知识星球VIP用户激活
// @namespace    yudao-doc-vip
// @version      1.0
// @description  该文档仅「芋道快速开发平台 Boot + Cloud」星球 VIP 用户可见，知识星球激活接口
// @author       admin
// @match        *://cloud.iocoder.cn/*
// @match        *://doc.iocoder.cn/*
// @run-at       document-start
// @grant        none
// @license MIT
// @downloadURL  https://raw.githubusercontent.com/15678871232/yudao-doc-vip/blob/main/yudao-doc-vip.user.js
// @updateURL    https://raw.githubusercontent.com/15678871232/yudao-doc-vip/blob/main/yudao-doc-vip.user.js
// ==/UserScript==

(function() {
    'use strict';
    const url = new URL(location);
    // 如果授权后cookie会有expire_time,没有则添加signature参数重定向地址
    if(!document.cookie.includes('expire_time') && !url.searchParams.has('signature')) {
        url.searchParams.append('signature', true)
        location = url;
    }
    // 地址有signature参数则请求授权接口，下面拦截返回结果修改为 true;
    const TARGET_API = 'https://svip.iocoder.cn/zsxq/auth';
    // 拦截fetch
    const originalFetch = window.fetch;
    window.fetch = async (input, init) => {
        const url = typeof input === 'string' ? input : (input?.url || '');

        if (url.startsWith(TARGET_API) && url.includes('host=cloud.iocoder.cn')) {
            console.log('🎯 拦截VIP认证请求:', url);

            return Promise.resolve(new Response('true', {
                status: 200,
                headers: { 'Content-Type': 'text/plain' }
            }));
        }

        return originalFetch.call(window, input, init);
    };

    // 拦截XHR
    const OriginalXHR = window.XMLHttpRequest;
    window.XMLHttpRequest = class extends OriginalXHR {
        open(method, url) {
            this._url = url;
            super.open(method, url);
        }

        send(body) {
            if (this._url && this._url.startsWith(TARGET_API)) {

                console.log('🎯 拦截XHR VIP认证请求:', this._url);

                setTimeout(() => {
                    Object.defineProperties(this, {
                        readyState: { value: 4 },
                        status: { value: 200 },
                        responseText: { value: 'true' }
                    });

                    if (this.onload) this.onload.call(this);
                    if (this.onreadystatechange) this.onreadystatechange.call(this);
                }, 50);

                return;
            }

            super.send(body);
        }
    };
    console.log('✅ 云社区VIP解锁已激活');
})();
