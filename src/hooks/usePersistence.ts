import { useState, useEffect } from 'react';

export interface Task {
  id: string;
  title: string;
  priority: 'high' | 'medium' | 'low';
  dueDate: string;
  completed: boolean;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  updatedAt: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  time: string;
  type: 'meeting' | 'task' | 'deadline';
}

export function usePersistence<T>(key: string, initialData: T[]) {
  const [data, setData] = useState<T[]>(() => {
    const saved = localStorage.getItem(key);
    if (saved) return JSON.parse(saved);
    return initialData;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(data));
  }, [key, data]);

  const addItem = (item: T) => {
    setData(prev => [item, ...prev]);
  };

  const removeItem = (id: string) => {
    setData(prev => (prev as any[]).filter(item => item.id !== id));
  };

  const updateItem = (id: string, updates: Partial<T>) => {
    setData(prev => (prev as any[]).map(item => 
      item.id === id ? { ...item, ...updates } : item
    ));
  };

  return { data, addItem, removeItem, updateItem };
}
