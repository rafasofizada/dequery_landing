import { useEffect, useState } from 'react';

/**
 * Stageshow Interactive Frame 1: Hierarchical Expression Unfolding
 */
export function ExpressionUnfoldingStage() {
  const [expanded, setExpanded] = useState(true);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setExpanded((prev) => !prev);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [autoPlay]);

  const rows = [
    { id: 101, and: true, left: true, status: 'completed', right: true, amount: '450.00' },
    { id: 103, and: false, left: false, status: 'cancelled', right: true, amount: '420.00' },
    { id: 105, and: false, left: false, status: 'pending', right: true, amount: '250.00' },
    { id: 108, and: true, left: true, status: 'completed', right: false, amount: '180.00' },
  ];

  const colTemplate = expanded
    ? '2.15fr 1.35fr 0.85fr 1.05fr 0.75fr'
    : '1fr';

  return (
    <div
      className='stage-shell'
      onMouseEnter={() => setAutoPlay(false)}
      onMouseLeave={() => setAutoPlay(true)}
    >
      <div className='stage-toolbar'>
        <div className='stage-controls'>
          <button
            type='button'
            className={`stage-pill ${expanded ? 'is-active' : ''}`}
            onClick={() => {
              setAutoPlay(false);
              setExpanded((prev) => !prev);
            }}
          >
            {expanded ? 'Collapse tree' : 'Unfold tree'}
          </button>
        </div>
      </div>

      <div className='stage-body'>
        <div className='expr-grid-wrap'>
          <div className='expr-tree-table'>
            <div className='expr-head-group-title'>Filter Conditions</div>
            <div className='expr-cols-row' style={{ gridTemplateColumns: colTemplate }}>
              <div className='expr-col-head' style={{ backgroundColor: 'hsl(215, 56%, 16%)' }}>
                <div className='expr-head-leaf'>
                  <button
                    type='button'
                    className='expr-toggle-btn'
                    onClick={() => {
                      setAutoPlay(false);
                      setExpanded((prev) => !prev);
                    }}
                    aria-label={expanded ? 'Collapse expression' : 'Expand expression'}
                  >
                    {expanded ? '▼' : '▶'}
                  </button>
                  <span>status='completed' AND amount&gt;200</span>
                </div>
              </div>

              {expanded && (
                <>
                  <div className='expr-col-head expr-child-col' style={{ backgroundColor: 'hsl(215, 56%, 20%)' }}>
                    <div className='expr-depth-bar' />
                    <div className='expr-head-leaf'>o.status='completed'</div>
                  </div>
                  <div className='expr-col-head expr-child-col' style={{ backgroundColor: 'hsl(215, 56%, 24%)' }}>
                    <div className='expr-depth-bar' />
                    <div className='expr-depth-bar' />
                    <div className='expr-head-leaf'>o.status</div>
                  </div>
                  <div className='expr-col-head expr-child-col' style={{ backgroundColor: 'hsl(215, 56%, 28%)' }}>
                    <div className='expr-depth-bar' />
                    <div className='expr-head-leaf'>o.amount&gt;200</div>
                  </div>
                  <div className='expr-col-head expr-child-col' style={{ backgroundColor: 'hsl(215, 56%, 32%)' }}>
                    <div className='expr-depth-bar' />
                    <div className='expr-depth-bar' />
                    <div className='expr-head-leaf'>o.amount</div>
                  </div>
                </>
              )}
            </div>

            {rows.map((r) => (
              <div
                key={r.id}
                className={`expr-data-row ${expanded && !r.and ? 'is-highlight' : ''}`}
                style={{ gridTemplateColumns: colTemplate }}
              >
                <div className='expr-cell'>
                  <span className={r.and ? 'bool-true' : 'bool-false'}>■</span>
                </div>
                {expanded && (
                  <>
                    <div className='expr-cell expr-child-col'>
                      <span className={r.left ? 'bool-true' : 'bool-false'}>■</span>
                    </div>
                    <div className='expr-cell expr-child-col'>{r.status}</div>
                    <div className='expr-cell expr-child-col'>
                      <span className={r.right ? 'bool-true' : 'bool-false'}>■</span>
                    </div>
                    <div className='expr-cell expr-child-col'>{r.amount}</div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>

        {expanded && (
          <div className='stage-caption-pill'>
            <span className='stage-caption-dot' style={{ backgroundColor: 'var(--rose)' }} />
            <span>
              Row <code>cancelled / 420.00</code> passed <code>amount &gt; 200</code> but failed <code>status = 'completed'</code>.
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Stageshow Interactive Frame 2: Correlated Subquery Execution Domain
 */
export function CorrelatedSubqueryStage() {
  const outerRows = [
    { deptId: 1, shortLabel: 'Eng', deptName: 'Engineering', matches: ['Alice (145,000)', 'Bob (130,000)'], exists: true },
    { deptId: 2, shortLabel: 'Sales', deptName: 'Sales', matches: [], exists: false },
    { deptId: 3, shortLabel: 'Mktg', deptName: 'Marketing', matches: [], exists: false },
  ];

  const [activeIdx, setActiveIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % outerRows.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [autoPlay, outerRows.length]);

  const active = outerRows[activeIdx];

  return (
    <div
      className='stage-shell'
      onMouseEnter={() => setAutoPlay(false)}
      onMouseLeave={() => setAutoPlay(true)}
    >
      <div className='stage-toolbar'>
        <div className='stage-controls'>
          {outerRows.map((row, idx) => (
            <button
              key={row.deptId}
              type='button'
              className={`stage-pill ${idx === activeIdx ? 'is-active' : ''}`}
              onClick={() => {
                setAutoPlay(false);
                setActiveIdx(idx);
              }}
            >
              d.id={row.deptId} ({row.shortLabel})
            </button>
          ))}
        </div>
      </div>

      <div className='stage-body'>
        <div className='corr-layout'>
          <div className='corr-sql-pane'>
            <div><span className='sql-kw'>SELECT</span> d.name</div>
            <div><span className='sql-kw'>FROM</span> departments d</div>
            <div><span className='sql-kw'>WHERE EXISTS</span> (</div>
            <div className='sql-inner-highlight'>
              <div>&nbsp;&nbsp;▶ <span className='sql-kw'>SELECT</span> <span className='sql-num'>1</span></div>
              <div>&nbsp;&nbsp;<span className='sql-kw'>FROM</span> employees e</div>
              <div>
                &nbsp;&nbsp;<span className='sql-kw'>WHERE</span> e.department_id = <span className='sql-dep-token'>d.id ({active.deptId})</span>
              </div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span className='sql-kw'>AND</span> e.salary &gt; <span className='sql-num'>120000</span></div>
            </div>
            <div>)</div>
          </div>

          <div className='corr-result-pane'>
            <table className='corr-table'>
              <thead>
                <tr>
                  <th>Correlated: d.id</th>
                  <th>Inner: e.name (salary)</th>
                  <th>EXISTS</th>
                </tr>
              </thead>
              <tbody>
                {active.matches.length > 0 ? (
                  active.matches.map((m, i) => (
                    <tr key={m} className='corr-row-active'>
                      {i === 0 && <td rowSpan={active.matches.length}>{active.deptId} ({active.deptName})</td>}
                      <td>{m}</td>
                      {i === 0 && (
                        <td rowSpan={active.matches.length}>
                          <span className='bool-true'>■</span> true
                        </td>
                      )}
                    </tr>
                  ))
                ) : (
                  <tr className='corr-row-dim'>
                    <td>{active.deptId} ({active.deptName})</td>
                    <td><em>0 matching rows</em></td>
                    <td>
                      <span className='bool-false'>■</span> false
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

            <div className='stage-caption-pill' style={{ marginTop: 'auto' }}>
              <span
                className='stage-caption-dot'
                style={{ backgroundColor: active.exists ? 'var(--emerald)' : 'var(--rose)' }}
              />
              <span>
                {active.exists
                  ? `Outer d.id = ${active.deptId} evaluates the inner subquery against 2 matching employees.`
                  : `Outer d.id = ${active.deptId} returns 0 inner rows → EXISTS evaluates false.`}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Stageshow Interactive Frame 3: CTEs & Multi-Scope Navigation
 */
export function MultiScopeStage() {
  const [selectedScope, setSelectedScope] = useState<'cte' | 'root'>('cte');
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setSelectedScope((prev) => (prev === 'cte' ? 'root' : 'cte'));
    }, 3000);
    return () => window.clearInterval(timer);
  }, [autoPlay]);

  return (
    <div
      className='stage-shell'
      onMouseEnter={() => setAutoPlay(false)}
      onMouseLeave={() => setAutoPlay(true)}
    >
      <div className='stage-toolbar'>
        <div className='stage-controls'>
          <button
            type='button'
            className={`stage-pill ${selectedScope === 'cte' ? 'is-active' : ''}`}
            onClick={() => {
              setAutoPlay(false);
              setSelectedScope('cte');
            }}
          >
            CTE: active_employees
          </button>
          <button
            type='button'
            className={`stage-pill ${selectedScope === 'root' ? 'is-active' : ''}`}
            onClick={() => {
              setAutoPlay(false);
              setSelectedScope('root');
            }}
          >
            Root: SELECT
          </button>
        </div>
      </div>

      <div className='stage-body'>
        <div className='scope-stage-grid'>
          <div className='scope-sql-box'>
            <div><span className='sql-kw'>WITH</span> active_employees <span className='sql-kw'>AS</span> (</div>
            <div
              className={`scope-block ${selectedScope === 'cte' ? 'is-selected' : ''}`}
              onClick={() => {
                setAutoPlay(false);
                setSelectedScope('cte');
              }}
              role='button'
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  setAutoPlay(false);
                  setSelectedScope('cte');
                }
              }}
            >
              <div><span className='scope-play'>▶</span><span className='sql-kw'>SELECT</span> e.id, e.name, e.department_id</div>
              <div>&nbsp;&nbsp;<span className='sql-kw'>FROM</span> employees e</div>
              <div>&nbsp;&nbsp;<span className='sql-kw'>WHERE</span> e.active = <span className='sql-str'>true</span></div>
            </div>
            <div>)</div>
            <div
              className={`scope-block ${selectedScope === 'root' ? 'is-selected' : ''}`}
              onClick={() => {
                setAutoPlay(false);
                setSelectedScope('root');
              }}
              role='button'
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  setAutoPlay(false);
                  setSelectedScope('root');
                }
              }}
            >
              <div><span className='scope-play'>▶</span><span className='sql-kw'>SELECT</span> d.name, <span className='sql-kw'>COUNT</span>(*) <span className='sql-kw'>AS</span> order_count</div>
              <div>&nbsp;&nbsp;<span className='sql-kw'>FROM</span> departments d</div>
              <div>&nbsp;&nbsp;<span className='sql-kw'>JOIN</span> active_employees ae <span className='sql-kw'>ON</span> ae.department_id = d.id</div>
              <div>&nbsp;&nbsp;<span className='sql-kw'>JOIN</span> orders o <span className='sql-kw'>ON</span> o.employee_id = ae.id</div>
              <div>&nbsp;&nbsp;<span className='sql-kw'>GROUP BY</span> d.name</div>
            </div>
          </div>

          <div className='corr-result-pane'>
            {selectedScope === 'cte' ? (
              <>
                <div className='mini-checkpoints'>
                  <span className='mini-chip'>SELECT</span>
                  <span className='mini-chip-sep'>|</span>
                  <span className='mini-chip'>FROM e</span>
                </div>
                <table className='corr-table'>
                  <thead>
                    <tr>
                      <th>e.id</th>
                      <th>e.name</th>
                      <th>e.department_id</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td>1</td><td>Alice</td><td>1</td></tr>
                    <tr><td>2</td><td>Bob</td><td>1</td></tr>
                    <tr><td>3</td><td>Carol</td><td>2</td></tr>
                    <tr><td>5</td><td>Eve</td><td>3</td></tr>
                    <tr><td>6</td><td>Frank</td><td><em>NULL</em></td></tr>
                  </tbody>
                </table>
              </>
            ) : (
              <>
                <div className='mini-checkpoints'>
                  <span className='mini-chip'>SELECT</span>
                  <span className='mini-chip-sep'>|</span>
                  <span className='mini-chip'>FROM d</span>
                  <span className='mini-chip-sep'>›</span>
                  <span className='mini-chip'>JOIN ae</span>
                  <span className='mini-chip-sep'>›</span>
                  <span className='mini-chip'>JOIN o</span>
                  <span className='mini-chip-sep'>›</span>
                  <span className='mini-chip is-agg'>AGGREGATION</span>
                </div>
                <table className='corr-table'>
                  <thead>
                    <tr>
                      <th>department_name</th>
                      <th>order_count</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td>Engineering</td><td>3</td></tr>
                    <tr><td>Sales</td><td>1</td></tr>
                  </tbody>
                </table>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
