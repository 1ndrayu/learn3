import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, FileText, Plus, Search, Trash2, Calendar as ClockIcon } from 'lucide-react';
import { Note } from '../hooks/usePersistence';
import Modal from './Modal';

interface NotesViewProps {
  notes: Note[];
  onAdd: (item: Note) => void;
  onRemove: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Note>) => void;
  onBack: () => void;
}

const NotesView: React.FC<NotesViewProps> = ({ notes, onAdd, onRemove, onUpdate, onBack }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [newNote, setNewNote] = useState({ title: '', content: '' });

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNote.title.trim()) return;
    onAdd({
      id: Math.random().toString(36).substr(2, 9),
      title: newNote.title,
      content: newNote.content,
      updatedAt: 'Just now'
    });
    setNewNote({ title: '', content: '' });
    setIsModalOpen(false);
  };

  const filteredNotes = notes.filter(n => 
    n.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    n.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8 max-w-6xl mx-auto h-screen flex flex-col">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2 rounded-full hover:bg-white/10 transition-colors text-white/60 hover:text-white"
          >
            <ArrowLeft size={24} />
          </button>
          <div>
            <h1 className="text-4xl font-bold text-gradient">Notes Layer</h1>
            <p className="text-white/40">Knowledge base & brainstorming.</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20" size={18} />
            <input 
              type="text" 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="Search notes..." 
              className="bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 outline-none focus:neon-border transition-all w-full md:w-64"
            />
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 overflow-y-auto pr-4 custom-scrollbar">
        {filteredNotes.map((note, i) => (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            key={note.id} 
            className="glass-dark p-6 rounded-3xl hover:neon-border transition-all cursor-pointer group h-64 flex flex-col relative overflow-hidden"
          >
            <div className="flex items-center gap-2 mb-4">
              <FileText size={18} className="text-blue-400" />
              <span className="text-xs font-bold text-white/30 uppercase tracking-widest">Thought</span>
            </div>
            <h3 className="text-xl font-semibold mb-3 group-hover:text-blue-400 transition-colors line-clamp-1">{note.title}</h3>
            <p className="text-white/40 text-sm line-clamp-4 flex-1">
              {note.content}
            </p>
            <div className="mt-4 pt-4 border-t border-white/5 flex justify-between items-center">
              <span className="text-[10px] text-white/20 flex items-center gap-1">
                <ClockIcon size={10} /> {note.updatedAt}
              </span>
              <button 
                onClick={(e) => { e.stopPropagation(); onRemove(note.id); }}
                className="p-2 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-white/5 text-white/20 hover:text-red-400 transition-all"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </motion.div>
        ))}
        {filteredNotes.length === 0 && (
          <div className="col-span-full text-center py-20 text-white/20 italic">
            No notes found.
          </div>
        )}
      </div>

      <motion.button 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-12 right-12 w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20 z-40"
      >
        <Plus color="white" size={32} />
      </motion.button>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="New Note">
        <form onSubmit={handleAddNote} className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-white/30 uppercase tracking-widest mb-2">Note Title</label>
            <input 
              autoFocus
              type="text"
              value={newNote.title}
              onChange={e => setNewNote({ ...newNote, title: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white outline-none focus:neon-border transition-all"
              placeholder="Give your thought a name..."
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-white/30 uppercase tracking-widest mb-2">Content</label>
            <textarea 
              rows={5}
              value={newNote.content}
              onChange={e => setNewNote({ ...newNote, content: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white outline-none focus:neon-border transition-all resize-none"
              placeholder="What's on your mind?"
            />
          </div>
          <button 
            type="submit"
            className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold transition-all hover:shadow-lg hover:shadow-blue-500/20 active:scale-[0.98]"
          >
            Save Note
          </button>
        </form>
      </Modal>
    </div>
  );
};

export default NotesView;
