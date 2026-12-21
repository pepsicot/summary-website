#!/bin/bash
cd "$(dirname "$0")" || exit 1
if ! command -v node >/dev/null 2>&1; then
  echo 'Node.js не найден. Установите Node.js с https://nodejs.org/ и повторите запуск.'
  read -r -p 'Нажмите Enter для выхода. '
  exit 1
fi
node server.mjs --open
status=$?
if [ "$status" -ne 0 ]; then
  read -r -p 'Сервер завершился с ошибкой. Нажмите Enter. '
fi
exit "$status"
