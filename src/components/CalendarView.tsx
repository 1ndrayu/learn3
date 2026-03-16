import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ChevronLeft, ChevronRight, Plus, Trash2 } from 'lucide-react';
import { CalendarEvent } from '../hooks/usePersistence';
import Modal from './Modal';

interface CalendarViewProps {
  events: CalendarEvent[];
  onAdd: (item: CalendarEvent) => void;
  onRemove: (id: string) => void;
  onUpdate: (id: string, updates: Partial<CalendarEvent>) => void;
  onBack: () => void;
}

const CalendarView: React.FC<CalendarViewProps> = ({ events, onAdd, onRemove, onUpdate, onBack }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newEvent, setNewEvent] = useState({ title: '', time: '12:00 PM', type: 'meeting' as CalendarEvent['type'] });
  
  const hours = Array.from({ length: 24 }, (_, i) => i);
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEvent.title.trim()) return;
    onAdd({
      id: Math.random().toString(36).substr(2, 9),
      title: newEvent.title,
      time: newEvent.time,
      type: newEvent.type
    });
    setNewEvent({ title: '', time: '12:00 PM', type: 'meeting' });
    setIsModalOpen(false);
  };

  return (
    <div className="p-8 max-w-6xl mx-auto h-screen flex flex-col">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2 rounded-full hover:bg-white/10 transition-colors text-white/60 hover:text-white"
          >
            <ArrowLeft size={24} />
          </button>
          <div>
            <h1 className="text-4xl font-bold text-gradient">Calendar Layer</h1>
            <p className="text-white/40">Schedule & timeline.</p>
          </div>
        </div>
        <div className="flex items-center gap-4 glass-dark rounded-2xl p-2 px-4">
          <button className="p-1 hover:text-pink-400 transition-colors"><ChevronLeft size={20} /></button>
          <span className="font-semibold px-4 min-w-[140px] text-center text-sm md:text-base">March 2026</span>
          <button className="p-1 hover:text-pink-400 transition-colors"><ChevronRight size={20} /></button>
        </div>
      </header>

      <div className="flex-1 overflow-hidden glass-dark rounded-3xl border border-white/5 flex flex-col">
        <div className="grid grid-cols-7 border-b border-white/5">
          {days.map(day => (
            <div key={day} className="p-4 text-center text-[10px] md:text-xs font-bold text-white/30 uppercase tracking-widest">{day}</div>
          ))}
        </div>
        <div className="flex-1 overflow-y-auto custom-scrollbar relative">
          <div className="grid grid-cols-7 h-full min-h-[800px]">
            {/* Hour markers grid background */}
            <div className="absolute inset-0 grid grid-rows-[repeat(24,1fr)] pointer-events-none">
              {hours.map(hour => (
                <div key={hour} className="border-b border-white/[0.03] w-full" />
              ))}
            </div>
            
            {/* Calendar columns */}
            {days.map(day => (
              <div key={day} className="border-r border-white/5 relative last:border-r-0">
                {/* Render mock events for Mon/Wed and real events for the current day */}
                {events.map((event, i) => (
                  <motion.div 
                    key={event.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className={`absolute left-2 right-2 p-3 glass neon-border rounded-xl border-opacity-30 cursor-pointer hover:bg-opacity-20 transition-all group ${
                      event.type === 'deadline' ? 'bg-pink-500/10 border-pink-500' : 
                      event.type === 'meeting' ? 'bg-blue-500/10 border-blue-500' : 
                      'bg-purple-500/10 border-purple-500'
                    }`}
                    style={{ top: `${(i * 120) + 100}px` }} // Simplified positioning for demo
                  >
                    <div className="flex justify-between items-start">
                      <div className={`text-[10px] font-bold mb-1 ${
                        event.type === 'deadline' ? 'text-pink-400' : 
                        event.type === 'meeting' ? 'text-blue-400' : 
                        'text-purple-400'
                      }`}>{event.time}</div>
                      <button 
                        onClick={(e) => { e.stopPropagation(); onRemove(event.id); }}
                        className="opacity-0 group-hover:opacity-100 p-1 text-white/20 hover:text-red-400"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                    <div className="text-xs font-semibold">{event.title}</div>
                  </motion.div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <motion.button 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-12 right-12 w-16 h-16 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center shadow-lg shadow-pink-500/20 z-40"
      >
        <Plus color="white" size={32} />
      </motion.button>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="New Event">
        <form onSubmit={handleAddEvent} className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-white/30 uppercase tracking-widest mb-2">Event Title</label>
            <input 
              autoFocus
              type="text"
              value={newEvent.title}
              onChange={e => setNewEvent({ ...newEvent, title: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white outline-none focus:neon-border transition-all"
              placeholder="What's happening?"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-white/30 uppercase tracking-widest mb-2">Time</label>
              <input 
                type="text"
                value={newEvent.time}
                onChange={e => setNewEvent({ ...newEvent, time: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white outline-none focus:neon-border transition-all"
                placeholder="e.g. 2:00 PM"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-white/30 uppercase tracking-widest mb-2">Type</label>
              <select 
                value={newEvent.type}
                onChange={e => setNewEvent({ ...newEvent, type: e.target.value as any })}
                className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white outline-none focus:neon-border transition-all appearance-none"
              >
                <option value="meeting">Meeting</option>
                <option value="deadline">Deadline</option>
                <option value="task">Task Slot</option>
              </select>
            </div>
          </div>
          <button 
            type="submit"
            className="w-full py-4 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold transition-all hover:shadow-lg hover:shadow-pink-500/20 active:scale-[0.98]"
          >
            Schedule Event
          </button>
        </form>
      </Modal>
    </div>
  );
};

export default CalendarView;
