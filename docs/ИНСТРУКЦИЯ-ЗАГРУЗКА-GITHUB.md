# 📤 Пошаговая инструкция: Загрузка проекта Minesweeper на GitHub

## ✅ Текущая ситуация

Ваш проект уже настроен для работы с GitHub:
- ✅ Git репозиторий инициализирован
- ✅ Удалённый репозиторий настроен: `https://github.com/Danferat/base-sweeper.git`
- ✅ Есть файл `.gitignore` (исключает ненужные файлы)

---

## 🚀 Шаг 1: Проверьте, какие файлы будут загружены

Выполните в терминале:

```bash
cd /Users/danferat/minesweeper-progressive
git status
```

Вы увидите список файлов, которые нужно загрузить.

---

## 📝 Шаг 2: Добавьте все файлы в Git

```bash
# Добавьте все файлы (кроме тех, что в .gitignore)
git add .
```

**Что будет добавлено:**
- ✅ `index.html` - главная страница
- ✅ `js/` - все JavaScript файлы
- ✅ `css/style.css` - стили
- ✅ `assets/` - изображения и ресурсы
- ✅ `contracts/` - смарт-контракты
- ✅ `docs/` - вся документация
- ✅ `README.md` - описание проекта
- ✅ `manifest.json` - манифест PWA
- ✅ `.gitignore` - правила исключения файлов

**Что НЕ будет добавлено** (благодаря `.gitignore`):
- ❌ `node_modules/` (если появится)
- ❌ `.DS_Store` (системные файлы Mac)
- ❌ Временные файлы
- ❌ Файлы IDE

---

## 💾 Шаг 3: Создайте коммит (сохранение изменений)

```bash
# Создайте коммит с описанием
git commit -m "Добавлен проект Minesweeper с Web3 интеграцией"
```

**Совет:** Можно использовать более подробное описание:
```bash
git commit -m "Initial commit: BASE SWEEPER - Progressive Minesweeper game with Web3 integration on Base blockchain"
```

---

## 📤 Шаг 4: Загрузите файлы на GitHub

```bash
# Отправьте код на GitHub
git push -u origin main
```

**Если появится запрос авторизации:**

### Вариант A: Personal Access Token (рекомендуется)
1. Откройте: https://github.com/settings/tokens
2. Нажмите "Generate new token" → "Generate new token (classic)"
3. Выберите срок действия (например, 90 дней)
4. Отметьте галочку `repo` (полный доступ к репозиториям)
5. Нажмите "Generate token"
6. **Скопируйте токен** (он показывается только один раз!)
7. При запросе пароля в терминале вставьте токен

### Вариант B: SSH ключи (для постоянной работы)
```bash
# Проверьте, есть ли SSH ключ
ls -la ~/.ssh

# Если нет, создайте:
ssh-keygen -t ed25519 -C "your_email@example.com"

# Скопируйте публичный ключ
cat ~/.ssh/id_ed25519.pub

# Добавьте ключ на GitHub:
# Settings → SSH and GPG keys → New SSH key
```

---

## ✅ Шаг 5: Проверьте результат

1. Откройте в браузере: https://github.com/Danferat/base-sweeper
2. Убедитесь, что все файлы загружены
3. Проверьте структуру проекта:
   - Должен быть `index.html` в корне
   - Должна быть папка `js/` с файлами
   - Должна быть папка `docs/` с документацией
   - Должен быть `README.md`

---

## 🔄 Обновление проекта на GitHub (после изменений)

Когда вы внесёте изменения в проект:

```bash
# 1. Посмотрите, что изменилось
git status

# 2. Добавьте изменённые файлы
git add .

# 3. Создайте коммит
git commit -m "Описание ваших изменений"

# 4. Загрузите на GitHub
git push
```

**Пример:**
```bash
git add .
git commit -m "Добавлена новая функция сохранения игры"
git push
```

---

## 📋 Полный список команд (для копирования)

Если хотите выполнить всё сразу:

```bash
cd /Users/danferat/minesweeper-progressive
git add .
git commit -m "Initial commit: BASE SWEEPER - Progressive Minesweeper game with Web3 integration"
git push -u origin main
```

---

## 🌐 Бонус: Настройка GitHub Pages (чтобы сайт был доступен онлайн)

После загрузки на GitHub можно сделать сайт доступным в интернете:

1. Откройте: https://github.com/Danferat/base-sweeper/settings/pages
2. В разделе **"Source"**:
   - Branch: выберите `main`
   - Folder: выберите `/` (root)
3. Нажмите **Save**
4. Через 1-2 минуты сайт будет доступен по адресу:
   `https://danferat.github.io/base-sweeper/`

---

## ❓ Частые проблемы и решения

### Проблема: "Permission denied" или "Authentication failed"
**Решение:** Используйте Personal Access Token (см. Шаг 4, Вариант A)

### Проблема: "Repository not found"
**Решение:** Убедитесь, что репозиторий `base-sweeper` существует на GitHub:
- Откройте: https://github.com/Danferat/base-sweeper
- Если его нет, создайте новый репозиторий на GitHub

### Проблема: "Everything up-to-date", но файлов нет на GitHub
**Решение:** Проверьте, что вы на правильной ветке:
```bash
git branch  # должна быть ветка main
git push -u origin main
```

### Проблема: Хочу загрузить только определённые файлы
**Решение:** Добавьте файлы по отдельности:
```bash
git add index.html
git add js/
git add css/
git commit -m "Добавлены основные файлы"
git push
```

---

## 📁 Структура файлов, которые будут загружены

```
minesweeper-progressive/
├── 📄 index.html              ✅ Загрузится
├── 📄 README.md               ✅ Загрузится
├── 📄 manifest.json           ✅ Загрузится
├── 📄 .gitignore              ✅ Загрузится
│
├── 📂 js/                     ✅ Загрузится
│   ├── game.js
│   ├── web3-manager.js
│   └── web3-ui.js
│
├── 📂 css/                    ✅ Загрузится
│   └── style.css
│
├── 📂 assets/                 ✅ Загрузится
│   └── images/
│
├── 📂 contracts/              ✅ Загрузится
│   ├── MinesweeperGame.sol
│   └── CONTRACT-ABI.json
│
└── 📂 docs/                   ✅ Загрузится
    └── (вся документация)
```

---

## 🎉 Готово!

После выполнения всех шагов ваш проект будет на GitHub и доступен по адресу:
**https://github.com/Danferat/base-sweeper**

**Следующие шаги:**
1. ✅ Проект загружен на GitHub
2. 🌐 (Опционально) Настройте GitHub Pages для онлайн-доступа
3. 🔗 Поделитесь ссылкой на репозиторий

---

**Нужна помощь?** Проверьте файл `docs/GITHUB-TROUBLESHOOTING.md` для решения проблем.
