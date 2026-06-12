import { HOURS, getOpenStatus } from '../lib/hoursData';

/**
 * Visual weekly hours table with a live "open now / closed" status line.
 * `compact` renders the grouped 3-row version (Pon-Czw / Pt-Sob / Niedziela)
 * for tight spaces (footer); default renders the full 7-row table.
 */
export default function HoursTable({ compact = false, className = '' }) {
  const { dayIndex, isOpen } = getOpenStatus();

  if (compact) {
    return (
      <dl className={`text-sm text-ink/70 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 mx-auto w-fit ${className}`}>
        <dt className="text-ink/50">Pon&ndash;Czw</dt><dd>12:00&ndash;22:00</dd>
        <dt className="text-ink/50">Pt&ndash;Sob</dt><dd>12:00&ndash;23:00</dd>
        <dt className="text-ink/50">Niedziela</dt><dd>13:00&ndash;21:00</dd>
      </dl>
    );
  }

  return (
    <div className={`edit-frame p-5 sm:p-6 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-xl text-ink">Godziny otwarcia</h3>
        <span
          className={`label inline-flex items-center gap-2 ${isOpen ? 'text-olive' : 'text-ink/45'}`}
          role="status"
        >
          <span
            className={`w-2 h-2 rounded-full ${isOpen ? 'bg-olive' : 'bg-ink/30'}`}
            aria-hidden="true"
          />
          {isOpen ? 'Otwarte teraz' : 'Zamknięte teraz'}
        </span>
      </div>
      <table className="w-full text-sm">
        <tbody>
          {HOURS.map((row, i) => (
            <tr
              key={row.day}
              className={`border-t border-chestnut/60 first:border-t-0 ${
                i === dayIndex ? 'text-ink font-medium' : 'text-ink/70'
              }`}
            >
              <th scope="row" className="text-left font-normal py-2">
                {row.day}
                {i === dayIndex && <span className="sr-only"> (dziś)</span>}
              </th>
              <td className="text-right font-mono py-2">
                {row.open}&ndash;{row.close}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
