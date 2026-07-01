import { useEffect, useRef } from 'react';
import { toast } from 'react-toastify';
import { useAppStore } from './useStore';
import { formatTime12h, getIndiaNowHHmm, getIndiaTodayKey } from '../utils/time';

function notify(title: string, dueTime24: string) {
  const body = title + ' — due at ' + formatTime12h(dueTime24) + ' IST';
  if ('Notification' in window && Notification.permission === 'granted') {
    new Notification('myPlan Reminder', { body, icon: '/favicon.svg', requireInteraction: true });
  }
  toast.info('🔔 ' + body, { autoClose: 15000 });
}

export const useTaskReminders = () => {
  const { tasks } = useAppStore();
  const ref = useRef(tasks);
  ref.current = tasks;
  useEffect(() => { if ('Notification' in window && Notification.permission === 'default') Notification.requestPermission(); }, []);
  useEffect(() => {
    const check = () => {
      const now = getIndiaNowHHmm();
      const today = getIndiaTodayKey();
      ref.current.forEach(task => {
        if (!task.reminderEnabled || task.isCompleted) return;
        const due = task.dueTime.slice(0,5);
        if (due !== now) return;
        const key = 'reminded-' + task.id + '-' + today + '-' + due;
        if (sessionStorage.getItem(key)) return;
        sessionStorage.setItem(key, '1');
        notify(task.title, due);
      });
    };
    check();
    const id = setInterval(check, 10000);
    return () => clearInterval(id);
  }, [tasks]);
};
