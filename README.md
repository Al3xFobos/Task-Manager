# 🌟 Task Manager — Modern Glass UI (React + Vite)

Минималистичный, быстрый и современный Task Manager с глянцевым интерфейсом.  
Поддерживает фильтрацию, поиск, сортировку, два режима отображения и локальное хранение данных.

![preview](./preview.png)

---

## ✨ Features

### 🧩 Основа
- React + Vite (быстрый dev server, мгновенный hot reload)
- Чистая компонентная архитектура
- Полностью адаптивный UI

### 💎 Glass UI
- Глянцевые стеклянные панели
- Скруглённые поля и кнопки
- Мягкие тени, плавные анимации
- Светлая и тёмная темы

### 🔍 Умный поиск
Поиск сразу по:
- названию задачи  
- описанию  
- тегам

Работает моментально (по мере ввода текста).

### 🎛 Фильтрация и сортировка
- по статусу (To Do / In Progress / Done)
- по дате создания (Newest / Oldest)
- по дедлайну
- по статусу

### 🗂 Два режима отображения
- **List View** — компактная таблица
- **Cards View** — карточки задач с плавной анимацией

### ⏱ Локальное сохранение
Всё хранится в `localStorage` через Zustand-персист.

### 📝 Редактирование задачи
- название  
- описание  
- теги  
- дедлайн  
- статус  

И всё в красивой стеклянной модалке ✨

---

## 🛠 Tech Stack

| Технология          | Использование |
|--------------------|---------------|
| **React 18**       | UI-компоненты |
| **Vite**           | Dev server + сборка |
| **Zustand + persist** | локальное хранилище задач |
| **CSS / Glass UI** | дизайн и анимации |
| **Vercel (опционально)** | деплой |

---

## 🚀 Установка и запуск

```bash
git clone https://github.com/YOUR_USERNAME/kanban-task-manager.git
cd kanban-task-manager
npm install
npm run dev
Открой:
👉 http://localhost:5173

📁 Структура проекта
css
Копировать код
src/
  components/
    taskmanager/
      TaskManager.jsx
      AddTaskPanel.jsx
      FiltersBar.jsx
      TaskListView.jsx
      TaskItemRow.jsx
      TaskCardView.jsx
      TaskItemCard.jsx
      TaskModal.jsx
  store/
    kanbanStore.js
  App.jsx
  App.css
  index.css
🌙 Темизация
Поддерживаются:

Dark Mode

Light Mode

Сохранение выбора в localStorage.

🧭 Roadmap (дальнейшие улучшения)
 Drag & Drop задач

 Подзадачи / чек-листы

 Система проектов / папок

 Экспорт/импорт JSON

 Индикатор прогресса

 Drag-to-resize панелей

 Анимации Framer Motion

❤️ Автор
Разработчик: Al3xfobos
UI/UX → ChatGPT + твой вкус
Код → React + Vite + Zustand

