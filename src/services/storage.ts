import { type Todo } from '../types/Todo';

const STORAGE_KEY = 'todos';

export const loadTodos = (): Todo[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) return [];

  return JSON.parse(data).map((todo: any) => ({
    ...todo,
    createdAt: new Date(todo.createdAt),
  }));
};

export const saveTodos = (todos: Todo[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
};
