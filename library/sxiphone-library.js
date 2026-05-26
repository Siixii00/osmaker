const SxiphoneLibrary = {
  version: '1.0.0',
  features: [],
  enabledFeatures: [],
  
  featureRegistry: {
    'chat': {
      id: 'chat',
      name: '聊天',
      nameEn: 'Chat',
      icon: 'chat_bubble',
      color: '#4facfe',
      gradient: 'linear-gradient(135deg,#4facfe,#00f2fe)',
      category: 'communication',
      description: '即時訊息對話，支援多角色切換、語音通話',
      dependencies: ['memory-system', 'notification'],
      enabled: true
    },
    'phone': {
      id: 'phone',
      name: '電話',
      nameEn: 'Phone',
      icon: 'call',
      color: '#1ec06b',
      gradient: 'linear-gradient(135deg,#1ec06b,#34c759)',
      category: 'communication',
      description: '通話記錄管理、通話錄音與逐字稿',
      dependencies: [],
      enabled: true
    },
    'album': {
      id: 'album',
      name: '相簿',
      nameEn: 'Album',
      icon: 'photo_library',
      color: '#ff9a9e',
      gradient: 'linear-gradient(135deg,#ff9a9e,#fecfef)',
      category: 'media',
      description: '相簿管理、桌布設定、分類瀏覽',
      dependencies: ['image-uploader'],
      enabled: true
    },
    'settings': {
      id: 'settings',
      name: '設定',
      nameEn: 'Settings',
      icon: 'settings',
      color: '#8e8e93',
      gradient: 'linear-gradient(135deg,#8e8e93,#636366)',
      category: 'system',
      description: '系統設定、角色管理、API設定',
      dependencies: [],
      enabled: true
    },
    'worldbook': {
      id: 'worldbook',
      name: '世界書',
      nameEn: 'Worldbook',
      icon: 'menu_book',
      color: '#5856D6',
      gradient: 'linear-gradient(145deg,#5856D6,#3634A3)',
      category: 'ai',
      description: '世界書設定，多模型世界書支援',
      dependencies: [],
      enabled: true
    },
    'pomodoro': {
      id: 'pomodoro',
      name: '番茄鐘',
      nameEn: 'Pomodoro',
      icon: 'timer',
      color: '#f25f5c',
      gradient: 'linear-gradient(135deg,#f25f5c,#ff6b6b)',
      category: 'productivity',
      description: '番茄工作法計時器、專注時間管理',
      dependencies: [],
      enabled: true
    },
    'weather': {
      id: 'weather',
      name: '天氣',
      nameEn: 'Weather',
      icon: 'partly_cloudy_day',
      color: '#4facfe',
      gradient: 'linear-gradient(135deg,#4facfe,#00f2fe)',
      category: 'lifestyle',
      description: '天氣預報、多日預報、位置設定',
      dependencies: [],
      enabled: true
    },
    'music': {
      id: 'music',
      name: '音樂',
      nameEn: 'Music',
      icon: 'music_note',
      color: '#ff5f9f',
      gradient: 'linear-gradient(135deg,#ff5f9f,#ff85a2)',
      category: 'media',
      description: '音樂播放器、歌詞同步、AI作曲',
      dependencies: [],
      enabled: true
    },
    'twitter': {
      id: 'twitter',
      name: '推特',
      nameEn: 'Twitter',
      icon: 'alternate_email',
      color: '#1da1f2',
      gradient: 'linear-gradient(135deg,#1da1f2,#0d8bd9)',
      category: 'social',
      description: '模擬 Twitter 介面，推文、轉推、書籤',
      dependencies: [],
      enabled: true
    },
    'facebook': {
      id: 'facebook',
      name: '臉書',
      nameEn: 'Facebook',
      icon: 'group',
      color: '#1877f2',
      gradient: 'linear-gradient(135deg,#1877f2,#0d65d9)',
      category: 'social',
      description: '模擬 Facebook 介面，動態消息牆',
      dependencies: [],
      enabled: true
    },
    'instagram': {
      id: 'instagram',
      name: 'Instagram',
      nameEn: 'Instagram',
      icon: 'photo_camera',
      color: '#c13584',
      gradient: 'linear-gradient(135deg,#c13584,#e1306c)',
      category: 'social',
      description: '模擬 Instagram 介面，限時動態',
      dependencies: [],
      enabled: true
    },
    'youtube': {
      id: 'youtube',
      name: 'YouTube',
      nameEn: 'YouTube',
      icon: 'play_circle',
      color: '#ff0000',
      gradient: 'linear-gradient(135deg,#ff0000,#cc0000)',
      category: 'media',
      description: '影音平台模擬，影片播放功能',
      dependencies: [],
      enabled: true
    },
    'bilibili': {
      id: 'bilibili',
      name: 'bilibili',
      nameEn: 'Bilibili',
      icon: 'live_tv',
      color: '#00a1d6',
      gradient: 'linear-gradient(135deg,#00a1d6,#0086b3)',
      category: 'media',
      description: '影音平台模擬，彈幕功能',
      dependencies: [],
      enabled: true
    },
    'chrome': {
      id: 'chrome',
      name: 'Chrome',
      nameEn: 'Chrome',
      icon: 'language',
      color: '#fbbc05',
      gradient: 'linear-gradient(135deg,#fbbc05,#f9a825)',
      category: 'utility',
      description: '瀏覽器模擬，網頁瀏覽',
      dependencies: [],
      enabled: true
    },
    'exchange-diary': {
      id: 'exchange-diary',
      name: '交換日記',
      nameEn: 'Exchange Diary',
      icon: 'auto_stories',
      color: '#9c27b0',
      gradient: 'linear-gradient(135deg,#9c27b0,#7b1fa2)',
      category: 'creative',
      description: '角色視角日記，多角色參與',
      dependencies: ['memory-system'],
      enabled: true
    },
    'lofter': {
      id: 'lofter',
      name: 'LOFTER',
      nameEn: 'LOFTER',
      icon: 'edit',
      color: '#4e9a51',
      gradient: 'linear-gradient(135deg,#4e9a51,#3d7a41)',
      category: 'social',
      description: '創作社群平台模擬',
      dependencies: [],
      enabled: true
    },
    'ao3': {
      id: 'ao3',
      name: 'AO3',
      nameEn: 'AO3',
      icon: 'auto_stories',
      color: '#ff5f6d',
      gradient: 'linear-gradient(135deg,#ff5f6d,#ffc371)',
      category: 'creative',
      description: '同人作品平台模擬',
      dependencies: [],
      enabled: true
    },
    'drift-bottle': {
      id: 'drift-bottle',
      name: '漂流瓶',
      nameEn: 'Drift Bottle',
      icon: 'sailing',
      color: '#2d9cdb',
      gradient: 'linear-gradient(135deg,#2d9cdb,#1a73e8)',
      category: 'entertainment',
      description: '占卜小店，東方占卜與西方占卜',
      dependencies: ['fortune-telling'],
      enabled: true
    },
    'match-3': {
      id: 'match-3',
      name: '消消樂',
      nameEn: 'Match 3',
      icon: 'extension',
      color: '#ff8a3d',
      gradient: 'linear-gradient(135deg,#ff8a3d,#ff6f00)',
      category: 'entertainment',
      description: '三消遊戲，關卡系統',
      dependencies: [],
      enabled: true
    },
    'bubbles': {
      id: 'bubbles',
      name: 'Bubbles',
      nameEn: 'Bubbles',
      icon: 'chat',
      color: '#6c63ff',
      gradient: 'linear-gradient(135deg,#6c63ff,#5a52d5)',
      category: 'social',
      description: '粉絲社群平台模擬',
      dependencies: [],
      enabled: true
    },
    'weverse': {
      id: 'weverse',
      name: 'Weverse',
      nameEn: 'Weverse',
      icon: 'diversity_3',
      color: '#20c997',
      gradient: 'linear-gradient(135deg,#20c997,#17a2b8)',
      category: 'social',
      description: '粉絲社群平台模擬（韓星粉絲社群）',
      dependencies: [],
      enabled: true
    },
    'daily-recipe': {
      id: 'daily-recipe',
      name: '每日食譜',
      nameEn: 'Daily Recipe',
      icon: 'restaurant',
      color: '#ffb347',
      gradient: 'linear-gradient(135deg,#ffb347,#ff9500)',
      category: 'lifestyle',
      description: '食譜推薦，烹飪指南',
      dependencies: [],
      enabled: true
    },
    'delivery': {
      id: 'delivery',
      name: '外送',
      nameEn: 'Delivery',
      icon: 'delivery_dining',
      color: '#ff7043',
      gradient: 'linear-gradient(135deg,#ff7043,#ff5722)',
      category: 'lifestyle',
      description: '外送平台模擬，餐廳瀏覽',
      dependencies: [],
      enabled: true
    },
    'taobao': {
      id: 'taobao',
      name: '購物',
      nameEn: 'Shopping',
      icon: 'shopping_bag',
      color: '#6366f1',
      gradient: 'linear-gradient(135deg,#6366f1,#4f46e5)',
      category: 'lifestyle',
      description: '購物平台模擬，商品瀏覽',
      dependencies: [],
      enabled: true
    },
    'dating': {
      id: 'dating',
      name: '約會',
      nameEn: 'Dating',
      icon: 'favorite',
      color: '#e91e63',
      gradient: 'linear-gradient(135deg,#e91e63,#c2185b)',
      category: 'lifestyle',
      description: '約會應用，多種場景',
      dependencies: [],
      enabled: true
    },
    'guzi-guide': {
      id: 'guzi-guide',
      name: '谷子圖鑒',
      nameEn: 'Guzi Guide',
      icon: 'eco',
      color: '#7cb342',
      gradient: 'linear-gradient(135deg,#7cb342,#689f38)',
      category: 'lifestyle',
      description: '周邊商品圖鑒，收藏管理',
      dependencies: [],
      enabled: true
    },
    'smart-painter': {
      id: 'smart-painter',
      name: '照相館',
      nameEn: 'Smart Painter',
      icon: 'palette',
      color: '#8e44ad',
      gradient: 'linear-gradient(135deg,#8e44ad,#7b1fa2)',
      category: 'creative',
      description: 'AI 繪圖工具，提示詞輸入',
      dependencies: ['image-uploader'],
      enabled: true
    },
    'timetree': {
      id: 'timetree',
      name: 'TimeTree',
      nameEn: 'TimeTree',
      icon: 'event',
      color: '#2ecc71',
      gradient: 'linear-gradient(135deg,#2ecc71,#27ae60)',
      category: 'productivity',
      description: '行事曆，行程管理',
      dependencies: [],
      enabled: true
    },
    'pub': {
      id: 'pub',
      name: '酒館',
      nameEn: 'Pub',
      icon: 'local_bar',
      color: '#c49b45',
      gradient: 'linear-gradient(135deg,#c49b45,#a67c52)',
      category: 'ai',
      description: 'SillyTavern 整合，角色對話',
      dependencies: [],
      enabled: true
    },
    'kakaopay': {
      id: 'kakaopay',
      name: 'Kakaopay',
      nameEn: 'Kakaopay',
      icon: 'wallet',
      color: '#f7d300',
      gradient: 'linear-gradient(135deg,#f7d300,#ffd700)',
      category: 'finance',
      description: '支付工具模擬，記帳錢包',
      dependencies: [],
      enabled: true
    },
    'widget': {
      id: 'widget',
      name: 'Widget',
      nameEn: 'Widget',
      icon: 'widgets',
      color: '#5561ff',
      gradient: 'linear-gradient(135deg,#5561ff,#3d5afe)',
      category: 'system',
      description: '小工具管理',
      dependencies: [],
      enabled: true
    },
    'twitch': {
      id: 'twitch',
      name: 'Twitch',
      nameEn: 'Twitch',
      icon: 'videogame_asset',
      color: '#9146ff',
      gradient: 'linear-gradient(135deg,#9146ff,#772ce8)',
      category: 'media',
      description: '直播平台模擬',
      dependencies: [],
      enabled: true
    },
    'theater': {
      id: 'theater',
      name: '劇場',
      nameEn: 'Theater',
      icon: 'theater_comedy',
      color: '#e50914',
      gradient: 'linear-gradient(135deg,#e50914,#b20710)',
      category: 'media',
      description: 'Netflix 風格互動式內容播放器',
      dependencies: [],
      enabled: true
    },
    'arcade': {
      id: 'arcade',
      name: '街機廳',
      nameEn: 'Arcade',
      icon: 'joystick',
      color: '#fbbf24',
      gradient: 'linear-gradient(135deg,#fbbf24,#f59e0b)',
      category: 'entertainment',
      description: '街機遊戲合集',
      dependencies: [],
      enabled: true
    },
    'personal-wiki': {
      id: 'personal-wiki',
      name: 'Wiki',
      nameEn: 'Personal Wiki',
      icon: 'book',
      color: '#6366f1',
      gradient: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
      category: 'ai',
      description: '圖像式記憶庫，知識圖譜視圖',
      dependencies: ['memory-system'],
      enabled: true
    },
    'passkey': {
      id: 'passkey',
      name: 'Passkey',
      nameEn: 'Passkey',
      icon: 'bluetooth_connected',
      color: '#6a11cb',
      gradient: 'linear-gradient(135deg,#6a11cb,#2575fc)',
      category: 'system',
      description: '藍牙裝置連接與控制',
      dependencies: ['bluetooth'],
      enabled: true
    },
    'appearance': {
      id: 'appearance',
      name: '外觀',
      nameEn: 'Appearance',
      icon: 'styler',
      color: '#5B8DEF',
      gradient: 'linear-gradient(135deg,#5B8DEF,#A855F7)',
      category: 'system',
      description: '主題模式設定、外觀自訂',
      dependencies: [],
      enabled: true
    },
    'touch': {
      id: 'touch',
      name: '輔助觸控',
      nameEn: 'AssistiveTouch',
      icon: 'touch_app',
      color: '#444444',
      gradient: 'linear-gradient(135deg,#444,#333)',
      category: 'system',
      description: '懸浮球功能、自訂選單',
      dependencies: [],
      enabled: true
    }
  },
  
  categories: {
    'communication': { name: '通訊', icon: 'chat', color: '#4facfe' },
    'social': { name: '社交', icon: 'group', color: '#1877f2' },
    'media': { name: '影音', icon: 'play_circle', color: '#ff0000' },
    'lifestyle': { name: '生活', icon: 'home', color: '#4facfe' },
    'creative': { name: '創作', icon: 'palette', color: '#8e44ad' },
    'entertainment': { name: '娛樂', icon: 'extension', color: '#ff8a3d' },
    'productivity': { name: '生產力', icon: 'timer', color: '#f25f5c' },
    'finance': { name: '金融', icon: 'wallet', color: '#f7d300' },
    'ai': { name: 'AI', icon: 'psychology', color: '#5856D6' },
    'system': { name: '系統', icon: 'settings', color: '#8e8e93' },
    'utility': { name: '工具', icon: 'build', color: '#6366f1' }
  },
  
  systemModules: {
    'memory-system': {
      id: 'memory-system',
      name: '三維記憶系統',
      description: '五感提取、時空標註、情感標記的立體記憶',
      scripts: ['memory-store.js', 'embedding-engine.js', 'search-engine.js', 'decay-engine.js', 'emotion-tagger.js', 'memory-classifier.js', 'dimension-encoder.js', 'sleep-engine.js', 'memory-standardizer.js', 'memory-manager.js', 'short-term-memory.js', 'memory-pool.js', 'unified-memory-system.js', 'memory-helper.js', 'daily-awakening.js', 'global-memory-system.js', 'wiki-engine.js']
    },
    'notification': {
      id: 'notification',
      name: '通知系統',
      description: 'iOS 風格通知、聊天通知引擎',
      scripts: ['sx-notification.js', 'chat-notification-engine.js', 'floating-messenger-core.js', 'desktop-floating-window.js', 'android-floating-window.js', 'ios-notification-handler.js']
    },
    'image-uploader': {
      id: 'image-uploader',
      name: '圖片上傳',
      description: '圖片上傳與圖床整合',
      scripts: ['image-uploader.js']
    },
    'storage': {
      id: 'storage',
      name: '儲存系統',
      description: '統一儲存管理、Firebase 整合',
      scripts: ['sx-storage.js', 'localStorage-mirror.js', 'storage-adapter.js', 'unified-storage-manager.js']
    },
    'fortune-telling': {
      id: 'fortune-telling',
      name: '占卜系統',
      description: '紫微斗數、塔羅占卜、西洋占星',
      scripts: []
    },
    'bluetooth': {
      id: 'bluetooth',
      name: '藍牙系統',
      description: 'Web Bluetooth API 整合',
      scripts: []
    }
  },
  
  init() {
    this.loadEnabledFeatures();
    this.loadFeatures();
    console.log('[SxiphoneLibrary] 初始化完成，已載入', Object.keys(this.featureRegistry).length, '個功能');
  },
  
  loadEnabledFeatures() {
    const saved = localStorage.getItem('sx-enabled-features');
    if (saved) {
      try {
        this.enabledFeatures = JSON.parse(saved);
      } catch (e) {
        this.enabledFeatures = Object.keys(this.featureRegistry);
      }
    } else {
      this.enabledFeatures = Object.keys(this.featureRegistry);
    }
  },
  
  saveEnabledFeatures() {
    localStorage.setItem('sx-enabled-features', JSON.stringify(this.enabledFeatures));
  },
  
  loadFeatures() {
    this.features = Object.values(this.featureRegistry).map(f => ({
      ...f,
      enabled: this.enabledFeatures.includes(f.id)
    }));
  },
  
  getFeaturesByCategory(category) {
    return this.features.filter(f => f.category === category);
  },
  
  getAllCategories() {
    return Object.entries(this.categories).map(([id, cat]) => ({
      id,
      ...cat,
      count: this.features.filter(f => f.category === id).length
    }));
  },
  
  enableFeature(featureId) {
    if (!this.enabledFeatures.includes(featureId)) {
      this.enabledFeatures.push(featureId);
      this.saveEnabledFeatures();
      this.loadFeatures();
    }
  },
  
  disableFeature(featureId) {
    const index = this.enabledFeatures.indexOf(featureId);
    if (index > -1) {
      this.enabledFeatures.splice(index, 1);
      this.saveEnabledFeatures();
      this.loadFeatures();
    }
  },
  
  toggleFeature(featureId) {
    if (this.enabledFeatures.includes(featureId)) {
      this.disableFeature(featureId);
    } else {
      this.enableFeature(featureId);
    }
    return this.enabledFeatures.includes(featureId);
  },
  
  getFeature(featureId) {
    return this.featureRegistry[featureId];
  },
  
  getEnabledFeatures() {
    return this.features.filter(f => f.enabled);
  },
  
  getFeatureDependencies(featureId) {
    const feature = this.featureRegistry[featureId];
    if (!feature || !feature.dependencies) return [];
    return feature.dependencies.map(depId => this.systemModules[depId]).filter(Boolean);
  },
  
  renderFeatureCard(feature, options = {}) {
    const { showToggle = true, compact = false, onClick = null } = options;
    
    if (compact) {
      return `
        <div class="library-feature-card-compact flex items-center gap-3 p-3 rounded-xl hover:bg-surface-container dark:hover:bg-white/5 cursor-pointer transition-all" 
             ${onClick ? `onclick="${onClick}"` : ''}>
          <div class="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-md" style="background: ${feature.gradient}">
            <span class="material-symbols-outlined text-[20px]">${feature.icon}</span>
          </div>
          <div class="flex-1 min-w-0">
            <p class="font-medium text-sm dark:text-white truncate">${feature.name}</p>
            <p class="text-xs text-on-surface-variant dark:text-white/50">${this.categories[feature.category]?.name || feature.category}</p>
          </div>
          ${showToggle ? `
            <div class="ios-toggle ${feature.enabled ? 'active' : ''}" 
                 onclick="event.stopPropagation(); SxiphoneLibrary.toggleFeature('${feature.id}'); PWAManager.updateLibrarySidebar();">
            </div>
          ` : ''}
        </div>
      `;
    }
    
    return `
      <div class="library-feature-card bg-surface-container-lowest dark:bg-white/5 rounded-2xl p-4 border border-outline-variant dark:border-white/10 hover:shadow-lg transition-all cursor-pointer"
           ${onClick ? `onclick="${onClick}"` : ''}>
        <div class="flex items-start gap-3 mb-3">
          <div class="w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-md shrink-0" style="background: ${feature.gradient}">
            <span class="material-symbols-outlined text-[24px]">${feature.icon}</span>
          </div>
          <div class="flex-1 min-w-0">
            <div class="flex items-center gap-2 mb-1">
              <p class="font-semibold dark:text-white">${feature.name}</p>
              <span class="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary">${this.categories[feature.category]?.name || feature.category}</span>
            </div>
            <p class="text-xs text-on-surface-variant dark:text-white/50 line-clamp-2">${feature.description}</p>
          </div>
        </div>
        ${showToggle ? `
          <div class="flex items-center justify-between pt-3 border-t border-outline-variant dark:border-white/10">
            <span class="text-xs text-on-surface-variant dark:text-white/50">${feature.enabled ? '已啟用' : '未啟用'}</span>
            <div class="ios-toggle ${feature.enabled ? 'active' : ''}" 
                 onclick="event.stopPropagation(); SxiphoneLibrary.toggleFeature('${feature.id}'); PWAManager.updateLibrarySidebar();">
            </div>
          </div>
        ` : ''}
      </div>
    `;
  },
  
  renderCategorySection(categoryId, features) {
    const category = this.categories[categoryId];
    if (!category || features.length === 0) return '';
    
    return `
      <div class="library-category-section mb-6">
        <div class="flex items-center gap-2 mb-3">
          <div class="w-8 h-8 rounded-lg flex items-center justify-center" style="background: ${category.color}20">
            <span class="material-symbols-outlined text-[18px]" style="color: ${category.color}">${category.icon}</span>
          </div>
          <h3 class="font-semibold dark:text-white">${category.name}</h3>
          <span class="text-xs text-on-surface-variant dark:text-white/50">${features.length} 個功能</span>
        </div>
        <div class="grid grid-cols-2 gap-3">
          ${features.map(f => this.renderFeatureCard(f)).join('')}
        </div>
      </div>
    `;
  },
  
  renderLibraryModal() {
    const categories = this.getAllCategories();
    const enabledFeatures = this.getEnabledFeatures();
    
    return `
      <div class="library-modal p-6 max-h-[80vh] overflow-y-auto">
        <div class="flex justify-between items-center mb-6">
          <div>
            <h2 class="text-2xl font-bold dark:text-white">功能庫</h2>
            <p class="text-sm text-on-surface-variant dark:text-white/60">從 sxiphone00 專案整合的功能模組</p>
          </div>
          <button onclick="PWAManager.closeModal()" class="text-on-surface-variant hover:text-primary transition-colors">
            <span class="material-symbols-outlined">close</span>
          </button>
        </div>
        
        <div class="grid grid-cols-4 gap-3 mb-6">
          <div class="bg-primary/10 dark:bg-primary/20 rounded-xl p-4 text-center">
            <p class="text-2xl font-bold text-primary">${this.features.length}</p>
            <p class="text-xs text-on-surface-variant dark:text-white/60">總功能數</p>
          </div>
          <div class="bg-green-500/10 dark:bg-green-500/20 rounded-xl p-4 text-center">
            <p class="text-2xl font-bold text-green-500">${enabledFeatures.length}</p>
            <p class="text-xs text-on-surface-variant dark:text-white/60">已啟用</p>
          </div>
          <div class="bg-purple-500/10 dark:bg-purple-500/20 rounded-xl p-4 text-center">
            <p class="text-2xl font-bold text-purple-500">${categories.length}</p>
            <p class="text-xs text-on-surface-variant dark:text-white/60">分類數</p>
          </div>
          <div class="bg-amber-500/10 dark:bg-amber-500/20 rounded-xl p-4 text-center">
            <p class="text-2xl font-bold text-amber-500">${Object.keys(this.systemModules).length}</p>
            <p class="text-xs text-on-surface-variant dark:text-white/60">系統模組</p>
          </div>
        </div>
        
        <div class="flex gap-2 mb-6 overflow-x-auto pb-2">
          <button onclick="SxiphoneLibrary.filterCategory('all')" class="library-filter-btn px-4 py-2 rounded-full bg-primary text-white text-sm font-medium whitespace-nowrap">
            全部
          </button>
          ${categories.map(cat => `
            <button onclick="SxiphoneLibrary.filterCategory('${cat.id}')" class="library-filter-btn px-4 py-2 rounded-full bg-surface-container dark:bg-white/10 text-on-surface-variant dark:text-white/60 text-sm font-medium whitespace-nowrap hover:bg-surface-container-high dark:hover:bg-white/20">
              ${cat.name} (${cat.count})
            </button>
          `).join('')}
        </div>
        
        <div id="library-features-list">
          ${categories.map(cat => {
            const catFeatures = this.getFeaturesByCategory(cat.id);
            return this.renderCategorySection(cat.id, catFeatures);
          }).join('')}
        </div>
        
        <div class="mt-8 p-4 bg-surface-container dark:bg-white/5 rounded-xl">
          <h4 class="font-semibold dark:text-white mb-2 flex items-center gap-2">
            <span class="material-symbols-outlined text-primary">info</span>
            關於功能庫
          </h4>
          <p class="text-sm text-on-surface-variant dark:text-white/60">
            此功能庫整合自 <a href="https://github.com/Siixii00/sxiphone00" target="_blank" class="text-primary hover:underline">sxiphone00</a> 專案，
            包含 50+ 個仿 iOS 介面的應用程式與功能模組。每個功能都可以獨立啟用或停用。
          </p>
        </div>
      </div>
    `;
  },
  
  filterCategory(categoryId) {
    const list = document.getElementById('library-features-list');
    if (!list) return;
    
    document.querySelectorAll('.library-filter-btn').forEach(btn => {
      btn.classList.remove('bg-primary', 'text-white');
      btn.classList.add('bg-surface-container', 'dark:bg-white/10', 'text-on-surface-variant', 'dark:text-white/60');
    });
    event.target.classList.remove('bg-surface-container', 'dark:bg-white/10', 'text-on-surface-variant', 'dark:text-white/60');
    event.target.classList.add('bg-primary', 'text-white');
    
    if (categoryId === 'all') {
      const categories = this.getAllCategories();
      list.innerHTML = categories.map(cat => {
        const catFeatures = this.getFeaturesByCategory(cat.id);
        return this.renderCategorySection(cat.id, catFeatures);
      }).join('');
    } else {
      const catFeatures = this.getFeaturesByCategory(categoryId);
      list.innerHTML = this.renderCategorySection(categoryId, catFeatures);
    }
  },
  
  exportConfig() {
    const config = {
      version: this.version,
      enabledFeatures: this.enabledFeatures,
      exportedAt: new Date().toISOString()
    };
    return JSON.stringify(config, null, 2);
  },
  
  importConfig(jsonStr) {
    try {
      const config = JSON.parse(jsonStr);
      if (config.enabledFeatures && Array.isArray(config.enabledFeatures)) {
        this.enabledFeatures = config.enabledFeatures;
        this.saveEnabledFeatures();
        this.loadFeatures();
        return true;
      }
    } catch (e) {
      console.error('[SxiphoneLibrary] 匯入設定失敗:', e);
    }
    return false;
  }
};

if (typeof window !== 'undefined') {
  window.SxiphoneLibrary = SxiphoneLibrary;
  SxiphoneLibrary.init();
}
