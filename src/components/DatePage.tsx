import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle, FileText, Plus, Trash2 } from 'lucide-react';
import { DateItem } from '../hooks/useDateData';

interface DatePageProps {
  date: string;
  items: DateItem[];
  onBack: () => void;
  onAdd: (item: DateItem) => void;
  onRemove: (id: string) => void;
  onUpdate: (id: string, updates: Partial<DateItem>) => void;
}

const DatePage: React.FC<DatePageProps> = ({ date, items, onBack, onAdd, onRemove, onUpdate }) => {
  const [view, setView] = useState<'notes' | 'tasks'>('notes');
  const [newTitle, setNewTitle] = useState('');

  const formattedDate = new Date(date).toLocaleDateString('default', { 
    weekday: 'long', 
    month: 'long', 
    day: 'numeric', 
    year: 'numeric' 
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onAdd({
      id: Math.random().toString(36).substr(2, 9),
      date,
      type: view === 'tasks' ? 'task' : 'note',
      title: newTitle,
      content: '',
      completed: false
    });
    setNewTitle('');
  };

  const tasks = items.filter(i => i.type === 'task');
  const notes = items.filter(i => i.type === 'note');

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="main-container"
    >
      <header className="date-header-group">
        <button onClick={onBack} className="btn-ghost w-fit btn-back">
          <ArrowLeft size={20} />
          Calendar
        </button>
        
        <div className="header-split">
          <section className="header-text-group">
            <h1 className="title-lg">{formattedDate}</h1>
            <p className="meta-label">Workspace Overview</p>
          </section>
          
          <div className="toggle-switch island-section compact">
            <button 
              onClick={() => setView('notes')}
              className={`toggle-btn ${view === 'notes' ? 'active' : ''}`}
            >
              Notes
            </button>
            <button 
              onClick={() => setView('tasks')}
              className={`toggle-btn ${view === 'tasks' ? 'active' : ''}`}
            >
              Tasks
            </button>
          </div>
        </div>
      </header>

      <main className="group-gap flex flex-col gap-6">
        <section className="input-island">
          <form onSubmit={handleAdd} className="flex items-center gap-6">
            <div className="flex-1 flex flex-col gap-2">
              <label className="meta-label">
                Quick create {view}
              </label>
              <input 
                type="text"
                autoFocus
                value={newTitle}
                onChange={e => setNewTitle(e.target.value)}
                placeholder={view === 'tasks' ? "What needs to be done?" : "Give your note a title..."}
                className="main-input"
              />
            </div>
            <button type="submit" className="btn-add">
              <Plus size={32} strokeWidth={3} />
            </button>
          </form>
        </section>

        <section className="group-gap pb-24">
          <div className="content-divider">
            <div className="divider-line" />
            <h2 className="meta-label">Active {view}</h2>
            <div className="divider-line" />
          </div>
          
          <div className="item-list">
            {view === 'tasks' ? (
              <>
                {tasks.length === 0 && (
                  <div className="island-section m-auto text-center opacity-40 font-medium italic">
                    No active tasks. Take a breath.
                  </div>
                )}
                {tasks.map(task => (
                  <motion.div 
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={task.id} 
                    className="island-section interactive-card"
                  >
                    <div className="item-main">
                      <button 
                        onClick={() => onUpdate(task.id, { completed: !task.completed })}
                        className={`transition-all duration-300 ${task.completed ? 'opacity-40' : ''}`}
                      >
                        <CheckCircle size={36} strokeWidth={task.completed ? 1 : 2.5} />
                      </button>
                      <h3 className={`task-title ${task.completed ? 'completed' : ''}`}>
                        {task.title}
                      </h3>
                    </div>
                    <button onClick={() => onRemove(task.id)} className="btn-ghost btn-delete">
                      <Trash2 size={24} />
                    </button>
                  </motion.div>
                ))}
              </>
            ) : (
              <div className="item-list">
                {notes.length === 0 && (
                  <div className="island-section m-auto text-center opacity-40 font-medium italic">
                    Your digital notebook is empty.
                  </div>
                )}
                {notes.map(note => (
                  <motion.div 
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={note.id} 
                    className="island-section"
                  >
                    <div className="note-card-header">
                      <div className="item-main">
                        <div className="note-icon-wrapper">
                          <FileText size={28} className="text-slate-400" />
                        </div>
                        <h3 className="title-md">{note.title}</h3>
                      </div>
                      <button onClick={() => onRemove(note.id)} className="btn-ghost btn-delete">
                        <Trash2 size={24} />
                      </button>
                    </div>
                    <textarea 
                      value={note.content}
                      onChange={e => onUpdate(note.id, { content: e.target.value })}
                      placeholder="Start typing your thoughts here..."
                      className="note-textarea"
                    />
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
    </motion.div>
  );
};

export default DatePage;
