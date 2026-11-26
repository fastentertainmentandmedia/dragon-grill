// ============================================================
// [FILE: game/js/config.js]
// Данные конкретной игры. Никакой логики.
// ============================================================

export const config = {
  // Игровое поле
  GRID_SIZE: 14,

  // Режим цикла: 'interval' | 'raf' | 'manual'
  LOOP_MODE: 'interval',

  // Лимит на игрока
  PLAY_LIMIT_MINUTES: 5,

  // через сколько часов лимит сбросится
  LIMIT_RESET_HOURS: 4,

  // Ключ хранения игрока (уникальный для каждой игры!)
  STORAGE_KEY: 'yummy_dragon',

  // Защита от «зависшей» вкладки
  SESSION_FLUSH_TIMEOUT_MS: 60000,

  TICK_INTERVAL_MS: 200,          // стартовый интервал
  TICK_MIN_MS: 95,                // минимальный (максимальная скорость)
  TICK_STEP_MS: 3,                // на сколько уменьшать за каждое очко

  // ----------------------------------------------------------
  // Ассеты
  // ----------------------------------------------------------
  HEAD_IMAGE: 'game/assets/head.svg',
  BODY_IMAGE: 'game/assets/body.svg',

  // Список видов еды. Индекс в массиве = food.type.
  // weight — вес для взвешенного случайного выбора.
  // scale  — масштаб отрисовки относительно клетки.
FOOD_TYPES: [
  // частые 
  { id: 'burger',   src: 'game/assets/food/burger.png',   weight: 4, scale: 0.9 },
  { id: 'shwarma', src: 'game/assets/food/shwarma.png', weight: 5, scale: 1.1 },
  { id: 'doner',   src: 'game/assets/food/doner.png',   weight: 5, scale: 1.2 },
  { id: 'kebab',   src: 'game/assets/food/kebab.svg',   weight: 4, scale: 1.6 },
  { id: 'gyros',  src: 'game/assets/food/gyros.png',  weight: 5, scale: 1.1 },
  { id: 'hotdog', src: 'game/assets/food/hotdog.png', weight: 5, scale: 1 },
  { id: 'fries', src: 'game/assets/food/fries.svg', weight: 5, scale: 1.3 },
],

  // ----------------------------------------------------------
  // Стартовые позиции (под поле GRID_SIZE)
  // ----------------------------------------------------------
  START_SNAKE: [
    { x: 7, y: 7 },
    { x: 6, y: 7 },
    { x: 5, y: 7 },
  ],

  PREVIEW_FOOD: { x: 9, y: 7, type: 0 },
};

// Set false for production
export const DEBUG_DISABLE_LIMIT = false;