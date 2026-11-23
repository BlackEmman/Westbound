import { useEffect, useState } from 'react';
import Field from './Field';

const links = [
  ['desk', 'Desk'],
  ['method', 'Method'],
  ['controls', 'Controls'],
  ['unslop', 'unslop'],
  ['motion', 'Motion'],
  ['rhds', 'RHDS'],
  ['decision', 'Open decision']
];

export default function Desk() {
  const [current, setCurrent] = useState('desk');

  useEffect(() => {
    const order = ['desk', 'method', 'controls', 'unslop', 'motion', 'rhds'];
    const mark = () => {
      const line = window.scrollY + 96;
      let active = 'desk';
      for (const id of order) {
        const node = document.getElementById(id);
        if (!node) continue;
        const top = node.getBoundingClientRect().top + window.scrollY;
        if (top <= line) active = id;
      }
      setCurrent(active);
    };
    mark();
    window.addEventListener('scroll', mark, { passive: true });
    return () => window.removeEventListener('scroll', mark);
  }, []);

  return (
    <div className="desk">
      <Field />
      <a className="skip" href="#desk">Skip to the desk</a>
      <div className="frame">
        <aside className="rail">
          <a className="brand" href="#desk">
            <svg viewBox="0 0 40 40" width="28" height="28" aria-hidden="true">
              <path d="M3 9l8 23h6l4-13 4 13h6l7-23h-7l-4 15-4-15h-5l-4 15-5-15z" fill="currentColor"></path>
            </svg>
            <span>
              <strong>Westbound</strong>
              <small>AI Ireland</small>
            </span>
          </a>
          <nav aria-label="Desk">
            {links.map(([id, label]) => (
              <a key={id} href={`#${id}`} aria-current={current === id ? 'true' : undefined}>{label}</a>
            ))}
          </nav>
          <p className="rail-note">Public repository. Keep client records in a private store.</p>
        </aside>

        <main>
          <header className="hero" id="desk">
            <p className="sr">An animated field of slats sits behind this desk. It is decorative and does not change a decision.</p>
            <div className="statement">
              <p className="kicker"><span className="dot" aria-hidden="true"></span>Readiness</p>
              <h1>One desk for a workflow a client can own.</h1>
              <p className="lead">Scope the problem, check the facts, and stop before any live action that a person has not approved.</p>
              <a className="action" href="/templates/blueprint.md">Open the blueprint template</a>
            </div>
            <aside className="decision" id="decision">
              <p className="kicker"><span className="dot warm" aria-hidden="true"></span>Open decision</p>
              <h2>Jurisdiction is not settled</h2>
              <p>The supplied brief sets Ireland and the EU. The public website, reviewed 22 November 2026, offers work across the UK, USA and Australia.</p>
              <p><a href="/docs/jurisdiction.md">Read the conflict</a></p>
            </aside>
          </header>

          <div className="sheet">
            <dl className="facts">
              <div>
                <dt>First workflow</dt>
                <dd>This architect desk</dd>
              </div>
              <div>
                <dt>Pathway</dt>
                <dd>Internal Quick-Win, blueprint by default</dd>
              </div>
              <div>
                <dt>Website</dt>
                <dd>Reviewed 22 November 2026</dd>
              </div>
              <div>
                <dt>Preferred model</dt>
                <dd>gemini-4-neon, not verified</dd>
              </div>
            </dl>

            <section className="section" id="method">
              <h2>Method</h2>
              <p>Use one workflow at a time. A process change comes before a rule, a rule before an AI step, and an AI step before an agent.</p>
              <ol className="method">
                <li><span>01</span><span>Establish readiness. Ask no more than five questions.</span></li>
                <li><span>02</span><span>Map the current workflow and its exceptions.</span></li>
                <li><span>03</span><span>Compare at most three improvements.</span></li>
                <li><span>04</span><span>Choose the smallest architecture that can hold the risk.</span></li>
                <li><span>05</span><span>Specify inputs, outputs, tools and prohibitions.</span></li>
                <li><span>06</span><span>Write the path from trigger to approval, log and stop.</span></li>
                <li><span>07</span><span>Add a prompt only where an AI step is justified.</span></li>
                <li><span>08</span><span>Define tests. Leave them as not run until they are run.</span></li>
                <li><span>09</span><span>Plan scope, build, test and handover.</span></li>
                <li><span>10</span><span>Measure with evidence, and keep ownership with the client.</span></li>
              </ol>
              <p className="path">Engagement file → validator → blueprint or stop → named approver</p>
            </section>

            <section className="section" id="controls">
              <h2>Controls</h2>
              <div className="split">
                <article className="panel">
                  <h2>Check a file</h2>
                  <p>The validator is deterministic. Text inside a field cannot authorise a live action.</p>
                  <pre><code>node tools/validate-engagement.mjs engagements/example-synthetic/engagement.json</code></pre>
                </article>
                <article className="panel">
                  <h2>What stays human</h2>
                  <p>Messages, payments, deletions, access changes, production deploys and live security fixes wait for the named approver.</p>
                  <p><a href="/docs/controls.md">Read the controls</a></p>
                </article>
              </div>
            </section>

            <section className="section" id="unslop">
              <h2>unslop</h2>
              <p>The design skill is pinned and unmodified. It is used when a screen already exists. It is not Claude Code, and it is not a second business agent.</p>
              <dl className="facts">
                <div>
                  <dt>Commit</dt>
                  <dd>620163eedb3529d9cd23a3994ed8d287d06f760d</dd>
                </div>
                <div>
                  <dt>Licence</dt>
                  <dd>CC BY 4.0</dd>
                </div>
                <div>
                  <dt>Credit</dt>
                  <dd>Damir Sokolovsky (@heydamir)</dd>
                </div>
                <div>
                  <dt>Repository</dt>
                  <dd><a href="https://github.com/heydamir/unslop">github.com/heydamir/unslop</a></dd>
                </div>
              </dl>
            </section>

            <section className="section" id="motion">
              <h2>Motion</h2>
              <p>Motion AI Kit 14.2.0 is installed for Cursor in this project. It covers animation. It does not scope a workflow, and Motion+ is not signed in.</p>
              <dl className="facts">
                <div>
                  <dt>Package</dt>
                  <dd>motion-ai@14.2.0</dd>
                </div>
                <div>
                  <dt>Licence</dt>
                  <dd>MIT</dd>
                </div>
                <div>
                  <dt>Docs server</dt>
                  <dd><a href="https://mcp.motion.dev">mcp.motion.dev</a></dd>
                </div>
                <div>
                  <dt>Motion+</dt>
                  <dd>Configured, not signed in</dd>
                </div>
              </dl>
            </section>

            <section className="section" id="rhds">
              <h2>Red Hat Design System</h2>
              <p>The system is pinned for a screen that adopts the Red Hat brand. It is not Westbound’s brand, and it does not approve a workflow.</p>
              <dl className="facts">
                <div>
                  <dt>Commit</dt>
                  <dd>5c2e8bdabf5bc0a718b033b83a4d387c9c53f28d</dd>
                </div>
                <div>
                  <dt>Package</dt>
                  <dd>@rhds/elements 5.0.0</dd>
                </div>
                <div>
                  <dt>Licence</dt>
                  <dd>MIT</dd>
                </div>
                <div>
                  <dt>Docs</dt>
                  <dd><a href="https://ux.redhat.com">ux.redhat.com</a></dd>
                </div>
              </dl>
            </section>

            <footer>
              <span>Westbound AI Ireland. Not legal advice</span>
              <span>Field by Micro Slats, David Haz, React Bits.</span>
              <span><a href="/docs/source-register.md">Source register</a></span>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}
