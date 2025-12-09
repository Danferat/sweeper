# 🎮 BASE SWEEPER - Web3 Integration

Progressive Minesweeper игра с интеграцией Web3 на блокчейне Base.

## 🚀 Быстрый старт

1. Откройте `index.html` в браузере
2. Подключите кошелёк (MetaMask, Rabby, Phantom)
3. Играйте! Каждые 5 ходов можно сохранить в блокчейн

## 📚 Документация

Вся документация проекта находится в папке **[`docs/`](./docs/)**:

### 📖 Основные документы

| Документ | Описание |
|----------|----------|
| **[docs/QUICK-START.md](./docs/QUICK-START.md)** | 🚀 Быстрая шпаргалка для следующей сессии |
| **[docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)** | 📐 Полные схемы проекта с диаграммами |
| **[docs/PROJECT-MAP.md](./docs/PROJECT-MAP.md)** | 🗺️ Простая текстовая схема работы |
| **[docs/SETUP.md](./docs/SETUP.md)** | ⚙️ Инструкция по настройке и деплою |
| **[docs/README-WEB3.md](./docs/README-WEB3.md)** | 📖 Полная документация API (EN) |
| **[docs/README-RU.md](./docs/README-RU.md)** | 📖 Навигация по документации (RU) |

## 🎯 Текущий статус

### ✅ Завершено

- [x] Web3 интеграция полностью реализована
- [x] UI для подключения кошелька
- [x] Сохранение игры в блокчейн (каждые 5 ходов)
- [x] Запись побед в блокчейн (автоматически)
- [x] Смарт-контракт написан
- [x] Документация и схемы

### ⏳ Следующий шаг

- [ ] **Деплой контракта на Base**
- [ ] **Настройка адреса контракта в `index.html`**

## 📁 Структура проекта

```
minesweeper-progressive/
├── 📄 index.html              # Главная страница
│
├── 📂 js/                     # JavaScript код
│   ├── game.js                # Игровая логика
│   ├── web3-manager.js        # Web3 менеджер
│   └── web3-ui.js             # Web3 UI
│
├── 📂 css/                    # Стили
│   └── style.css
│
├── 📂 assets/                 # Статические файлы
│   └── images/                # Изображения
│
├── 📂 contracts/              # Смарт-контракты
│   ├── MinesweeperGame.sol
│   └── CONTRACT-ABI.json
│
└── 📚 docs/                   # Документация
```

📖 **Подробная структура:** см. [PROJECT-STRUCTURE.md](./PROJECT-STRUCTURE.md)

## 🔑 Ключевые компоненты

### 1. **Web3Manager** (`js/web3-manager.js`)
- `connect()` - подключение кошелька
- `saveGame()` - сохранение игры
- `recordWin()` - запись победы

### 2. **Game App** (`js/game.js`)
- `saveSession()` - сохранение (локально + блокчейн)
- `recordWinOnChain()` - запись победы в блокчейн

### 3. **Smart Contract** (`contracts/MinesweeperGame.sol`)
- `saveGame()` - функция сохранения
- `recordWin()` - функция записи победы

## 🔗 Полезные ссылки

- [Base Documentation](https://docs.base.org)
- [Base Explorer](https://basescan.org)
- [Remix IDE](https://remix.ethereum.org) - для деплоя контракта

## 💡 Навигация

1. **Начните с [docs/QUICK-START.md](./docs/QUICK-START.md)** для быстрого понимания
2. **Используйте [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)** для детального изучения
3. **Следуйте [docs/SETUP.md](./docs/SETUP.md)** для деплоя контракта

---

**Готово к продолжению работы! 🚀**

