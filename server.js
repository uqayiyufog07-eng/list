const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data', 'links.json');

// 中间件配置
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname)));

// 确保数据目录存在
async function ensureDataDirectory() {
    const dataDir = path.dirname(DATA_FILE);
    try {
        await fs.access(dataDir);
    } catch (error) {
        await fs.mkdir(dataDir, { recursive: true });
    }
}

// 初始化数据文件
async function initializeDataFile() {
    try {
        await fs.access(DATA_FILE);
    } catch (error) {
        // 文件不存在，创建默认数据
        const defaultData = {
            "常用": [
                { "title": "插件小屋", "url": "https://www.chajianxw.com/", "description": "浏览器插件资源" },
                { "title": "QQ邮箱", "url": "https://mail.qq.com/", "description": "腾讯邮箱服务" },
                { "title": "扩展搜搜", "url": "https://www.crxsoso.com/?utm=itab", "description": "Chrome扩展搜索" },
                { "title": "哔哩哔哩", "url": "https://www.bilibili.com/", "description": "B站视频平台" },
                { "title": "转换器", "url": "https://www.freeconvert.com/", "description": "在线文件转换" },
                { "title": "彩云小译", "url": "https://fanyi.caiyunapp.com/", "description": "智能翻译工具" },
                { "title": "电影天堂", "url": "https://www.dygod.net", "description": "电影资源下载" },
                { "title": "Chatbox", "url": "https://web.chatboxai.app/", "description": "AI聊天工具" },
                { "title": "YouTube", "url": "https://www.youtube.com/", "description": "视频分享平台" },
                { "title": "Gmail", "url": "https://gmail.com/", "description": "谷歌邮箱" },
                { "title": "Twitter", "url": "https://twitter.com/", "description": "社交媒体平台" },
                { "title": "GitHub", "url": "https://github.com/", "description": "代码托管平台" },
                { "title": "码云Gitee", "url": "https://gitee.com/", "description": "国内代码托管" },
                { "title": "Facebook", "url": "https://www.facebook.com", "description": "社交网络" },
                { "title": "MC百科", "url": "https://www.mcmod.cn/", "description": "我的世界百科" }
            ],
            "AI": [
                { "title": "AI工具集", "url": "https://ai-bot.cn/?utm_source=itab", "description": "AI工具导航" },
                { "title": "秘塔AI搜索", "url": "https://metaso.cn/?s=itaber&referrer_s=itaber", "description": "AI搜索引擎" },
                { "title": "AiHubMix", "url": "https://aihubmix.com", "description": "AI工具聚合" },
                { "title": "Kimi", "url": "https://kimi.moonshot.cn/", "description": "月之暗面AI助手" },
                { "title": "彩云开放平台", "url": "https://platform.caiyunapp.com/dashboard/index", "description": "彩云AI平台" },
                { "title": "DeepSeek", "url": "https://www.deepseek.com/", "description": "深度求索AI" },
                { "title": "即梦AI", "url": "https://jimeng.jianying.com/", "description": "AI视频生成" },
                { "title": "智谱清言", "url": "https://chatglm.cn/", "description": "清华智谱AI" },
                { "title": "扣子", "url": "https://www.coze.cn/", "description": "字节跳动AI平台" },
                { "title": "openrouter", "url": "https://openrouter.ai/models", "description": "AI模型路由" },
                { "title": "AiPPT", "url": "https://www.aippt.cn/?seller=itab", "description": "AI制作PPT" },
                { "title": "讯飞星火", "url": "https://xinghuo.xfyun.cn/", "description": "科大讯飞AI" },
                { "title": "豆包", "url": "https://www.doubao.com?channel=itab2&source=hw_db_itab&type=tab&theme=wangzjh", "description": "字节豆包AI" },
                { "title": "文心一格", "url": "https://yige.baidu.com", "description": "百度AI绘画" },
                { "title": "问小白", "url": "https://www.wenxiaobai.com/", "description": "AI问答助手" },
                { "title": "flowith", "url": "https://flowith.net/blank", "description": "AI工作流" },
                { "title": "可灵", "url": "https://app.klingai.com/cn/", "description": "快手可灵AI" },
                { "title": "dmx", "url": "https://www.dmxapi.cn/token", "description": "DMX API平台" },
                { "title": "火山引擎", "url": "https://console.volcengine.com/", "description": "字节云服务" },
                { "title": "O3", "url": "https://o3.fan/token", "description": "O3 AI平台" },
                { "title": "LobeChat", "url": "https://lobechat.com/chat", "description": "Lobe AI聊天" },
                { "title": "Juchats", "url": "https://www.juchats.com/chat", "description": "聚合AI聊天" },
                { "title": "ocoolAI", "url": "https://one.ocoolai.com/token", "description": "酷AI平台" },
                { "title": "Deepbricks", "url": "https://deepbricks.ai/pricing", "description": "深度砖AI" },
                { "title": "腾讯智能体", "url": "https://lke.cloud.tencent.com/", "description": "腾讯AI平台" },
                { "title": "硅基流动", "url": "https://m.siliconflow.cn/", "description": "硅基AI平台" },
                { "title": "阿里云", "url": "https://account.aliyun.com/", "description": "阿里云服务" },
                { "title": "OpenAI", "url": "https://openai.com/", "description": "OpenAI官网" },
                { "title": "claude", "url": "https://claude.ai", "description": "Anthropic Claude" },
                { "title": "grok", "url": "https://grok.com/", "description": "xAI Grok" },
                { "title": "meta", "url": "https://www.meta.ai/", "description": "Meta AI" },
                { "title": "dify", "url": "https://dify.ai", "description": "Dify AI平台" }
            ],
            "导航": [
                { "title": "LYi 林哥", "url": "https://lyihub.com/", "description": "林哥导航站" },
                { "title": "老狗", "url": "https://www.laogou717.com/", "description": "老狗导航" },
                { "title": "零度", "url": "https://www.freedidi.com/", "description": "零度导航" },
                { "title": "老狗ai", "url": "https://nav.laogou717.com/#", "description": "老狗AI导航" },
                { "title": "Microsoft Window", "url": "https://win32.run/", "description": "Windows资源" },
                { "title": "老猫工具站", "url": "https://tools.acdiao.com/", "description": "在线工具集合" }
            ],
            "学习": [
                { "title": "江南汇教育网", "url": "https://www.szzx100.cn/", "description": "教育资源网站" },
                { "title": "学科网", "url": "https://www.zxxk.com/", "description": "K12教育资源" },
                { "title": "菁优网", "url": "https://www.jyeoo.com/", "description": "在线题库" }
            ]
        };
        await fs.writeFile(DATA_FILE, JSON.stringify(defaultData, null, 2), 'utf8');
    }
}

// 读取链接数据
async function readLinksData() {
    try {
        const data = await fs.readFile(DATA_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error('读取链接数据失败:', error);
        return {};
    }
}

// 写入链接数据
async function writeLinksData(data) {
    try {
        await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
        return true;
    } catch (error) {
        console.error('写入链接数据失败:', error);
        return false;
    }
}

// API路由

// 获取所有链接
app.get('/api/links', async (req, res) => {
    try {
        const links = await readLinksData();
        res.json({ success: true, data: links });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 获取特定分类的链接
app.get('/api/links/:category', async (req, res) => {
    try {
        const { category } = req.params;
        const links = await readLinksData();
        const categoryLinks = links[category] || [];
        res.json({ success: true, data: categoryLinks });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 添加新链接
app.post('/api/links/:category', async (req, res) => {
    try {
        const { category } = req.params;
        const { title, url, description } = req.body;
        
        if (!title || !url) {
            return res.status(400).json({ success: false, error: '标题和URL是必填项' });
        }
        
        const links = await readLinksData();
        if (!links[category]) {
            links[category] = [];
        }
        
        const newLink = {
            title: title.trim(),
            url: url.trim(),
            description: description ? description.trim() : '',
            addedAt: new Date().toISOString()
        };
        
        links[category].push(newLink);
        
        const success = await writeLinksData(links);
        if (success) {
            res.json({ success: true, data: newLink });
        } else {
            res.status(500).json({ success: false, error: '保存数据失败' });
        }
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 更新链接
app.put('/api/links/:category/:index', async (req, res) => {
    try {
        const { category, index } = req.params;
        const { title, url, description } = req.body;
        
        const links = await readLinksData();
        
        if (!links[category] || !links[category][index]) {
            return res.status(404).json({ success: false, error: '链接不存在' });
        }
        
        if (title) links[category][index].title = title.trim();
        if (url) links[category][index].url = url.trim();
        if (description !== undefined) links[category][index].description = description.trim();
        links[category][index].updatedAt = new Date().toISOString();
        
        const success = await writeLinksData(links);
        if (success) {
            res.json({ success: true, data: links[category][index] });
        } else {
            res.status(500).json({ success: false, error: '保存数据失败' });
        }
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 删除链接
app.delete('/api/links/:category/:index', async (req, res) => {
    try {
        const { category, index } = req.params;
        
        const links = await readLinksData();
        
        if (!links[category] || !links[category][index]) {
            return res.status(404).json({ success: false, error: '链接不存在' });
        }
        
        const deletedLink = links[category].splice(index, 1)[0];
        
        const success = await writeLinksData(links);
        if (success) {
            res.json({ success: true, data: deletedLink });
        } else {
            res.status(500).json({ success: false, error: '保存数据失败' });
        }
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 搜索链接
app.get('/api/search', async (req, res) => {
    try {
        const { q } = req.query;
        
        if (!q) {
            return res.status(400).json({ success: false, error: '搜索关键词不能为空' });
        }
        
        const links = await readLinksData();
        const results = [];
        
        Object.entries(links).forEach(([category, categoryLinks]) => {
            categoryLinks.forEach((link, index) => {
                if (link.title.toLowerCase().includes(q.toLowerCase()) || 
                    link.url.toLowerCase().includes(q.toLowerCase()) ||
                    (link.description && link.description.toLowerCase().includes(q.toLowerCase()))) {
                    results.push({
                        ...link,
                        category,
                        index
                    });
                }
            });
        });
        
        res.json({ success: true, data: results });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 获取统计信息
app.get('/api/stats', async (req, res) => {
    try {
        const links = await readLinksData();
        const stats = {
            totalCategories: Object.keys(links).length,
            totalLinks: Object.values(links).reduce((sum, category) => sum + category.length, 0),
            categoriesBreakdown: {}
        };
        
        Object.entries(links).forEach(([category, categoryLinks]) => {
            stats.categoriesBreakdown[category] = categoryLinks.length;
        });
        
        res.json({ success: true, data: stats });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 错误处理中间件
app.use((err, req, res, next) => {
    console.error('服务器错误:', err);
    res.status(500).json({ success: false, error: '服务器内部错误' });
});

// 404处理
app.use('*', (req, res) => {
    res.status(404).json({ success: false, error: '接口不存在' });
});

// 启动服务器
async function startServer() {
    try {
        await ensureDataDirectory();
        await initializeDataFile();
        
        app.listen(PORT, () => {
            console.log(`🚀 服务器已启动在 http://localhost:${PORT}`);
            console.log(`📁 数据文件位置: ${DATA_FILE}`);
            console.log(`🌐 网站访问: http://localhost:${PORT}`);
            console.log(`📚 API文档: http://localhost:${PORT}/api/links`);
        });
    } catch (error) {
        console.error('启动服务器失败:', error);
        process.exit(1);
    }
}

// 优雅关闭
process.on('SIGINT', () => {
    console.log('\n正在关闭服务器...');
    process.exit(0);
});

process.on('SIGTERM', () => {
    console.log('\n正在关闭服务器...');
    process.exit(0);
});

// 启动应用
startServer();