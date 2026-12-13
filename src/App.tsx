
import { useState } from 'react';
import { supabase } from './lib/supabase';

type Page =
  | 'Overview'
  | 'Signals'
  | 'History'
  | 'Membership'
  | 'Support'
  | 'Admin';

const pages: Page[] = [
  'Overview',
  'Signals',
  'History',
  'Membership',
  'Support',
  'Admin'
];

export default function App() {
  const [page, setPage] = useState<Page>('Overview');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  async function signIn(event: React.FormEvent) {
    event.preventDefault();

    if (!supabase) {
      setMessage('Supabase is not configured yet.');
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    setMessage(error ? error.message : 'Signed in successfully.');
  }

  async function signUp(event: React.FormEvent) {
    event.preventDefault();

    if (!supabase) {
      setMessage('Supabase is not configured yet.');
      return;
    }

    const { error } = await supabase.auth.signUp({
      email,
      password
    });

    setMessage(
      error
        ? error.message
        : 'Account request submitted. Check your email if confirmation is enabled.'
    );
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">J</span>
          <div>
            <b>JOFA AI PRO</b>
            <small>SMART FOREX PLATFORM</small>
          </div>
        </div>

        <nav>
          {pages.map(item => (
            <button
              key={item}
              className={page === item ? 'nav-item active' : 'nav-item'}
              onClick={() => setPage(item)}
            >
              {item}
            </button>
          ))}
        </nav>

        <p className="sidebar-note">
          Trading involves risk. No results are guaranteed.
        </p>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <small>JOFA AI PRO / WORKSPACE</small>
            <h1>{page}</h1>
          </div>
          <span className="status-pill">DEVELOPMENT PREVIEW</span>
        </header>

        {page === 'Overview' && (
          <section className="panel welcome">
            <p className="eyebrow">WELCOME</p>
            <h2>Your trading workspace</h2>
            <p>
              Monitor market opportunities, review signal history
              and manage your membership.
            </p>

            <div className="stats">
              <div>
                <small>ACTIVE SIGNALS</small>
                <strong>—</strong>
              </div>
              <div>
                <small>30 PAIR SCANNER</small>
                <strong>PLANNED</strong>
              </div>
              <div>
                <small>ACCOUNT</small>
                <strong>SETUP</strong>
              </div>
            </div>
          </section>
        )}

        {page === 'Signals' && (
          <section className="panel">
            <h2>Trading signals</h2>
            <p>
              The live market scanner and verified price feed
              still need to be connected.
            </p>
          </section>
        )}

        {page === 'History' && (
          <section className="panel">
            <h2>Signal history</h2>
            <p>
              Published signals and their final outcomes will
              appear here after backend integration.
            </p>
          </section>
        )}

        {page === 'Membership' && (
          <section className="panel">
            <h2>Membership</h2>
            <p>
              Your plan and verified payment status will appear
              here after billing is configured.
            </p>
          </section>
        )}

        {page === 'Support' && (
          <section className="panel">
            <h2>Customer support</h2>
            <p>
              Support requests and the help assistant will be
              connected in a later stage.
            </p>
          </section>
        )}

        {page === 'Admin' && (
          <section className="panel">
            <h2>Admin area</h2>
            <p>
              Administrative access must be protected by
              server-side role checks.
            </p>
          </section>
        )}

        <section className="panel auth-panel">
          <h2>Sign in or create account</h2>

          <form onSubmit={signIn}>
            <label>
              Email
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </label>

            <label>
              Password
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                minLength={6}
              />
            </label>

            <div className="auth-actions">
              <button type="submit">Sign in</button>

              <button
                type="button"
                className="secondary"
                onClick={signUp}
              >
                Create account
              </button>
            </div>
          </form>

          {message && <p role="status">{message}</p>}
        </section>

        <footer>
          JOFA AI PRO · Early development build · Trading involves risk.
        </footer>
      </main>
    </div>
  );
}
