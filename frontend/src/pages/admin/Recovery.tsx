import { Helmet } from 'react-helmet-async';
import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { getApiBaseUrl } from '@/lib/api';

export default function Recovery() {
  const [token] = useState(() => location.hash.slice(1));
  const [pending, setPending] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [complete, setComplete] = useState(false);
  useEffect(() => {
    document.title = 'Account recovery | TechVistar';
    if (token) history.replaceState(history.state, '', location.pathname);
  }, [token]);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = String(new FormData(event.currentTarget).get('value') || '');
    setPending(true);
    setFeedback('');
    try {
      const response = await fetch(getApiBaseUrl() + '/api/auth/' + (token ? 'reset' : 'recovery'), {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(token ? { token, password: value } : { email: value }),
      });
      const result = await response.json();
      setFeedback(result.message || 'Please try again.');
      setComplete(response.ok);
    } catch {
      setFeedback('Could not reach the server. Please try again.');
    } finally {
      setPending(false);
    }
  }
  return <main id="main-content" className="grid min-h-screen place-items-center bg-slate-50 px-5 text-slate-900">
    <Helmet><meta name="robots" content="noindex, nofollow" /></Helmet>
    <section className="max-w-md w-full rounded-2xl bg-white p-8 shadow-sm">
      <img alt="TechVistar" src="/brand/horizontal-color.svg" width="190" height="36"/>
      <h1 className="my-5 text-3xl font-semibold">{token ? 'Set a new password' : 'Recover your account'}</h1>
      {!complete && <form onSubmit={submit} className="space-y-4">
        <label className="block" htmlFor="value">{token ? 'New password (16 or more characters, up to 72 bytes)' : 'Workspace email'}</label>
        <input id="value" name="value" type={token ? 'password' : 'email'} autoComplete={token ? 'new-password' : 'email'}
          required minLength={token ? 16 : undefined} className="w-full rounded-lg border border-slate-400 p-3" />
        <button className="rounded-lg bg-blue-900 px-5 py-3 text-white" disabled={pending}>
          {pending ? 'Please wait…' : token ? 'Save password' : 'Request reset link'}
        </button>
      </form>}
      <p role="status" className="my-5">{feedback}</p>
      <Link to="/admin/login" className="underline">Return to sign in</Link>
    </section>
  </main>;
}
