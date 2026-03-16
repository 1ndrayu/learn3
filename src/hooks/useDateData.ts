import { useState, useEffect } from 'react';

export interface DateItem {
  id: string;
  date: string; // ISO format (YYYY-MM-DD)
  type: 'task' | 'note';
  title: string;
  content?: string;
  completed?: boolean;
}

export function useDateData() {
  const [items, setItems] = useState<DateItem[]>(() => {
    const saved = localStorage.getItem('productivity_items');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('productivity_items', JSON.stringify(items));
  }, [items]);

  const getItemsForDate = (date: string) => {
    return items.filter(item => item.date === date);
  };

  const addItem = (item: DateItem) => {
    setItems(prev => [item, ...prev]);
  };

  const removeItem = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const updateItem = (id: string, updates: Partial<DateItem>) => {
    setItems(prev => prev.map(item => 
      item.id === id ? { ...item, ...updates } : item
    ));
  };

  return { items, getItemsForDate, addItem, removeItem, updateItem };
}
