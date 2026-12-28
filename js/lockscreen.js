import { createElement, createIcon } from './components.js';
import { applyWallpaper } from './core/wallpapers.js';

const LockScreen = {
    element: null,
    onUnlock: null,
    touchStartY: 0,
    currentY: 0,
    isDragging: false,
    
    create(options = {}) {
        this.onUnlock = options.onUnlock;
        // 訂製版可以換進桌面的方式（訂製機裡挑）；小手機沒有這個值，照舊上滑
        const mode = window.SIIOS_UNLOCK || 'up';
        
        const container = createElement('div', 'lock-screen');
        
        const wallpaper = createElement('div', 'lock-wallpaper');
        container.appendChild(wallpaper);
        applyWallpaper(wallpaper, 'lock');
        
        const content = createElement('div', 'lock-content');
        
        const timeContainer = createElement('div', 'lock-time-container');
        const timeEl = createElement('span', 'lock-time');
        const dateEl = createElement('span', 'lock-date');
        timeContainer.appendChild(timeEl);
        timeContainer.appendChild(dateEl);
        content.appendChild(timeContainer);
        
        const unlockHint = createElement('div', 'lock-unlock-hint');
        const [hintIcon, hint] = { right: ['keyboard_arrow_right', '向右滑動以解鎖'], tap: ['touch_app', '點一下解鎖'] }[mode] || ['keyboard_arrow_up', '向上滑動以解鎖'];
        unlockHint.appendChild(createIcon(hintIcon, 'text-white/80 text-2xl'));
        const unlockText = createElement('span', 'text-white/80 text-sm whitespace-nowrap', { textContent: hint });
        unlockHint.appendChild(unlockText);
        content.appendChild(unlockHint);
        
        const swipeArea = createElement('div', 'lock-swipe-area');
        content.appendChild(swipeArea);
        
        container.appendChild(content);
        
        this.element = container;
        this.timeEl = timeEl;
        this.dateEl = dateEl;
        
        this.startTimeUpdate();
        this.setupSwipeGestures(swipeArea, container, mode);
        if (mode === 'none') setTimeout(() => this.onUnlock?.(), 0); // 直接進桌面
        
        return container;
    },
    
    startTimeUpdate() {
        const updateTime = () => {
            const now = new Date();
            const hours = now.getHours().toString().padStart(2, '0');
            const minutes = now.getMinutes().toString().padStart(2, '0');
            this.timeEl.textContent = `${hours}:${minutes}`;
            
            const weekdays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
            const month = now.getMonth() + 1;
            const date = now.getDate();
            const weekday = weekdays[now.getDay()];
            this.dateEl.textContent = `${month}月${date}日 ${weekday}`;
        };
        
        updateTime();
        this.timeInterval = setInterval(updateTime, 1000);
    },
    
    setupSwipeGestures(area, container, mode) {
        // 往右滑時 touchStartY／currentY 放的是水平位置
        const across = mode === 'right';
        const at = point => (across ? point.clientX : point.clientY);
        const size = () => (across ? container.offsetWidth : window.innerHeight);
        const travel = () => (across ? this.currentY - this.touchStartY : this.touchStartY - this.currentY);
        const shift = px => (across ? `translateX(${px}px)` : `translateY(-${px}px)`);
        const leave = () => {
            container.style.transition = 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 0.4s ease';
            container.style.transform = shift(size());
            container.style.opacity = '0';
            setTimeout(() => {
                if (this.onUnlock) {
                    this.onUnlock();
                }
            }, 400);
        };
        if (mode === 'tap') { container.addEventListener('click', leave, { once: true }); return; }
        const touch = across ? container : area;

        const handleStart = (y) => {
            this.isDragging = true;
            this.touchStartY = y;
            this.currentY = y;
            container.style.transition = 'none';
        };
        
        const handleMove = (y) => {
            if (!this.isDragging) return;
            
            this.currentY = y;
            const diff = travel();
            
            if (diff > 0) {
                container.style.transform = shift(Math.min(diff, size()));
                container.style.opacity = Math.max(0, 1 - diff / (size() * 0.5));
            }
        };
        
        const handleEnd = () => {
            if (!this.isDragging) return;
            this.isDragging = false;
            
            container.style.transition = 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 0.4s ease';
            
            if (travel() > size() * 0.25) {
                leave();
            } else {
                container.style.transform = 'translateY(0)';
                container.style.opacity = '1';
            }
        };
        
        touch.addEventListener('touchstart', (e) => {
            handleStart(at(e.touches[0]));
        }, { passive: true });
        
        touch.addEventListener('touchmove', (e) => {
            handleMove(at(e.touches[0]));
        }, { passive: true });
        
        touch.addEventListener('touchend', handleEnd);
        
        touch.addEventListener('mousedown', (e) => {
            handleStart(at(e));
        });
        
        touch.addEventListener('mousemove', (e) => {
            handleMove(at(e));
        });
        
        touch.addEventListener('mouseup', handleEnd);
        touch.addEventListener('mouseleave', handleEnd);
    },
    
    destroy() {
        if (this.timeInterval) {
            clearInterval(this.timeInterval);
        }
    }
};

export default LockScreen;
