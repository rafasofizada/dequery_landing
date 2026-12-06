import { useState } from 'react';

type RowPreviewVariant = 'included' | 'excluded';

const PREVIEW_ROWS: Record<
  RowPreviewVariant,
  {
    statusLabel: string;
    columns: string[];
    values: string[];
    reason: string;
  }
> = {
  included: {
    statusLabel: 'RESULT',
    columns: ['d.name', 'e.name', 'o.amount', 'o.status'],
    values: ['Engineering', 'Alice', '450.00', 'completed'],
    reason: 'Matched every JOIN + WHERE condition',
  },
  excluded: {
    statusLabel: 'FILTERED',
    columns: ['d.name', 'e.name', 'o.amount', 'o.status'],
    values: ['Sales', 'Carol', '250.00', 'pending'],
    reason: "Dropped at WHERE o.status = 'completed'",
  },
};

export function RowPreviewChip({ variant }: { variant: RowPreviewVariant }) {
  const [open, setOpen] = useState(false);
  const data = PREVIEW_ROWS[variant];

  return (
    <span
      className='row-chip-wrap'
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type='button'
        className={`row-chip is-${variant}`}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
      >
        this row
      </button>

      {open && (
        <span className='row-chip-popover' role='tooltip'>
          <span className={`row-chip-banner is-${variant}`}>
            {data.statusLabel} · {data.reason}
          </span>
          <span className='row-chip-grid'>
            <span className='row-chip-row is-head'>
              {data.columns.map((col) => (
                <span key={col} className='row-chip-cell'>
                  {col}
                </span>
              ))}
            </span>
            <span className='row-chip-row is-body'>
              {data.values.map((val, idx) => (
                <span key={data.columns[idx]} className='row-chip-cell'>
                  {val}
                </span>
              ))}
            </span>
          </span>
        </span>
      )}
    </span>
  );
}
