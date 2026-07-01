import { useEffect, useState } from 'react';

export default function NotificationBanner() {
  const [permission, setPermission] = useState<NotificationPermission>('default');
  useEffect(() => { if ('Notification' in window) setPermission(Notification.permission); }, []);
  if (!('Notification' in window) || permission === 'granted') return null;
  return (
    <div className="bg-amber-50 border-b border-amber-200 px-6 py-3 flex items-center justify-between gap-4">
      <p className="text-sm text-amber-900">Enable notifications for task reminders (India IST, AM/PM).</p>
      <button onClick={async()=>setPermission(await Notification.requestPermission())}
        className="shrink-0 bg-amber-500 text-white px-4 py-1.5 rounded-lg text-sm font-medium">Enable</button>
    </div>
  );
}
