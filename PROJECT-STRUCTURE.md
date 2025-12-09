# 📁 Структура проекта BASE SWEEPER

## Обзор структуры

```
minesweeper-progressive/
│
├── 📄 index.html              # Главная страница сайта
├── 📄 manifest.json           # PWA манифест
├── 📄 README.md               # Основной README
│
├── 📂 js/                     # JavaScript код
│   ├── game.js                # 🎮 Игровая логика (ProgressiveMinesweeperApp)
│   ├── web3-manager.js        # 🔗 Web3 менеджер (подключение кошельков, работа с контрактом)
│   └── web3-ui.js             # 🎨 Web3 UI контроллер (управление интерфейсом кошелька)
│
├── 📂 css/                    # Стили
│   └── style.css              # Все стили сайта (игра, UI, адаптивность)
│
├── 📂 assets/                 # Статические файлы
│   └── images/                # Изображения
│       ├── Airbrush-IMAGE-ENHANCER-1764871287123-1764871287123.jpg  # Логотип игры
│       └── image.png          # Изображение мины
│
├── 📂 contracts/              # Смарт-контракты
│   ├── MinesweeperGame.sol    # Смарт-контракт на Solidity
│   └── CONTRACT-ABI.json      # ABI контракта для взаимодействия
│
├── 📂 docs/                   # Документация
│   ├── ARCHITECTURE.md        # Архитектура проекта
│   ├── DEPLOYMENT.md          # Инструкция по деплою
│   ├── PROJECT-MAP.md         # Карта проекта
│   ├── QUICK-START.md         # Быстрый старт
│   ├── README-RU.md           # Навигация по документации (RU)
│   ├── README-WEB3.md         # Документация Web3 (EN)
│   ├── SETUP.md               # Настройка
│   ├── TESTING.md             # Тестирование
│   └── WEBSITE-IMPROVEMENTS.md # Улучшения сайта
│
└── 📂 reserve files/          # Резервные файлы (старые версии)
    ├── index-v1-original.html
    └── TEST-FILE-LEND-backup.html
```

## 📝 Описание папок

### `/js/` - JavaScript код

- **`game.js`** - Основная игровая логика
  - Класс `ProgressiveMinesweeperApp`
  - Управление игровым процессом
  - Сохранение/загрузка состояния
  - Интеграция с Web3

- **`web3-manager.js`** - Web3 менеджер
  - Класс `Web3Manager`
  - Подключение кошельков (MetaMask, Rabby, Phantom)
  - Работа с смарт-контрактом
  - Методы `saveGame()` и `recordWin()`

- **`web3-ui.js`** - Web3 UI контроллер
  - Функция `initWeb3UI()`
  - Управление панелью кошелька в header
  - Отображение статуса транзакций

### `/css/` - Стили

- **`style.css`** - Все стили проекта
  - Цветовая схема Base.org
  - Стили игры
  - Адаптивный дизайн
  - Анимации

### `/assets/` - Статические файлы

- **`images/`** - Изображения
  - Логотип игры
  - Изображение мины

### `/contracts/` - Смарт-контракты

- **`MinesweeperGame.sol`** - Смарт-контракт
  - Функции `saveGame()` и `recordWin()`
  - События `GameSaved` и `GameWon`

- **`CONTRACT-ABI.json`** - ABI контракта
  - Используется для взаимодействия с контрактом через ethers.js

### `/docs/` - Документация

Вся документация проекта находится здесь.

---

## 🔄 Изменения в структуре

### Было:
```
├── script.js
├── web3.js
├── web3-ui.js
├── style.css
├── images/
└── CONTRACT-ABI.json
```

### Стало:
```
├── js/
│   ├── game.js (было script.js)
│   ├── web3-manager.js (было web3.js)
│   └── web3-ui.js
├── css/
│   └── style.css
├── assets/
│   └── images/
└── contracts/
    └── CONTRACT-ABI.json
```

---

## ✅ Преимущества новой структуры

1. **Понятная организация** - легко найти нужный файл
2. **Логичное разделение** - код, стили, ресурсы отдельно
3. **Масштабируемость** - легко добавлять новые файлы
4. **Профессиональный вид** - стандартная структура веб-проектов

---

## 📍 Где что находится

| Что нужно | Где искать |
|-----------|-----------|
| Изменить игровую логику | `js/game.js` |
| Изменить Web3 подключение | `js/web3-manager.js` |
| Изменить UI кошелька | `js/web3-ui.js` |
| Изменить стили | `css/style.css` |
| Добавить изображение | `assets/images/` |
| Обновить контракт | `contracts/MinesweeperGame.sol` |
| Настроить ABI | `contracts/CONTRACT-ABI.json` |
| Главная страница | `index.html` (корень) |

---

**Структура обновлена! 🎉**

