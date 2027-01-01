const CACHE_NAME = 'my:sxios-v202701010956';

// 啟動所需的東西（Tailwind 建置好的 CSS、idb、圖示與字型、three.js、JSZip）都已自架，安裝時就一起快取，第一次安裝完就能離線；不再連任何外部程式庫網站。

// <<app-assets（由 scripts/update-sw-assets.mjs 產生，請勿手改）
const APP_ASSETS = [
  '/osmaker/js/activity-api-handler.js',
  '/osmaker/js/activity-interceptor.js',
  '/osmaker/js/api/activity-sync.js',
  '/osmaker/js/api.js',
  '/osmaker/js/app.js',
  '/osmaker/js/apps/activity/index.js',
  '/osmaker/js/apps/album/index.js',
  '/osmaker/js/apps/album/style.css',
  '/osmaker/js/apps/ao3/index.js',
  '/osmaker/js/apps/ao3/style.css',
  '/osmaker/js/apps/appearance/index.js',
  '/osmaker/js/apps/appearance/style.css',
  '/osmaker/js/apps/appearance/tile-maker.js',
  '/osmaker/js/apps/arcade/gacha-rates.js',
  '/osmaker/js/apps/arcade/gacha-wish.js',
  '/osmaker/js/apps/arcade/games/bulls-core.js',
  '/osmaker/js/apps/arcade/games/bulls.js',
  '/osmaker/js/apps/arcade/games/daily.js',
  '/osmaker/js/apps/arcade/games/g2048-core.js',
  '/osmaker/js/apps/arcade/games/g2048.js',
  '/osmaker/js/apps/arcade/games/levels.js',
  '/osmaker/js/apps/arcade/games/lights-core.js',
  '/osmaker/js/apps/arcade/games/lights.js',
  '/osmaker/js/apps/arcade/games/memory-core.js',
  '/osmaker/js/apps/arcade/games/memory.js',
  '/osmaker/js/apps/arcade/games/mines-core.js',
  '/osmaker/js/apps/arcade/games/mines.js',
  '/osmaker/js/apps/arcade/games/slide-core.js',
  '/osmaker/js/apps/arcade/games/slide.js',
  '/osmaker/js/apps/arcade/games/snake-core.js',
  '/osmaker/js/apps/arcade/games/snake.js',
  '/osmaker/js/apps/arcade/games/sudoku-core.js',
  '/osmaker/js/apps/arcade/games/sudoku.js',
  '/osmaker/js/apps/arcade/index.js',
  '/osmaker/js/apps/arcade/style.css',
  '/osmaker/js/apps/bilibili/index.js',
  '/osmaker/js/apps/bilibili/library.js',
  '/osmaker/js/apps/bilibili/style.css',
  '/osmaker/js/apps/bubbles/index.js',
  '/osmaker/js/apps/bubbles/style.css',
  '/osmaker/js/apps/chats/call-replay.js',
  '/osmaker/js/apps/chats/chat-ai-tools.js',
  '/osmaker/js/apps/chats/chat-extras.js',
  '/osmaker/js/apps/chats/chat-media.js',
  '/osmaker/js/apps/chats/chat-settings.js',
  '/osmaker/js/apps/chats/chat-synth.js',
  '/osmaker/js/apps/chats/chat.js',
  '/osmaker/js/apps/chats/chats-nav.js',
  '/osmaker/js/apps/chats/contacts.js',
  '/osmaker/js/apps/chats/index.js',
  '/osmaker/js/apps/chats/media-size.js',
  '/osmaker/js/apps/chats/phone-check.js',
  '/osmaker/js/apps/chats/rooms.js',
  '/osmaker/js/apps/chats/shop.js',
  '/osmaker/js/apps/chats/studio.js',
  '/osmaker/js/apps/chats/style.css',
  '/osmaker/js/apps/chats/voice-call.js',
  '/osmaker/js/apps/chats/world-ui.js',
  '/osmaker/js/apps/chrome/index.js',
  '/osmaker/js/apps/chrome/style.css',
  '/osmaker/js/apps/community/index.js',
  '/osmaker/js/apps/countdown/index.js',
  '/osmaker/js/apps/daily-recipe/index.js',
  '/osmaker/js/apps/daily-recipe/recipes.js',
  '/osmaker/js/apps/daily-recipe/style.css',
  '/osmaker/js/apps/dating/dating-data.js',
  '/osmaker/js/apps/dating/design-draw.js',
  '/osmaker/js/apps/dating/design-specs.js',
  '/osmaker/js/apps/dating/designer-ui.js',
  '/osmaker/js/apps/dating/index.js',
  '/osmaker/js/apps/dating/look-editor.js',
  '/osmaker/js/apps/dating/menus.js',
  '/osmaker/js/apps/dating/movies.js',
  '/osmaker/js/apps/dating/nail-anatomy.js',
  '/osmaker/js/apps/dating/nail-salon.js',
  '/osmaker/js/apps/dating/nail-svg.js',
  '/osmaker/js/apps/dating/nails.js',
  '/osmaker/js/apps/dating/pixel.js',
  '/osmaker/js/apps/dating/portrait.js',
  '/osmaker/js/apps/dating/scene-ui.js',
  '/osmaker/js/apps/dating/studio.js',
  '/osmaker/js/apps/dating/style.css',
  '/osmaker/js/apps/dating/three-models.js',
  '/osmaker/js/apps/dating/three-stage.js',
  '/osmaker/js/apps/dating/town.js',
  '/osmaker/js/apps/dating/wardrobe-items.js',
  '/osmaker/js/apps/dating/wardrobe.js',
  '/osmaker/js/apps/delivery/index.js',
  '/osmaker/js/apps/delivery/restaurants.js',
  '/osmaker/js/apps/delivery/services.js',
  '/osmaker/js/apps/delivery/style.css',
  '/osmaker/js/apps/drift-bottle/index.js',
  '/osmaker/js/apps/drift-bottle/style.css',
  '/osmaker/js/apps/drift-bottle/tarot.js',
  '/osmaker/js/apps/emoji-shop/index.js',
  '/osmaker/js/apps/emoji-shop/style.css',
  '/osmaker/js/apps/exchange-diary/index.js',
  '/osmaker/js/apps/exchange-diary/style.css',
  '/osmaker/js/apps/facebook/index.js',
  '/osmaker/js/apps/facebook/style.css',
  '/osmaker/js/apps/farm/game.js',
  '/osmaker/js/apps/farm/index.js',
  '/osmaker/js/apps/farm/sfx.js',
  '/osmaker/js/apps/farm/style.css',
  '/osmaker/js/apps/gift-shop/index.js',
  '/osmaker/js/apps/gift-shop/style.css',
  '/osmaker/js/apps/grove/index.js',
  '/osmaker/js/apps/guzi-guide/album-core.js',
  '/osmaker/js/apps/guzi-guide/canvas-disc.js',
  '/osmaker/js/apps/guzi-guide/canvas-render.js',
  '/osmaker/js/apps/guzi-guide/canvas-solid.js',
  '/osmaker/js/apps/guzi-guide/char-design.js',
  '/osmaker/js/apps/guzi-guide/char-shop.js',
  '/osmaker/js/apps/guzi-guide/cutout.js',
  '/osmaker/js/apps/guzi-guide/data.js',
  '/osmaker/js/apps/guzi-guide/design-run.js',
  '/osmaker/js/apps/guzi-guide/design.js',
  '/osmaker/js/apps/guzi-guide/diecut.js',
  '/osmaker/js/apps/guzi-guide/disc-core.js',
  '/osmaker/js/apps/guzi-guide/form3d.js',
  '/osmaker/js/apps/guzi-guide/hdr.js',
  '/osmaker/js/apps/guzi-guide/index.js',
  '/osmaker/js/apps/guzi-guide/inflate.js',
  '/osmaker/js/apps/guzi-guide/look3d.js',
  '/osmaker/js/apps/guzi-guide/outline.js',
  '/osmaker/js/apps/guzi-guide/shop-board.js',
  '/osmaker/js/apps/guzi-guide/shop-core.js',
  '/osmaker/js/apps/guzi-guide/shop-fans.js',
  '/osmaker/js/apps/guzi-guide/shop-keeper.js',
  '/osmaker/js/apps/guzi-guide/shop-orders.js',
  '/osmaker/js/apps/guzi-guide/shop-packs.js',
  '/osmaker/js/apps/guzi-guide/store.js',
  '/osmaker/js/apps/guzi-guide/studio-files.js',
  '/osmaker/js/apps/guzi-guide/style.css',
  '/osmaker/js/apps/guzi-guide/three-disc.js',
  '/osmaker/js/apps/guzi-guide/three-doll.js',
  '/osmaker/js/apps/guzi-guide/three-mount.js',
  '/osmaker/js/apps/guzi-guide/three-product.js',
  '/osmaker/js/apps/guzi-guide/three-solid.js',
  '/osmaker/js/apps/guzi-guide/ui-album.js',
  '/osmaker/js/apps/guzi-guide/ui-design.js',
  '/osmaker/js/apps/guzi-guide/ui-shop.js',
  '/osmaker/js/apps/guzi-guide/ui-studio.js',
  '/osmaker/js/apps/guzi-guide/visit.js',
  '/osmaker/js/apps/health/index.js',
  '/osmaker/js/apps/health/style.css',
  '/osmaker/js/apps/help/deploy-quiz.js',
  '/osmaker/js/apps/help/help-data-en.js',
  '/osmaker/js/apps/help/help-data-ja.js',
  '/osmaker/js/apps/help/help-data-ko.js',
  '/osmaker/js/apps/help/help-data-vi.js',
  '/osmaker/js/apps/help/help-data.js',
  '/osmaker/js/apps/help/help-lang.js',
  '/osmaker/js/apps/help/index.js',
  '/osmaker/js/apps/help/style.css',
  '/osmaker/js/apps/home/house.js',
  '/osmaker/js/apps/home/index.js',
  '/osmaker/js/apps/home/room.js',
  '/osmaker/js/apps/home/style.css',
  '/osmaker/js/apps/instagram/index.js',
  '/osmaker/js/apps/instagram/style.css',
  '/osmaker/js/apps/invest/index.js',
  '/osmaker/js/apps/invest/market.js',
  '/osmaker/js/apps/invest/style.css',
  '/osmaker/js/apps/invest/world-events.js',
  '/osmaker/js/apps/kakaopay/allowance-ui.js',
  '/osmaker/js/apps/kakaopay/fund-ui.js',
  '/osmaker/js/apps/kakaopay/index.js',
  '/osmaker/js/apps/kakaopay/savings-ui.js',
  '/osmaker/js/apps/kakaopay/style.css',
  '/osmaker/js/apps/legal/index.js',
  '/osmaker/js/apps/lofter/feed.js',
  '/osmaker/js/apps/lofter/index.js',
  '/osmaker/js/apps/lofter/story.js',
  '/osmaker/js/apps/lofter/style.css',
  '/osmaker/js/apps/match-3/engine.js',
  '/osmaker/js/apps/match-3/index.js',
  '/osmaker/js/apps/match-3/style.css',
  '/osmaker/js/apps/mcp-market/code-templates.js',
  '/osmaker/js/apps/mcp-market/deploy-helpers.js',
  '/osmaker/js/apps/mcp-market/deploy-wizard.js',
  '/osmaker/js/apps/mcp-market/index.js',
  '/osmaker/js/apps/mcp-market/style.css',
  '/osmaker/js/apps/mcp-market/test-worker-syntax.js',
  '/osmaker/js/apps/mcp-market/tool-helpers.js',
  '/osmaker/js/apps/mcp-market/tools-catalog.js',
  '/osmaker/js/apps/mcp-market/ziwei-engine-template.js',
  '/osmaker/js/apps/memory/index.js',
  '/osmaker/js/apps/memory/style.css',
  '/osmaker/js/apps/mini/cast.js',
  '/osmaker/js/apps/mini/shell.js',
  '/osmaker/js/apps/mini/style.css',
  '/osmaker/js/apps/murmur/index.js',
  '/osmaker/js/apps/music/albums.js',
  '/osmaker/js/apps/music/danmaku-core.js',
  '/osmaker/js/apps/music/index.js',
  '/osmaker/js/apps/music/playback.js',
  '/osmaker/js/apps/music/soundcloud.js',
  '/osmaker/js/apps/music/studio.js',
  '/osmaker/js/apps/music/style.css',
  '/osmaker/js/apps/passkey/index.js',
  '/osmaker/js/apps/passkey/style.css',
  '/osmaker/js/apps/payment-code/index.js',
  '/osmaker/js/apps/payment-code/style.css',
  '/osmaker/js/apps/personal-wiki/article.js',
  '/osmaker/js/apps/personal-wiki/history-manager.js',
  '/osmaker/js/apps/personal-wiki/index.js',
  '/osmaker/js/apps/personal-wiki/link-system.js',
  '/osmaker/js/apps/personal-wiki/migration.js',
  '/osmaker/js/apps/personal-wiki/operation-queue.js',
  '/osmaker/js/apps/personal-wiki/style.css',
  '/osmaker/js/apps/personal-wiki/sync-engine.js',
  '/osmaker/js/apps/personal-wiki/templates.js',
  '/osmaker/js/apps/phone/index.js',
  '/osmaker/js/apps/phone/style.css',
  '/osmaker/js/apps/plush/index.js',
  '/osmaker/js/apps/pomodoro/index.js',
  '/osmaker/js/apps/pomodoro/scene.js',
  '/osmaker/js/apps/pomodoro/style.css',
  '/osmaker/js/apps/pub/index.js',
  '/osmaker/js/apps/pub/style.css',
  '/osmaker/js/apps/registry.js',
  '/osmaker/js/apps/settings/activity-privacy-settings.js',
  '/osmaker/js/apps/settings/api-config.js',
  '/osmaker/js/apps/settings/backup-settings.js',
  '/osmaker/js/apps/settings/char-from-text.js',
  '/osmaker/js/apps/settings/char-ping-settings.js',
  '/osmaker/js/apps/settings/char-settings.js',
  '/osmaker/js/apps/settings/char-work-settings.js',
  '/osmaker/js/apps/settings/cross-device-settings.js',
  '/osmaker/js/apps/settings/discord-guide-data.js',
  '/osmaker/js/apps/settings/discord-guide.js',
  '/osmaker/js/apps/settings/discord-settings.js',
  '/osmaker/js/apps/settings/discord-user-binding.js',
  '/osmaker/js/apps/settings/github-settings.js',
  '/osmaker/js/apps/settings/import-settings.js',
  '/osmaker/js/apps/settings/index.js',
  '/osmaker/js/apps/settings/mcp-guide-data.js',
  '/osmaker/js/apps/settings/mcp-guide.js',
  '/osmaker/js/apps/settings/mcp-settings.js',
  '/osmaker/js/apps/settings/memory-settings.js',
  '/osmaker/js/apps/settings/push-settings.js',
  '/osmaker/js/apps/settings/research-settings.js',
  '/osmaker/js/apps/settings/style.css',
  '/osmaker/js/apps/settings/synth-settings.js',
  '/osmaker/js/apps/settings/user-mask-settings.js',
  '/osmaker/js/apps/settings/voice-call-settings.js',
  '/osmaker/js/apps/shelf/index.js',
  '/osmaker/js/apps/smart-painter/index.js',
  '/osmaker/js/apps/smart-painter/style.css',
  '/osmaker/js/apps/taobao/index.js',
  '/osmaker/js/apps/taobao/style.css',
  '/osmaker/js/apps/theater/index.js',
  '/osmaker/js/apps/theater/script.js',
  '/osmaker/js/apps/theater/style.css',
  '/osmaker/js/apps/theme-shop/index.js',
  '/osmaker/js/apps/theme-shop/style.css',
  '/osmaker/js/apps/timetree/index.js',
  '/osmaker/js/apps/timetree/style.css',
  '/osmaker/js/apps/touch/index.js',
  '/osmaker/js/apps/touch/style.css',
  '/osmaker/js/apps/twitch/index.js',
  '/osmaker/js/apps/twitch/style.css',
  '/osmaker/js/apps/twitter/account.js',
  '/osmaker/js/apps/twitter/avatar.js',
  '/osmaker/js/apps/twitter/index.js',
  '/osmaker/js/apps/twitter/style.css',
  '/osmaker/js/apps/twitter/thread.js',
  '/osmaker/js/apps/weather/index.js',
  '/osmaker/js/apps/weather/style.css',
  '/osmaker/js/apps/weverse/index.js',
  '/osmaker/js/apps/weverse/style.css',
  '/osmaker/js/apps/widget/index.js',
  '/osmaker/js/apps/widget/style.css',
  '/osmaker/js/apps/work/index.js',
  '/osmaker/js/apps/work/style.css',
  '/osmaker/js/apps/world-info/ai-worldbook.js',
  '/osmaker/js/apps/world-info/book-pages.js',
  '/osmaker/js/apps/world-info/builtin-worldbooks.js',
  '/osmaker/js/apps/world-info/character-picker.js',
  '/osmaker/js/apps/world-info/entry-editor.js',
  '/osmaker/js/apps/world-info/global-forbidden-list.js',
  '/osmaker/js/apps/world-info/global-settings-list.js',
  '/osmaker/js/apps/world-info/import-key.js',
  '/osmaker/js/apps/world-info/import-worldbook.js',
  '/osmaker/js/apps/world-info/index.js',
  '/osmaker/js/apps/world-info/keyword-settings-list.js',
  '/osmaker/js/apps/world-info/style.css',
  '/osmaker/js/apps/world-info/theater-settings-list.js',
  '/osmaker/js/apps/youtube/index.js',
  '/osmaker/js/apps/youtube/style.css',
  '/osmaker/js/components.js',
  '/osmaker/js/constants/rp-system-prompt.js',
  '/osmaker/js/core/activity-context.js',
  '/osmaker/js/core/activity-format.js',
  '/osmaker/js/core/activity-memory.js',
  '/osmaker/js/core/activity-privacy-fix.js',
  '/osmaker/js/core/age-core.js',
  '/osmaker/js/core/age-gate.js',
  '/osmaker/js/core/age-restricted.js',
  '/osmaker/js/core/allowance-store.js',
  '/osmaker/js/core/allowance.js',
  '/osmaker/js/core/android-chrome.js',
  '/osmaker/js/core/api-response.js',
  '/osmaker/js/core/api-url.js',
  '/osmaker/js/core/app-context-builder.js',
  '/osmaker/js/core/app-icon-editor.js',
  '/osmaker/js/core/app-icons.js',
  '/osmaker/js/core/app-switcher.js',
  '/osmaker/js/core/app-version.js',
  '/osmaker/js/core/appearance-buttons.js',
  '/osmaker/js/core/appearance-colors.js',
  '/osmaker/js/core/appearance-css.js',
  '/osmaker/js/core/appearance-dom.js',
  '/osmaker/js/core/appearance-editor.js',
  '/osmaker/js/core/appearance-media.js',
  '/osmaker/js/core/appearance-palette.js',
  '/osmaker/js/core/appearance-rules.js',
  '/osmaker/js/core/appearance.js',
  '/osmaker/js/core/arcade-income.js',
  '/osmaker/js/core/assistive-touch.js',
  '/osmaker/js/core/backup-manager.js',
  '/osmaker/js/core/backup-secrets.js',
  '/osmaker/js/core/browser-content.js',
  '/osmaker/js/core/calendar.js',
  '/osmaker/js/core/call-audio.js',
  '/osmaker/js/core/card-source.js',
  '/osmaker/js/core/char-income-store.js',
  '/osmaker/js/core/char-income.js',
  '/osmaker/js/core/char-ping-live.js',
  '/osmaker/js/core/char-ping-store.js',
  '/osmaker/js/core/char-ping.js',
  '/osmaker/js/core/char-schedule-live.js',
  '/osmaker/js/core/char-schedule-store.js',
  '/osmaker/js/core/char-schedule.js',
  '/osmaker/js/core/char-wiki-live.js',
  '/osmaker/js/core/char-wiki-store.js',
  '/osmaker/js/core/char-wiki.js',
  '/osmaker/js/core/character-sheet.js',
  '/osmaker/js/core/chat-mcp-handler.js',
  '/osmaker/js/core/chat-rooms.js',
  '/osmaker/js/core/chat-skin-store.js',
  '/osmaker/js/core/chat-skin.js',
  '/osmaker/js/core/co-read.js',
  '/osmaker/js/core/co-watch-prompt.js',
  '/osmaker/js/core/co-watch.js',
  '/osmaker/js/core/community-config.js',
  '/osmaker/js/core/countdown.js',
  '/osmaker/js/core/crop-math.js',
  '/osmaker/js/core/cross-device/encryption.js',
  '/osmaker/js/core/cross-device/github-sync.js',
  '/osmaker/js/core/cross-device/sync-manager.js',
  '/osmaker/js/core/data-reset.js',
  '/osmaker/js/core/device.js',
  '/osmaker/js/core/dialogs.js',
  '/osmaker/js/core/discord-diagnose.js',
  '/osmaker/js/core/discord-memory-sync.js',
  '/osmaker/js/core/discord-presence.js',
  '/osmaker/js/core/discord-worker-client.js',
  '/osmaker/js/core/dislikes.js',
  '/osmaker/js/core/edition.js',
  '/osmaker/js/core/embedding/index.js',
  '/osmaker/js/core/embedding/presets.js',
  '/osmaker/js/core/fanfic-npc-ui.js',
  '/osmaker/js/core/fanfic-pairing.js',
  '/osmaker/js/core/fanfic-share.js',
  '/osmaker/js/core/force-update.js',
  '/osmaker/js/core/fund-store.js',
  '/osmaker/js/core/fund.js',
  '/osmaker/js/core/gif.js',
  '/osmaker/js/core/gift-ideas.js',
  '/osmaker/js/core/gift-log.js',
  '/osmaker/js/core/gifts.js',
  '/osmaker/js/core/grove.js',
  '/osmaker/js/core/home-layout.js',
  '/osmaker/js/core/i18n.js',
  '/osmaker/js/core/image-crop.js',
  '/osmaker/js/core/image-palette.js',
  '/osmaker/js/core/image-tools.js',
  '/osmaker/js/core/importers/ai-assist.js',
  '/osmaker/js/core/importers/apply.js',
  '/osmaker/js/core/importers/parse.js',
  '/osmaker/js/core/jobs.js',
  '/osmaker/js/core/json-extract.js',
  '/osmaker/js/core/legal-text-en.js',
  '/osmaker/js/core/legal-text.js',
  '/osmaker/js/core/library-client.js',
  '/osmaker/js/core/library-config.js',
  '/osmaker/js/core/local-tools.js',
  '/osmaker/js/core/mcp-client.js',
  '/osmaker/js/core/mcp-intelligence/index.js',
  '/osmaker/js/core/memory-prefs.js',
  '/osmaker/js/core/memory-saver.js',
  '/osmaker/js/core/memory-sources.js',
  '/osmaker/js/core/memory-system/decay-engine.js',
  '/osmaker/js/core/memory-system/digest.js',
  '/osmaker/js/core/memory-system/emotion-tagger.js',
  '/osmaker/js/core/memory-system/index.js',
  '/osmaker/js/core/memory-system/memory-classifier.js',
  '/osmaker/js/core/memory-system/sensory-extractor.js',
  '/osmaker/js/core/memory-system/sleep-engine.js',
  '/osmaker/js/core/memory-system/spatiotemporal-tagger.js',
  '/osmaker/js/core/model-identity.js',
  '/osmaker/js/core/motion.js',
  '/osmaker/js/core/music-compose.js',
  '/osmaker/js/core/music-library.js',
  '/osmaker/js/core/music-render.js',
  '/osmaker/js/core/music-suggest.js',
  '/osmaker/js/core/onboarding-core.js',
  '/osmaker/js/core/onboarding.js',
  '/osmaker/js/core/orders.js',
  '/osmaker/js/core/penalty.js',
  '/osmaker/js/core/period-calculator.js',
  '/osmaker/js/core/phone-check.js',
  '/osmaker/js/core/push-client.js',
  '/osmaker/js/core/push-plan.js',
  '/osmaker/js/core/real-shops.js',
  '/osmaker/js/core/real-world-context.js',
  '/osmaker/js/core/reasoning-filter.js',
  '/osmaker/js/core/recents.js',
  '/osmaker/js/core/research-config.js',
  '/osmaker/js/core/research-core.js',
  '/osmaker/js/core/research.js',
  '/osmaker/js/core/savings-store.js',
  '/osmaker/js/core/savings.js',
  '/osmaker/js/core/seeded.js',
  '/osmaker/js/core/share-link.js',
  '/osmaker/js/core/shelf.js',
  '/osmaker/js/core/shopping-store.js',
  '/osmaker/js/core/siiosbook-build.js',
  '/osmaker/js/core/siiosbook-install.js',
  '/osmaker/js/core/siiosbook.js',
  '/osmaker/js/core/sky-events.js',
  '/osmaker/js/core/social-ai.js',
  '/osmaker/js/core/synth-client.js',
  '/osmaker/js/core/thumbnail.js',
  '/osmaker/js/core/tile-layout.js',
  '/osmaker/js/core/user-font.js',
  '/osmaker/js/core/vision-describe.js',
  '/osmaker/js/core/voice-call.js',
  '/osmaker/js/core/voice-services.js',
  '/osmaker/js/core/wallet-limits.js',
  '/osmaker/js/core/wallet.js',
  '/osmaker/js/core/wallpapers.js',
  '/osmaker/js/core/widget-layout.js',
  '/osmaker/js/core/widgets.js',
  '/osmaker/js/core/world-info-loader.js',
  '/osmaker/js/core/world-vars.js',
  '/osmaker/js/core/worldbook-ai.js',
  '/osmaker/js/core/worldbook-installer.js',
  '/osmaker/js/core/worldbook-parser.js',
  '/osmaker/js/core/worldbook-store.js',
  '/osmaker/js/core/worldbooks.js',
  '/osmaker/js/core/zh-fold.js',
  '/osmaker/js/core/zip-store.js',
  '/osmaker/js/core/ziwei-lazy-loader.js',
  '/osmaker/js/core/ziwei-mcp-client.js',
  '/osmaker/js/core/ziwei-service.js',
  '/osmaker/js/db.js',
  '/osmaker/js/db_part1.js',
  '/osmaker/js/debug-logger.js',
  '/osmaker/js/homescreen.js',
  '/osmaker/js/i18n/en/chat-messages.js',
  '/osmaker/js/i18n/en/chat.js',
  '/osmaker/js/i18n/en/common.js',
  '/osmaker/js/i18n/en/index.js',
  '/osmaker/js/i18n/en/messages.js',
  '/osmaker/js/i18n/en/mini-apps.js',
  '/osmaker/js/i18n/en/more-apps-a-l.js',
  '/osmaker/js/i18n/en/more-apps-m-z.js',
  '/osmaker/js/i18n/en/more-core.js',
  '/osmaker/js/i18n/en/more-dating.js',
  '/osmaker/js/i18n/en/more-food.js',
  '/osmaker/js/i18n/en/more-manual.js',
  '/osmaker/js/i18n/en/onboarding-extra.js',
  '/osmaker/js/i18n/en/onboarding.js',
  '/osmaker/js/i18n/en/settings.js',
  '/osmaker/js/i18n/en/skin.js',
  '/osmaker/js/i18n/ja/chat-messages.js',
  '/osmaker/js/i18n/ja/chat.js',
  '/osmaker/js/i18n/ja/common.js',
  '/osmaker/js/i18n/ja/index.js',
  '/osmaker/js/i18n/ja/messages.js',
  '/osmaker/js/i18n/ja/mini-apps.js',
  '/osmaker/js/i18n/ja/onboarding-extra.js',
  '/osmaker/js/i18n/ja/onboarding.js',
  '/osmaker/js/i18n/ja/settings.js',
  '/osmaker/js/i18n/ja/skin.js',
  '/osmaker/js/i18n/ko/chat-messages.js',
  '/osmaker/js/i18n/ko/chat.js',
  '/osmaker/js/i18n/ko/common.js',
  '/osmaker/js/i18n/ko/index.js',
  '/osmaker/js/i18n/ko/messages.js',
  '/osmaker/js/i18n/ko/mini-apps.js',
  '/osmaker/js/i18n/ko/onboarding-extra.js',
  '/osmaker/js/i18n/ko/onboarding.js',
  '/osmaker/js/i18n/ko/settings.js',
  '/osmaker/js/i18n/ko/skin.js',
  '/osmaker/js/i18n/vi/chat-messages.js',
  '/osmaker/js/i18n/vi/chat.js',
  '/osmaker/js/i18n/vi/common.js',
  '/osmaker/js/i18n/vi/index.js',
  '/osmaker/js/i18n/vi/messages.js',
  '/osmaker/js/i18n/vi/mini-apps.js',
  '/osmaker/js/i18n/vi/onboarding-extra.js',
  '/osmaker/js/i18n/vi/onboarding.js',
  '/osmaker/js/i18n/vi/settings.js',
  '/osmaker/js/i18n/vi/skin.js',
  '/osmaker/js/lockscreen.js',
  '/osmaker/js/router.js',
  '/osmaker/js/scroll-handler.js',
  '/osmaker/js/utils/html.js',
  '/osmaker/js/utils/image.js',
  '/osmaker/js/vendor/idb.js',
  '/osmaker/js/vendor/jszip.min.js',
  '/osmaker/js/vendor/opencc-t2cn.js',
  '/osmaker/js/vendor/qrcode-generator.js',
  '/osmaker/js/vendor/three.module.min.js',
  '/osmaker/css/android.css',
  '/osmaker/css/claude-tokens.css',
  '/osmaker/css/fonts.css',
  '/osmaker/css/ios.css',
  '/osmaker/css/kakao.css',
  '/osmaker/css/motion.css',
  '/osmaker/css/notion-tokens.css',
  '/osmaker/css/shared.css',
  '/osmaker/css/tailwind.css',
  '/osmaker/assets/vendor/fontawesome/css/all.min.css',
  '/osmaker/assets/vendor/fontawesome/webfonts/fa-brands-400.woff2',
  '/osmaker/assets/vendor/fontawesome/webfonts/fa-regular-400.woff2',
  '/osmaker/assets/vendor/fontawesome/webfonts/fa-solid-900.woff2',
  '/osmaker/assets/vendor/fontawesome/webfonts/fa-v4compatibility.woff2',
  '/osmaker/assets/vendor/fonts/be-vietnam-pro-latin-400.woff2',
  '/osmaker/assets/vendor/fonts/be-vietnam-pro-latin-500.woff2',
  '/osmaker/assets/vendor/fonts/be-vietnam-pro-latin-600.woff2',
  '/osmaker/assets/vendor/fonts/be-vietnam-pro-latin-700.woff2',
  '/osmaker/assets/vendor/fonts/be-vietnam-pro-latin-ext-400.woff2',
  '/osmaker/assets/vendor/fonts/be-vietnam-pro-latin-ext-500.woff2',
  '/osmaker/assets/vendor/fonts/be-vietnam-pro-latin-ext-600.woff2',
  '/osmaker/assets/vendor/fonts/be-vietnam-pro-latin-ext-700.woff2',
  '/osmaker/assets/vendor/fonts/be-vietnam-pro-vietnamese-400.woff2',
  '/osmaker/assets/vendor/fonts/be-vietnam-pro-vietnamese-500.woff2',
  '/osmaker/assets/vendor/fonts/be-vietnam-pro-vietnamese-600.woff2',
  '/osmaker/assets/vendor/fonts/be-vietnam-pro-vietnamese-700.woff2',
  '/osmaker/assets/vendor/fonts/inter-cyrillic-400.woff2',
  '/osmaker/assets/vendor/fonts/inter-cyrillic-ext-400.woff2',
  '/osmaker/assets/vendor/fonts/inter-greek-400.woff2',
  '/osmaker/assets/vendor/fonts/inter-greek-ext-400.woff2',
  '/osmaker/assets/vendor/fonts/inter-latin-400.woff2',
  '/osmaker/assets/vendor/fonts/inter-latin-ext-400.woff2',
  '/osmaker/assets/vendor/fonts/inter-vietnamese-400.woff2',
  '/osmaker/assets/vendor/fonts/jetbrains-mono-cyrillic-400.woff2',
  '/osmaker/assets/vendor/fonts/jetbrains-mono-cyrillic-ext-400.woff2',
  '/osmaker/assets/vendor/fonts/jetbrains-mono-greek-400.woff2',
  '/osmaker/assets/vendor/fonts/jetbrains-mono-latin-400.woff2',
  '/osmaker/assets/vendor/fonts/jetbrains-mono-latin-ext-400.woff2',
  '/osmaker/assets/vendor/fonts/jetbrains-mono-vietnamese-400.woff2',
  '/osmaker/assets/vendor/fonts/material-symbols-outlined.woff2',
  '/osmaker/assets/vendor/fonts/overpass-mono-cyrillic-400.woff2',
  '/osmaker/assets/vendor/fonts/overpass-mono-cyrillic-ext-400.woff2',
  '/osmaker/assets/vendor/fonts/overpass-mono-latin-400.woff2',
  '/osmaker/assets/vendor/fonts/overpass-mono-latin-ext-400.woff2',
  '/osmaker/assets/vendor/fonts/overpass-mono-vietnamese-400.woff2',
  '/osmaker/assets/vendor/fonts/space-grotesk-latin-400.woff2',
  '/osmaker/assets/vendor/fonts/space-grotesk-latin-ext-400.woff2',
  '/osmaker/assets/vendor/fonts/space-grotesk-vietnamese-400.woff2'
];
// app-assets>>

const STATIC_ASSETS = [
  '/osmaker/',
  '/osmaker/my.html',
  '/osmaker/css/shared.css',
  '/osmaker/css/ios.css',
  '/osmaker/css/kakao.css',
  '/osmaker/css/notion-tokens.css',
  '/osmaker/css/claude-tokens.css',
  '/osmaker/js/app.js',
  '/osmaker/js/router.js',
  '/osmaker/js/db.js',
  '/osmaker/js/api.js',
  '/osmaker/js/components.js',
  '/osmaker/js/lockscreen.js',
  '/osmaker/js/homescreen.js',
  '/osmaker/js/debug-logger.js',
  '/osmaker/js/scroll-handler.js',
  '/osmaker/js/activity-interceptor.js',
  '/osmaker/js/apps/registry.js',
  '/osmaker/js/apps/chats/index.js',
  '/osmaker/js/apps/chats/chat.js',
  '/osmaker/js/apps/world-info/index.js',
  '/osmaker/js/apps/world-info/entry-editor.js',
  '/osmaker/js/apps/settings/index.js',
  '/osmaker/js/apps/settings/api-config.js',
  '/osmaker/js/apps/memory/index.js',
  '/osmaker/js/core/embedding/index.js',
  '/osmaker/js/core/memory-system/index.js',
  '/osmaker/manifest.json'
];

// 推播：關掉 App 也收得到（設定 → 推播通知）
self.addEventListener('push', (event) => {
  let data = {};
  try { data = event.data.json(); } catch (_) { /* 沒帶內容也要跳通知（iOS 規定） */ }
  event.waitUntil(self.registration.showNotification(data.title || 'SIIOS', {
    body: data.body || '你有一則新通知', icon: '/osmaker/assets/icons/icon-192.png', tag: data.id, data: { url: data.url || '' }
  }));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url = '/osmaker/' + (event.notification.data?.url || '');
  event.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(async (windows) => {
    const open = windows.find((w) => new URL(w.url).pathname.startsWith('/osmaker/'));
    if (!open) return self.clients.openWindow(url);
    await open.focus();
    if (event.notification.data?.url) await open.navigate(url).catch(() => {});
  }));
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'FORCE_UPDATE') {
    console.log('[SW] Force update requested');
    self.skipWaiting();
  }
  if (event.data && event.data.type === 'SKIP_WAITING') {
    console.log('[SW] Skip waiting via message');
    self.skipWaiting();
  }
});

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('[SW] Caching static assets');
        // cache: 'reload'＝不用瀏覽器自己的 HTTP 快取（GitHub Pages 的檔案會在瀏覽器留 10 分鐘），確保新版快取放的是剛部署的檔案
        const fresh = (u) => new Request(u, { cache: 'reload' });
        return cache.addAll(STATIC_ASSETS.map(fresh)).then(() =>
          // 全部 App 的程式碼、樣式、字型也一併快取，離線時每個功能都開得起來（個別檔案失敗不影響安裝）
          Promise.allSettled(APP_ASSETS.map((u) => cache.add(fresh(u)))));
      })
      .then(() => {
        console.log('[SW] Skip waiting');
        return self.skipWaiting();
      })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          // my: 開頭的是訂製版（同一個網址、共用快取），清掉它就離線打不開了
          .filter((name) => (name.startsWith('my:') && name !== CACHE_NAME) || name === 'pwa-editor-v1')
          .map((name) => {
            console.log('[SW] Deleting old cache:', name);
            return caches.delete(name);
          })
      );
    }).then(() => {
      console.log('[SW] Claiming clients');
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  
  if (request.method !== 'GET') {
    return;
  }

  if (url.origin !== location.origin) {
    return;
  }

  // Navigation（HTML 頁面）：network-first，確保每次打開都抓到最新版
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(request, clone);
          });
          return response;
        })
        .catch(() => {
          return caches.match(request).then((cached) => {
            return cached || caches.match('/osmaker/my.html');
          });
        })
    );
    return;
  }
  
  event.respondWith(
    caches.match(request)
      .then((cachedResponse) => {
        if (cachedResponse) {
          if (cachedResponse.status !== 200) {
            console.log('[SW] Ignoring cached error response:', request.url, 'status:', cachedResponse.status);
            return fetch(request).then((networkResponse) => {
              if (networkResponse && networkResponse.status === 200) {
                const responseToCache = networkResponse.clone();
                caches.open(CACHE_NAME).then((cache) => {
                  cache.put(request, responseToCache);
                });
              }
              return networkResponse;
            });
          }
          console.log('[SW] Serving from cache:', request.url);
          return cachedResponse;
        }
        
        console.log('[SW] Fetching from network:', request.url);
        return fetch(request)
          .then((response) => {
            if (!response || response.status !== 200) {
              return response;
            }
            
            const responseToCache = response.clone();
            caches.open(CACHE_NAME)
              .then((cache) => {
                cache.put(request, responseToCache);
              });
            
            return response;
          })
          .catch((error) => {
            console.error('[SW] Fetch failed:', error);
            // 離線：index.html 載入的是帶版本參數的網址（css/shared.css?v=…、js/app.js?v=…），預先快取的是不帶參數的，所以忽略查詢字串再找一次
            return caches.match(request, { ignoreSearch: true }).then((fallback) => {
              if (fallback) return fallback;
              if (request.destination === 'document') {
                return caches.match('/osmaker/my.html');
              }
              return new Response('Offline', { status: 503 });
            });
          });
      })
  );
});
