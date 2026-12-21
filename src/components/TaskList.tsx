import { useEffect, useState, useCallback } from 'react';
import { TaskItem } from '../types/task';
import { fetchTasks } from '../services/apiService';

export function TaskList() {
  const [tasks, setTasks] = useState<TaskItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchTasks();
      setTasks(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  if (loading) {
    return <p className="status">Loading tasks...</p>;
  }

  if (error) {
    return (
      <div className="status">
        <p className="error">Error: {error}</p>
        <button onClick={loadTasks}>Retry</button>
      </div>
    );
  }

  return (
    <div>
      <div className="toolbar">
        <span className="count">{tasks.length} tasks</span>
        <button onClick={loadTasks}>Refresh</button>
      </div>
      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className="task-item">
            <span className={`icon ${task.completed ? 'done' : 'pending'}`}>
              {task.completed ? '✓' : '○'}
            </span>
            <div className="task-content">
              <span className={task.completed ? 'completed' : ''}>
                {task.title}
              </span>
              <small className="task-id">ID: {task.id}</small>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}