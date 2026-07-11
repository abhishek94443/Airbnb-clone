"use client";

const DAYS_HEADER = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

type DayClass = '' | '_LpBjQi' | '_ARTKxS' | '_CkEFjf' | '_ZzbOXA' | '_vmdwgU';

interface DayCell { n: number | null; cls: DayClass }

function buildOctober(): DayCell[] {
  const cells: DayCell[] = [];
  // Oct 1 = Thursday → 4 blank cells (S M T W before Th)
  for (let i = 0; i < 4; i++) cells.push({ n: null, cls: '_vmdwgU' });
  for (let d = 1; d <= 31; d++) {
    let cls: DayClass = '';
    if (d === 18) cls = '_LpBjQi';
    else if (d >= 19 && d <= 22) cls = '_ARTKxS';
    else if (d === 23) cls = '_CkEFjf';
    cells.push({ n: d, cls });
  }
  return cells;
}

function buildNovember(): DayCell[] {
  const cells: DayCell[] = [];
  // Nov 1 = Sunday → 0 blank cells
  for (let d = 1; d <= 30; d++) {
    let cls: DayClass = '';
    if (d >= 18 && d <= 22) cls = '_ZzbOXA';
    cells.push({ n: d, cls });
  }
  return cells;
}

const octoberDays = buildOctober();
const novemberDays = buildNovember();

export default function CalendarSection() {
  return (
    <div className="_DETeJn">
      <div>
        <div className="_KCTBwD">
          <div className="_advEXQ">5 nights in Candolim</div>
          <div className="_oKYmRd">18 Oct 2026 - 23 Oct 2026</div>
        </div>
        <div className="_NXopGD">
          <div className="_rQGcyI">
            <button aria-label="Previous month">
              <span className="ico">
                <svg viewBox="0 0 18 18" role="presentation" aria-hidden="true" focusable="false" style={{ display: 'block', height: '100%', width: '100%', fill: 'currentColor' }}>
                  <path d="m13.7 16.29a1 1 0 1 1-1.42 1.41l-8-8a1 1 0 0 1 0-1.41l8-8a1 1 0 1 1 1.42 1.41l-7.29 7.29z" fillRule="evenodd"></path>
                </svg>
              </span>
            </button>
            <button aria-label="Next month">
              <span className="ico">
                <svg viewBox="0 0 18 18" role="presentation" aria-hidden="true" focusable="false" style={{ display: 'block', height: '100%', width: '100%', fill: 'currentColor' }}>
                  <path d="m4.29 1.71a1 1 0 1 1 1.42-1.41l8 8a1 1 0 0 1 0 1.41l-8 8a1 1 0 1 1-1.42-1.41l7.29-7.29z" fillRule="evenodd"></path>
                </svg>
              </span>
            </button>
          </div>
          {/* October 2026 */}
          <div className="_hPpKsx">
            <div className="_gzHmfN">October 2026</div>
            <div className="_HTRKRV">
              {DAYS_HEADER.map((d, i) => <span key={i}>{d}</span>)}
            </div>
            <div className="_VFCCyU">
              {octoberDays.map((day, i) => (
                <div key={i} className={`_PuyutQ ${day.cls}`}>
                  {day.n ?? ''}
                </div>
              ))}
            </div>
          </div>
          {/* November 2026 */}
          <div className="_hPpKsx">
            <div className="_gzHmfN">November 2026</div>
            <div className="_HTRKRV">
              {DAYS_HEADER.map((d, i) => <span key={i}>{d}</span>)}
            </div>
            <div className="_VFCCyU">
              {novemberDays.map((day, i) => (
                <div key={i} className={`_PuyutQ ${day.cls}`}>
                  {day.n}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="_pcAVYu">
          <div className="_REkRVA">
            <svg viewBox="0 0 16 16" aria-hidden="true" role="presentation" focusable="false" style={{ display: 'block', height: '100%', width: '100%', fill: 'currentColor' }}>
              <path d="M3 8a1 1 0 1 1 2 0 1 1 0 0 1-2 0zm5 0a1 1 0 1 1 2 0 1 1 0 0 1-2 0zm5 0a1 1 0 1 1 2 0 1 1 0 0 1-2 0z"></path>
            </svg>
          </div>
          <button className="_vvVZXL">Clear dates</button>
        </div>
      </div>
    </div>
  );
}
