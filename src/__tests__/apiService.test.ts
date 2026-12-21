import { describe, it, expect, vi, afterEach } from 'vitest';
import { fetchTasks } from '../services/apiService';

describe('fetchTasks', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('fetches and normalizes TaskItem array from API', async () => {
    const mockPayload = [
      { id: 1, title: 'Configure web CI/CD', completed: true },
      { id: 2, title: 'Deploy to GitHub Pages', completed: false },
    ];

    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => mockPayload,
      })
    );

    const tasks = await fetchTasks();

    expect(tasks).toHaveLength(2);
    expect(tasks[0]).toEqual({
      id: 1,
      title: 'Configure web CI/CD',
      completed: true,
    });
  });

  it('throws on non-OK HTTP response', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: false, status: 500 })
    );

    await expect(fetchTasks()).rejects.toThrow('Failed to load tasks (500)');
  });
});