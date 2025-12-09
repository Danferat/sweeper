# Progressive Minesweeper - Web3 Integration

Этот проект представляет игру Progressive Minesweeper с интеграцией Web3 на блокчейне Base.

## 🌐 Web3 Функциональность

### Поддерживаемые Кошельки
- **MetaMask** 🦊
- **Rabby Wallet** 🐰
- **Phantom** 👻 (EVM)
- Любые другие EVM-совместимые кошельки

### Сеть
- **Base Network** (Chain ID: 8453)
- Mainnet: https://mainnet.base.org
- Block Explorer: https://basescan.org

## 📁 Структура Проекта

```
minesweeper-progressive/
├── index.html          # Главная страница с Web3 интеграцией
├── script.js           # Логика игры
├── web3.js             # Web3 менеджер (подключение кошелька, транзакции)
├── web3-ui.js          # UI для управления Web3
├── style.css           # Стили
├── contracts/
│   └── MinesweeperGame.sol  # Смарт-контракт
└── README-WEB3.md      # Эта документация
```

## 🚀 Быстрый Старт

### 1. Установка

Просто откройте `index.html` в браузере. Все зависимости загружаются через CDN.

### 2. Подключение Кошелька

1. Установите один из поддерживаемых кошельков (MetaMask, Rabby, Phantom)
2. Откройте `index.html`
3. Нажмите кнопку "Connect Wallet"
4. Подтвердите подключение в кошельке
5. Если необходимо, переключитесь на сеть Base

### 3. Игра

- Играйте как обычно
- Каждые 5 ходов вы можете сохранить игру в блокчейн
- При победе результат автоматически записывается в блокчейн

## 🔧 Настройка Смарт-Контракта

### Деплой Контракта

1. Используйте Hardhat, Foundry или Remix для компиляции и деплоя
2. Укажите адрес контракта в `index.html`:

```javascript
const CONTRACT_ADDRESS = "0xYourContractAddress";
const CONTRACT_ABI = [...]; // ABI контракта
```

3. Инициализируйте контракт после подключения кошелька:

```javascript
web3Manager.initContract(CONTRACT_ADDRESS, CONTRACT_ABI);
```

### Пример Контракта

См. `contracts/MinesweeperGame.sol` для полного примера реализации.

## 📝 API Методы

### Web3Manager

#### `connect()`
Подключает кошелёк пользователя.

```javascript
await web3Manager.connect();
```

#### `saveGame(gameData)`
Сохраняет игру в блокчейн.

**Параметры:**
- `levelIndex` (number): Текущий уровень (0-3)
- `movesCount` (number): Количество ходов на уровне
- `secondsElapsed` (number): Время на уровне
- `sessionMoves` (number): Общее количество ходов в сессии
- `gridState` (array): Состояние игрового поля

**Возвращает:**
```javascript
{
  success: true,
  txHash: "0x...",
  receipt: {...}
}
```

#### `recordWin(winData)`
Записывает победу в блокчейн.

**Параметры:**
- `finalLevel` (number): Финальный уровень (1-4)
- `totalMoves` (number): Общее количество ходов
- `totalTime` (number): Общее время в секундах
- `timestamp` (number): Временная метка

**Возвращает:**
```javascript
{
  success: true,
  txHash: "0x...",
  receipt: {...}
}
```

#### `isConnected()`
Проверяет подключение к сети Base.

```javascript
if (web3Manager.isConnected()) {
  // Кошелёк подключен к Base
}
```

## 🎮 Интеграция с Игрой

### Сохранение Игры

Игра автоматически сохраняется в блокчейн при нажатии кнопки "Save Progress":

```javascript
// В script.js
async saveSession() {
  // ... локальное сохранение ...
  
  if (this.web3Manager && this.web3Manager.isConnected()) {
    const result = await this.web3Manager.saveGame(gameData);
    // Показать статус транзакции
  }
}
```

### Запись Победы

Победа автоматически записывается при завершении всех уровней:

```javascript
// В script.js
async recordWinOnChain() {
  if (this.web3Manager && this.web3Manager.isConnected()) {
    const result = await this.web3Manager.recordWin(winData);
    // Показать статус транзакции
  }
}
```

## 🔐 Безопасность

- Все транзакции требуют подтверждения пользователя в кошельке
- Пользователь всегда контролирует свои средства
- Состояние игры валидируется через хеш в контракте
- Локальное сохранение используется как резервная копия

## 💡 Особенности

1. **Двойное Сохранение**: Игра сохраняется и локально (localStorage), и в блокчейн
2. **Автоматическое Переключение Сети**: При необходимости автоматически предлагается переключиться на Base
3. **Отслеживание Транзакций**: Все транзакции можно отследить на BaseScan
4. **Обработка Ошибок**: Дружелюбные сообщения об ошибках для пользователя

## 🛠️ Разработка

### Добавление Новых Функций

1. Обновите смарт-контракт с новыми методами
2. Обновите ABI в `web3.js`
3. Добавьте методы в `Web3Manager`
4. Интегрируйте в игру через `script.js`

### Тестирование

Для тестирования используйте Base Sepolia testnet:
- Chain ID: `0x14a34` (84532)
- RPC: https://sepolia.base.org
- Explorer: https://sepolia.basescan.org

## 📚 Дополнительные Ресурсы

- [Base Documentation](https://docs.base.org)
- [ethers.js Documentation](https://docs.ethers.io)
- [MetaMask Documentation](https://docs.metamask.io)

## 🤝 Поддержка

Если у вас есть вопросы или проблемы:
1. Проверьте, подключён ли кошелёк
2. Убедитесь, что выбрана сеть Base
3. Проверьте консоль браузера на наличие ошибок
4. Убедитесь, что у вас достаточно газа (ETH) для транзакций

## 📄 Лицензия

MIT License

