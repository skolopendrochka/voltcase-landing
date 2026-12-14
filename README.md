# VOLTCASE — лендинг

Учебный сайт в эстетике открытия кейсов. Страница собрана из библиотеки [`voltcase-ui`](../voltcase-ui): меню, кнопки, лента, карточки, аккордеон, поля и переключатель.

Это демо. Предметы вымышленные, форма никуда не отправляется, оплата и Steam не подключены.

## Секции

1. Шапка с меню.
2. Герой со спином выбранного кейса.
3. Витрина из трёх карточек.
4. Шаги и вопросы.
5. Форма демо-доступа и подвал с переключателем темы.

## Запуск

```bash
npm install
npm run dev
```

Сайт откроется на `http://localhost:5173`.

```bash
npm run build
npm run preview
```

Библиотека подключена как npm-зависимость из GitHub:

```json
"voltcase-ui": "github:skolopendrochka/voltcase-ui"
```

## Ссылки

- Репозиторий: https://github.com/skolopendrochka/voltcase-landing
- Лендинг: https://skolopendrochka.github.io/voltcase-landing/
- Библиотека: https://github.com/skolopendrochka/voltcase-ui
- Storybook: https://skolopendrochka.github.io/voltcase-ui/

Сайт опубликован на GitHub Pages. Для Vercel подключите этот репозиторий: сборка `npm run build`, папка `dist`. Базовый путь в репозитории — `/`, отдельная сборка для Pages использует `/voltcase-landing/`.
