import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useDateData } from './hooks/useDateData';
import DatePage from './components/DatePage';

const App: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const { getItemsForDate, addItem, removeItem, updateItem } = useDateData();

  const daysInMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = (date: Date) => {
    let day = new Date(date.getFullYear(), date.getMonth(), 1).getDay();
    return (day === 0 ? 6 : day - 1);
  };

  const monthName = currentDate.toLocaleString('default', { month: 'long' });
  const year = currentDate.getFullYear();

  const handlePrevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  const handleNextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));

  const renderCalendar = () => {
    const totalDays = daysInMonth(currentDate);
    const startDay = firstDayOfMonth(currentDate);
    const days = [];

    for (let i = 0; i < startDay; i++) {
      days.push(<div key={`empty-${i}`} className="calendar-day other-month" />);
    }

    for (let d = 1; d <= totalDays; d++) {
      const dateStr = `${year}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const isToday = new Date().toISOString().split('T')[0] === dateStr;
      const dayItems = getItemsForDate(dateStr);
      const activeTasks = dayItems.filter(i => i.type === 'task' && !i.completed).length;
      const noteCount = dayItems.filter(i => i.type === 'note').length;

      days.push(
        <motion.div
          key={d}
          whileTap={{ scale: 0.95 }}
          onClick={() => setSelectedDate(dateStr)}
          className={`calendar-day ${isToday ? 'today' : ''}`}
        >
          <span className="day-number">{d}</span>
          <div className="flex gap-2">
            {activeTasks > 0 && <div className="indicator-dot active-task" />}
            {noteCount > 0 && <div className="indicator-dot has-note" />}
          </div>
        </motion.div>
      );
    }
    return days;
  };

  return (
    <div className="min-h-screen">
      <AnimatePresence mode="wait">
        {!selectedDate ? (
          <motion.div
            key="calendar"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="main-container"
          >
            <header className="app-header">
              <section className="header-text-group">
                <h1 className="title-xl">{monthName}</h1>
                <p className="meta-label">{year} • Tasks Manager</p>
              </section>
              <section className="nav-controls">
                <button onClick={handlePrevMonth} className="btn-ghost island-section">
                  <ChevronLeft size={28} />
                </button>
                <button onClick={handleNextMonth} className="btn-ghost island-section">
                  <ChevronRight size={28} />
                </button>
              </section>
            </header>

            <section className="group-gap">
              <div className="calendar-header-row">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                  <div key={day} className="day-label">{day}</div>
                ))}
              </div>
              <div className="bento-grid">
                {renderCalendar()}
              </div>
            </section>
          </motion.div>
        ) : (
          <DatePage
            key="date-page"
            date={selectedDate}
            items={getItemsForDate(selectedDate)}
            onBack={() => setSelectedDate(null)}
            onAdd={addItem}
            onRemove={removeItem}
            onUpdate={updateItem}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
