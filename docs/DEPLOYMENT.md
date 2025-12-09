# 🚀 Инструкция по деплою сайта в интернет

## Варианты деплоя (все бесплатные)

### 1. **Netlify** (Рекомендуется - самый простой) ⭐

**Преимущества:**
- Очень простой деплой (drag & drop)
- Автоматический HTTPS
- Бесплатный домен `yourname.netlify.app`
- Автоматический деплой из Git (опционально)

**Как задеплоить:**

#### Вариант A: Drag & Drop (самый простой) ⭐ БЕЗ GitHub!
1. Откройте **прямую ссылку:** https://app.netlify.com/drop
   - Это специальная страница для загрузки БЕЗ GitHub!
2. Зарегистрируйтесь (можно через email, GitHub не обязателен)
3. Перетащите папку `minesweeper-progressive` в область загрузки
4. Готово! Сайт будет доступен по ссылке типа `https://random-name-123.netlify.app`

**Важно:** Используйте https://app.netlify.com/drop, а не "Add new site" (там просит GitHub)

#### Вариант B: Через Netlify CLI
```bash
# Установите Netlify CLI
npm install -g netlify-cli

# Перейдите в папку проекта
cd /Users/danferat/minesweeper-progressive

# Войдите в Netlify
netlify login

# Задеплойте
netlify deploy --prod
```

---

### 2. **Vercel** (Очень простой)

**Преимущества:**
- Простой деплой
- Автоматический HTTPS
- Бесплатный домен `yourname.vercel.app`

**Как задеплоить:**

1. Откройте https://vercel.com
2. Зарегистрируйтесь (можно через GitHub)
3. Нажмите "Add New Project"
4. Перетащите папку проекта или используйте CLI:

```bash
# Установите Vercel CLI
npm install -g vercel

# Перейдите в папку проекта
cd /Users/danferat/minesweeper-progressive

# Задеплойте
vercel --prod
```

---

### 3. **GitHub Pages** (Если есть GitHub)

**Преимущества:**
- Бесплатно
- Домен `username.github.io/repo-name`
- Интеграция с Git

**Как задеплоить:**

1. Создайте репозиторий на GitHub
2. Загрузите файлы:
```bash
cd /Users/danferat/minesweeper-progressive
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/minesweeper-progressive.git
git push -u origin main
```

3. В настройках репозитория:
   - Settings → Pages
   - Source: Deploy from a branch
   - Branch: `main` (или `master`)
   - Folder: `/` (root)
   - Save

4. Сайт будет доступен по адресу:
   `https://yourusername.github.io/minesweeper-progressive`

---

### 4. **Cloudflare Pages** (Быстрый)

**Преимущества:**
- Очень быстрый CDN
- Бесплатный домен `yourname.pages.dev`

**Как задеплоить:**

1. Откройте https://pages.cloudflare.com
2. Зарегистрируйтесь
3. "Create a project" → "Upload assets"
4. Загрузите папку проекта
5. Готово!

---

### 5. **Surge.sh** (Через командную строку)

**Преимущества:**
- Очень простой CLI
- Бесплатный домен `yourname.surge.sh`

**Как задеплоить:**

```bash
# Установите Surge
npm install -g surge

# Перейдите в папку проекта
cd /Users/danferat/minesweeper-progressive

# Задеплойте (первый раз попросит зарегистрироваться)
surge

# При первом запуске:
# - Email: ваш email
# - Password: придумайте пароль
# - Project: ./ (текущая папка)
# - Domain: minesweeper-progressive.surge.sh (или любое свободное имя)
```

---

## 🎯 Рекомендация

**Для быстрого старта:** Используйте **Netlify** (вариант 1A - drag & drop) - это самый простой способ.

**Для постоянного использования:** Используйте **GitHub Pages** или **Vercel** - они хорошо интегрируются с Git.

---

## ⚠️ Важные моменты

### 1. Проверьте пути к файлам
Убедитесь, что все пути относительные (начинаются с `./` или без `/` в начале):
- ✅ `./images/image.png`
- ✅ `./style.css`
- ❌ `/images/image.png` (может не работать)

### 2. HTTPS обязателен для Web3
Все платформы выше автоматически предоставляют HTTPS, что необходимо для работы Web3 функций.

### 3. CORS и загрузка ABI
Убедитесь, что `CONTRACT-ABI.json` загружается правильно. Если есть проблемы, можно встроить ABI прямо в HTML.

### 4. Тестирование после деплоя
После деплоя проверьте:
- [ ] Страница загружается
- [ ] Стили применяются
- [ ] Изображения отображаются
- [ ] Игра работает
- [ ] Web3 функции работают (подключение кошелька)

---

## 🔧 Быстрая команда для деплоя (Netlify CLI)

Если хотите быстро задеплоить через Netlify:

```bash
cd /Users/danferat/minesweeper-progressive
npm install -g netlify-cli
netlify login
netlify deploy --prod
```

---

## 📝 После деплоя

1. **Скопируйте ссылку** на ваш сайт
2. **Поделитесь ссылкой** с пользователями
3. **Обновите ссылки** в социальных сетях (если нужно)
4. **Проверьте работу** на разных устройствах

---

**Готово! Ваш сайт будет доступен в интернете! 🌐**

