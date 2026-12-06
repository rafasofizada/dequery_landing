import { useEffect, useRef, useState } from 'react';

function AnimatedStageCursor({ x, y, visible }: { x: number; y: number; visible: boolean }) {
  return (
    <div
      className={`stage-anim-cursor ${visible ? 'is-visible' : ''}`}
      style={{ transform: `translate3d(${x}px, ${y}px, 0)` }}
      aria-hidden='true'
    >
      <svg width='18' height='18' viewBox='0 0 24 24' fill='none'>
        <path
          d='M5 3L19 11.5L12.2 13.6L9.4 20.2L5 3Z'
          fill='#f4f4f5'
          stroke='#09090b'
          strokeWidth='1.8'
          strokeLinejoin='round'
        />
      </svg>
    </div>
  );
}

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
          <div className={`expr-tree-table ${expanded ? 'is-expanded' : ''}`}>
            <div className='expr-head-group-title'>Filter Conditions</div>
            <div className='expr-cols-row' style={{ gridTemplateColumns: colTemplate }}>
              <div className='expr-col-head is-root'>
                <div className='expr-header-cell expr-head-leaf'>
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
                  <span>status=&apos;completed&apos; AND amount&gt;200</span>
                </div>
              </div>

              {expanded && (
                <>
                  <div className='expr-col-head expr-child-col'>
                    <div className='expr-header-cell expr-depth-bar' />
                    <div className='expr-header-cell expr-head-leaf'>o.status=&apos;completed&apos;</div>
                  </div>
                  <div className='expr-col-head expr-child-col'>
                    <div className='expr-header-cell expr-depth-bar' />
                    <div className='expr-header-cell expr-depth-bar' />
                    <div className='expr-header-cell expr-head-leaf'>o.status</div>
                  </div>
                  <div className='expr-col-head expr-child-col'>
                    <div className='expr-header-cell expr-depth-bar' />
                    <div className='expr-header-cell expr-head-leaf'>o.amount&gt;200</div>
                  </div>
                  <div className='expr-col-head expr-child-col'>
                    <div className='expr-header-cell expr-depth-bar' />
                    <div className='expr-header-cell expr-depth-bar' />
                    <div className='expr-header-cell expr-head-leaf'>o.amount</div>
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

        <div className='stage-caption-pill'>
          <span
            className='stage-caption-dot'
            style={{ backgroundColor: expanded ? 'var(--rose)' : 'var(--text-muted)' }}
          />
          <span>
            {expanded ? (
              <>
                Row <code>cancelled / 420.00</code> passed <code>amount &gt; 200</code> but failed <code>status = &apos;completed&apos;</code>.
              </>
            ) : (
              <>
                Click <code>▶</code> or <code>Unfold tree</code> to inspect each sub-expression operand side by side.
              </>
            )}
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Stageshow Interactive Frame 2: Correlated Subquery Execution Domain
 */
export function CorrelatedSubqueryStage() {
  const outerRows = [
    {
      deptId: 1,
      shortLabel: 'Eng',
      deptName: 'Engineering',
      matches: [
        { name: 'Alice', salary: '145,000' },
        { name: 'Bob', salary: '130,000' },
      ],
      exists: true,
    },
    {
      deptId: 2,
      shortLabel: 'Sales',
      deptName: 'Sales',
      matches: [],
      exists: false,
    },
    {
      deptId: 3,
      shortLabel: 'Mktg',
      deptName: 'Marketing',
      matches: [],
      exists: false,
    },
  ];

  const [activeIdx, setActiveIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const outerBoxRef = useRef<HTMLDivElement | null>(null);
  const outerRowRefs = useRef<(HTMLTableRowElement | null)[]>([]);
  const [cursorPos, setCursorPos] = useState({ x: 76, y: 58 });

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % outerRows.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [autoPlay, outerRows.length]);

  useEffect(() => {
    const box = outerBoxRef.current;
    const rowEl = outerRowRefs.current[activeIdx];
    if (!box || !rowEl) return;
    const boxRect = box.getBoundingClientRect();
    const rowRect = rowEl.getBoundingClientRect();
    setCursorPos({
      x: Math.round(rowRect.left - boxRect.left + rowRect.width * 0.72),
      y: Math.round(rowRect.top - boxRect.top + rowRect.height * 0.55),
    });
  }, [activeIdx]);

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
        <div className='corr-layout-3'>
          <div className='corr-outer-box' ref={outerBoxRef}>
            <div className='win-table-title'>Outer rows (departments d)</div>
            <table className='corr-table corr-outer-table'>
              <thead>
                <tr>
                  <th>d.id</th>
                  <th>d.name</th>
                </tr>
              </thead>
              <tbody>
                {outerRows.map((row, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <tr
                      key={row.deptId}
                      ref={(el) => {
                        outerRowRefs.current[idx] = el;
                      }}
                      onMouseEnter={() => {
                        setAutoPlay(false);
                        setActiveIdx(idx);
                      }}
                      onClick={() => {
                        setAutoPlay(false);
                        setActiveIdx(idx);
                      }}
                      className={`corr-outer-row ${isActive ? 'is-active' : ''}`}
                    >
                      <td>{row.deptId}</td>
                      <td>{row.deptName}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <AnimatedStageCursor x={cursorPos.x} y={cursorPos.y} visible={autoPlay} />
          </div>

          <div className='corr-sql-pane'>
            <div><span className='sql-kw'>SELECT</span> d.name</div>
            <div><span className='sql-kw'>FROM</span> departments d</div>
            <div><span className='sql-kw'>WHERE EXISTS</span> (</div>
            <div className='sql-inner-highlight'>
              <div>&nbsp;&nbsp;<span className='sql-kw'>SELECT</span> <span className='sql-num'>1</span></div>
              <div>&nbsp;&nbsp;<span className='sql-kw'>FROM</span> employees e</div>
              <div>
                &nbsp;&nbsp;<span className='sql-kw'>WHERE</span> e.department_id ={' '}
                <span key={active.deptId} className='sql-dep-token'>{active.deptId}</span>
              </div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span className='sql-kw'>AND</span> e.salary &gt; <span className='sql-num'>120000</span></div>
            </div>
            <div>)</div>
          </div>

          <div className='corr-result-pane'>
            <div className='corr-result-head'>
              <span className='win-table-title' style={{ borderBottom: 'none', padding: 0, background: 'transparent' }}>
                Inner rows (d.id = {active.deptId})
              </span>
              <span className={`corr-exists-badge ${active.exists ? 'is-true' : 'is-false'}`}>
                {active.exists ? '■ EXISTS = true' : '■ EXISTS = false'}
              </span>
            </div>
            <table className='corr-table'>
              <thead>
                <tr>
                  <th>e.name</th>
                  <th>e.salary</th>
                </tr>
              </thead>
              <tbody>
                {active.matches.length > 0 ? (
                  active.matches.map((m) => (
                    <tr key={m.name} className='corr-row-active'>
                      <td>{m.name}</td>
                      <td>{m.salary}</td>
                    </tr>
                  ))
                ) : (
                  <tr className='corr-row-dim'>
                    <td colSpan={2}><em>0 matching rows</em></td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className='stage-caption-pill'>
          <span
            className='stage-caption-dot'
            style={{ backgroundColor: active.exists ? 'var(--emerald)' : 'var(--rose)' }}
          />
          <span>
            {active.exists
              ? `Outer row d.id = ${active.deptId} (${active.deptName}) matches ${active.matches.length} inner rows → kept in result.`
              : `Outer row d.id = ${active.deptId} (${active.deptName}) matches 0 inner rows → filtered out.`}
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Stageshow Interactive Frame 4: Window Functions & Frame Highlighting
 */
export function WindowFunctionStage() {
  const inputRows = [
    { rowId: 1, id: 1, val: 'a', amount: 120 },
    { rowId: 2, id: 2, val: 'a', amount: 240 },
    { rowId: 3, id: 3, val: 'a', amount: 180 },
    { rowId: 4, id: 4, val: 'a', amount: 300 },
    { rowId: 5, id: 1, val: 'b', amount: 150 },
    { rowId: 6, id: 2, val: 'b', amount: 210 },
    { rowId: 7, id: 3, val: 'b', amount: 90 },
  ];

  const windowSpecs = [
    {
      id: 'running',
      label: 'Running frame',
      lines: [
        '  ARRAY_AGG(id) OVER (',
        '    PARTITION BY val',
        '    ORDER BY id',
        '  ),',
      ],
      getFrameIds: (idx: number) => {
        const cur = inputRows[idx];
        return inputRows.filter((r) => r.val === cur.val && r.id <= cur.id).map((r) => r.rowId);
      },
    },
    {
      id: 'sliding',
      label: '1 preceding .. 1 following',
      lines: [
        '  ARRAY_AGG(id) OVER (',
        '    PARTITION BY val',
        '    ORDER BY id',
        '    ROWS BETWEEN 1 PRECEDING AND 1 FOLLOWING',
        '  ),',
      ],
      getFrameIds: (idx: number) => {
        const cur = inputRows[idx];
        return inputRows
          .filter((r) => r.val === cur.val && r.id >= cur.id - 1 && r.id <= cur.id + 1)
          .map((r) => r.rowId);
      },
    },
    {
      id: 'forward',
      label: 'Current .. following',
      lines: [
        '  ARRAY_AGG(id) OVER (',
        '    PARTITION BY val',
        '    ORDER BY id',
        '    ROWS BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING',
        '  )',
      ],
      getFrameIds: (idx: number) => {
        const cur = inputRows[idx];
        return inputRows.filter((r) => r.val === cur.val && r.id >= cur.id).map((r) => r.rowId);
      },
    },
  ] as const;

  const [specIdx, setSpecIdx] = useState(1);
  const [hoveredRowIdx, setHoveredRowIdx] = useState(1);
  const [autoPlay, setAutoPlay] = useState(true);
  const resultBoxRef = useRef<HTMLDivElement | null>(null);
  const resultRowRefs = useRef<(HTMLTableRowElement | null)[]>([]);
  const [cursorPos, setCursorPos] = useState({ x: 180, y: 78 });

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setHoveredRowIdx((prev) => (prev + 1) % inputRows.length);
    }, 1800);
    return () => window.clearInterval(timer);
  }, [autoPlay, inputRows.length]);

  useEffect(() => {
    const box = resultBoxRef.current;
    const rowEl = resultRowRefs.current[hoveredRowIdx];
    if (!box || !rowEl) return;
    const boxRect = box.getBoundingClientRect();
    const rowRect = rowEl.getBoundingClientRect();
    setCursorPos({
      x: Math.round(rowRect.left - boxRect.left + rowRect.width * 0.78),
      y: Math.round(rowRect.top - boxRect.top + rowRect.height * 0.55),
    });
  }, [hoveredRowIdx, specIdx]);

  const activeSpec = windowSpecs[specIdx];
  const highlightedIds = new Set(activeSpec.getFrameIds(hoveredRowIdx));
  const currentRow = inputRows[hoveredRowIdx];
  const sliceValues = inputRows.filter((r) => highlightedIds.has(r.rowId)).map((r) => r.id);

  return (
    <div
      className='stage-shell'
      onMouseEnter={() => setAutoPlay(false)}
      onMouseLeave={() => setAutoPlay(true)}
    >
      <div className='stage-toolbar'>
        <div className='stage-controls'>
          {windowSpecs.map((spec, idx) => (
            <button
              key={spec.id}
              type='button'
              className={`stage-pill ${idx === specIdx ? 'is-active' : ''}`}
              onClick={() => {
                setAutoPlay(false);
                setSpecIdx(idx);
              }}
            >
              {spec.label}
            </button>
          ))}
        </div>
      </div>

      <div className='stage-body'>
        <div className='win-layout'>
          <div className='win-sql-pane'>
            <div><span className='sql-kw'>SELECT</span></div>
            <div>  id,</div>
            <div>  val,</div>
            {windowSpecs.map((spec, idx) => (
              <div
                key={spec.id}
                role='button'
                tabIndex={0}
                onClick={() => {
                  setAutoPlay(false);
                  setSpecIdx(idx);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    setAutoPlay(false);
                    setSpecIdx(idx);
                  }
                }}
                className={`win-clause-line ${idx === specIdx ? 'is-selected' : ''}`}
              >
                {spec.lines.map((line, lIdx) => (
                  <div key={lIdx}>{line}</div>
                ))}
              </div>
            ))}
            <div><span className='sql-kw'>FROM</span> series_rows;</div>
          </div>

          <div className='win-tables-scroll'>
            <div className='win-tables-wrap'>
              <div className='win-table-box'>
                <div className='win-table-title'>FROM series_rows</div>
                <table className='corr-table win-table'>
                  <thead>
                    <tr>
                      <th>id</th>
                      <th>val</th>
                    </tr>
                  </thead>
                  <tbody>
                    {inputRows.map((row, idx) => {
                      const inWindow = highlightedIds.has(row.rowId);
                      const isCurrent = idx === hoveredRowIdx;
                      return (
                        <tr
                          key={row.rowId}
                          className={`${inWindow ? 'win-row-member' : ''} ${isCurrent ? 'win-row-current' : ''}`}
                        >
                          <td>{row.id}</td>
                          <td>{row.val}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className='win-table-box win-result-box' ref={resultBoxRef}>
                <div className='win-table-title'>SELECT (Hover row to inspect window)</div>
                <table className='corr-table win-table'>
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>id</th>
                      <th>val</th>
                      <th>Window frame values</th>
                    </tr>
                  </thead>
                  <tbody>
                    {inputRows.map((row, idx) => {
                      const frameIds = activeSpec.getFrameIds(idx);
                      const frameVals = inputRows.filter((r) => frameIds.includes(r.rowId)).map((r) => r.id);
                      const isHovered = idx === hoveredRowIdx;
                      return (
                        <tr
                          key={row.rowId}
                          ref={(el) => {
                            resultRowRefs.current[idx] = el;
                          }}
                          onMouseEnter={() => {
                            setAutoPlay(false);
                            setHoveredRowIdx(idx);
                          }}
                          className={`win-result-row ${isHovered ? 'is-hovered' : ''}`}
                        >
                          <td>{row.rowId}</td>
                          <td>{row.id}</td>
                          <td>{row.val}</td>
                          <td className='win-array-cell'>[{frameVals.join(', ')}]</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
                <AnimatedStageCursor x={cursorPos.x} y={cursorPos.y} visible={autoPlay} />
              </div>
            </div>
          </div>
        </div>

        <div className='stage-caption-pill'>
          <span>
            Row #{currentRow.rowId} (<code>val = &apos;{currentRow.val}&apos;, id = {currentRow.id}</code>) draws from window rows{' '}
            <code>[{sliceValues.join(', ')}]</code>.
          </span>
        </div>
      </div>
    </div>
  );
}
