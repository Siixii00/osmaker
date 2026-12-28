// 內建可以直接挑的 Google 圖示（Material Symbols）。分類用中文，不用記英文名字。
// 清單以外的圖示：到 fonts.google.com/icons 找到名字貼上來也可以（字型是完整的）。
const g = (name, list) => ({ name, icons: list.split(' ') });

export const ICON_GROUPS = [
    g('常用', 'chat_bubble forum mail settings home search person group notifications bookmark add_circle check_circle info help lock key delete edit share cloud_upload'),
    g('愛心亮晶晶', 'favorite heart_plus heart_check volunteer_activism loyalty diamond auto_awesome stars star celebration redeem cake featured_seasonal_and_gifts workspace_premium award_star kid_star flare magic_button'),
    g('動物植物', 'pets cruelty_free raven emoji_nature bug_report potted_plant local_florist park forest eco spa yard grass nature water_drop waves'),
    g('天氣星空', 'sunny dark_mode bedtime cloud rainy thunderstorm ac_unit bolt air nights_stay partly_cloudy_day cyclone umbrella beach_access rocket_launch public travel_explore'),
    g('食物飲料', 'restaurant ramen_dining lunch_dining bakery_dining icecream local_cafe coffee local_bar wine_bar local_pizza set_meal soup_kitchen cookie nutrition egg_alt rice_bowl kebab_dining brunch_dining'),
    g('遊戲影音', 'sports_esports stadia_controller videogame_asset casino playing_cards extension toys theater_comedy movie live_tv music_note headphones mic piano album radio queue_music play_circle photo_camera videocam'),
    g('讀寫畫畫', 'menu_book auto_stories book import_contacts edit_note history_edu draw brush palette format_paint photo_library image collections library_books newspaper translate psychology lightbulb'),
    g('生活購物', 'shopping_bag shopping_cart storefront wallet savings payments qr_code_2 credit_card local_mall checkroom chair bed bathtub cottage castle door_front schedule calendar_month timer alarm'),
    g('人物表情', 'face mood sentiment_satisfied sentiment_very_satisfied sentiment_dissatisfied face_3 face_6 child_care diversity_1 groups waving_hand thumb_up front_hand handshake skull smart_toy support_agent self_improvement fitness_center'),
    g('交通地點', 'directions_car directions_bike flight train subway sailing directions_boat map location_on explore luggage school work local_hospital temple_buddhist attractions festival stadium museum')
];
