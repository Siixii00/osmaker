const PWAManager = {
  currentTheme: 'light',
  currentPage: 'designer',
  currentApp: null,
  settings: {
    apiEndpoint: 'https://api.openai.com/v1',
    apiKey: '',
    modelName: 'gpt-4o',
    temperature: 0.7
  },
  lorebook: [],
  plugins: [],
  apps: [
    { id: 'chat', name: 'Chat', icon: 'chat', color: 'blue-500', page: 'messages' },
    { id: 'books', name: 'Books', icon: 'menu_book', color: 'amber-500', page: 'books' },
    { id: 'settings', name: 'Settings', icon: 'settings', color: 'orange-500', page: 'settings' }
  ],
  widgets: [],
  availableWidgets: [
    { id: 'clock', name: '時鐘', icon: 'schedule', color: 'gray-700', size: 'small', description: '顯示當前時間' },
    { id: 'weather', name: '天氣', icon: 'partly_cloudy_day', color: 'blue-400', size: 'medium', description: '天氣預報 widget' },
    { id: 'music', name: '音樂', icon: 'music_note', color: 'pink-500', size: 'medium', description: '音樂播放控制' },
    { id: 'calendar', name: '行事曆', icon: 'calendar_today', color: 'red-500', size: 'medium', description: '今日行程' },
    { id: 'notes', name: '筆記', icon: 'note', color: 'amber-400', size: 'small', description: '快速筆記' },
    { id: 'tasks', name: '待辦', icon: 'checklist', color: 'green-500', size: 'medium', description: '待辦事項' },
    { id: 'photos', name: '照片', icon: 'photo', color: 'purple-500', size: 'large', description: '照片輪播' },
    { id: 'quote', name: '語錄', icon: 'format_quote', color: 'indigo-500', size: 'small', description: '每日語錄' },
    { id: 'battery', name: '電量', icon: 'battery_full', color: 'green-600', size: 'small', description: '電池狀態' },
    { id: 'steps', name: '步數', icon: 'directions_walk', color: 'teal-500', size: 'small', description: '健康步數' },
    { id: 'reminders', name: '提醒', icon: 'notifications', color: 'orange-400', size: 'medium', description: '提醒事项' },
    { id: 'worldclock', name: '世界時鐘', icon: 'public', color: 'blue-600', size: 'medium', description: '多城市時間' }
  ],
  libraryItems: [],
  availableFeatures: [
    { 
      id: 'openai-api', 
      name: 'OpenAI API', 
      icon: 'api', 
      color: 'purple-500',
      description: '連接到 OpenAI 兼容 API，支援 GPT-4、Claude 等模型',
      category: 'Backend'
    },
    { 
      id: 'github-backup', 
      name: 'GitHub Backup', 
      icon: 'cloud_upload', 
      color: 'gray-700',
      description: '自動將聊天紀錄推送到 GitHub 儲存庫備份',
      category: 'Backend'
    },
    { 
      id: 'local-storage', 
      name: 'Local Storage', 
      icon: 'storage', 
      color: 'teal-500',
      description: '本地儲存聊天紀錄和設定',
      category: 'Frontend'
    },
    { 
      id: 'push-notifications', 
      name: 'Push Notifications', 
      icon: 'notifications', 
      color: 'red-500',
      description: '接收即時通知提醒',
      category: 'Frontend'
    },
    { 
      id: 'dark-mode', 
      name: 'Dark Mode', 
      icon: 'dark_mode', 
      color: 'indigo-500',
      description: '深色模式主題切換',
      category: 'Frontend'
    },
    { 
      id: 'analytics', 
      name: 'Analytics', 
      icon: 'analytics', 
      color: 'green-500',
      description: '使用統計和分析報告',
      category: 'Backend'
    },
    { 
      id: 'export-pdf', 
      name: 'Export PDF', 
      icon: 'picture_as_pdf', 
      color: 'orange-600',
      description: '將聊天紀錄匯出為 PDF',
      category: 'Frontend'
    },
    { 
      id: 'voice-input', 
      name: 'Voice Input', 
      icon: 'mic', 
      color: 'pink-500',
      description: '語音輸入支援',
      category: 'Frontend'
    }
  ],
  
  init() {
    this.loadSettings();
    this.loadLorebook();
    this.loadPlugins();
    this.loadLibraryItems();
    this.loadWidgets();
    this.setupEventListeners();
    this.applyTheme(this.currentTheme);
    this.updateCounts();
    this.switchPage('designer');
    this.renderHomePreview();
    this.updateLibrarySidebar();
    this.updateWidgetSidebar();
  },
  
  renderHomePreview() {
    const previewContent = document.getElementById('preview-content');
    const previewDock = document.getElementById('preview-dock');
    if (!previewContent) return;
    
    let html = `<div class="grid grid-cols-3 gap-x-4 gap-y-6">`;
    
    this.apps.forEach(app => {
      html += `
        <div class="flex flex-col items-center gap-2 group cursor-pointer" onclick="PWAManager.openApp('${app.id}')">
          <div class="w-[60px] h-[60px] bg-${app.color} rounded-[14px] flex items-center justify-center text-white shadow-lg group-active:scale-95 transition-transform duration-200">
            <span class="material-symbols-outlined text-[32px]">${app.icon}</span>
          </div>
          <span class="text-white text-[11px] font-medium">${app.name}</span>
        </div>
      `;
    });
    
    html += '</div>';
    previewContent.innerHTML = html;
    
    // Update Dock
    if (previewDock) {
      let dockHtml = '<div class="h-24 w-full bg-white/20 backdrop-blur-2xl rounded-[32px] border border-white/30 flex items-center justify-around px-4 shadow-xl">';
      
      this.apps.slice(0, 4).forEach(app => {
        dockHtml += `
          <div class="w-[56px] h-[56px] bg-white rounded-[13px] flex items-center justify-center shadow-md active:scale-90 transition-transform cursor-pointer" onclick="PWAManager.openApp('${app.id}')">
            <span class="material-symbols-outlined text-${app.color === 'blue-500' ? 'blue-600' : app.color === 'amber-500' ? 'amber-600' : 'orange-600'} text-[28px]">${app.icon}</span>
          </div>
        `;
      });
      
      dockHtml += '</div>';
      previewDock.innerHTML = dockHtml;
    }
  },
  
  openApp(appId) {
    const app = this.apps.find(a => a.id === appId);
    if (!app) return;
    
    this.currentApp = appId;
    this.renderAppContent(appId);
  },
  
  renderAppContent(appId) {
    const previewContent = document.getElementById('preview-content');
    if (!previewContent) return;
    
    switch(appId) {
      case 'chat':
        previewContent.innerHTML = this.getChatPreview();
        break;
      case 'books':
        previewContent.innerHTML = this.getBooksPreview();
        break;
      case 'settings':
        previewContent.innerHTML = this.getSettingsPreview();
        break;
      default:
        this.renderHomePreview();
    }
  },
  
  getChatPreview() {
    return `
      <div class="flex flex-col h-full">
        <div class="flex items-center justify-between mb-4 pb-2 border-b border-white/20">
          <button onclick="PWAManager.renderHomePreview()" class="text-white/80 hover:text-white">
            <span class="material-symbols-outlined text-[20px]">chevron_left</span>
          </button>
          <span class="text-white font-semibold">Chat</span>
          <div class="w-5"></div>
        </div>
        <div class="flex-1 space-y-3 overflow-y-auto">
          <div class="bg-white/20 backdrop-blur rounded-2xl rounded-bl-sm px-4 py-3 text-white max-w-[80%]">
            <p class="text-sm">Hello! How can I help you today?</p>
          </div>
          <div class="bg-blue-500 rounded-2xl rounded-br-sm px-4 py-3 text-white max-w-[80%] ml-auto">
            <p class="text-sm">I need help with my PWA design.</p>
          </div>
          <div class="bg-white/20 backdrop-blur rounded-2xl rounded-bl-sm px-4 py-3 text-white max-w-[80%]">
            <p class="text-sm">Sure! What would you like to customize?</p>
          </div>
        </div>
        <div class="mt-4 flex items-center gap-2">
          <div class="flex-1 bg-white/20 rounded-full px-4 py-2">
            <span class="text-white/60 text-sm">Type a message...</span>
          </div>
          <button class="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white">
            <span class="material-symbols-outlined text-[20px]">send</span>
          </button>
        </div>
      </div>
    `;
  },
  
  getSettingsPreview() {
    return `
      <div class="flex flex-col h-full">
        <div class="flex items-center justify-between mb-4 pb-2 border-b border-white/20">
          <button onclick="PWAManager.renderHomePreview()" class="text-white/80 hover:text-white">
            <span class="material-symbols-outlined text-[20px]">chevron_left</span>
          </button>
          <span class="text-white font-semibold">Settings</span>
          <div class="w-5"></div>
        </div>
        <div class="space-y-3 overflow-y-auto">
          <div class="bg-white/20 backdrop-blur rounded-xl p-3">
            <div class="flex items-center justify-between">
              <span class="text-white text-sm">Dark Mode</span>
              <div class="w-10 h-6 bg-white/30 rounded-full relative">
                <div class="absolute left-1 top-1 w-4 h-4 bg-white rounded-full"></div>
              </div>
            </div>
          </div>
          <div class="bg-white/20 backdrop-blur rounded-xl p-3">
            <div class="flex items-center justify-between">
              <span class="text-white text-sm">Notifications</span>
              <div class="w-10 h-6 bg-blue-500 rounded-full relative">
                <div class="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
              </div>
            </div>
          </div>
          <div class="bg-white/20 backdrop-blur rounded-xl p-3">
            <div class="flex items-center justify-between">
              <span class="text-white text-sm">Language</span>
              <span class="text-white/60 text-sm">English</span>
            </div>
          </div>
          <div class="bg-white/20 backdrop-blur rounded-xl p-3">
            <div class="flex items-center justify-between">
              <span class="text-white text-sm">About</span>
              <span class="material-symbols-outlined text-white/60 text-[18px]">chevron_right</span>
            </div>
          </div>
        </div>
      </div>
    `;
  },
  
  updateCounts() {
    const lorebookCount = this.lorebook.filter(e => e.enabled !== false).length;
    const pluginsCount = this.plugins.length;
    
    const sidebarLorebook = document.getElementById('sidebar-lorebook-count');
    const sidebarPlugins = document.getElementById('sidebar-plugins-count');
    const previewLorebook = document.getElementById('preview-lorebook-count');
    const previewPlugins = document.getElementById('preview-plugins-count');
    
    if (sidebarLorebook) sidebarLorebook.textContent = lorebookCount;
    if (sidebarPlugins) sidebarPlugins.textContent = pluginsCount;
    if (previewLorebook) previewLorebook.textContent = lorebookCount;
    if (previewPlugins) previewPlugins.textContent = pluginsCount;
  },
  
  loadSettings() {
    const saved = localStorage.getItem('pwa-settings');
    if (saved) {
      this.settings = { ...this.settings, ...JSON.parse(saved) };
    }
    const theme = localStorage.getItem('pwa-theme');
    if (theme) {
      this.currentTheme = theme;
    }
  },
  
  saveSettings() {
    localStorage.setItem('pwa-settings', JSON.stringify(this.settings));
    this.showToast('Settings saved');
  },
  
  loadLorebook() {
    const saved = localStorage.getItem('pwa-lorebook');
    if (saved) {
      this.lorebook = JSON.parse(saved);
    }
  },
  
  saveLorebook() {
    localStorage.setItem('pwa-lorebook', JSON.stringify(this.lorebook));
    this.updateCounts();
    if (this.currentPage === 'designer') {
      this.renderHomePreview();
    }
    this.showToast('Lorebook saved');
  },
  
  loadPlugins() {
    const saved = localStorage.getItem('pwa-plugins');
    if (saved) {
      this.plugins = JSON.parse(saved);
    }
  },
  
  savePlugins() {
    localStorage.setItem('pwa-plugins', JSON.stringify(this.plugins));
    this.updateCounts();
  },
  
  loadLibraryItems() {
    const saved = localStorage.getItem('pwa-library');
    if (saved) {
      this.libraryItems = JSON.parse(saved);
    }
  },
  
  saveLibraryItems() {
    localStorage.setItem('pwa-library', JSON.stringify(this.libraryItems));
    this.updateLibrarySidebar();
  },
  
  setupEventListeners() {
    document.querySelectorAll('.nav-page-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const page = btn.getAttribute('data-page');
        this.switchPage(page);
      });
    });
  },
  
switchPage(page) {
    this.currentPage = page;
    this.currentApp = null;
    
    document.querySelectorAll('.nav-page-btn').forEach(btn => {
      btn.classList.remove('text-primary', 'bg-white', 'dark:bg-white/10', 'shadow-sm');
      btn.classList.add('text-on-surface-variant', 'dark:text-white/60');
      if (btn.getAttribute('data-page') === page) {
        btn.classList.add('text-primary', 'bg-white', 'dark:bg-white/10', 'shadow-sm');
        btn.classList.remove('text-on-surface-variant', 'dark:text-white/60');
      }
    });
    
    const rightSidebar = document.getElementById('right-sidebar');
    const previewContainer = document.getElementById('preview-container');
    const fullpageContent = document.getElementById('fullpage-content');
    
    if (page === 'lorebook' || page === 'plugins') {
      if (previewContainer) previewContainer.classList.add('hidden');
      if (fullpageContent) {
        fullpageContent.classList.remove('hidden');
        fullpageContent.innerHTML = page === 'lorebook' ? this.getLorebookFullPage() : this.getPluginsFullPage();
      }
      if (rightSidebar) rightSidebar.classList.add('hidden');
    } else {
      if (previewContainer) previewContainer.classList.remove('hidden');
      if (fullpageContent) fullpageContent.classList.add('hidden');
      if (rightSidebar) {
        rightSidebar.classList.remove('hidden');
        rightSidebar.innerHTML = this.getRightSidebarContent(page);
      }
      this.renderHomePreview();
    }
    
    this.bindPageEvents(page);
  },
  
  getRightSidebarContent(page) {
    switch(page) {
      case 'lorebook':
        return this.getLorebookSidebar();
      case 'plugins':
        return this.getPluginsSidebar();
      default:
        return this.getDesignerSidebar();
    }
  },
  
  getBooksPreview() {
    const enabledEntries = this.lorebook.filter(e => e.enabled !== false);
    return `
      <div class="flex flex-col h-full">
        <div class="flex items-center justify-between mb-4 pb-2 border-b border-white/20">
          <button onclick="PWAManager.renderHomePreview()" class="text-white/80 hover:text-white">
            <span class="material-symbols-outlined text-[20px]">chevron_left</span>
          </button>
          <span class="text-white font-semibold">Books</span>
          <div class="w-5"></div>
        </div>
        <p class="text-white/80 text-sm mb-4">世界書條目卡片展示</p>
        <div class="flex-1 space-y-3 overflow-y-auto">
          ${enabledEntries.map(entry => `
            <div class="bg-white/90 rounded-xl p-3 shadow-lg">
              <div class="flex items-start gap-2">
                <div class="w-8 h-8 rounded-lg bg-amber-500 flex items-center justify-center shrink-0">
                  <span class="material-symbols-outlined text-white text-[16px]">bookmark</span>
                </div>
                <div class="flex-1 min-w-0">
                  <p class="font-semibold text-gray-800 text-sm truncate">${entry.keyword || entry.key || '未命名'}</p>
                  <p class="text-xs text-gray-600 line-clamp-2 mt-1">${entry.content || entry.text || ''}</p>
                </div>
              </div>
            </div>
          `).join('')}
          ${enabledEntries.length === 0 ? `
            <div class="bg-white/20 rounded-xl p-4 text-center">
              <p class="text-white/60 text-sm">尚無條目</p>
            </div>
          ` : ''}
        </div>
      </div>
    `;
  },
  
  getDesignerSidebar() {
    return `
      <div class="p-6 space-y-8">
        <div class="p-4 bg-primary/5 dark:bg-primary/10 rounded-2xl border-[0.5px] border-primary/20">
          <h3 class="font-semibold text-[15px] mb-3 flex items-center gap-2 dark:text-white">
            <span class="material-symbols-outlined text-primary text-[20px]">dashboard</span>
            Project Dashboard
          </h3>
          <div class="space-y-2 mb-4">
            <div class="flex justify-between text-[13px]">
              <span class="text-on-surface-variant dark:text-white/60">Active Apps</span>
              <span class="font-bold dark:text-white">3</span>
            </div>
            <div class="flex justify-between text-[13px]">
              <span class="text-on-surface-variant dark:text-white/60">Lorebook Entries</span>
              <span class="font-bold dark:text-white">${this.lorebook.length}</span>
            </div>
            <div class="flex justify-between text-[13px]">
              <span class="text-on-surface-variant dark:text-white/60">Plugins</span>
              <span class="font-bold dark:text-white">${this.plugins.length}</span>
            </div>
          </div>
          <button class="w-full py-2.5 bg-primary text-white rounded-xl font-semibold shadow-sm hover:opacity-90 transition-all" onclick="PWAManager.deployProject()">
            Global Publish
          </button>
        </div>

        <div>
          <h2 class="font-semibold mb-4 dark:text-white">Home Screen Settings</h2>
          <div class="space-y-6">
            <div class="flex flex-col gap-3">
              <label class="text-xs font-semibold text-on-surface-variant dark:text-white/40 uppercase tracking-wider">Background Style</label>
              <div class="bg-surface-container dark:bg-white/5 p-3 rounded-xl flex items-center justify-between cursor-pointer hover:bg-surface-container-high dark:hover:bg-white/10 transition-colors">
                <span class="dark:text-white/80">Gradients</span>
                <span class="material-symbols-outlined text-on-surface-variant dark:text-white/40">chevron_right</span>
              </div>
            </div>
            <div class="flex flex-col gap-3">
              <label class="text-xs font-semibold text-on-surface-variant dark:text-white/40 uppercase tracking-wider">Project Name</label>
              <input id="project-name" class="bg-surface-container dark:bg-white/10 dark:text-white border-0 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary w-full" type="text" value="Personal Workspace">
            </div>
          </div>
        </div>

        <div>
          <h2 class="font-semibold mb-4 dark:text-white">Branding</h2>
          <div class="space-y-4">
            <div class="flex items-center justify-between group cursor-pointer p-2 -mx-2 hover:bg-surface-container dark:hover:bg-white/5 rounded-lg transition-all">
              <div class="flex items-center gap-3">
                <div class="w-8 h-8 rounded-full bg-[#60a5fa] shadow-inner"></div>
                <div class="flex flex-col">
                  <span class="font-medium dark:text-white/80">Primary Accent</span>
                  <span class="text-[11px] text-on-surface-variant dark:text-white/40 font-mono">#60A5FA</span>
                </div>
              </div>
              <span class="material-symbols-outlined text-on-surface-variant dark:text-white/40 group-hover:text-primary transition-colors">colorize</span>
            </div>
          </div>
        </div>
      </div>
    `;
  },
  
  getLorebookSidebar() {
    return '';
  },
  
  getLorebookFullPage() {
    return `
      <div class="p-8 max-w-4xl mx-auto">
        <div class="mb-8">
          <h2 class="text-3xl font-bold dark:text-white mb-2">Lorebook</h2>
          <p class="text-on-surface-variant dark:text-white/60">世界書設定，定義 AI 角色的背景知識和世界觀。</p>
        </div>
        
        <div class="grid grid-cols-2 gap-4 mb-6">
          <button onclick="PWAManager.showImportLorebookModal()" class="py-4 bg-primary text-white rounded-2xl font-semibold hover:opacity-90 transition-all flex items-center justify-center gap-2 shadow-lg">
            <span class="material-symbols-outlined text-[24px]">upload_file</span>
            從電腦導入世界書
          </button>
          
          <button onclick="PWAManager.addLorebookEntry()" class="py-4 bg-surface-container dark:bg-white/10 text-on-surface dark:text-white rounded-2xl font-medium hover:bg-surface-container-high dark:hover:bg-white/20 transition-all flex items-center justify-center gap-2 border border-outline-variant dark:border-white/10">
            <span class="material-symbols-outlined text-[24px]">add</span>
            新增條目
          </button>
        </div>
        
        <div class="bg-surface-container-lowest dark:bg-white/5 rounded-2xl p-6 border border-outline-variant dark:border-white/10 mb-6">
          <div class="flex justify-between items-center mb-4">
            <h3 class="font-semibold dark:text-white">當前世界</h3>
            <span class="text-sm text-on-surface-variant dark:text-white/60">${this.lorebook.length} 個條目</span>
          </div>
          <div class="flex items-center gap-4">
            <div class="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
              <span class="material-symbols-outlined text-primary text-2xl">auto_stories</span>
            </div>
            <div>
              <p class="font-semibold dark:text-white">已啟用條目: ${this.lorebook.filter(e => e.enabled !== false).length}</p>
              <p class="text-sm text-on-surface-variant dark:text-white/60">這些條目將在對話中被自動注入</p>
            </div>
          </div>
        </div>
        
        <div class="bg-surface-container-lowest dark:bg-white/5 rounded-2xl border border-outline-variant dark:border-white/10 overflow-hidden">
          <div class="p-4 border-b border-outline-variant dark:border-white/10">
            <h3 class="font-semibold dark:text-white">條目列表</h3>
          </div>
          
          <div id="lorebook-entries-list">
            ${this.lorebook.map((entry, index) => `
              <div class="flex items-center justify-between p-4 border-b border-outline-variant dark:border-white/10 hover:bg-surface-container dark:hover:bg-white/5 transition-colors cursor-pointer group" onclick="PWAManager.editLorebookEntry(${index})">
                <div class="flex-1">
                  <div class="flex items-center gap-2 mb-1">
                    <span class="font-semibold group-hover:text-primary transition-colors dark:text-white">${entry.keyword || entry.key || '未命名'}</span>
                    <span class="bg-secondary-container px-2 py-0.5 rounded-full text-xs text-on-secondary-container">#${index + 1}</span>
                    ${entry.enabled === false ? '<span class="bg-error-container/50 px-2 py-0.5 rounded-full text-xs text-error">已停用</span>' : ''}
                  </div>
                  <p class="text-sm text-on-surface-variant dark:text-white/60 line-clamp-1">${entry.content || entry.text || '無內容'}</p>
                </div>
                <div class="flex items-center gap-2">
                  <button onclick="event.stopPropagation(); PWAManager.toggleLorebookEntry(${index})" class="p-2 rounded-lg hover:bg-surface-container-high dark:hover:bg-white/10 text-on-surface-variant dark:text-white/60">
                    <span class="material-symbols-outlined text-[20px]">${entry.enabled !== false ? 'visibility' : 'visibility_off'}</span>
                  </button>
                  <button onclick="event.stopPropagation(); PWAManager.removeLorebookEntry(${index})" class="p-2 rounded-lg hover:bg-error/10 text-error">
                    <span class="material-symbols-outlined text-[20px]">delete</span>
                  </button>
                  <span class="material-symbols-outlined text-on-surface-variant dark:text-white/40">chevron_right</span>
                </div>
              </div>
            `).join('')}
            ${this.lorebook.length === 0 ? `
              <div class="p-12 text-center">
                <span class="material-symbols-outlined text-6xl text-on-surface-variant dark:text-white/30 mb-4">menu_book</span>
                <p class="text-on-surface-variant dark:text-white/60 mb-4">尚無條目</p>
                <p class="text-sm text-on-surface-variant dark:text-white/40">請從電腦導入或新增條目</p>
              </div>
            ` : ''}
          </div>
        </div>
        
        ${this.lorebook.length > 0 ? `
          <div class="mt-6 flex gap-4">
            <button onclick="PWAManager.exportLorebook()" class="flex-1 py-3 bg-surface-container dark:bg-white/10 text-on-surface dark:text-white rounded-xl font-medium flex items-center justify-center gap-2">
              <span class="material-symbols-outlined">download</span>
              匯出世界書
            </button>
          </div>
        ` : ''}
        
        <div class="mt-8 bg-secondary-container/30 dark:bg-white/5 rounded-2xl p-4 flex gap-4 items-center">
          <div class="w-12 h-12 rounded-full bg-surface-container-lowest dark:bg-white/10 flex items-center justify-center shrink-0">
            <span class="material-symbols-outlined text-primary">help_outline</span>
          </div>
          <div>
            <h4 class="font-semibold dark:text-white mb-1">需要幫助？</h4>
            <p class="text-sm text-on-surface-variant dark:text-white/60">世界書條目會根據關鍵字自動注入到對話上下文中，幫助 AI 更好地理解角色和世界觀。</p>
          </div>
        </div>
      </div>
    `;
  },
  
  getPluginsSidebar() {
    return '';
  },
  
  getPluginsFullPage() {
    const frontendPlugins = this.plugins.filter(p => p.target === 'frontend');
    const memoryPlugins = this.plugins.filter(p => p.target === 'memory');
    const otherPlugins = this.plugins.filter(p => p.target === 'other' || !p.target);
    
    return `
      <div class="p-8 max-w-4xl mx-auto">
        <div class="mb-8">
          <h2 class="text-3xl font-bold dark:text-white mb-2">Plugins</h2>
          <p class="text-on-surface-variant dark:text-white/60">管理外掛，選擇安裝位置和用途。</p>
        </div>
        
        <button onclick="PWAManager.showInstallPluginModal()" class="w-full py-4 bg-primary text-white rounded-2xl font-semibold hover:opacity-90 transition-all flex items-center justify-center gap-2 shadow-lg mb-8">
          <span class="material-symbols-outlined text-[24px]">add_circle</span>
          安裝新外掛
        </button>
        
        <div class="grid grid-cols-3 gap-4 mb-8">
          <div class="bg-blue-500/10 dark:bg-blue-500/20 rounded-2xl p-6 text-center border border-blue-500/20">
            <span class="material-symbols-outlined text-4xl text-blue-500 mb-2">apps</span>
            <p class="text-2xl font-bold dark:text-white">${frontendPlugins.length}</p>
            <p class="text-sm text-on-surface-variant dark:text-white/60">前端應用程式</p>
          </div>
          <div class="bg-purple-500/10 dark:bg-purple-500/20 rounded-2xl p-6 text-center border border-purple-500/20">
            <span class="material-symbols-outlined text-4xl text-purple-500 mb-2">psychology</span>
            <p class="text-2xl font-bold dark:text-white">${memoryPlugins.length}</p>
            <p class="text-sm text-on-surface-variant dark:text-white/60">後端記憶系統</p>
          </div>
          <div class="bg-emerald-500/10 dark:bg-emerald-500/20 rounded-2xl p-6 text-center border border-emerald-500/20">
            <span class="material-symbols-outlined text-4xl text-emerald-500 mb-2">extension</span>
            <p class="text-2xl font-bold dark:text-white">${otherPlugins.length}</p>
            <p class="text-sm text-on-surface-variant dark:text-white/60">其他系統</p>
          </div>
        </div>
        
        <div class="space-y-6">
          <div class="bg-surface-container-lowest dark:bg-white/5 rounded-2xl border border-outline-variant dark:border-white/10 overflow-hidden">
            <div class="p-4 border-b border-outline-variant dark:border-white/10 flex items-center gap-2">
              <span class="material-symbols-outlined text-blue-500">apps</span>
              <h3 class="font-semibold dark:text-white">前端應用程式</h3>
              <span class="text-sm text-on-surface-variant dark:text-white/60">作為 PWA 應用程式的一部分</span>
            </div>
            <div class="divide-y divide-outline-variant dark:divide-white/10">
              ${frontendPlugins.map(plugin => `
                <div class="p-4 flex items-center justify-between hover:bg-surface-container dark:hover:bg-white/5 transition-colors">
                  <div class="flex items-center gap-3">
                    <div class="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
                      <span class="material-symbols-outlined text-blue-500 text-2xl">${plugin.icon || 'apps'}</span>
                    </div>
                    <div>
                      <p class="font-semibold dark:text-white">${plugin.name}</p>
                      <p class="text-sm text-on-surface-variant dark:text-white/60">${plugin.version || 'v1.0.0'}</p>
                    </div>
                  </div>
                  <div class="ios-toggle ${plugin.enabled ? 'active' : ''}" onclick="PWAManager.togglePlugin(${this.plugins.indexOf(plugin)})"></div>
                </div>
              `).join('')}
              ${frontendPlugins.length === 0 ? '<p class="p-8 text-center text-on-surface-variant dark:text-white/40">尚無前端外掛</p>' : ''}
            </div>
          </div>
          
          <div class="bg-surface-container-lowest dark:bg-white/5 rounded-2xl border border-outline-variant dark:border-white/10 overflow-hidden">
            <div class="p-4 border-b border-outline-variant dark:border-white/10 flex items-center gap-2">
              <span class="material-symbols-outlined text-purple-500">psychology</span>
              <h3 class="font-semibold dark:text-white">後端記憶系統</h3>
              <span class="text-sm text-on-surface-variant dark:text-white/60">用於 AI 記憶和上下文管理</span>
            </div>
            <div class="divide-y divide-outline-variant dark:divide-white/10">
              ${memoryPlugins.map(plugin => `
                <div class="p-4 flex items-center justify-between hover:bg-surface-container dark:hover:bg-white/5 transition-colors">
                  <div class="flex items-center gap-3">
                    <div class="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center">
                      <span class="material-symbols-outlined text-purple-500 text-2xl">${plugin.icon || 'psychology'}</span>
                    </div>
                    <div>
                      <p class="font-semibold dark:text-white">${plugin.name}</p>
                      <p class="text-sm text-on-surface-variant dark:text-white/60">${plugin.version || 'v1.0.0'}</p>
                    </div>
                  </div>
                  <div class="ios-toggle ${plugin.enabled ? 'active' : ''}" onclick="PWAManager.togglePlugin(${this.plugins.indexOf(plugin)})"></div>
                </div>
              `).join('')}
              ${memoryPlugins.length === 0 ? '<p class="p-8 text-center text-on-surface-variant dark:text-white/40">尚無記憶系統外掛</p>' : ''}
            </div>
          </div>
          
          <div class="bg-surface-container-lowest dark:bg-white/5 rounded-2xl border border-outline-variant dark:border-white/10 overflow-hidden">
            <div class="p-4 border-b border-outline-variant dark:border-white/10 flex items-center gap-2">
              <span class="material-symbols-outlined text-emerald-500">extension</span>
              <h3 class="font-semibold dark:text-white">其他系統</h3>
              <span class="text-sm text-on-surface-variant dark:text-white/60">其他用途或自訂整合</span>
            </div>
            <div class="divide-y divide-outline-variant dark:divide-white/10">
              ${otherPlugins.map(plugin => `
                <div class="p-4 flex items-center justify-between hover:bg-surface-container dark:hover:bg-white/5 transition-colors">
                  <div class="flex items-center gap-3">
                    <div class="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center">
                      <span class="material-symbols-outlined text-emerald-500 text-2xl">${plugin.icon || 'extension'}</span>
                    </div>
                    <div>
                      <p class="font-semibold dark:text-white">${plugin.name}</p>
                      <p class="text-sm text-on-surface-variant dark:text-white/60">${plugin.version || 'v1.0.0'}</p>
                    </div>
                  </div>
                  <div class="ios-toggle ${plugin.enabled ? 'active' : ''}" onclick="PWAManager.togglePlugin(${this.plugins.indexOf(plugin)})"></div>
                </div>
              `).join('')}
              ${otherPlugins.length === 0 ? '<p class="p-8 text-center text-on-surface-variant dark:text-white/40">尚無其他系統外掛</p>' : ''}
            </div>
          </div>
        </div>
      </div>
    `;
  },
  
  bindPageEvents(page) {
    setTimeout(() => {
      if (page === 'lorebook') {
        document.querySelectorAll('[data-entry-key]').forEach(input => {
          input.addEventListener('change', (e) => {
            const index = parseInt(e.target.getAttribute('data-entry-key'));
            if (this.lorebook[index]) {
              this.lorebook[index].keyword = e.target.value;
              this.lorebook[index].key = e.target.value;
              this.saveLorebook();
            }
          });
        });
      }
    }, 100);
  },
  
  updatePreview(page) {
    const previewContent = document.getElementById('preview-content');
    if (!previewContent) return;
    
    switch(page) {
      case 'lorebook':
        previewContent.innerHTML = this.getLorebookPreview();
        break;
      case 'plugins':
        previewContent.innerHTML = this.getPluginsPreview();
        break;
      default:
        previewContent.innerHTML = this.getHomePreview();
    }
  },
  
  getHomePreview() {
    return `
      <div class="grid grid-cols-2 gap-4 mb-8">
        <div class="aspect-square bg-white/20 backdrop-blur-xl rounded-[28px] p-4 flex flex-col justify-between border border-white/30 text-white shadow-lg">
          <span class="material-symbols-outlined text-[32px]">trending_up</span>
          <div>
            <p class="text-[12px] opacity-80">Total Users</p>
            <p class="text-[20px] font-bold">12.4k</p>
          </div>
        </div>
        <div class="aspect-square bg-white/20 backdrop-blur-xl rounded-[28px] p-4 flex flex-col justify-between border border-white/30 text-white shadow-lg">
          <span class="material-symbols-outlined text-[32px]">cloud_done</span>
          <div>
            <p class="text-[12px] opacity-80">Status</p>
            <p class="text-[20px] font-bold">Active</p>
          </div>
        </div>
      </div>
      <div class="grid grid-cols-4 gap-x-4 gap-y-6">
        <div class="flex flex-col items-center gap-2">
          <div class="w-[60px] h-[60px] bg-blue-500 rounded-[14px] flex items-center justify-center text-white shadow-lg">
            <span class="material-symbols-outlined text-[32px]">chat</span>
          </div>
          <span class="text-white text-[11px] font-medium">Messages</span>
        </div>
        <div class="flex flex-col items-center gap-2">
          <div class="w-[60px] h-[60px] bg-emerald-500 rounded-[14px] flex items-center justify-center text-white shadow-lg">
            <span class="material-symbols-outlined text-[32px]">grid_view</span>
          </div>
          <span class="text-white text-[11px] font-medium">Components</span>
        </div>
        <div class="flex flex-col items-center gap-2">
          <div class="w-[60px] h-[60px] bg-orange-500 rounded-[14px] flex items-center justify-center text-white shadow-lg">
            <span class="material-symbols-outlined text-[32px]">settings</span>
          </div>
          <span class="text-white text-[11px] font-medium">Settings</span>
        </div>
        <div class="flex flex-col items-center gap-2">
          <div class="w-[60px] h-[60px] bg-purple-500 rounded-[14px] flex items-center justify-center text-white shadow-lg">
            <span class="material-symbols-outlined text-[32px]">extension</span>
          </div>
          <span class="text-white text-[11px] font-medium">Plugins</span>
        </div>
      </div>
    `;
  },
  
  getLorebookPreview() {
    return `
      <div class="p-2">
        <div class="bg-white/20 backdrop-blur-xl rounded-2xl p-4 mb-4">
          <h3 class="text-white font-semibold mb-2">世界書預覽</h3>
          <p class="text-white/80 text-sm">共 ${this.lorebook.length} 個條目</p>
        </div>
        <div class="space-y-2 max-h-[300px] overflow-y-auto">
          ${this.lorebook.slice(0, 5).map(entry => `
            <div class="bg-white/20 backdrop-blur rounded-xl p-3">
              <p class="text-white font-medium text-sm">${entry.keyword || entry.key || '未命名'}</p>
              <p class="text-white/60 text-xs truncate">${entry.content || entry.text || ''}</p>
            </div>
          `).join('')}
          ${this.lorebook.length === 0 ? '<p class="text-center text-white/60 py-8 text-sm">尚無條目</p>' : ''}
        </div>
      </div>
    `;
  },
  
  getPluginsPreview() {
    const frontendCount = this.plugins.filter(p => p.target === 'frontend').length;
    const memoryCount = this.plugins.filter(p => p.target === 'memory').length;
    const otherCount = this.plugins.filter(p => p.target === 'other' || !p.target).length;
    
    return `
      <div class="p-2">
        <div class="grid grid-cols-3 gap-2 mb-4">
          <div class="bg-blue-500/30 backdrop-blur rounded-xl p-3 text-center">
            <p class="text-white text-xl font-bold">${frontendCount}</p>
            <p class="text-white/80 text-xs">前端</p>
          </div>
          <div class="bg-purple-500/30 backdrop-blur rounded-xl p-3 text-center">
            <p class="text-white text-xl font-bold">${memoryCount}</p>
            <p class="text-white/80 text-xs">記憶</p>
          </div>
          <div class="bg-emerald-500/30 backdrop-blur rounded-xl p-3 text-center">
            <p class="text-white text-xl font-bold">${otherCount}</p>
            <p class="text-white/80 text-xs">其他</p>
          </div>
        </div>
        <div class="bg-white/20 backdrop-blur rounded-xl p-3">
          <p class="text-white text-sm">已啟用: ${this.plugins.filter(p => p.enabled).length} / ${this.plugins.length}</p>
        </div>
      </div>
    `;
  },
  
  showImportLorebookModal() {
    this.showModal(`
      <div class="p-6">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-xl font-bold dark:text-white">導入世界書</h2>
          <button onclick="PWAManager.closeModal()" class="text-on-surface-variant hover:text-primary transition-colors">
            <span class="material-symbols-outlined">close</span>
          </button>
        </div>
        
        <div class="border-2 border-dashed border-outline-variant dark:border-white/20 rounded-xl p-8 text-center mb-4 cursor-pointer hover:bg-surface-container dark:hover:bg-white/5 transition-colors" onclick="document.getElementById('lorebook-file-input').click()">
          <span class="material-symbols-outlined text-4xl text-primary mb-2">upload_file</span>
          <p class="font-medium dark:text-white">點擊選擇檔案</p>
          <p class="text-sm text-on-surface-variant dark:text-white/60">支援 JSON、TXT 格式</p>
          <input type="file" id="lorebook-file-input" class="hidden" accept=".json,.txt" onchange="PWAManager.handleLorebookFile(this)">
        </div>
        
        <div class="bg-surface-container dark:bg-white/5 rounded-xl p-4">
          <h4 class="font-semibold mb-2 dark:text-white">支援格式：</h4>
          <ul class="text-sm text-on-surface-variant dark:text-white/60 space-y-1">
            <li>• JSON 陣列格式：[{"keyword": "...", "content": "..."}]</li>
            <li>• JSON 物件格式：{"entries": [...]}</li>
            <li>• SillyTavern 格式</li>
            <li>• TXT 每行一個條目</li>
          </ul>
        </div>
      </div>
    `);
  },
  
  handleLorebookFile(input) {
    const file = input.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        let data;
        const content = e.target.result;
        
        if (file.name.endsWith('.json')) {
          const parsed = JSON.parse(content);
          if (Array.isArray(parsed)) {
            data = parsed;
          } else if (parsed.entries && Array.isArray(parsed.entries)) {
            data = parsed.entries;
          } else if (parsed.data && Array.isArray(parsed.data)) {
            data = parsed.data;
          } else {
            data = [parsed];
          }
        } else {
          const lines = content.split('\n').filter(l => l.trim());
          data = lines.map(line => ({
            keyword: line.substring(0, 30),
            content: line,
            enabled: true
          }));
        }
        
        data = data.map(entry => ({
          keyword: entry.keyword || entry.key || entry.keys || entry.name || '',
          content: entry.content || entry.text || entry.value || entry.comment || '',
          enabled: entry.enabled !== false && entry.disable !== true,
          key: entry.keyword || entry.key || entry.keys || entry.name || ''
        }));
        
        this.lorebook = [...this.lorebook, ...data];
        this.saveLorebook();
        this.closeModal();
        this.switchPage('lorebook');
        this.showToast(`已導入 ${data.length} 個條目`);
      } catch (err) {
        console.error(err);
        this.showToast('檔案格式錯誤');
      }
    };
    reader.readAsText(file);
  },
  
  addLorebookEntry() {
    this.lorebook.push({
      keyword: '',
      content: '',
      enabled: true
    });
    this.saveLorebook();
    this.switchPage('lorebook');
  },
  
  editLorebookEntry(index) {
    const entry = this.lorebook[index];
    this.showModal(`
      <div class="p-6">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-xl font-bold dark:text-white">編輯條目</h2>
          <button onclick="PWAManager.closeModal()" class="text-on-surface-variant hover:text-primary transition-colors">
            <span class="material-symbols-outlined">close</span>
          </button>
        </div>
        
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-on-surface-variant dark:text-white/60 mb-2">關鍵字</label>
            <input type="text" id="edit-keyword" value="${entry.keyword || entry.key || ''}"
              class="w-full px-4 py-3 bg-surface-container dark:bg-white/5 rounded-xl border-none dark:text-white">
          </div>
          
          <div>
            <label class="block text-sm font-medium text-on-surface-variant dark:text-white/60 mb-2">內容</label>
            <textarea id="edit-content" rows="6"
              class="w-full px-4 py-3 bg-surface-container dark:bg-white/5 rounded-xl border-none dark:text-white resize-none">${entry.content || entry.text || ''}</textarea>
          </div>
          
          <div class="flex items-center justify-between">
            <span class="dark:text-white">啟用此條目</span>
            <div class="ios-toggle ${entry.enabled !== false ? 'active' : ''}" id="edit-enabled"></div>
          </div>
        </div>
        
        <div class="flex gap-3 mt-6">
          <button onclick="PWAManager.closeModal()" class="flex-1 py-3 bg-surface-container dark:bg-white/10 rounded-xl font-medium dark:text-white">
            取消
          </button>
          <button onclick="PWAManager.saveLorebookEdit(${index})" class="flex-1 py-3 bg-primary text-white rounded-xl font-semibold">
            儲存
          </button>
        </div>
      </div>
    `);
    
    setTimeout(() => {
      const toggle = document.getElementById('edit-enabled');
      if (toggle) {
        toggle.addEventListener('click', () => toggle.classList.toggle('active'));
      }
    }, 100);
  },
  
  saveLorebookEdit(index) {
    const keyword = document.getElementById('edit-keyword')?.value;
    const content = document.getElementById('edit-content')?.value;
    const enabled = document.getElementById('edit-enabled')?.classList.contains('active');
    
    this.lorebook[index] = {
      keyword: keyword,
      key: keyword,
      content: content,
      enabled: enabled
    };
    
    this.saveLorebook();
    this.closeModal();
    this.switchPage('lorebook');
  },
  
  toggleLorebookEntry(index) {
    this.lorebook[index].enabled = !this.lorebook[index].enabled;
    this.saveLorebook();
    this.switchPage('lorebook');
  },
  
  removeLorebookEntry(index) {
    this.lorebook.splice(index, 1);
    this.saveLorebook();
    this.switchPage('lorebook');
    this.showToast('已刪除條目');
  },
  
  exportLorebook() {
    const data = JSON.stringify(this.lorebook, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'lorebook-export.json';
    a.click();
    URL.revokeObjectURL(url);
    this.showToast('已匯出世界書');
  },
  
  showAddAppModal() {
    this.showModal(`
      <div class="p-6">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-xl font-bold dark:text-white">新增應用程式</h2>
          <button onclick="PWAManager.closeModal()" class="text-on-surface-variant hover:text-primary transition-colors">
            <span class="material-symbols-outlined">close</span>
          </button>
        </div>
        
        <div class="space-y-6">
          <div>
            <label class="block text-sm font-medium text-on-surface-variant dark:text-white/60 mb-2">應用程式名稱</label>
            <input type="text" id="new-app-name" placeholder="輸入名稱"
              class="w-full px-4 py-3 bg-surface-container dark:bg-white/5 rounded-xl border-none dark:text-white focus:ring-2 focus:ring-primary">
          </div>
          
          <div>
            <label class="block text-sm font-medium text-on-surface-variant dark:text-white/60 mb-3">選擇圖示</label>
            <div class="grid grid-cols-6 gap-2 max-h-[200px] overflow-y-auto p-2 bg-surface-container dark:bg-white/5 rounded-xl" id="icon-picker">
              ${this.getIconGrid()}
            </div>
            <input type="hidden" id="new-app-icon" value="star">
          </div>
          
          <div>
            <label class="block text-sm font-medium text-on-surface-variant dark:text-white/60 mb-3">選擇顏色</label>
            <div class="flex flex-wrap gap-2" id="color-picker">
              ${this.getColorGrid()}
            </div>
            <input type="hidden" id="new-app-color" value="blue-500">
          </div>
          
          <div class="bg-surface-container dark:bg-white/5 rounded-xl p-4">
            <h4 class="text-sm font-medium text-on-surface-variant dark:text-white/60 mb-3">預覽</h4>
            <div class="flex items-center justify-center">
              <div class="flex flex-col items-center gap-2">
                <div id="app-preview-icon" class="w-14 h-14 bg-blue-500 rounded-xl flex items-center justify-center shadow-lg">
                  <span class="material-symbols-outlined text-white text-2xl">star</span>
                </div>
                <span id="app-preview-name" class="text-on-surface dark:text-white text-sm font-medium">新應用</span>
              </div>
            </div>
          </div>
        </div>
        
        <div class="flex gap-3 mt-6">
          <button onclick="PWAManager.closeModal()" class="flex-1 py-3 bg-surface-container dark:bg-white/10 rounded-xl font-medium dark:text-white">
            取消
          </button>
          <button onclick="PWAManager.createApp()" class="flex-1 py-3 bg-primary text-white rounded-xl font-semibold">
            建立
          </button>
        </div>
      </div>
    `);
    
    this.bindIconPicker();
    this.bindColorPicker();
    this.bindAppNameInput();
  },
  
  getIconGrid() {
    const icons = [
      'star', 'favorite', 'home', 'person', 'group', 'settings',
      'chat', 'call', 'mail', 'calendar_today', 'schedule', 'alarm',
      'photo_camera', 'image', 'video_library', 'music_note', 'headphones', 'mic',
      'search', 'explore', 'map', 'location_on', 'flight', 'directions_car',
      'shopping_bag', 'local_mall', 'restaurant', 'local_cafe', 'local_bar', 'local_pizza',
      'book', 'menu_book', 'description', 'article', 'newspaper', 'school',
      'work', 'business', 'store', 'account_balance', 'gavel', 'analytics',
      'bar_chart', 'pie_chart', 'timeline', 'trending_up', 'savings', 'payments',
      'credit_card', 'account_balance_wallet', 'attach_money', 'receipt', 'inventory', 'inventory_2',
      'apps', 'extension', 'widgets', 'dashboard', 'view_carousel', 'grid_view',
      'notifications', 'notifications_active', 'campaign', 'badge', 'verified', 'workspace_premium',
      'lock', 'security', 'shield', 'vpn_key', 'fingerprint', 'admin_panel_settings',
      'cloud', 'cloud_upload', 'cloud_download', 'storage', 'backup', 'sync',
      'code', 'terminal', 'data_object', 'integration_instructions', 'api', 'developer_mode',
      'sports_esports', 'sports_soccer', 'sports_basketball', 'sports_tennis', 'fitness_center', 'pool',
      'palette', 'brush', 'draw', 'color_lens', 'light_mode', 'dark_mode',
      'smart_toy', 'psychology', 'auto_awesome', 'auto_fix', 'auto_awesome', 'bolt',
      'gamepad', 'sports_esports', 'casino', 'celebration', 'emoji_events', 'military_tech'
    ];
    
    return icons.map(icon => `
      <button type="button" onclick="PWAManager.selectIcon('${icon}')" 
        class="icon-btn w-10 h-10 rounded-lg flex items-center justify-center hover:bg-primary/20 transition-colors ${icon === 'star' ? 'bg-primary/20 ring-2 ring-primary' : ''}"
        data-icon="${icon}">
        <span class="material-symbols-outlined text-on-surface-variant dark:text-white/60">${icon}</span>
      </button>
    `).join('');
  },
  
  getColorGrid() {
    const colors = [
      { name: 'blue-500', bg: '#3b82f6' },
      { name: 'red-500', bg: '#ef4444' },
      { name: 'green-500', bg: '#22c55e' },
      { name: 'amber-500', bg: '#f59e0b' },
      { name: 'purple-500', bg: '#a855f7' },
      { name: 'pink-500', bg: '#ec4899' },
      { name: 'indigo-500', bg: '#6366f1' },
      { name: 'teal-500', bg: '#14b8a6' },
      { name: 'cyan-500', bg: '#06b6d4' },
      { name: 'orange-500', bg: '#f97316' },
      { name: 'emerald-500', bg: '#10b981' },
      { name: 'violet-500', bg: '#8b5cf6' }
    ];
    
    return colors.map(c => `
      <button type="button" onclick="PWAManager.selectColor('${c.name}')"
        class="color-btn w-10 h-10 rounded-full ring-2 ${c.name === 'blue-500' ? 'ring-primary ring-offset-2' : 'ring-transparent'} transition-all hover:scale-110"
        style="background-color: ${c.bg}"
        data-color="${c.name}">
      </button>
    `).join('');
  },
  
  bindIconPicker() {
    document.querySelectorAll('.icon-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.icon-btn').forEach(b => {
          b.classList.remove('bg-primary/20', 'ring-2', 'ring-primary');
        });
        btn.classList.add('bg-primary/20', 'ring-2', 'ring-primary');
      });
    });
  },
  
  bindColorPicker() {
    document.querySelectorAll('.color-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.color-btn').forEach(b => {
          b.classList.remove('ring-primary', 'ring-offset-2');
          b.classList.add('ring-transparent');
        });
        btn.classList.remove('ring-transparent');
        btn.classList.add('ring-primary', 'ring-offset-2');
      });
    });
  },
  
  bindAppNameInput() {
    const nameInput = document.getElementById('new-app-name');
    if (nameInput) {
      nameInput.addEventListener('input', (e) => {
        const previewName = document.getElementById('app-preview-name');
        if (previewName) {
          previewName.textContent = e.target.value || '新應用';
        }
      });
    }
  },
  
  selectIcon(icon) {
    document.getElementById('new-app-icon').value = icon;
    const previewIcon = document.getElementById('app-preview-icon');
    if (previewIcon) {
      previewIcon.querySelector('.material-symbols-outlined').textContent = icon;
    }
  },
  
  selectColor(color) {
    document.getElementById('new-app-color').value = color;
    const previewIcon = document.getElementById('app-preview-icon');
    if (previewIcon) {
      previewIcon.className = `w-14 h-14 bg-${color} rounded-xl flex items-center justify-center shadow-lg`;
    }
  },
  
  createApp() {
    const name = document.getElementById('new-app-name')?.value?.trim();
    const icon = document.getElementById('new-app-icon')?.value || 'star';
    const color = document.getElementById('new-app-color')?.value || 'blue-500';
    
    if (!name) {
      this.showToast('請輸入應用程式名稱');
      return;
    }
    
    const id = 'app-' + Date.now();
    
    this.apps.push({
      id: id,
      name: name,
      icon: icon,
      color: color,
      page: id
    });
    
    this.closeModal();
    this.updateSidebar();
    this.renderHomePreview();
    this.showToast(`已建立: ${name}`);
  },
  
  updateSidebar() {
    const sidebarApps = document.getElementById('sidebar-project-apps');
    if (!sidebarApps) return;
    
    let html = '';
    this.apps.forEach(app => {
      html += `
        <div class="flex items-center gap-3 p-2 hover:bg-surface-container dark:hover:bg-white/5 rounded-lg cursor-pointer transition-all" onclick="PWAManager.openApp('${app.id}')">
          <div class="w-8 h-8 rounded-lg bg-${app.color} flex items-center justify-center text-white">
            <span class="material-symbols-outlined text-[18px]">${app.icon}</span>
          </div>
          <span class="text-sm flex-1 dark:text-white/90">${app.name}</span>
          <span class="material-symbols-outlined text-on-surface-variant dark:text-white/40 text-[16px]">more_vert</span>
        </div>
      `;
    });
    
    sidebarApps.innerHTML = html;
  },
  
  showLibraryModal() {
    if (typeof SxiphoneLibrary !== 'undefined') {
      this.showModal(SxiphoneLibrary.renderLibraryModal());
    } else {
      this.showModal(`
        <div class="p-6">
          <div class="flex justify-between items-center mb-6">
            <h2 class="text-xl font-bold dark:text-white">Library 功能模組</h2>
            <button onclick="PWAManager.closeModal()" class="text-on-surface-variant hover:text-primary transition-colors">
              <span class="material-symbols-outlined">close</span>
            </button>
          </div>
          
          <p class="text-sm text-on-surface-variant dark:text-white/60 mb-6">從 sxiphone00 專案整合的功能模組，包含 50+ 個仿 iOS 介面應用程式。</p>
          
          <div class="bg-amber-500/10 dark:bg-amber-500/20 rounded-xl p-4 mb-6 border border-amber-500/20">
            <div class="flex items-center gap-2 mb-2">
              <span class="material-symbols-outlined text-amber-500">info</span>
              <h4 class="font-semibold dark:text-white">sxiphone00 功能庫</h4>
            </div>
            <p class="text-sm text-on-surface-variant dark:text-white/60">此 Library 整合自 GitHub 專案 Siixii00/sxiphone00，提供完整的仿 iOS 介面功能模組。</p>
            <a href="https://github.com/Siixii00/sxiphone00" target="_blank" class="text-primary text-sm hover:underline mt-2 block">查看原始專案 →</a>
          </div>
          
          <div class="space-y-3 max-h-[400px] overflow-y-auto">
            ${this.availableFeatures.map(feature => {
              const isAdded = this.libraryItems.some(item => item.id === feature.id);
              return `
                <div class="bg-surface-container dark:bg-white/5 rounded-xl p-4 border border-outline-variant dark:border-white/10 ${isAdded ? 'ring-2 ring-primary' : ''}">
                  <div class="flex items-start gap-3">
                    <div class="w-10 h-10 rounded-lg bg-${feature.color} flex items-center justify-center shrink-0">
                      <span class="material-symbols-outlined text-white text-xl">${feature.icon}</span>
                    </div>
                    <div class="flex-1">
                      <div class="flex items-center justify-between mb-1">
                        <h3 class="font-semibold dark:text-white">${feature.name}</h3>
                        <span class="text-xs text-on-surface-variant dark:text-white/60">${feature.category}</span>
                      </div>
                      <p class="text-sm text-on-surface-variant dark:text-white/60">${feature.description}</p>
                    </div>
                  </div>
                  <div class="mt-3 flex justify-end">
                    ${isAdded ? `
                      <button onclick="PWAManager.removeLibraryItem('${feature.id}')" class="px-4 py-2 bg-error/10 text-error rounded-lg font-medium text-sm flex items-center gap-1">
                        <span class="material-symbols-outlined text-[18px]">remove</span>
                        已加入
                      </button>
                    ` : `
                      <button onclick="PWAManager.addLibraryItem('${feature.id}')" class="px-4 py-2 bg-primary text-white rounded-lg font-medium text-sm flex items-center gap-1">
                        <span class="material-symbols-outlined text-[18px]">add</span>
                        加入
                      </button>
                    `}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
          
          <div class="mt-6 p-4 bg-surface-container dark:bg-white/5 rounded-xl">
            <h4 class="font-semibold dark:text-white mb-2">已加入的功能 (${this.libraryItems.length})</h4>
            <p class="text-sm text-on-surface-variant dark:text-white/60">匯出 PWA 時會包含這些功能的代碼。</p>
          </div>
        </div>
      `);
    }
  },
  
  addLibraryItem(featureId) {
    const feature = this.availableFeatures.find(f => f.id === featureId);
    if (!feature) return;
    
    if (!this.libraryItems.some(item => item.id === featureId)) {
      this.libraryItems.push({
        id: feature.id,
        name: feature.name,
        icon: feature.icon,
        color: feature.color,
        enabled: true,
        order: this.libraryItems.length
      });
      this.saveLibraryItems();
      this.showLibraryModal();
      this.showToast(`已加入: ${feature.name}`);
    }
  },
  
  removeLibraryItem(featureId) {
    this.libraryItems = this.libraryItems.filter(item => item.id !== featureId);
    this.saveLibraryItems();
    this.showLibraryModal();
    this.showToast('已移除功能');
  },
  
  updateLibrarySidebar() {
    const container = document.getElementById('library-items');
    if (!container) return;
    
    let html = '';
    
    if (typeof SxiphoneLibrary !== 'undefined' && SxiphoneLibrary.getEnabledFeatures().length > 0) {
      const enabledFeatures = SxiphoneLibrary.getEnabledFeatures();
      html += '<div class="mt-2 pt-2 border-t border-outline-variant dark:border-white/10">';
      html += '<p class="text-xs text-on-surface-variant dark:text-white/40 mb-2">sxiphone00 功能</p>';
      
      enabledFeatures.slice(0, 8).forEach(feature => {
        html += `
          <div class="flex items-center gap-3 p-2 hover:bg-surface-container dark:hover:bg-white/5 rounded-lg cursor-pointer transition-all" onclick="PWAManager.showLibraryModal()">
            <div class="w-6 h-6 rounded flex items-center justify-center text-white text-[12px]" style="background: ${feature.gradient}">
              <span class="material-symbols-outlined">${feature.icon}</span>
            </div>
            <span class="text-sm flex-1 dark:text-white/80">${feature.name}</span>
            <div class="ios-toggle active scale-75" onclick="event.stopPropagation(); SxiphoneLibrary.toggleFeature('${feature.id}'); PWAManager.updateLibrarySidebar();"></div>
          </div>
        `;
      });
      
      if (enabledFeatures.length > 8) {
        html += `
          <div class="flex items-center gap-3 p-2 hover:bg-surface-container dark:hover:bg-white/5 rounded-lg cursor-pointer transition-all" onclick="PWAManager.showLibraryModal()">
            <span class="material-symbols-outlined text-on-surface-variant dark:text-white/60 text-[18px]">more_horiz</span>
            <span class="text-sm dark:text-white/80">+${enabledFeatures.length - 8} 更多...</span>
          </div>
        `;
      }
      html += '</div>';
    } else if (this.libraryItems.length > 0) {
      html += '<div class="mt-2 pt-2 border-t border-outline-variant dark:border-white/10">';
      
      this.libraryItems.forEach((item, index) => {
        html += `
          <div class="flex items-center gap-3 p-2 hover:bg-surface-container dark:hover:bg-white/5 rounded-lg cursor-pointer transition-all group" draggable="true" data-index="${index}" ondragstart="PWAManager.dragStart(event)" ondragover="PWAManager.dragOver(event)" ondrop="PWAManager.drop(event)">
            <span class="material-symbols-outlined text-on-surface-variant dark:text-white/40 text-[16px] cursor-grab">drag_indicator</span>
            <div class="w-6 h-6 rounded bg-${item.color} flex items-center justify-center">
              <span class="material-symbols-outlined text-white text-[14px]">${item.icon}</span>
            </div>
            <span class="text-sm flex-1 dark:text-white/80">${item.name}</span>
            <button onclick="PWAManager.removeLibraryItem('${item.id}')" class="text-on-surface-variant dark:text-white/40 hover:text-error opacity-0 group-hover:opacity-100 transition-opacity">
              <span class="material-symbols-outlined text-[16px]">close</span>
            </button>
          </div>
        `;
      });
      
      html += '</div>';
    }
    
    container.innerHTML = html;
  },
  
  dragStart(e) {
    e.dataTransfer.setData('text/plain', e.target.getAttribute('data-index'));
    e.target.classList.add('opacity-50');
  },
  
  dragOver(e) {
    e.preventDefault();
    const target = e.target.closest('[data-index]');
    if (target) {
      target.classList.add('bg-primary/10');
    }
  },
  
  drop(e) {
    e.preventDefault();
    const fromIndex = parseInt(e.dataTransfer.getData('text/plain'));
    const target = e.target.closest('[data-index]');
    if (!target) return;
    
    const toIndex = parseInt(target.getAttribute('data-index'));
    
    if (fromIndex !== toIndex) {
      const item = this.libraryItems[fromIndex];
      this.libraryItems.splice(fromIndex, 1);
      this.libraryItems.splice(toIndex, 0, item);
      this.libraryItems.forEach((item, i) => item.order = i);
      this.saveLibraryItems();
    }
    
    document.querySelectorAll('[data-index]').forEach(el => {
      el.classList.remove('opacity-50', 'bg-primary/10');
    });
  },
  
  showInstallPluginModal() {
    this.showModal(`
      <div class="p-6">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-xl font-bold dark:text-white">安裝外掛</h2>
          <button onclick="PWAManager.closeModal()" class="text-on-surface-variant hover:text-primary transition-colors">
            <span class="material-symbols-outlined">close</span>
          </button>
        </div>
        
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-on-surface-variant dark:text-white/60 mb-2">外掛名稱</label>
            <input type="text" id="plugin-name" placeholder="輸入外掛名稱"
              class="w-full px-4 py-3 bg-surface-container dark:bg-white/5 rounded-xl border-none dark:text-white">
          </div>
          
          <div>
            <label class="block text-sm font-medium text-on-surface-variant dark:text-white/60 mb-2">來源 URL (選填)</label>
            <input type="text" id="plugin-url" placeholder="https://github.com/..."
              class="w-full px-4 py-3 bg-surface-container dark:bg-white/5 rounded-xl border-none dark:text-white">
          </div>
          
          <div>
            <label class="block text-sm font-medium text-on-surface-variant dark:text-white/60 mb-3">安裝位置</label>
            <div class="space-y-2">
              <label class="flex items-center gap-3 p-3 bg-surface-container dark:bg-white/5 rounded-xl cursor-pointer hover:bg-surface-container-high dark:hover:bg-white/10">
                <input type="radio" name="plugin-target" value="frontend" checked class="accent-primary">
                <div class="flex-1">
                  <p class="font-medium dark:text-white">前端應用程式</p>
                  <p class="text-xs text-on-surface-variant dark:text-white/60">作為 PWA 應用程式的一部分</p>
                </div>
                <span class="material-symbols-outlined text-blue-500">apps</span>
              </label>
              
              <label class="flex items-center gap-3 p-3 bg-surface-container dark:bg-white/5 rounded-xl cursor-pointer hover:bg-surface-container-high dark:hover:bg-white/10">
                <input type="radio" name="plugin-target" value="memory" class="accent-primary">
                <div class="flex-1">
                  <p class="font-medium dark:text-white">後端記憶系統</p>
                  <p class="text-xs text-on-surface-variant dark:text-white/60">用於 AI 記憶和上下文管理</p>
                </div>
                <span class="material-symbols-outlined text-purple-500">psychology</span>
              </label>
              
              <label class="flex items-center gap-3 p-3 bg-surface-container dark:bg-white/5 rounded-xl cursor-pointer hover:bg-surface-container-high dark:hover:bg-white/10">
                <input type="radio" name="plugin-target" value="other" class="accent-primary">
                <div class="flex-1">
                  <p class="font-medium dark:text-white">其他系統</p>
                  <p class="text-xs text-on-surface-variant dark:text-white/60">其他用途或自訂整合</p>
                </div>
                <span class="material-symbols-outlined text-emerald-500">extension</span>
              </label>
            </div>
          </div>
        </div>
        
        <div class="flex gap-3 mt-6">
          <button onclick="PWAManager.closeModal()" class="flex-1 py-3 bg-surface-container dark:bg-white/10 rounded-xl font-medium dark:text-white">
            取消
          </button>
          <button onclick="PWAManager.installPlugin()" class="flex-1 py-3 bg-primary text-white rounded-xl font-semibold">
            安裝
          </button>
        </div>
      </div>
    `);
  },
  
  installPlugin() {
    const name = document.getElementById('plugin-name')?.value;
    const url = document.getElementById('plugin-url')?.value;
    const target = document.querySelector('input[name="plugin-target"]:checked')?.value;
    
    if (!name) {
      this.showToast('請輸入外掛名稱');
      return;
    }
    
    this.plugins.push({
      name: name,
      url: url || '',
      target: target || 'other',
      enabled: true,
      version: 'v1.0.0',
      icon: target === 'frontend' ? 'apps' : target === 'memory' ? 'psychology' : 'extension',
      installedAt: new Date().toISOString()
    });
    
    this.savePlugins();
    this.closeModal();
    this.switchPage('plugins');
    this.showToast(`已安裝: ${name}`);
  },
  
  togglePlugin(index) {
    this.plugins[index].enabled = !this.plugins[index].enabled;
    this.savePlugins();
    this.switchPage('plugins');
  },
  
  deployProject() {
    this.showModal(`
      <div class="p-6">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-xl font-bold dark:text-white">匯出與部署</h2>
          <button onclick="PWAManager.closeModal()" class="text-on-surface-variant hover:text-primary transition-colors">
            <span class="material-symbols-outlined">close</span>
          </button>
        </div>
        
        <div class="bg-surface-container dark:bg-white/5 rounded-xl p-4 mb-4">
          <div class="flex items-center gap-3 mb-3">
            <div class="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
              <span class="material-symbols-outlined text-primary text-2xl">folder_zip</span>
            </div>
            <div>
              <h3 class="font-semibold dark:text-white">專案檔案</h3>
              <p class="text-xs text-on-surface-variant dark:text-white/60">包含 HTML, CSS, JS 和設定</p>
            </div>
          </div>
          <button onclick="PWAManager.downloadProject()" class="w-full py-3 bg-primary text-white rounded-xl font-semibold flex items-center justify-center gap-2">
            <span class="material-symbols-outlined">download</span>
            下載 ZIP
          </button>
        </div>
        
        <div class="space-y-3">
          <h4 class="font-semibold text-sm text-on-surface-variant dark:text-white/60">部署到 GitHub Pages</h4>
          <div class="space-y-2 text-sm text-on-surface-variant dark:text-white/60">
            <p>1. 下載 ZIP 檔案並解壓縮</p>
            <p>2. 建立新的 GitHub repository</p>
            <p>3. 上傳所有檔案到 main branch</p>
            <p>4. 設定 Settings > Pages > main branch</p>
          </div>
        </div>
      </div>
    `);
  },
  
  downloadProject() {
    const booksAppHtml = this.generateBooksApp();
    
    const projectData = {
      settings: this.settings,
      lorebook: this.lorebook,
      plugins: this.plugins,
      booksAppHtml: booksAppHtml,
      exportedAt: new Date().toISOString()
    };
    
    const data = JSON.stringify(projectData, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'pwa-project-data.json';
    a.click();
    URL.revokeObjectURL(url);
    
    this.downloadFullPWA();
  },
  
  generateBooksApp() {
    const entries = this.lorebook.filter(e => e.enabled !== false);
    
    return `
<!DOCTYPE html>
<html lang="zh-TW">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <title>Books - World Lore</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet">
  <script>
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            surface: "#faf9fe",
            "surface-container": "#eeedf3",
            "surface-container-low": "#f4f3f8",
            "surface-container-lowest": "#ffffff",
            primary: "#0058bc",
            "on-primary": "#ffffff",
            "on-surface": "#1a1b1f",
            "on-surface-variant": "#414755",
            outline: "#717786",
            "outline-variant": "#c1c6d7",
            secondary: "#5d5e60"
          }
        }
      }
    }
  </script>
  <style>
    body { font-family: 'Inter', sans-serif; -webkit-tap-highlight-color: transparent; }
    .material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }
    .safe-bottom { padding-bottom: env(safe-area-inset-bottom); }
  </style>
</head>
<body class="bg-surface text-on-surface min-h-screen">
  <header class="sticky top-0 bg-surface/80 backdrop-blur-xl border-b border-outline-variant h-14 flex items-center justify-between px-4 z-50">
    <button onclick="history.back()" class="flex items-center text-primary gap-1">
      <span class="material-symbols-outlined">chevron_left</span>
      <span>Back</span>
    </button>
    <h1 class="font-semibold text-lg">Books</h1>
    <div class="w-8"></div>
  </header>
  
  <main class="p-4 pb-20">
    <div class="mb-6">
      <h2 class="text-2xl font-bold mb-2">World Lore</h2>
      <p class="text-on-surface-variant">世界書條目</p>
    </div>
    
    <div class="grid gap-4" id="lorebook-cards">
      ${entries.map((entry, index) => `
        <div class="bg-surface-container-lowest rounded-2xl p-4 border border-outline-variant shadow-sm" onclick="toggleCard(${index})">
          <div class="flex items-start gap-3">
            <div class="w-12 h-12 rounded-xl bg-amber-500 flex items-center justify-center shrink-0">
              <span class="material-symbols-outlined text-white text-2xl">bookmark</span>
            </div>
            <div class="flex-1 min-w-0">
              <div class="flex items-center justify-between mb-1">
                <h3 class="font-semibold text-on-surface">${entry.keyword || entry.key || '未命名'}</h3>
                <span class="material-symbols-outlined text-outline text-[20px] card-chevron-${index}">expand_more</span>
              </div>
              <p class="text-sm text-on-surface-variant line-clamp-2 card-preview-${index}">${entry.content || entry.text || ''}</p>
              <div class="hidden card-content-${index} mt-3 pt-3 border-t border-outline-variant">
                <p class="text-sm text-on-surface whitespace-pre-wrap">${entry.content || entry.text || ''}</p>
              </div>
            </div>
          </div>
        </div>
      `).join('')}
      ${entries.length === 0 ? `
        <div class="bg-surface-container rounded-2xl p-8 text-center">
          <span class="material-symbols-outlined text-4xl text-outline mb-2">menu_book</span>
          <p class="text-on-surface-variant">尚無條目</p>
        </div>
      ` : ''}
    </div>
  </main>
  
  <script>
    function toggleCard(index) {
      const content = document.querySelector('.card-content-' + index);
      const preview = document.querySelector('.card-preview-' + index);
      const chevron = document.querySelector('.card-chevron-' + index);
      
      if (content.classList.contains('hidden')) {
        content.classList.remove('hidden');
        preview.classList.add('hidden');
        chevron.textContent = 'expand_less';
      } else {
        content.classList.add('hidden');
        preview.classList.remove('hidden');
        chevron.textContent = 'expand_more';
      }
    }
  </script>
</body>
</html>`;
  },
  
  generateLibraryCode() {
    let code = '<script>\n';
    
    this.libraryItems.forEach(item => {
      switch(item.id) {
        case 'openai-api':
          code += `
    const OpenAIClient = {
      endpoint: localStorage.getItem('openai-endpoint') || 'https://api.openai.com/v1',
      apiKey: localStorage.getItem('openai-api-key') || '',
      model: localStorage.getItem('openai-model') || 'gpt-4o',
      
      async chat(messages) {
        const response = await fetch(this.endpoint + '/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + this.apiKey
          },
          body: JSON.stringify({ model: this.model, messages: messages })
        });
        return await response.json();
      }
    };
`;
          break;
          
        case 'github-backup':
          code += `
    const GitHubBackup = {
      token: localStorage.getItem('github-token') || '',
      repo: localStorage.getItem('github-repo') || '',
      
      async save(data, filename) {
        const content = btoa(unescape(encodeURIComponent(JSON.stringify(data))));
        await fetch('https://api.github.com/repos/' + this.repo + '/contents/' + filename, {
          method: 'PUT',
          headers: { 'Authorization': 'token ' + this.token, 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: 'Auto backup ' + new Date().toISOString(), content: content })
        });
      }
    };
`;
          break;
          
        case 'local-storage':
          code += `
    const Storage = {
      save(key, data) { localStorage.setItem(key, JSON.stringify(data)); },
      load(key) { const d = localStorage.getItem(key); return d ? JSON.parse(d) : null; },
      remove(key) { localStorage.removeItem(key); }
    };
`;
          break;
          
        case 'push-notifications':
          code += `
    const PushNotify = {
      async init() { if ('Notification' in window && Notification.permission === 'default') await Notification.requestPermission(); },
      show(title, body) { if (Notification.permission === 'granted') new Notification(title, { body: body }); }
    };
    PushNotify.init();
`;
          break;
          
        case 'dark-mode':
          code += `
    const DarkMode = {
      isDark: localStorage.getItem('dark-mode') === 'true',
      toggle() { this.isDark = !this.isDark; document.body.classList.toggle('dark', this.isDark); localStorage.setItem('dark-mode', this.isDark); },
      init() { document.body.classList.toggle('dark', this.isDark); }
    };
    DarkMode.init();
`;
          break;
          
        case 'analytics':
          code += `
    const Analytics = {
      events: [],
      track(event, data) { this.events.push({ event: event, data: data, time: Date.now() }); localStorage.setItem('analytics', JSON.stringify(this.events)); },
      getReport() { return this.events; }
    };
`;
          break;
          
        case 'export-pdf':
          code += `
    const ExportPDF = {
      async generate(content, title) {
        const w = window.open('', '_blank');
        w.document.write('<html><head><title>' + title + '</title></head><body>' + content + '</body></html>');
        w.document.close();
        w.print();
      }
    };
`;
          break;
          
        case 'voice-input':
          code += `
    const VoiceInput = {
      recognition: null,
      init(callback) {
        if ('webkitSpeechRecognition' in window) {
          this.recognition = new webkitSpeechRecognition();
          this.recognition.continuous = false;
          this.recognition.lang = 'zh-TW';
          this.recognition.onresult = (e) => callback(e.results[0][0].transcript);
        }
      },
      start() { if (this.recognition) this.recognition.start(); },
      stop() { if (this.recognition) this.recognition.stop(); }
    };
`;
          break;
      }
    });
    
    code += '\n  </script>';
    return this.libraryItems.length > 0 ? code : '';
  },
  
  downloadFullPWA() {
    const entries = this.lorebook.filter(e => e.enabled !== false);
    const libraryCode = this.generateLibraryCode();
    
    const mainHtml = `<!DOCTYPE html>
<html lang="zh-TW">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <meta name="theme-color" content="#60a5fa">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <title>PWA App</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet">
  <style>
    body { font-family: 'Inter', sans-serif; -webkit-tap-highlight-color: transparent; }
    .material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400; }
    .safe-bottom { padding-bottom: env(safe-area-inset-bottom); }
  </style>
</head>
<body class="min-h-screen bg-gradient-to-b from-[#60a5fa] to-[#c084fc]">
  <div class="h-11 flex justify-between items-end px-8 pb-1 text-white">
    <span class="font-bold text-sm">9:41</span>
    <div class="flex gap-1 items-center">
      <span class="material-symbols-outlined text-[16px]">signal_cellular_4_bar</span>
      <span class="material-symbols-outlined text-[16px]">wifi</span>
      <span class="material-symbols-outlined text-[20px]">battery_full</span>
    </div>
  </div>
  
  <main class="p-6 pt-8">
    <div class="grid grid-cols-3 gap-4" id="app-grid">
      ${this.apps.map(app => `
        <a href="${app.id}.html" class="flex flex-col items-center gap-2 no-underline">
          <div class="w-14 h-14 bg-${app.color} rounded-xl flex items-center justify-center shadow-lg">
            <span class="material-symbols-outlined text-white text-2xl">${app.icon}</span>
          </div>
          <span class="text-white text-xs font-medium">${app.name}</span>
        </a>
      `).join('')}
    </div>
    
    <div class="mt-8 grid grid-cols-2 gap-4">
      <div class="bg-white/20 backdrop-blur rounded-2xl p-4 text-white">
        <span class="material-symbols-outlined text-3xl">menu_book</span>
        <p class="text-xs opacity-80 mt-2">Lore Entries</p>
        <p class="text-xl font-bold">${entries.length}</p>
      </div>
      <div class="bg-white/20 backdrop-blur rounded-2xl p-4 text-white">
        <span class="material-symbols-outlined text-3xl">extension</span>
        <p class="text-xs opacity-80 mt-2">Features</p>
        <p class="text-xl font-bold">${this.libraryItems.length}</p>
      </div>
    </div>
  </main>
  
  <div class="fixed bottom-6 left-4 right-4 h-20 bg-white/20 backdrop-blur-xl rounded-3xl flex items-center justify-around px-4 shadow-xl" id="dock">
    ${this.apps.slice(0, 4).map(app => `
      <a href="${app.id}.html" class="flex items-center justify-center">
        <div class="w-14 h-14 bg-white rounded-xl flex items-center justify-center shadow-lg">
          <span class="material-symbols-outlined text-${app.color === 'blue-500' ? 'blue-600' : app.color === 'amber-500' ? 'amber-600' : 'orange-600'} text-2xl">${app.icon}</span>
        </div>
      </a>
    `).join('')}
  </div>
  
  <div class="fixed bottom-1 left-1/2 -translate-x-1/2 w-32 h-1 bg-white/40 rounded-full"></div>
  
  ${libraryCode}
</body>
</html>`;

    const manifest = {
      name: "PWA App",
      short_name: "PWA",
      description: "Progressive Web App with Lorebook",
      start_url: "index.html",
      display: "standalone",
      background_color: "#60a5fa",
      theme_color: "#60a5fa",
      icons: [
        { src: "icon.png", sizes: "192x192", type: "image/png" }
      ]
    };

    const files = {
      'index.html': mainHtml,
      'books.html': this.generateBooksApp(),
      'manifest.json': JSON.stringify(manifest, null, 2),
      'lorebook.json': JSON.stringify(this.lorebook, null, 2)
    };

    Object.keys(files).forEach(filename => {
      const blob = new Blob([files[filename]], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.click();
      URL.revokeObjectURL(url);
    });

    this.showToast('已下載 PWA 檔案（index.html, books.html, manifest.json, lorebook.json）');
  },
  
  navigateTo(page) {
    if (page === 'messages') {
      this.openApp('chat');
    } else if (page === 'books') {
      this.openApp('books');
    } else if (page === 'settings') {
      this.openApp('settings');
    } else {
      this.switchPage(page);
    }
  },
  
  showModal(content) {
    let modal = document.getElementById('app-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'app-modal';
      modal.className = 'fixed inset-0 z-[200] hidden items-center justify-center p-4';
      modal.style.backgroundColor = 'rgba(0, 0, 0, 0.5)';
      modal.innerHTML = `
        <div class="bg-surface dark:bg-[#1a1b1f] rounded-2xl shadow-2xl max-w-lg w-full max-h-[80vh] overflow-y-auto" onclick="event.stopPropagation()">
          <div id="modal-body"></div>
        </div>
      `;
      document.body.appendChild(modal);
      modal.addEventListener('click', (e) => {
        if (e.target === modal) this.closeModal();
      });
    }
    document.getElementById('modal-body').innerHTML = content;
    modal.classList.remove('hidden');
    modal.style.display = 'flex';
  },
  
  closeModal() {
    const modal = document.getElementById('app-modal');
    if (modal) {
      modal.style.display = 'none';
    }
  },
  
  toggleTheme() {
    this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
    this.applyTheme(this.currentTheme);
    localStorage.setItem('pwa-theme', this.currentTheme);
  },
  
  applyTheme(theme) {
    const html = document.documentElement;
    html.classList.remove('light', 'dark');
    html.classList.add(theme);
  },
  
  showToast(message) {
    const existing = document.querySelector('.toast-message');
    if (existing) existing.remove();
    
    const toast = document.createElement('div');
    toast.className = 'toast-message fixed bottom-8 left-1/2 -translate-x-1/2 px-6 py-3 rounded-full ios-blur z-[300]';
    toast.style.cssText = 'background-color: var(--inverse-surface); color: var(--inverse-on-surface);';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 300);
    }, 2000);
  },
  
  loadWidgets() {
    const saved = localStorage.getItem('pwa-widgets');
    if (saved) {
      this.widgets = JSON.parse(saved);
    }
  },
  
  saveWidgets() {
    localStorage.setItem('pwa-widgets', JSON.stringify(this.widgets));
    this.updateWidgetSidebar();
    this.renderHomePreview();
  },
  
  showAddWidgetModal() {
    const addedWidgetIds = this.widgets.map(w => w.id);
    
    this.showModal(`
      <div class="p-6">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-xl font-bold dark:text-white">新增 Widget 小組件</h2>
          <button onclick="PWAManager.closeModal()" class="text-on-surface-variant hover:text-primary transition-colors">
            <span class="material-symbols-outlined">close</span>
          </button>
        </div>
        
        <p class="text-sm text-on-surface-variant dark:text-white/60 mb-6">選擇要加入到主畫面的 Widget 小組件。</p>
        
        <div class="grid grid-cols-3 gap-3 max-h-[400px] overflow-y-auto">
          ${this.availableWidgets.map(widget => {
            const isAdded = addedWidgetIds.includes(widget.id);
            return `
              <div class="bg-surface-container dark:bg-white/5 rounded-xl p-4 border border-outline-variant dark:border-white/10 text-center cursor-pointer hover:bg-surface-container-high dark:hover:bg-white/10 transition-all ${isAdded ? 'ring-2 ring-primary' : ''}" onclick="PWAManager.addWidget('${widget.id}')">
                <div class="w-12 h-12 mx-auto rounded-xl bg-${widget.color} flex items-center justify-center mb-2">
                  <span class="material-symbols-outlined text-white text-2xl">${widget.icon}</span>
                </div>
                <p class="font-medium text-sm dark:text-white mb-1">${widget.name}</p>
                <p class="text-xs text-on-surface-variant dark:text-white/50">${widget.size}</p>
                ${isAdded ? '<span class="text-xs text-primary mt-2 block">已加入</span>' : ''}
              </div>
            `;
          }).join('')}
        </div>
        
        <div class="mt-6">
          <h4 class="font-semibold dark:text-white mb-3">已加入的 Widgets (${this.widgets.length})</h4>
          <div id="added-widgets-list" class="space-y-2">
            ${this.widgets.length === 0 ? '<p class="text-sm text-on-surface-variant dark:text-white/50">尚未加入任何 Widget</p>' : 
              this.widgets.map((widget, index) => `
                <div class="flex items-center gap-3 p-3 bg-surface-container dark:bg-white/5 rounded-xl">
                  <div class="w-8 h-8 rounded-lg bg-${widget.color} flex items-center justify-center">
                    <span class="material-symbols-outlined text-white text-[18px]">${widget.icon}</span>
                  </div>
                  <span class="flex-1 dark:text-white">${widget.name}</span>
                  <button onclick="PWAManager.removeWidget(${index})" class="text-on-surface-variant hover:text-error">
                    <span class="material-symbols-outlined text-[20px]">close</span>
                  </button>
                </div>
              `).join('')
            }
          </div>
        </div>
      </div>
    `);
  },
  
  addWidget(widgetId) {
    const widget = this.availableWidgets.find(w => w.id === widgetId);
    if (!widget) return;
    
    if (!this.widgets.some(w => w.id === widgetId)) {
      this.widgets.push({
        ...widget,
        order: this.widgets.length
      });
      this.saveWidgets();
      this.showAddWidgetModal();
      this.showToast(`已加入: ${widget.name}`);
    }
  },
  
  removeWidget(index) {
    this.widgets.splice(index, 1);
    this.saveWidgets();
    this.showAddWidgetModal();
    this.showToast('已移除 Widget');
  },
  
  updateWidgetSidebar() {
    const container = document.getElementById('widget-items');
    if (!container) return;
    
    if (this.widgets.length === 0) {
      container.innerHTML = '';
      return;
    }
    
    let html = '';
    this.widgets.slice(0, 5).forEach((widget, index) => {
      html += `
        <div class="flex items-center gap-3 p-2 hover:bg-surface-container dark:hover:bg-white/5 rounded-lg cursor-pointer transition-all group">
          <div class="w-6 h-6 rounded flex items-center justify-center text-white text-[12px] bg-${widget.color}">
            <span class="material-symbols-outlined text-[14px]">${widget.icon}</span>
          </div>
          <span class="text-sm flex-1 dark:text-white/80">${widget.name}</span>
          <button onclick="PWAManager.removeWidget(${index})" class="text-on-surface-variant dark:text-white/40 hover:text-error opacity-0 group-hover:opacity-100 transition-opacity">
            <span class="material-symbols-outlined text-[16px]">close</span>
          </button>
        </div>
      `;
    });
    
    if (this.widgets.length > 5) {
      html += `
        <div class="flex items-center gap-3 p-2 hover:bg-surface-container dark:hover:bg-white/5 rounded-lg cursor-pointer transition-all" onclick="PWAManager.showAddWidgetModal()">
          <span class="material-symbols-outlined text-on-surface-variant dark:text-white/60 text-[18px]">more_horiz</span>
          <span class="text-sm dark:text-white/80">+${this.widgets.length - 5} 更多...</span>
        </div>
      `;
    }
    
    container.innerHTML = html;
  }
};

document.addEventListener('DOMContentLoaded', () => {
  PWAManager.init();
});
