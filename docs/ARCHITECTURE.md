# Архитектура проекта Progressive Minesweeper - Web3

## 📐 Общая архитектура системы

```mermaid
graph TB
    User[👤 Пользователь] --> Browser[🌐 Браузер]
    Browser --> HTML[index.html<br/>Главная страница]
    
    HTML --> Web3Lib[ethers.js<br/>CDN Library]
    HTML --> Web3Module[web3.js<br/>Web3 Manager]
    HTML --> Web3UI[web3-ui.js<br/>UI Controller]
    HTML --> GameCore[script.js<br/>Игровая логика]
    
    GameCore --> Wallet[💼 EVM Кошелёк<br/>MetaMask/Rabby/Phantom]
    Web3Module --> Wallet
    Web3UI --> Wallet
    
    Wallet --> Blockchain[⛓️ Base Network<br/>Chain ID: 8453]
    Blockchain --> Contract[📜 Smart Contract<br/>MinesweeperGame.sol]
    
    GameCore --> LocalStorage[💾 localStorage<br/>Локальное сохранение]
    
    style User fill:#e1f5ff
    style Browser fill:#fff4e1
    style Contract fill:#ffe1f5
    style Blockchain fill:#e1ffe1
```

## 🔄 Схема взаимодействия компонентов

```mermaid
sequenceDiagram
    participant User
    participant HTML as index.html
    participant UI as web3-ui.js
    participant WM as web3.js<br/>(Web3Manager)
    participant Game as script.js<br/>(Game App)
    participant Wallet
    participant Contract

    User->>HTML: Открывает страницу
    HTML->>UI: initWeb3UI(web3Manager)
    HTML->>Game: new ProgressiveMinesweeperApp()
    HTML->>Game: app.web3Manager = web3Manager
    
    User->>UI: Нажимает "Connect Wallet"
    UI->>WM: web3Manager.connect()
    WM->>Wallet: eth_requestAccounts
    Wallet->>User: Запрос разрешения
    User->>Wallet: Подтверждает
    Wallet->>WM: Возвращает адрес
    WM->>UI: Обновляет UI (connected)
    UI->>WM: onConnectCallback()
    WM->>Contract: initContract(address, ABI)
```

## 💾 Процесс сохранения игры

```mermaid
sequenceDiagram
    participant User
    participant Game as script.js
    participant Web3 as web3.js
    participant Wallet
    participant Contract
    participant Base as Base Network

    Note over User,Base: Игрок сделал 5 ходов → кнопка "Save Progress" активна
    
    User->>Game: Нажимает "Save Progress"
    Game->>Game: saveSession() вызывается
    
    Note over Game: 1. Локальное сохранение
    Game->>Game: localStorage.setItem('save')
    
    alt Кошелёк подключен к Base
        Note over Game: 2. Блокчейн сохранение
        Game->>Game: Проверка web3Manager.isConnected()
        Game->>UI: showTxStatus('pending', 'Saving...')
        
        Game->>Web3: web3Manager.saveGame(gameData)
        Web3->>Web3: Подготовка данных:<br/>- levelIndex<br/>- movesCount<br/>- secondsElapsed<br/>- sessionMoves<br/>- gameStateHash
        
        Web3->>Contract: contract.saveGame(...)
        Contract->>Wallet: Запрос подписи транзакции
        Wallet->>User: Показывает транзакцию
        User->>Wallet: Подтверждает
        
        Wallet->>Contract: Отправляет транзакцию
        Contract->>Base: Записывает в блокчейн
        
        Base->>Contract: Транзакция подтверждена
        Contract->>Web3: Возвращает txHash
        Web3->>Game: {success: true, txHash: "0x..."}
        
        Game->>UI: showTxStatus('success', 'Saved!', txHash)
        Game->>Game: setStatus('Saved on-chain!')
        
    else Кошелёк не подключен
        Game->>Game: setStatus('Saved locally. Connect wallet for on-chain saves.')
    end
    
    Game->>Game: saveBtn.disabled = true
```

## 🏆 Процесс записи победы

```mermaid
sequenceDiagram
    participant User
    participant Game as script.js
    participant Web3 as web3.js
    participant Wallet
    participant Contract
    participant Base as Base Network

    Note over User,Base: Игрок завершил все 4 уровня → ПОБЕДА!
    
    User->>Game: Открывает последнюю клетку
    Game->>Game: checkWin() вызывается
    Game->>Game: Все безопасные клетки открыты
    
    Game->>Game: Останавливает таймер
    Game->>Game: Сохраняет статистику уровня
    Game->>Game: recordWinOnChain() вызывается
    
    alt Кошелёк подключен к Base
        Game->>UI: showTxStatus('pending', 'Recording win...')
        
        Game->>Game: Подготовка данных победы:<br/>- finalLevel: 4<br/>- totalMoves<br/>- totalTime<br/>- timestamp
        
        Game->>Web3: web3Manager.recordWin(winData)
        Web3->>Contract: contract.recordWin(...)
        Contract->>Wallet: Запрос подписи транзакции
        Wallet->>User: Показывает транзакцию
        User->>Wallet: Подтверждает
        
        Wallet->>Contract: Отправляет транзакцию
        Contract->>Base: Записывает победу в блокчейн
        Contract->>Contract: totalWins[player]++<br/>emit GameWon()
        
        Base->>Contract: Транзакция подтверждена
        Contract->>Web3: Возвращает txHash
        Web3->>Game: {success: true, txHash: "0x..."}
        
        Game->>UI: showTxStatus('success', 'Win recorded!', txHash)
        Game->>Game: setStatus('Congratulations! Win recorded on-chain!')
        
    else Кошелёк не подключен
        Game->>Game: setStatus('Congratulations! You completed all levels!')
        Note over Game: Победа записана только локально
    end
```

## 📁 Структура файлов и их ответственность

```
minesweeper-progressive/
│
├── 🌐 Frontend (Пользовательский интерфейс)
│   ├── index.html              # Главная страница + Web3 UI панель
│   ├── style.css               # Стили игры
│   └── images/                 # Изображения (мины и т.д.)
│
├── 🎮 Игровая логика
│   └── script.js               # ProgressiveMinesweeperApp класс
│                               # - Управление игровым процессом
│                               # - Сохранение/загрузка состояния
│                               # - Интеграция с Web3
│
├── 🔗 Web3 интеграция
│   ├── web3.js                 # Web3Manager класс
│   │                           # - Подключение кошельков
│   │                           # - Работа со смарт-контрактом
│   │                           # - Методы saveGame() и recordWin()
│   │
│   └── web3-ui.js              # UI контроллер
│                               # - Управление панелью кошелька
│                               # - Отображение статуса транзакций
│                               # - Обработка событий подключения
│
├── 📜 Smart Contract
│   ├── contracts/
│   │   └── MinesweeperGame.sol # Смарт-контракт на Solidity
│   │                           # - saveGame() - сохранение игры
│   │                           # - recordWin() - запись победы
│   │                           # - События GameSaved, GameWon
│   │
│   └── CONTRACT-ABI.json       # ABI контракта для взаимодействия
│
├── 📚 Документация
│   └── docs/                   # Все документы здесь
│
└── 🧪 Демо файлы
    ├── demo-6x6.html
    ├── demo-8x8.html
    ├── demo-10x10.html
    ├── demo-12x12.html
    └── TEST-FILE-LEND.html     # Старая версия (резерв)
```

## 🔌 Поток данных при сохранении игры

```mermaid
flowchart LR
    A[Игрок делает 5 ходов] --> B{Кнопка Save активна?}
    B -->|Да| C[Нажатие Save]
    B -->|Нет| A
    
    C --> D[saveSession вызывается]
    
    D --> E[1. Сохранение в localStorage<br/>Всегда выполняется]
    
    D --> F{Кошелёк подключен<br/>к Base?}
    
    F -->|Нет| G[Локальное сохранение<br/>+ сообщение о подключении]
    
    F -->|Да| H[2. Подготовка данных для блокчейна]
    
    H --> I[Создание gameData:<br/>- levelIndex<br/>- movesCount<br/>- secondsElapsed<br/>- sessionMoves<br/>- gridStateHash]
    
    I --> J[Вызов web3Manager.saveGame]
    
    J --> K[Контракт: saveGame]
    
    K --> L[Пользователь подписывает<br/>транзакцию в кошельке]
    
    L --> M[Транзакция отправлена<br/>в Base Network]
    
    M --> N[Блокчейн подтверждает<br/>транзакцию]
    
    N --> O[Показ txHash<br/>+ ссылка на BaseScan]
    
    style E fill:#e1ffe1
    style G fill:#fff4e1
    style O fill:#e1f5ff
```

## 🎯 Состояния системы

```mermaid
stateDiagram-v2
    [*] --> СтраницаЗагружена
    
    СтраницаЗагружена --> КошелёкНеПодключен: Инициализация
    СтраницаЗагружена --> КошелёкПодключен: Уже подключен
    
    КошелёкНеПодключен --> ПодключениеКошелька: Нажатие "Connect"
    ПодключениеКошелька --> ПроверкаСети: Кошелёк подключен
    
    ПроверкаСети --> КошелёкПодключен: Сеть = Base
    ПроверкаСети --> ПереключениеСети: Сеть ≠ Base
    ПереключениеСети --> КошелёкПодключен: Переключено на Base
    ПереключениеСети --> ОшибкаСети: Ошибка переключения
    
    КошелёкПодключен --> ИнициализацияКонтракта: Если адрес задан
    ИнициализацияКонтракта --> ГотовКИгре: Контракт инициализирован
    КошелёкПодключен --> ГотовКИгре: Игра без контракта
    
    ГотовКИгре --> Игра: Начало игры
    Игра --> Сохранение: Каждые 5 ходов
    Сохранение --> Игра: Сохранено (локально)
    Сохранение --> ТранзакцияСохранения: Сохранено (блокчейн)
    
    ТранзакцияСохранения --> ОжиданиеПодтверждения: TX отправлена
    ОжиданиеПодтверждения --> Игра: TX подтверждена
    ОжиданиеПодтверждения --> ОшибкаТранзакции: TX отклонена
    
    Игра --> Победа: Все уровни завершены
    Победа --> ТранзакцияПобеды: Кошелёк подключен
    Победа --> [*]: Кошелёк не подключен
    
    ТранзакцияПобеды --> ОжиданиеПодтверждения
    ОшибкаТранзакции --> Игра: Продолжение игры
    ОшибкаСети --> КошелёкНеПодключен
```

## 🔑 Ключевые точки интеграции

### 1. Подключение кошелька
**Где:** `web3-ui.js` → `initWeb3UI()`
**Что происходит:**
- Проверка наличия `window.ethereum`
- Запрос доступа к аккаунтам
- Переключение на сеть Base (если нужно)
- Обновление UI
- Инициализация контракта (если адрес задан)

### 2. Сохранение игры
**Где:** `script.js` → `saveSession()`
**Что происходит:**
- Всегда: сохранение в localStorage
- Если подключен кошелёк: вызов `web3Manager.saveGame()`
- Подготовка данных игры
- Отправка транзакции в контракт
- Отображение статуса

### 3. Запись победы
**Где:** `script.js` → `recordWinOnChain()`
**Что происходит:**
- Вызывается автоматически при `checkWin()` == true (все уровни пройдены)
- Подготовка данных победы
- Вызов `web3Manager.recordWin()`
- Отправка транзакции
- Уведомление о победе

### 4. Работа с контрактом
**Где:** `web3.js` → методы `saveGame()` и `recordWin()`
**Что происходит:**
- Использование ethers.js для взаимодействия
- Вызов методов контракта через ABI
- Обработка транзакций
- Возврат результата с txHash

## 🚀 Порядок инициализации

```
1. index.html загружается
   ↓
2. Загружаются библиотеки (ethers.js)
   ↓
3. Загружаются модули:
   - web3.js (Web3Manager)
   - web3-ui.js (UI контроллер)
   - script.js (Игровая логика)
   ↓
4. Создаётся экземпляр Web3Manager
   ↓
5. Создаётся экземпляр ProgressiveMinesweeperApp
   ↓
6. Игра привязывается к Web3: app.web3Manager = web3Manager
   ↓
7. Инициализируется Web3 UI: initWeb3UI(web3Manager, callback)
   ↓
8. Проверяется существующее подключение кошелька
   ↓
9. Если подключен → инициализируется контракт
   ↓
10. Игра готова к использованию
```

## 📝 Важные константы и конфигурация

### В `web3.js`:
- `BASE_CHAIN_ID = '0x2105'` (8453 в hex) - ID сети Base
- `BASE_RPC_URL = 'https://mainnet.base.org'` - RPC endpoint
- `BASE_CHAIN_CONFIG` - конфигурация сети для добавления в кошелёк

### В `index.html`:
- `CONTRACT_CONFIG.address` - адрес задеплоенного контракта (установить после деплоя)
- `CONTRACT_CONFIG.abiUrl` - путь к ABI файлу

### В `script.js`:
- `LEVEL_SIZES = [6, 8, 10, 12]` - размеры уровней
- Сохранение доступно каждые 5 ходов (sessionMoves % 5 === 0)

## 🎓 Что нужно для продолжения работы

1. ✅ **Готово:** Web3 интеграция полностью реализована
2. ✅ **Готово:** UI для подключения кошелька
3. ✅ **Готово:** Интеграция сохранения и побед
4. ✅ **Готово:** Смарт-контракт написан
5. ⏳ **Следующий шаг:** Деплой контракта на Base
6. ⏳ **Следующий шаг:** Указать адрес контракта в `index.html`
7. ⏳ **Следующий шаг:** Тестирование на Base testnet или mainnet

## 🔍 Где искать код

| Функция | Файл | Метод/Класс |
|---------|------|-------------|
| Подключение кошелька | `web3.js` | `Web3Manager.connect()` |
| Сохранение игры | `script.js` | `ProgressiveMinesweeperApp.saveSession()` |
| Запись победы | `script.js` | `ProgressiveMinesweeperApp.recordWinOnChain()` |
| Вызов контракта saveGame | `web3.js` | `Web3Manager.saveGame()` |
| Вызов контракта recordWin | `web3.js` | `Web3Manager.recordWin()` |
| UI обновления | `web3-ui.js` | `initWeb3UI()` |
| Игровая логика | `script.js` | `ProgressiveMinesweeperApp` класс |

---

**Следующая сессия:** Деплой контракта и настройка адреса в конфигурации! 🚀

