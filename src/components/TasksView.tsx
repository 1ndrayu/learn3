import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle, Plus, Clock, Trash2 } from 'lucide-react';
import { Task } from '../hooks/usePersistence';
import Modal from './Modal';

interface TasksViewProps {
  tasks: Task[];
  onAdd: (item: Task) => void;
  onRemove: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Task>) => void;
  onBack: () => void;
}

const TasksView: React.FC<TasksViewProps> = ({ tasks, onAdd, onRemove, onUpdate, onBack }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', priority: 'medium' as Task['priority'] });

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.title.trim()) return;
    onAdd({
      id: Math.random().toString(36).substr(2, 9),
      title: newTask.title,
      priority: newTask.priority,
      dueDate: 'Today',
      completed: false
    });
    setNewTask({ title: '', priority: 'medium' });
    setIsModalOpen(false);
  };

  return (
    <div className="p-8 max-w-4xl mx-auto h-screen flex flex-col">
      <header className="flex items-center gap-4 mb-12">
        <button 
          onClick={onBack}
          className="p-2 rounded-full hover:bg-white/10 transition-colors text-white/60 hover:text-white"
        >
          <ArrowLeft size={24} />
        </button>
        <div>
          <h1 className="text-4xl font-bold text-gradient">Tasks Layer</h1>
          <p className="text-white/40">Manage your active priorities.</p>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto space-y-4 pr-4 custom-scrollbar">
        {tasks.map((task, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            key={task.id} 
            className={`glass-dark p-6 rounded-2xl flex items-center justify-between group hover:neon-border transition-all ${task.completed ? 'opacity-50' : ''}`}
          >
            <div className="flex items-center gap-4">
              <div 
                onClick={() => onUpdate(task.id, { completed: !task.completed })}
                className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all cursor-pointer ${task.completed ? 'bg-purple-500 border-purple-500' : 'border-purple-500/30 group-hover:border-purple-500'}`}
              >
                <CheckCircle size={14} className={`${task.completed ? 'opacity-100 text-white' : 'opacity-0 group-hover:opacity-100 text-purple-500'}`} />
              </div>
              <div>
                <h3 className={`font-medium transition-all ${task.completed ? 'text-white/30 line-through' : 'text-white/90'}`}>{task.title}</h3>
                <div className="flex items-center gap-2 mt-1">
                  <Clock size={12} className="text-white/30" />
                  <span className="text-xs text-white/30">Due {task.dueDate}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                task.priority === 'high' ? 'bg-red-500/10 text-red-400' : 
                task.priority === 'medium' ? 'bg-purple-500/10 text-purple-400' : 
                'bg-blue-500/10 text-blue-400'
              }`}>
                {task.priority}
              </div>
              <button 
                onClick={() => onRemove(task.id)}
                className="p-2 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-white/5 text-white/20 hover:text-red-400 transition-all"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </motion.div>
        ))}
        {tasks.length === 0 && (
          <div className="text-center py-20 text-white/20 italic">
            No tasks yet. Create one to get started.
          </div>
        )}
      </div>

      <motion.button 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-12 right-12 w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center shadow-lg shadow-purple-500/20 z-40"
      >
        <Plus color="white" size={32} />
      </motion.button>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="New Task">
        <form onSubmit={handleAddTask} className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-white/30 uppercase tracking-widest mb-2">Task Title</label>
            <input 
              autoFocus
              type="text"
              value={newTask.title}
              onChange={e => setNewTask({ ...newTask, title: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white outline-none focus:neon-border transition-all"
              placeholder="What needs to be done?"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-white/30 uppercase tracking-widest mb-2">Priority</label>
            <div className="flex gap-3">
              {(['low', 'medium', 'high'] as Task['priority'][]).map(p => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setNewTask({ ...newTask, priority: p })}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border transition-all ${
                    newTask.priority === p 
                    ? 'bg-white/10 border-white/30 text-white' 
                    : 'bg-white/5 border-transparent text-white/20 hover:bg-white/10'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
          <button 
            type="submit"
            className="w-full py-4 rounded-xl bg-gradient-to-r from-purple-500 to-blue-600 text-white font-bold transition-all hover:shadow-lg hover:shadow-purple-500/20 active:scale-[0.98]"
          >
            Create Task
          </button>
        </form>
      </Modal>
    </div>
  );
};

export default TasksView;
