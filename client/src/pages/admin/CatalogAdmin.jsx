import { useState } from 'react';
import { fetchAdminSummary } from '../../services/productService';
import Button from '../../components/common/Button';

const CatalogAdmin = () => {
  const [adminKey, setAdminKey] = useState('');
  const [summary, setSummary] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    try {
      setSummary(await fetchAdminSummary(adminKey));
    } catch (cause) {
      setSummary(null);
      setError(cause.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="container-custom min-h-[65vh] py-12">
      <header className="mb-8">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-primary">Read-only operations</p>
        <h1 className="text-3xl font-bold text-slate-900">Catalog dashboard</h1>
        <p className="mt-2 text-sm text-slate-500">
          Enter the server-side admin key to view import and catalog health. The key is held only in this page's memory.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="mb-8 flex max-w-2xl flex-col gap-3 sm:flex-row">
        <input
          type="password"
          value={adminKey}
          onChange={(event) => setAdminKey(event.target.value)}
          autoComplete="current-password"
          required
          aria-label="Catalog admin key"
          placeholder="Catalog admin key"
          className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-primary"
        />
        <Button type="submit" loading={loading}>Load summary</Button>
      </form>

      {error && <p role="alert" className="mb-6 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">{error}</p>}

      {summary && (
        <section aria-label="Catalog summary">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Products', summary.totalProducts],
              ['Categories', summary.categoryCount],
              ['Brands', summary.brandCount],
              ['Live prices', summary.livePrices],
            ].map(([label, value]) => (
              <article key={label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-sm text-slate-500">{label}</p>
                <p className="mt-2 text-2xl font-bold text-slate-900">{Number(value).toLocaleString()}</p>
              </article>
            ))}
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <section className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="mb-4 text-lg font-bold text-slate-900">Data completeness</h2>
              <dl className="space-y-3 text-sm">
                <div className="flex justify-between gap-4"><dt className="text-slate-600">Missing images</dt><dd className="font-semibold">{Number(summary.missingImages).toLocaleString()}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-slate-600">Missing ratings</dt><dd className="font-semibold">{Number(summary.missingRatings).toLocaleString()}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-slate-600">Missing descriptions</dt><dd className="font-semibold">{Number(summary.missingDescriptions).toLocaleString()}</dd></div>
              </dl>
            </section>
            <section className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="mb-4 text-lg font-bold text-slate-900">Products by source</h2>
              {summary.sources.length ? (
                <ul className="space-y-3 text-sm">
                  {summary.sources.map(({ source, count }) => (
                    <li key={source} className="flex justify-between gap-4">
                      <span className="text-slate-600">{source}</span>
                      <span className="font-semibold">{Number(count).toLocaleString()}</span>
                    </li>
                  ))}
                </ul>
              ) : <p className="text-sm text-slate-500">No products have been imported yet.</p>}
            </section>
          </div>
        </section>
      )}
    </main>
  );
};

export default CatalogAdmin;
