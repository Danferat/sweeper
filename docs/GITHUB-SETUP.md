# 📤 Инструкция по загрузке проекта на GitHub

## Шаг 1: Создайте репозиторий на GitHub

1. Откройте https://github.com
2. Войдите в свой аккаунт
3. Нажмите кнопку **"+"** в правом верхнем углу → **"New repository"**
4. Заполните:
   - **Repository name:** `base-sweeper` (или любое другое имя)
   - **Description:** "BASE SWEEPER - Progressive Minesweeper game with Web3 integration on Base blockchain"
   - **Visibility:** Public (или Private, если хотите)
   - **НЕ** ставьте галочки на "Add a README file", "Add .gitignore", "Choose a license" (у нас уже есть файлы)
5. Нажмите **"Create repository"**

---

## Шаг 2: Инициализируйте Git в проекте

Откройте терминал в папке проекта и выполните:

```bash
# Перейдите в папку проекта
cd /Users/danferat/minesweeper-progressive

# Инициализируйте Git репозиторий
git init

# Добавьте все файлы
git add .

# Сделайте первый коммит
git commit -m "Initial commit: BASE SWEEPER game with Web3 integration"
```

---

## Шаг 3: Подключите к GitHub

```bash
# Добавьте remote репозиторий (замените YOUR_USERNAME на ваш GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/base-sweeper.git

# Отправьте код на GitHub
git branch -M main
git push -u origin main
```

**Примечание:** Если GitHub попросит авторизацию:
- Используйте Personal Access Token вместо пароля
- Или настройте SSH ключи

---

## Шаг 4: Проверьте результат

1. Откройте ваш репозиторий на GitHub
2. Убедитесь, что все файлы загружены
3. Проверьте, что README.md отображается правильно

---

## 📝 Что будет загружено

✅ **Будет загружено:**
- Все исходные файлы (HTML, CSS, JS)
- Изображения и ресурсы
- Смарт-контракты
- Документация
- README.md

❌ **НЕ будет загружено** (благодаря .gitignore):
- node_modules/ (если появятся)
- Временные файлы
- Файлы IDE
- .DS_Store (Mac)

---

## 🔄 Обновление кода на GitHub

После изменений в проекте:

```bash
# Добавьте измененные файлы
git add .

# Сделайте коммит
git commit -m "Описание изменений"

# Отправьте на GitHub
git push
```

---

## 🌐 Деплой через GitHub Pages (опционально)

После загрузки на GitHub можно задеплоить сайт через GitHub Pages:

1. Откройте ваш репозиторий на GitHub
2. Перейдите в **Settings** → **Pages**
3. В разделе **Source** выберите:
   - Branch: `main` (или `master`)
   - Folder: `/` (root)
4. Нажмите **Save**
5. Сайт будет доступен по адресу:
   `https://YOUR_USERNAME.github.io/base-sweeper/`

**Важно:** Для GitHub Pages нужно, чтобы `index.html` был в корне репозитория (у вас так и есть ✅)

---

## 🚀 Альтернатива: Netlify/Vercel через GitHub

Можно подключить Netlify или Vercel к GitHub репозиторию для автоматического деплоя:

1. Загрузите проект на GitHub (шаги выше)
2. Откройте Netlify/Vercel
3. "Import from Git" → выберите ваш репозиторий
4. Автоматический деплой при каждом push!

---

**Готово! Ваш проект на GitHub! 🎉**

