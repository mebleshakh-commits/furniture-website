# Premium Meble - Сайт мебельной компании

Современный многоязычный сайт для компании по изготовлению мебели на заказ с админ-панелью для управления контентом.

## 🚀 Технологии

- **Frontend**: Next.js 14 (App Router) + TypeScript
- **Styling**: TailwindCSS
- **Интернационализация**: next-intl (польский, русский, украинский)
- **Формы**: React Hook Form + Zod валидация
- **Email**: Nodemailer
- **Уведомления**: Telegram Bot API
- **Хостинг**: Vercel

## 📦 Установка и запуск

### 1. Установка зависимостей

```bash
npm install
```

### 2. Настройка переменных окружения

Создайте файл `.env.local` в корне проекта:

```env
# SMTP Configuration для отправки email
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
CONTACT_EMAIL=kontakt@premiummeble.pl

# Telegram Bot Configuration
TELEGRAM_BOT_TOKEN=your-telegram-bot-token
TELEGRAM_CHAT_ID=your-telegram-chat-id
```

#### Как получить данные для Email (Gmail):

1. Включите двухфакторную аутентификацию в Google аккаунте
2. Перейдите в [App Passwords](https://myaccount.google.com/apppasswords)
3. Создайте пароль приложения для "Mail"
4. Используйте этот пароль в `SMTP_PASS`

#### Как получить данные для Telegram:

1. Создайте бота через [@BotFather](https://t.me/botfather)
2. Получите токен бота (`TELEGRAM_BOT_TOKEN`)
3. Узнайте свой Chat ID через [@userinfobot](https://t.me/userinfobot)
4. Добавьте бота в чат и используйте Chat ID

### 3. Запуск dev-сервера

```bash
npm run dev
```

Сайт будет доступен по адресу: `http://localhost:3000`

### 4. Сборка для production

```bash
npm run build
npm start
```

## 🌍 Языки

Сайт поддерживает 3 языка:
- **Польский (pl)** - основной язык
- **Русский (ru)**
- **Украинский (uk)**

Переключение языка доступно в header'е сайта.

### Структура переводов

Все переводы находятся в папке `messages/`:
- `messages/pl.json` - польский
- `messages/ru.json` - русский
- `messages/uk.json` - украинский

Контент страниц находится в `data/content.json` с переводами для каждого языка.

## 📁 Структура проекта

```
furniture-website/
├── app/
│   ├── [locale]/              # Локализованные маршруты
│   │   ├── page.tsx           # Главная страница
│   │   ├── gallery/           # Галерея
│   │   ├── about/             # О компании
│   │   └── layout.tsx         # Layout с i18n
│   ├── api/
│   │   └── contact/           # API для формы обратной связи
│   └── globals.css            # Глобальные стили
├── components/
│   ├── layout/                # Header, Footer
│   ├── home/                  # Компоненты главной страницы
│   ├── ui/                    # UI компоненты (Button, Card, Modal)
│   └── forms/                 # Формы
├── data/
│   ├── gallery.json           # Данные галереи
│   └── content.json           # Контент страниц
├── messages/                  # Переводы интерфейса
├── public/
│   └── images/                # Изображения
│       ├── slider/            # Слайдер главной страницы
│       └── gallery/           # Фото проектов
└── i18n/                      # Конфигурация i18n
```

## 🖼️ Управление галереей

### Добавление нового проекта

1. Откройте файл `data/gallery.json`
2. Добавьте новый объект в массив `projects`:

```json
{
  "id": "4",
  "category": "kitchen",
  "title": {
    "pl": "Название на польском",
    "ru": "Название на русском",
    "uk": "Назва українською"
  },
  "description": {
    "pl": "Описание на польском",
    "ru": "Описание на русском",
    "uk": "Опис українською"
  },
  "materials": "МДФ, стекло, LED",
  "date": "2024-04",
  "images": [
    "/images/gallery/project4/1.jpg",
    "/images/gallery/project4/2.jpg",
    "/images/gallery/project4/3.jpg"
  ]
}
```

3. Создайте папку для изображений: `public/images/gallery/project4/`
4. Добавьте фотографии проекта в эту папку

### Категории галереи

Доступные категории (указываются в поле `category`):
- `wardrobe-sliding` - Шкафы-купе
- `wardrobe-built-in` - Встроенные шкафы
- `closet` - Гардеробные
- `kitchen` - Кухни

### Редактирование проекта

1. Найдите нужный проект в `data/gallery.json` по `id`
2. Измените нужные поля (title, description, materials, date)
3. Сохраните файл

### Удаление проекта

1. Удалите объект проекта из массива в `data/gallery.json`
2. Удалите папку с изображениями из `public/images/gallery/`

## 📝 Редактирование контента

### Изменение текстов на страницах

Откройте `data/content.json` и измените нужные тексты. Все тексты имеют переводы на 3 языка:

```json
{
  "home": {
    "hero": {
      "title": {
        "pl": "Текст на польском",
        "ru": "Текст на русском",
        "uk": "Текст українською"
      }
    }
  }
}
```

### Изменение контактной информации

В файле `data/content.json` найдите секцию `company`:

```json
{
  "company": {
    "name": "Premium Meble",
    "phone": "+48 123 456 789",
    "email": "kontakt@premiummeble.pl",
    "address": {
      "pl": "Адрес на польском",
      "ru": "Адрес на русском",
      "uk": "Адреса українською"
    }
  }
}
```

### Изменение переводов интерфейса

Откройте нужный файл в папке `messages/` (pl.json, ru.json, uk.json) и измените переводы:

```json
{
  "nav": {
    "home": "Главная",
    "gallery": "Галерея",
    "about": "О нас",
    "contact": "Контакты"
  }
}
```

## 🎨 Изменение дизайна

### Цвета

Цветовая схема настраивается в `tailwind.config.ts`:

```typescript
colors: {
  primary: "#2C2C2C",    // Основной цвет (антрацит)
  accent: "#B8956A",     // Акцентный цвет (золото)
  background: "#F5F5F0", // Фон (светло-бежевый)
  text: "#1A1A1A",       // Цвет текста
}
```

### Шрифты

Используются Google Fonts:
- **Montserrat** - для заголовков
- **Inter** - для основного текста

Настройка в `app/globals.css`

## 🚀 Деплой на Vercel

### 1. Подготовка

1. Создайте аккаунт на [Vercel](https://vercel.com)
2. Установите Vercel CLI (опционально):
   ```bash
   npm i -g vercel
   ```

### 2. Деплой через GitHub

1. Загрузите проект на GitHub
2. Импортируйте проект в Vercel
3. Настройте переменные окружения в Vercel Dashboard:
   - `SMTP_HOST`
   - `SMTP_PORT`
   - `SMTP_USER`
   - `SMTP_PASS`
   - `CONTACT_EMAIL`
   - `TELEGRAM_BOT_TOKEN`
   - `TELEGRAM_CHAT_ID`
4. Нажмите "Deploy"

### 3. Деплой через CLI

```bash
vercel
```

Следуйте инструкциям в терминале.

## 📸 Добавление изображений

### Слайдер на главной странице

1. Добавьте изображения в `public/images/slider/`
2. Назовите их: `slide1.jpg`, `slide2.jpg`, `slide3.jpg`
3. Рекомендуемый размер: 1920x1080px

### Фото проектов в галерее

1. Создайте папку проекта: `public/images/gallery/projectN/`
2. Добавьте фотографии: `1.jpg`, `2.jpg`, `3.jpg` и т.д.
3. Рекомендуемый размер: 1200x800px
4. Обновите `data/gallery.json` с путями к изображениям

### Оптимизация изображений

Next.js автоматически оптимизирует изображения:
- Конвертация в WebP
- Lazy loading
- Адаптивные размеры

## 🔧 Разработка

### Добавление новой страницы

1. Создайте файл `app/[locale]/new-page/page.tsx`
2. Добавьте переводы в `messages/*.json`
3. Добавьте ссылку в навигацию (`components/layout/Header.tsx`)

### Создание нового компонента

```typescript
// components/ui/MyComponent.tsx
export default function MyComponent() {
  return <div>My Component</div>;
}
```

### Использование переводов

```typescript
import {useTranslations} from 'next-intl';

export default function MyComponent() {
  const t = useTranslations('section');
  return <h1>{t('title')}</h1>;
}
```

## 📧 Тестирование формы обратной связи

### Локальное тестирование

1. Настройте `.env.local` с реальными данными SMTP
2. Запустите dev-сервер: `npm run dev`
3. Заполните форму на странице
4. Проверьте email и Telegram

### Тестирование без реальной отправки

Закомментируйте код отправки в `app/api/contact/route.ts` и добавьте:

```typescript
console.log('Form data:', {name, email, phone, message});
return NextResponse.json({success: true}, {status: 200});
```

## 🐛 Решение проблем

### Ошибка сборки

```bash
npm run build
```

Проверьте вывод на наличие ошибок TypeScript или ESLint.

### Проблемы с изображениями

- Убедитесь, что пути в `gallery.json` начинаются с `/images/`
- Проверьте, что файлы существуют в `public/images/`

### Форма не отправляется

- Проверьте переменные окружения в `.env.local`
- Проверьте консоль браузера на наличие ошибок
- Проверьте логи сервера

## 📱 Адаптивность

Сайт полностью адаптивен для:
- Desktop (1280px+)
- Tablet (768px - 1279px)
- Mobile (до 767px)

## 🔐 Безопасность

- Валидация форм на клиенте и сервере
- Защита от XSS
- HTTPS на production (через Vercel)
- Переменные окружения для чувствительных данных

## 📄 Лицензия

Проект создан для компании Premium Meble.

## 🆘 Поддержка

При возникновении вопросов:
1. Проверьте документацию
2. Посмотрите код примеров в проекте
3. Проверьте логи в консоли браузера и терминале

---

**Создано с ❤️ для Premium Meble**
