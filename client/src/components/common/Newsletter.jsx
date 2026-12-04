import { useState } from 'react';
import { FiMail, FiCheck } from 'react-icons/fi';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    // Mock API call
    setTimeout(() => {
      setSubscribed(true);
      setEmail('');
    }, 800);
  };

  return (
    <section className="relative overflow-hidden border-y border-border bg-primary-light py-14 md:py-16">
      {/* Decorative blobs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

      <div className="container-custom relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-primary shadow-sm">
            <FiMail className="w-8 h-8" />
          </div>
          <h2 className="mb-3 text-3xl font-bold tracking-tight text-secondary font-heading md:text-4xl">
            Fresh picks, delivered by email
          </h2>
          <p className="mx-auto mb-8 max-w-xl text-base text-slate-600">
            Get curated marketplace finds and catalog updates. No account required.
          </p>

          {subscribed ? (
            <div className="flex flex-col items-center animate-scaleIn bg-white shadow-sm p-6 rounded-2xl border border-border">
              <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center mb-3">
                <FiCheck className="w-6 h-6 text-success" strokeWidth={3} />
              </div>
              <h3 className="text-xl font-bold text-secondary mb-1">You're on the list!</h3>
              <p className="text-slate-600 text-sm">Check your inbox for your welcome code.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto relative">
              <input 
                type="email" 
                placeholder="Enter your email address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-white border border-border text-secondary placeholder-slate-400 px-6 py-4 rounded-xl outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all shadow-sm"
              />
              <button 
                type="submit"
                className="bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg shadow-primary/30 hover:shadow-primary/50 cursor-pointer whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          )}
          <p className="text-xs text-slate-500 mt-6">
            By subscribing, you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
