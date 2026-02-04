// ===== КОНФИГУРАЦИЯ ИГРЫ =====
const CONFIG = {
    // Базовые параметры
    ENERGY_INIT: 1000,
    ENERGY_REGEN: 1,
    MAX_CLICKS_SEC: 12, // Снижено для лучшей защиты
    COMBO_THRESH: 5,
    COMBO_MULT: 2,
    COMBO_TIME: 2000,
    
    // Экономика
    NK_TO_TENGE: 0.00005, // 10M NK = 500₸
    MIN_WITHDRAW: 500,
    OFFLINE_LIMIT: 3 * 3600000, // СТРОГО 3 часа
    
    // Защита
    PURCHASE_COOLDOWN: 300, // мс между покупками
    CLICK_PATTERN_CHECK: true,
    DATA_INTEGRITY_CHECK: true,
    
    // Социальные
    REFERRAL_BONUS: 5000,
    REFERRAL_PERCENT: 10,
    
    // Звания (по totalEarned)
    RANKS: [
        { level: 1, name: 'Новичок', icon: '🌱', min: 0 },
        { level: 2, name: 'Кликер', icon: '👆', min: 10000 },
        { level: 3, name: 'Профи', icon: '💪', min: 100000 },
        { level: 4, name: 'Мастер', icon: '🎯', min: 500000 },
        { level: 5, name: 'Эксперт', icon: '⭐', min: 1000000 },
        { level: 6, name: 'Легенда', icon: '👑', min: 5000000 },
        { level: 7, name: 'Титан', icon: '💎', min: 10000000 }
    ],
    
    // Бустеры
    boosters: {
        x2: { name: 'x2 Клик', icon: '⚡', cost: 300, time: 30, mult: 2 },
        x3: { name: 'x3 Клик', icon: '🔥', cost: 1000, time: 30, mult: 3 },
        x5: { name: 'x5 Клик', icon: '💥', cost: 3000, time: 45, mult: 5 },
        x10: { name: 'x10 Клик', icon: '🚀', cost: 10000, time: 30, mult: 10 },
        energy: { name: 'Полная ⚡', icon: '🔋', cost: 500, effect: 'energy' },
        auto: { name: 'Авто-тап', icon: '🤖', cost: 5000, time: 60, effect: 'auto' }
    },
    
    // Улучшения
    upgrades: {
        tap1: { name: 'Мульти-тап', icon: '👆', desc: '+1 к клику', cost: 100, mult: 1.4, bonus: 1, max: 100, type: 'tap' },
        energy1: { name: 'Энергобак', icon: '🔋', desc: '+500 энергии', cost: 200, mult: 1.35, bonus: 500, max: 50, type: 'energy' },
        regen1: { name: 'Зарядка', icon: '⚡', desc: '+1 реген', cost: 400, mult: 1.5, bonus: 1, max: 50, type: 'regen' },
        auto1: { name: 'Бот I', icon: '🤖', desc: '+100/час', cost: 1500, mult: 1.6, bonus: 100, max: 30, type: 'auto' },
        tap2: { name: 'Супер-тап', icon: '💪', desc: '+5 к клику', cost: 5000, mult: 1.8, bonus: 5, max: 50, type: 'tap' },
        regen2: { name: 'Мега-заряд', icon: '⚡⚡', desc: '+5 реген', cost: 8000, mult: 2, bonus: 5, max: 30, type: 'regen' },
        auto2: { name: 'Бот II', icon: '🦾', desc: '+500/час', cost: 20000, mult: 1.7, bonus: 500, max: 20, type: 'auto' },
        tap3: { name: 'Ультра-тап', icon: '💎', desc: '+20 к клику', cost: 50000, mult: 2.2, bonus: 20, max: 25, type: 'tap' }
    },
    
    // Достижения
    achievements: [
        { id: 'c1', name: 'Первый клик', desc: 'Сделай 1 клик', icon: '🎯', reward: 100, check: s => s.clicks >= 1 },
        { id: 'c100', name: 'Новичок', desc: '100 кликов', icon: '🏃', reward: 500, check: s => s.clicks >= 100 },
        { id: 'c500', name: 'Любитель', desc: '500 кликов', icon: '🎮', reward: 1000, check: s => s.clicks >= 500 },
        { id: 'c1k', name: 'Мастер', desc: '1000 кликов', icon: '💪', reward: 2500, check: s => s.clicks >= 1000 },
        { id: 'c5k', name: 'Профи', desc: '5K кликов', icon: '🎖️', reward: 10000, check: s => s.clicks >= 5000 },
        { id: 'c10k', name: 'Эксперт', desc: '10K кликов', icon: '👑', reward: 25000, check: s => s.clicks >= 10000 },
        { id: 'e10k', name: 'Богач', desc: '10K заработано', icon: '💰', reward: 5000, check: s => s.earned >= 10000 },
        { id: 'e100k', name: 'Миллионер', desc: '100K заработано', icon: '💎', reward: 20000, check: s => s.earned >= 100000 },
        { id: 'e1m', name: 'Олигарх', desc: '1M заработано', icon: '👑', reward: 100000, check: s => s.earned >= 1000000 },
        { id: 'u5', name: 'Шопоголик', desc: '5 улучшений', icon: '🛍️', reward: 3000, check: s => s.upg >= 5 },
        { id: 'u20', name: 'Коллекционер', desc: '20 улучшений', icon: '🎁', reward: 15000, check: s => s.upg >= 20 },
        { id: 'u50', name: 'Максималист', desc: '50 улучшений', icon: '💯', reward: 50000, check: s => s.upg >= 50 },
        { id: 'l5', name: 'Растущий', desc: '5 уровень', icon: '⭐', reward: 5000, check: s => s.level >= 5 },
        { id: 'l10', name: 'Ветеран', desc: '10 уровень', icon: '⭐⭐', reward: 15000, check: s => s.level >= 10 },
        { id: 'l25', name: 'Легенда', desc: '25 уровень', icon: '🌟', reward: 50000, check: s => s.level >= 25 }
    ],
    
    // Социальные задания
    socialTasks: [
        { id: 'tg', name: 'Telegram канал', desc: 'Подпишись на канал', icon: '📱', reward: 5000, link: 'https://t.me/neoklin' },
        { id: 'inst', name: 'Instagram', desc: 'Подпишись на Instagram', icon: '📸', reward: 3000, link: 'https://instagram.com/neoklin' },
        { id: 'yt', name: 'YouTube', desc: 'Подпишись на канал', icon: '📺', reward: 3000, link: 'https://youtube.com/@neoklin' },
        { id: 'share', name: 'Поделиться', desc: 'Расскажи друзьям', icon: '🔗', reward: 2000, link: 'share' }
    ],
    
    // Ежедневные награды
    daily: [1000, 2500, 5000, 10000, 25000, 50000, 100000]
};
