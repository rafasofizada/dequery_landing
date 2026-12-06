import { FormEvent, useState } from 'react';
import { DemoVideo } from './components/DemoVideo';
import {
  CorrelatedSubqueryStage,
  ExpressionUnfoldingStage,
  MultiScopeStage,
} from './components/StageshowFrames';

const WAITLIST_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbw1LkUZZjdOCZfUUQZSZYP658OPQ9FHeDJP8rVVuJ72fq0Pjg_BZzstyHHs8pJCSR4IfA/exec';

const DB_OPTIONS = [
  { value: 'postgres', label: 'PostgreSQL' },
  { value: 'snowflake', label: 'Snowflake' },
  { value: 'bigquery', label: 'BigQuery' },
  { value: 'duckdb', label: 'DuckDB' },
  { value: 'sqlserver', label: 'MS SQL Server' },
  { value: 'mysql', label: 'MySQL' },
  { value: 'oracle', label: 'Oracle' },
];

type WaitlistPayload = {
  email: string;
  paymentTypes: string[];
  fairValueMonthly: string;
  fairValueLifetime: string;
  databases: string[];
  dbOtherText: string;
  teamSize: string;
};

function submitWaitlistJsonp(payload: WaitlistPayload): Promise<void> {
  return new Promise((resolve, reject) => {
    const callbackName = `dequeryWaitlist_${Date.now()}`;
    const script = document.createElement('script');

    const cleanup = () => {
      delete (window as unknown as Record<string, unknown>)[callbackName];
      script.remove();
    };

    (window as unknown as Record<string, unknown>)[callbackName] = (res: { result?: string; error?: string }) => {
      cleanup();
      if (res?.result === 'success') {
        resolve();
      } else {
        reject(new Error(res?.error || 'Request failed'));
      }
    };

    const params = new URLSearchParams();
    params.append('email', payload.email);
    for (const pt of payload.paymentTypes) {
      params.append('paymentType', pt);
    }
    if (payload.fairValueMonthly) {
      params.append('fairValueMonthly', payload.fairValueMonthly);
    }
    if (payload.fairValueLifetime) {
      params.append('fairValueLifetime', payload.fairValueLifetime);
    }
    for (const db of payload.databases) {
      params.append('db', db);
    }
    if (payload.dbOtherText.trim()) {
      params.append('db', payload.dbOtherText.trim());
    }
    params.append('teamSize', payload.teamSize);
    params.append('callback', callbackName);

    script.src = `${WAITLIST_SCRIPT_URL}?${params.toString()}`;
    script.onerror = () => {
      cleanup();
      reject(new Error('Network error'));
    };
    document.body.appendChild(script);
  });
}

export function App() {
  const [email, setEmail] = useState('');
  const [paymentTypes, setPaymentTypes] = useState<string[]>([]);
  const [fairValueMonthly, setFairValueMonthly] = useState('');
  const [fairValueLifetime, setFairValueLifetime] = useState('');
  const [databases, setDatabases] = useState<string[]>([]);
  const [dbOtherText, setDbOtherText] = useState('');
  const [teamSize, setTeamSize] = useState('1');
  const [feedbackInteracted, setFeedbackInteracted] = useState(false);
  const [waitlistState, setWaitlistState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const markInteracted = () => {
    setFeedbackInteracted(true);
    if (waitlistState === 'success' || waitlistState === 'error') {
      setWaitlistState('idle');
    }
  };

  const togglePaymentType = (val: string) => {
    markInteracted();
    setPaymentTypes((prev) => {
      const next = prev.includes(val) ? prev.filter((item) => item !== val) : [...prev, val];
      if (val === 'monthly' && !next.includes('monthly')) {
        setFairValueMonthly('');
      }
      if (val === 'lifetime' && !next.includes('lifetime')) {
        setFairValueLifetime('');
      }
      return next;
    });
  };

  const toggleDatabase = (val: string) => {
    markInteracted();
    setDatabases((prev) => (prev.includes(val) ? prev.filter((item) => item !== val) : [...prev, val]));
  };

  const handleWaitlistSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || waitlistState === 'submitting') return;

    setWaitlistState('submitting');
    try {
      await submitWaitlistJsonp({
        email: trimmed,
        paymentTypes,
        fairValueMonthly,
        fairValueLifetime,
        databases,
        dbOtherText,
        teamSize,
      });
      setWaitlistState('success');
    } catch {
      setWaitlistState('error');
    }
  };

  const submitLabel =
    waitlistState === 'submitting'
      ? 'Sending...'
      : waitlistState === 'success'
        ? 'Thank you!'
        : feedbackInteracted
          ? 'Submit feedback'
          : 'Notify me on release';

  return (
    <div className='page-shell'>
      <header className='topbar'>
        <a href='#' className='wordmark'>
          <span className='wordmark-glyph' aria-hidden='true'>𒄿</span>
          <span>dequery</span>
        </a>
        <a href='#waitlist' className='topbar-waitlist'>Waitlist</a>
      </header>

      <main>
        <section className='hero-section'>
          <div className='hero-header'>
            <div className='hero-copy'>
              <h1 className='hero-title'>Step-by-step SQL debugger for PostgreSQL.</h1>
              <p className='hero-sub'>
                Inspect every <code>FROM</code>, <code>JOIN</code>, <code>WHERE</code>, <code>GROUP BY</code>, <code>HAVING</code>, CTE, and correlated subquery. Runs locally.
              </p>
            </div>
            <a href='#waitlist' className='btn btn-primary'>Join waitlist</a>
          </div>

          <DemoVideo name='hero-step-debug' label='Step-by-step SQL execution' />
        </section>

        <section className='features-list'>
          <article className='feature-block feature-split'>
            <div className='feature-meta'>
              <h2 className='feature-title'>Result vs. Filtered Split</h2>
              <p className='feature-desc'>
                Step to any <code>FROM</code> or <code>JOIN</code>. See which rows matched the join and filter conditions, and which rows got dropped.
              </p>
            </div>
            <DemoVideo name='join-result-filtered' label='JOIN Result vs Filtered rows' />
          </article>

          <article className='feature-block feature-split'>
            <div className='feature-meta'>
              <h2 className='feature-title'>Expression Unfolding</h2>
              <p className='feature-desc'>
                Expand nested boolean or arithmetic conditions into sub-expression columns to see the exact operand that flipped a row.
              </p>
            </div>
            <ExpressionUnfoldingStage />
          </article>

          <article className='feature-block feature-split'>
            <div className='feature-meta'>
              <h2 className='feature-title'>GROUP BY Rowspans &amp; HAVING</h2>
              <p className='feature-desc'>
                Inspect the underlying rows inside each group alongside window-computed aggregates and passing or failing <code>HAVING</code> groups.
              </p>
            </div>
            <DemoVideo name='aggregation-having' label='Aggregation rowspans and HAVING' />
          </article>

          <article className='feature-block feature-split'>
            <div className='feature-meta'>
              <h2 className='feature-title'>Outer Dependency Tracing</h2>
              <p className='feature-desc'>
                Debug correlated <code>EXISTS</code> and scalar subqueries by materializing outer dependency values via <code>CROSS JOIN LATERAL</code>.
              </p>
            </div>
            <CorrelatedSubqueryStage />
          </article>

          <article className='feature-block feature-split'>
            <div className='feature-meta'>
              <h2 className='feature-title'>CTEs &amp; Nested Scopes</h2>
              <p className='feature-desc'>
                Click any scope marker in the editor to jump straight into a CTE or subquery without rewriting your query.
              </p>
            </div>
            <MultiScopeStage />
          </article>

          <article className='feature-block feature-split'>
            <div className='feature-meta'>
              <h2 className='feature-title'>Typed Column Filtering</h2>
              <p className='feature-desc'>
                Filter any checkpoint by column value using native PostgreSQL type casts to isolate specific groups or rows immediately.
              </p>
            </div>
            <DemoVideo name='row-search' label='Typed row search' />
          </article>

          <article className='feature-block feature-split'>
            <div className='feature-meta'>
              <h2 className='feature-title'>In-Browser SQL Console</h2>
              <p className='feature-desc'>
                Execute against your local PostgreSQL or directly inside the browser via WebAssembly with an interactive SQL console.
              </p>
            </div>
            <DemoVideo name='local-pglite-console' label='In-browser SQL console' compact />
          </article>
        </section>

        <section id='waitlist' className='waitlist-section'>
          <div className='waitlist-grid'>
            <div>
              <h2 className='waitlist-title'>Waitlist</h2>
              <p className='waitlist-sub'>
                Total privacy — no data leaves your machine, no AI.
              </p>
            </div>

            <div className='waitlist-card'>
              <form id='interest-form' className='interest-form' onSubmit={handleWaitlistSubmit}>
                <div className='form-section'>
                  <input
                    type='email'
                    id='email'
                    name='email'
                    className='field-input'
                    placeholder='your@email.com'
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <p className='disclaimer-text'>No spam, ever. Just 1 email on release.</p>
                </div>

                <div className='form-section'>
                  <h3 className='form-heading'>I&apos;d prefer a...</h3>
                  <div className='option-list'>
                    <div className='payment-option-row'>
                      <label className='check-label'>
                        <input
                          type='checkbox'
                          name='payment-type'
                          value='monthly'
                          id='payment-monthly'
                          checked={paymentTypes.includes('monthly')}
                          onChange={() => togglePaymentType('monthly')}
                        />
                        <span>Monthly subscription</span>
                      </label>
                      {paymentTypes.includes('monthly') && (
                        <input
                          type='number'
                          id='fair-value-monthly'
                          name='fairValueMonthly'
                          placeholder='$, per user/month'
                          min={5}
                          required
                          className='field-input fair-value-input'
                          value={fairValueMonthly}
                          onChange={(e) => {
                            markInteracted();
                            setFairValueMonthly(e.target.value);
                          }}
                        />
                      )}
                    </div>

                    <div className='payment-option-row'>
                      <label className='check-label'>
                        <input
                          type='checkbox'
                          name='payment-type'
                          value='lifetime'
                          id='payment-lifetime'
                          checked={paymentTypes.includes('lifetime')}
                          onChange={() => togglePaymentType('lifetime')}
                        />
                        <span>
                          Pay-once-use-forever <span className='option-secondary'>• 1 year of updates</span>
                        </span>
                      </label>
                      {paymentTypes.includes('lifetime') && (
                        <input
                          type='number'
                          id='fair-value-lifetime'
                          name='fairValueLifetime'
                          placeholder='$'
                          min={50}
                          required
                          className='field-input fair-value-input'
                          value={fairValueLifetime}
                          onChange={(e) => {
                            markInteracted();
                            setFairValueLifetime(e.target.value);
                          }}
                        />
                      )}
                    </div>

                    <label className='check-label'>
                      <input
                        type='checkbox'
                        name='payment-type'
                        value='credits'
                        checked={paymentTypes.includes('credits')}
                        onChange={() => togglePaymentType('credits')}
                      />
                      <span>
                        Pay-as-you-go <span className='option-secondary'>• org-wide license • $X per N queries</span>
                      </span>
                    </label>

                    <label className='check-label'>
                      <input
                        type='checkbox'
                        name='payment-type'
                        value='free'
                        checked={paymentTypes.includes('free')}
                        onChange={() => togglePaymentType('free')}
                      />
                      <span>
                        Free <span className='option-secondary'>• web version • manual INSERT/CSV upload • Postgres only</span>
                      </span>
                    </label>
                  </div>
                </div>

                <div className='form-section'>
                  <h3 className='form-heading'>Which databases do you use?</h3>
                  <div className='db-checkbox-grid'>
                    {DB_OPTIONS.map((db) => (
                      <label key={db.value} className='check-label'>
                        <input
                          type='checkbox'
                          name='db'
                          value={db.value}
                          checked={databases.includes(db.value)}
                          onChange={() => toggleDatabase(db.value)}
                        />
                        <span>{db.label}</span>
                      </label>
                    ))}
                    <input
                      type='text'
                      id='db-other-text'
                      name='db-other-text'
                      className='field-input db-other-input'
                      placeholder='Other database(s)...'
                      value={dbOtherText}
                      onChange={(e) => {
                        markInteracted();
                        setDbOtherText(e.target.value);
                      }}
                    />
                  </div>
                </div>

                <div className='form-section'>
                  <h3 className='form-heading'>Team Size:</h3>
                  <select
                    id='team-size'
                    name='team-size'
                    className='field-select'
                    value={teamSize}
                    onChange={(e) => {
                      markInteracted();
                      setTeamSize(e.target.value);
                    }}
                  >
                    <option value='1'>Only me</option>
                    <option value='5'>&lt;5</option>
                    <option value='10'>&lt;10</option>
                    <option value='10-19'>&lt;20</option>
                    <option value='20-49'>&lt;50</option>
                    <option value='50+'>50+</option>
                  </select>
                </div>

                <div className='form-actions'>
                  <button
                    type='submit'
                    className='btn btn-primary'
                    disabled={waitlistState === 'submitting'}
                  >
                    {submitLabel}
                  </button>
                  {waitlistState === 'error' && (
                    <span className='waitlist-status is-error'>Error submitting. Please try again.</span>
                  )}
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
