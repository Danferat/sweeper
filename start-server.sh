#!/bin/bash

# Скрипт для запуска локального HTTP сервера
# Использование: ./start-server.sh

PORT=8000

echo "🚀 Запуск локального сервера..."
echo "📍 Откройте в браузере: http://localhost:$PORT"
echo "⏹️  Для остановки нажмите Ctrl+C"
echo ""

cd "$(dirname "$0")"
python3 -m http.server $PORT

