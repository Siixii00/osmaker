// 訂製機可以挑的功能。自己列一份清單，不載入小手機的程式（才不會碰到使用者在小手機裡的資料）。
// 不列 18 歲以上的功能；路徑要和 js/apps 裡的一致（tests/unit/maker.test.mjs 會檢查）。
const app = (path, name, icon) => ({ path, name, icon });

export const APPS = [
    app('/chats', '聊天', 'chat_bubble'), app('/settings', '設定', 'settings'),
    app('/world-info', '世界書', 'menu_book'), app('/memory', '記憶', 'psychology'), app('/album', '相簿', 'photo_library'), app('/chrome', 'Chrome', 'public'),
    app('/music', '音樂', 'music_note'), app('/phone', '電話', 'phone'), app('/youtube', 'YouTube', 'play_circle'), app('/bilibili', 'Bilibili', 'play_circle'),
    app('/twitter', 'Twitter', 'tag'), app('/twitch', 'Twitch', 'videocam'), app('/facebook', 'Facebook', 'thumb_up'), app('/instagram', 'Instagram', 'photo_camera'),
    app('/weverse', 'Weverse', 'groups'), app('/bubbles', 'Bubble', 'chat_bubble'), app('/pomodoro', '番茄鐘', 'timer'), app('/grove', '小樹時光', 'park'),
    app('/weather', '天氣', 'cloud'), app('/health', '健康', 'favorite'), app('/arcade', '街機廳', 'gamepad'), app('/match-3', '消消樂', 'extension'),
    app('/theater', '劇場', 'theater_comedy'), app('/exchange-diary', '交換日記', 'book'), app('/drift-bottle', '漂流瓶', 'water_bottle'), app('/delivery', '外送', 'restaurant'),
    app('/daily-recipe', '每日食譜', 'soup_kitchen'), app('/taobao', '購物', 'shopping_bag'), app('/kakaopay', '支付', 'wallet'), app('/invest', '投資模擬器', 'show_chart'),
    app('/payment-code', '付款碼', 'qr_code_2'), app('/timetree', '時間樹', 'calendar_month'), app('/work', '打工', 'work'), app('/stay', '宅家', 'weekend'),
    app('/countdown', '盼日子', 'event_upcoming'), app('/farm', '農場', 'agriculture'), app('/shelf', '痛櫃', 'shelves'), app('/plush', '棉花窩', 'toys'),
    app('/murmur', '碎碎念', 'forum'), app('/personal-wiki', '角色 Wiki', 'import_contacts'), app('/smart-painter', '照相館', 'camera'), app('/guzi-guide', '谷子圖鑑', 'bookmark'),
    app('/appearance', '外觀', 'palette'), app('/theme-shop', '主題商店', 'store'), app('/emoji-shop', '表情商店', 'mood'), app('/gift-shop', '禮物商店', 'redeem'),
    app('/widget', '小工具', 'grid_view'), app('/help', '說明', 'help')
];

export const BASE_APPS = ['/chats', '/settings'];
export const DEFAULT_APPS = ['/chats', '/settings', '/world-info', '/memory', '/album', '/music', '/weather', '/pomodoro'];
