# Railway Proxy Server

Простой HTTP прокси-сервер для деплоя на Railway.app.

## Деплой на Railway.app

### Способ 1: Через GitHub (рекомендуется)

1. Создай репозиторий на GitHub и загрузи эти файлы
2. Зайди на [railway.app](https://railway.app) и войди через GitHub
3. Нажми **New Project → Deploy from GitHub repo**
4. Выбери свой репозиторий
5. Railway автоматически обнаружит Node.js и задеплоит проект
6. Зайди в **Settings → Networking → Generate Domain** чтобы получить публичный URL

### Способ 2: Railway CLI

```bash
npm install -g @railway/cli
railway login
railway init
railway up
railway domain
```

## Использование

После деплоя у тебя будет URL вида `https://your-app.railway.app`

### Проксировать запрос:
```
GET https://your-app.railway.app/proxy?url=https://example.com/api/data
```

### Проверка работы:
```
GET https://your-app.railway.app/
```
Ответ: `Proxy server is running!`

## Переменные окружения

Railway автоматически устанавливает `PORT` — сервер его подхватывает сам.
