# Домашнє завдання до Теми Поведінковий патерн Команда

## Структура проєкту

```text
src/
  commands/
    Command.ts
    AbstractCommand.ts
    AddTaskCommand.ts
    RemoveTaskCommand.ts
    UpdateTaskCommand.ts
    CompleteTaskCommand.ts
    CommandHistory.ts
  models/
    Task.ts
    TaskList.ts
  services/
    TaskManager.ts
  main.ts
```

## Запуск

```bash
npm install
npx ts-node ./src/main.ts
```

## Патерн Команда

Кожна дія над задачею реалізована як окремий об'єкт-команда з методами `execute()`, `undo()` і `redo()`.

`TaskManager` створює потрібну команду для кожної операції та передає її в `CommandHistory`. `CommandHistory` виконує команди, зберігає історію, скасовує останні дії через `undo()` та повторює їх через `redo()`.

Реалізовані команди:

- `AddTaskCommand`
- `RemoveTaskCommand`
- `UpdateTaskCommand`
- `CompleteTaskCommand`
