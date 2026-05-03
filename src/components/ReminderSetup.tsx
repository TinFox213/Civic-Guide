import React, { useState, useEffect } from 'react';
import { Bell, CalendarPlus, Check, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

interface ReminderEvent {
  id: string;
  title: string;
  date: string;
  description: string;
}

const UPCOMING_EVENTS: ReminderEvent[] = [
  {
    id: 'enrollment-deadline',
    title: 'Voter Enrollment Target',
    date: '2026-03-15',
    description: 'Suggested deadline to submit Form 6 to ensure your name enters the updated electoral roll.'
  },
  {
    id: 'schedule-announce',
    title: 'Expected Schedule Announcement',
    date: '2026-04-01',
    description: 'ECI expected to announce poll dates and enforce the Model Code of Conduct.'
  },
  {
    id: 'phase-1-polling',
    title: 'Phase 1 Polling',
    date: '2026-05-15',
    description: 'Phase 1 polling day. Keep your EPIC ready to cast your vote.'
  }
];

export const ReminderSetup: React.FC = () => {
  const [savedReminders, setSavedReminders] = useState<string[]>([]);
  const [notificationPermission, setNotificationPermission] = useState<NotificationPermission>('default');

  useEffect(() => {
    // Load saved reminders from local storage
    const stored = localStorage.getItem('civic_reminders');
    if (stored) {
      setSavedReminders(JSON.parse(stored));
    }
    
    if ('Notification' in window) {
      setNotificationPermission(Notification.permission);
    }
  }, []);

  const toggleReminder = async (eventId: string) => {
    let updatedReminders = [...savedReminders];
    
    if (savedReminders.includes(eventId)) {
      updatedReminders = savedReminders.filter(id => id !== eventId);
    } else {
      // Request permission if not granted
      if ('Notification' in window && notificationPermission !== 'granted' && notificationPermission !== 'denied') {
        const perm = await Notification.requestPermission();
        setNotificationPermission(perm);
        if (perm !== 'granted') {
          alert('Notification permission denied. We will only save this reminder locally.');
        }
      }
      updatedReminders.push(eventId);
    }
    
    setSavedReminders(updatedReminders);
    localStorage.setItem('civic_reminders', JSON.stringify(updatedReminders));
  };

  const downloadICS = (event: ReminderEvent) => {
    // Simple ICS file generation
    const d = new Date(event.date);
    const start = d.toISOString().replace(/-|:|\.\d+/g, '');
    const endTime = new Date(d.getTime() + 60 * 60 * 1000); // 1 hour duration
    const end = endTime.toISOString().replace(/-|:|\.\d+/g, '');
    
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'BEGIN:VEVENT',
      `DTSTART:${start}`,
      `DTEND:${end}`,
      `SUMMARY:${event.title}`,
      `DESCRIPTION:${event.description}`,
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${event.id}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-white border-4 border-slate-900 p-6 rounded-[24px] shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] h-full flex flex-col">
      <div className="flex items-center gap-2 mb-6">
        <Bell className="w-6 h-6 text-yellow-500" />
        <h4 className="font-black text-slate-900 text-lg uppercase tracking-widest">Target Deadlines</h4>
      </div>
      
      {notificationPermission === 'denied' && (
        <div className="mb-4 bg-orange-50 border border-orange-200 text-orange-800 p-3 rounded-xl text-xs flex items-start gap-2 font-bold">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <p>Browser notifications are blocked. You can still download calendar events!</p>
        </div>
      )}

      <div className="space-y-4 flex-1">
        {UPCOMING_EVENTS.map(event => {
          const isSaved = savedReminders.includes(event.id);
          const dateObj = new Date(event.date);
          const formattedDate = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
          
          const addToGoogleCal = (event: ReminderEvent) => {
      const d = new Date(event.date);
      const start = d.toISOString().replace(/-|:|\.\d+/g, '').substring(0,8);
      const end = new Date(d.getTime() + 24 * 60 * 60 * 1000).toISOString().replace(/-|:|\.\d+/g, '').substring(0,8);
      
      const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(event.title)}&dates=${start}/${end}&details=${encodeURIComponent(event.description)}`;
      window.open(url, '_blank', 'noreferrer');
    };

    return (
            <div key={event.id} className="p-4 rounded-2xl border-2 border-slate-100 hover:border-yellow-400 focus-within:border-yellow-400 transition-colors bg-slate-50">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h5 className="font-black text-slate-900 text-sm">{event.title}</h5>
                  <p className="text-xs font-bold text-slate-500 mt-1">{formattedDate}</p>
                </div>
              </div>
              <p className="text-xs text-slate-600 font-medium mb-4 line-clamp-2">{event.description}</p>
              
              <div className="flex flex-wrap gap-2">
                <button 
                  onClick={() => toggleReminder(event.id)}
                  aria-pressed={isSaved}
                  className={cn(
                    "flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-black transition-all",
                    isSaved 
                      ? "bg-green-100 text-green-700 hover:bg-green-200" 
                      : "bg-slate-200 text-slate-700 hover:bg-slate-300"
                  )}
                >
                  {isSaved ? <Check className="w-4 h-4" aria-hidden="true" /> : <Bell className="w-4 h-4" aria-hidden="true" />}
                  {isSaved ? "Saved" : "Remind Me"}
                </button>
                <button 
                  onClick={() => downloadICS(event)}
                  aria-label={`Download ICS for ${event.title}`}
                  className="flex-1 flex items-center justify-center gap-2 bg-blue-100 text-blue-700 hover:bg-blue-200 py-2 px-3 rounded-xl text-xs font-black transition-all"
                  title="Download ICS"
                >
                  <CalendarPlus className="w-4 h-4" aria-hidden="true" />
                  ICS
                </button>
                <button 
                  onClick={() => addToGoogleCal(event)}
                  aria-label={`Add ${event.title} to Google Calendar`}
                  className="w-full mt-1 flex items-center justify-center gap-2 bg-emerald-100 text-emerald-700 hover:bg-emerald-200 py-2 px-3 rounded-xl text-xs font-black transition-all"
                >
                  Add to Google Calendar
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
