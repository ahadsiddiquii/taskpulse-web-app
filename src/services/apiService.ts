import { AppConfig } from '../config/appConfig';
import { TaskItem } from '../types/task';

export async function fetchTasks(): Promise<TaskItem[]> {
  const response = await fetch(`${AppConfig.apiBaseUrl}/todos?_limit=15`);

  if (!response.ok) {
    throw new Error(`Failed to load tasks (${response.status})`);
  }

  const data: TaskItem[] = await response.json();
  return data.map((item) => ({
    id: item.id,
    title: item.title,
    completed: Boolean(item.completed),
  }));
}