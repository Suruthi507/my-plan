import { from24Hour, to24Hour, type AmPm } from '../utils/time';

interface Props { value: string; onChange: (v: string) => void; }
const HOURS = Array.from({length:12},(_,i)=>i+1);
const MINUTES = Array.from({length:60},(_,i)=>i);

export default function TimePickerAmPm({ value, onChange }: Props) {
  const { hour12, minute, period } = from24Hour(value || '09:00');
  const update = (h: number, m: number, p: AmPm) => onChange(to24Hour(h, m, p));
  return (
    <div className="flex gap-2 items-center">
      <select value={hour12} onChange={e=>update(+e.target.value,minute,period)} className="px-2 py-2 border rounded-lg flex-1">
        {HOURS.map(h=><option key={h} value={h}>{h}</option>)}
      </select>
      <span className="font-bold text-gray-500">:</span>
      <select value={minute} onChange={e=>update(hour12,+e.target.value,period)} className="px-2 py-2 border rounded-lg flex-1">
        {MINUTES.map(m=><option key={m} value={m}>{String(m).padStart(2,'0')}</option>)}
      </select>
      <select value={period} onChange={e=>update(hour12,minute,e.target.value as AmPm)} className="px-2 py-2 border rounded-lg flex-1 font-semibold">
        <option value="AM">AM</option><option value="PM">PM</option>
      </select>
    </div>
  );
}
