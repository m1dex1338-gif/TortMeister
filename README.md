# ТортМайстер

Сервіс замовлення кастомних тортів у кондитерів (лабораторна, частина 1 з 2).

## Запуск
```bash
npm install
npm run dev
```

## Зроблено
- Токени у `src/shared/styles/tokens.css`: Primitives → Semantic і Semantic Layout → Component (для реалізованих компонентів)
- Темна тема через атрибут `data-theme` на `<html>`, перемикач у шапці
- Компоненти: Button, Input, Badge, Card, BakerCard, Header, Footer
- Шапка й головний екран на 1440 і 360 px
- Структура: `shared/` (спільні блоки), `features/` (за можливостями), `app/`

## Макет
[Figma](https://www.figma.com/design/PjJMKguG1w2j263xFIHhQI/)

## Відповідність макету
| Макет | Реалізація |
|---|---|
| ![](docs/figma-desktop.png) | ![](docs/desktop.png) |
| ![](docs/figma-mobile.png) | ![](docs/mobile.png) |

Свідомі відступи: у шапку додано перемикач теми, якого немає на макеті головного екрана, бо він обовʼязковий за умовою. Мобільний футер росте за вмістом, а не має фіксованих 120 px, бо в макеті чотири посилання в нього не вміщаються й обрізаються.

## Перевірка токенів
```bash
grep -rnE '#[0-9a-fA-F]{3,8}\b|rgb|[0-9]+px' src --exclude=tokens.css
```
Команда нічого не має виводити. Брейкпоінт `48rem` записаний у `@media`, бо CSS-змінні там не працюють.
