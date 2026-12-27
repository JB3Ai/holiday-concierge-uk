import { FormEvent, useState } from 'react';
import { getTeamAdminSession, signInTeamAdmin, signOutTeamAdmin } from '../services/adminAuth';
import { UK_LON_RATE_CARD } from '../data/services';

interface AdminWorkspaceProps {
  section: 'pricing' | 'templates';
  onBack: () => void;
}

export function AdminWorkspace({ section, onBack }: AdminWorkspaceProps) {
  const [session, setSession] = useState(getTeamAdminSession());
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const signIn = async (event: FormEvent) => {
    event.preventDefault();
    setError('');
    try {
      setSession(await signInTeamAdmin(password));
      setPassword('');
    } catch (signInError) {
      setError(signInError instanceof Error ? signInError.message : 'Sign-in failed.');
    }
  };

  if (!session) {
    return (
      <main className="max-w-md mx-auto px-4 py-20">
        <button onClick={onBack} className="text-sm text-[#C5A059] mb-8">Back to Holiday Concierge London</button>
        <form onSubmit={signIn} className="bg-[#1A1A1A] border border-white/10 p-6 rounded-sm space-y-4">
          <h1 className="font-display text-2xl text-[#FAF9F6]">Samantha&apos;s UK-LON Admin</h1>
          <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Admin password" className="w-full min-h-[46px] px-3 bg-[#121212] border border-white/20 text-[#FAF9F6] rounded-sm" />
          {error && <p className="text-sm text-red-300">{error}</p>}
          <button type="submit" className="w-full min-h-[46px] bg-[#C5A059] text-[#121212] font-semibold rounded-sm">Sign in</button>
        </form>
      </main>
    );
  }

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-xs uppercase tracking-[0.14em] text-[#C5A059]">UK-LON Admin</p>
          <h1 className="font-display text-3xl text-[#FAF9F6]">{section === 'pricing' ? 'Starter Pricing' : 'Templates'}</h1>
        </div>
        <button onClick={() => { signOutTeamAdmin(); setSession(null); }} className="text-sm text-[#FAF9F6]/70">Sign out</button>
      </div>

      {section === 'pricing' ? (
        <div className="overflow-x-auto bg-[#1A1A1A] border border-white/10 rounded-sm">
          <table className="w-full text-left">
            <thead className="text-xs uppercase text-[#FAF9F6]/60 border-b border-white/10">
              <tr><th className="p-4">Tier</th><th className="p-4">Pricing unit</th><th className="p-4">Starter GBP</th></tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-sm text-[#FAF9F6]">
              {UK_LON_RATE_CARD.map((tier) => (
                <tr key={tier.id}>
                  <td className="p-4 font-medium">{tier.name}</td>
                  <td className="p-4 text-[#FAF9F6]/65">{tier.unit}</td>
                  <td className="p-4 tabular-nums">{tier.lowGbp === 0 ? 'Agreed by brief' : tier.highGbp === tier.lowGbp ? `£${tier.lowGbp}` : `£${tier.lowGbp}–£${tier.highGbp}`}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="p-4 text-xs text-[#FAF9F6]/60 border-t border-white/10">Receipt-based reimbursements require written approval. Client funds are not held or paid from this application.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {['Land & Live Arrival Checklist', 'Partner Intro Pitch'].map((template) => (
            <article key={template} className="bg-[#1A1A1A] border border-white/10 p-5 rounded-sm">
              <h2 className="font-display text-xl text-[#FAF9F6]">{template}</h2>
              <p className="mt-2 text-sm text-[#FAF9F6]/65">Reusable UK-LON template with merge fields for client, postcode, dates and referral partner.</p>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
