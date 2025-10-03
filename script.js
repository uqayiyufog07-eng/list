// 图标管理功能
class IconManager {
    constructor() {
        this.init();
    }
    
    init() {
        // 为所有链接卡片添加图标
        this.addIconsToLinks();
    }
    
    addIconsToLinks() {
        const linkCards = document.querySelectorAll('.link-card');
        linkCards.forEach(card => {
            const url = card.href;
            const linkContent = card.querySelector('.link-content');
            
            if (url && linkContent) {
                // 创建图标元素
                const iconElement = document.createElement('div');
                iconElement.className = 'link-icon';
                
                // 获取网站图标
                const faviconUrl = this.getFaviconUrl(url);
                const imgElement = document.createElement('img');
                imgElement.src = faviconUrl;
                imgElement.alt = 'Site Icon';
                imgElement.onerror = () => {
                    // 如果图标加载失败，使用默认图标
                    imgElement.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyIDJMMTMuMDkgOC4yNkwyMCA5TDEzLjA5IDE1Ljc0TDEyIDIyTDEwLjkxIDE1Ljc0TDQgOUwxMC45MSA4LjI2TDEyIDJaIiBmaWxsPSIjM0I4MkY2Ii8+Cjwvc3ZnPgo=';
                };
                
                iconElement.appendChild(imgElement);
                linkContent.insertBefore(iconElement, linkContent.firstChild);
            }
        });
    }
    
    getFaviconUrl(url) {
        try {
            const domain = new URL(url).hostname;
            // 使用Google的favicon服务
            return `https://www.google.com/s2/favicons?domain=${domain}&sz=32`;
        } catch (e) {
            console.error('Invalid URL:', url);
            return 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyIDJMMTMuMDkgOC4yNkwyMCA5TDEzLjA5IDE1Ljc0TDEyIDIyTDEwLjkxIDE1Ljc0TDQgOUwxMC45MSA4LjI2TDEyIDJaIiBmaWxsPSIjM0I4MkY2Ii8+Cjwvc3ZnPgo=';
        }
    }
}

// 主题切换功能
class ThemeManager {
    constructor() {
        this.themeToggle = document.getElementById('themeToggle');
        this.themeIcon = this.themeToggle.querySelector('.theme-icon');
        this.currentTheme = localStorage.getItem('theme') || 'light';
        
        this.init();
    }
    
    init() {
        // 设置初始主题
        this.setTheme(this.currentTheme);
        
        // 绑定主题切换事件
        this.themeToggle.addEventListener('click', () => this.toggleTheme());
        
        // 监听系统主题变化
        if (window.matchMedia) {
            window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
                if (!localStorage.getItem('theme')) {
                    this.setTheme(e.matches ? 'dark' : 'light');
                }
            });
        }
    }
    
    setTheme(theme) {
        this.currentTheme = theme;
        document.documentElement.setAttribute('data-theme', theme);
        
        // 更新图标
        this.themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
        
        // 保存到本地存储
        localStorage.setItem('theme', theme);
    }
    
    toggleTheme() {
        const newTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.setTheme(newTheme);
        
        // 添加切换动画效果
        document.body.style.transition = 'all 0.3s ease';
        setTimeout(() => {
            document.body.style.transition = '';
        }, 300);
    }
}

// 网址管理功能
class NavigationManager {
    constructor() {
        this.links = this.loadLinks();
        this.init();
    }
    
    init() {
        // 为所有链接添加点击统计
        document.querySelectorAll('.link-card').forEach(link => {
            link.addEventListener('click', (e) => this.trackClick(e.target));
        });
        
        // 添加右键菜单功能（未来扩展）
        document.addEventListener('contextmenu', (e) => {
            if (e.target.closest('.link-card')) {
                e.preventDefault();
                // 这里可以添加编辑/删除链接的功能
            }
        });
    }
    
    loadLinks() {
        // 从本地存储加载链接数据
        return JSON.parse(localStorage.getItem('navigationLinks')) || {};
    }
    
    saveLinks() {
        // 保存链接数据到本地存储
        localStorage.setItem('navigationLinks', JSON.stringify(this.links));
    }
    
    trackClick(element) {
        const linkCard = element.closest('.link-card');
        if (!linkCard) return;
        
        const url = linkCard.href;
        const title = linkCard.querySelector('.link-title').textContent;
        
        // 记录点击次数
        if (!this.links[url]) {
            this.links[url] = {
                title: title,
                clicks: 0,
                lastClicked: null
            };
        }
        
        this.links[url].clicks++;
        this.links[url].lastClicked = new Date().toISOString();
        this.saveLinks();
        
        // 添加点击反馈动画
        linkCard.style.transform = 'scale(0.95)';
        setTimeout(() => {
            linkCard.style.transform = '';
        }, 150);
    }
    
    // 获取最常用的链接
    getMostUsedLinks(limit = 5) {
        return Object.entries(this.links)
            .sort(([,a], [,b]) => b.clicks - a.clicks)
            .slice(0, limit);
    }
}

// 搜索功能
class SearchManager {
    constructor() {
        this.createSearchBox();
        this.init();
    }
    
    createSearchBox() {
        const searchContainer = document.createElement('div');
        searchContainer.className = 'search-container';
        searchContainer.innerHTML = `
            <input type="text" class="search-input" placeholder="搜索网址..." />
            <div class="search-results"></div>
        `;
        
        // 插入到头部
        const header = document.querySelector('.header');
        header.appendChild(searchContainer);
    }
    
    init() {
        const searchInput = document.querySelector('.search-input');
        const searchResults = document.querySelector('.search-results');
        
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            
            if (query.length < 2) {
                searchResults.style.display = 'none';
                this.showAllCategories();
                return;
            }
            
            this.performSearch(query);
        });
        
        // 点击外部关闭搜索结果
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.search-container')) {
                searchResults.style.display = 'none';
                this.showAllCategories();
            }
        });
    }
    
    performSearch(query) {
        const allLinks = document.querySelectorAll('.link-card');
        const categories = document.querySelectorAll('.category');
        
        let hasResults = false;
        
        categories.forEach(category => {
            const categoryLinks = category.querySelectorAll('.link-card');
            let categoryHasResults = false;
            
            categoryLinks.forEach(link => {
                const title = link.querySelector('.link-title').textContent.toLowerCase();
                const url = link.href.toLowerCase();
                
                if (title.includes(query) || url.includes(query)) {
                    link.style.display = 'block';
                    categoryHasResults = true;
                    hasResults = true;
                } else {
                    link.style.display = 'none';
                }
            });
            
            category.style.display = categoryHasResults ? 'block' : 'none';
        });
        
        if (!hasResults) {
            this.showNoResults();
        }
    }
    
    showAllCategories() {
        document.querySelectorAll('.category').forEach(category => {
            category.style.display = 'block';
        });
        
        document.querySelectorAll('.link-card').forEach(link => {
            link.style.display = 'block';
        });
    }
    
    showNoResults() {
        document.querySelectorAll('.category').forEach(category => {
            category.style.display = 'none';
        });
    }
}

// 性能优化 - 图片懒加载（如果后续添加图标）
class LazyLoader {
    constructor() {
        this.observer = new IntersectionObserver(this.handleIntersection.bind(this));
        this.init();
    }
    
    init() {
        // 观察所有链接卡片，用于懒加载
        document.querySelectorAll('.link-card').forEach(card => {
            this.observer.observe(card);
        });
    }
    
    handleIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // 当元素进入视口时，可以在这里加载图标或其他资源
                entry.target.classList.add('loaded');
                this.observer.unobserve(entry.target);
            }
        });
    }
}

// 初始化应用
document.addEventListener('DOMContentLoaded', () => {
    // 初始化各个管理器
    new IconManager();
    new ThemeManager();
    new NavigationManager();
    new SearchManager();
    new LazyLoader();
    
    // 添加页面加载动画
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
    
    // 添加键盘快捷键支持
    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + K 聚焦搜索框
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            const searchInput = document.querySelector('.search-input');
            if (searchInput) {
                searchInput.focus();
            }
        }
        
        // ESC 清空搜索
        if (e.key === 'Escape') {
            const searchInput = document.querySelector('.search-input');
            if (searchInput) {
                searchInput.value = '';
                searchInput.blur();
                document.querySelector('.search-results').style.display = 'none';
                new SearchManager().showAllCategories();
            }
        }
    });
});

// 导出供其他模块使用
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        ThemeManager,
        NavigationManager,
        SearchManager,
        LazyLoader
    };
}