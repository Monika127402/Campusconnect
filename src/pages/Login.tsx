
import { useState } from 'react';

type LoginProps = {
  onLogin: () => void;
};

export default function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      alert('Please enter your email and password.');
      return;
    }

    // Demo login only — not Firebase authentication.
    onLogin();
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F4F7FB] p-5">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl md:grid-cols-2">

        <div className="hidden flex-col justify-center bg-[#142B49] p-12 text-white md:flex">
          <div className="mb-10 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#159B8A] text-2xl font-bold">
              C
            </div>
            <span className="text-2xl font-bold">CampusConnect</span>
          </div>

          <h1 className="mb-5 text-4xl font-bold leading-tight">
            Your campus,<br />connected.
          </h1>

          <p className="text-lg leading-8 text-blue-100">
            Find faculty, check availability and book appointments easily.
          </p>

          <div className="mt-12 rounded-2xl border border-white/20 bg-white/10 p-5">
            <p className="text-sm text-blue-100">CAMPUSCONNECT</p>
            <p className="mt-2 text-xl font-semibold">
              Smarter communication. Better learning.
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-center p-8 sm:p-12">
          <div className="mb-8 md:hidden">
            <h1 className="text-2xl font-bold text-[#142B49]">
              CampusConnect
            </h1>
          </div>

          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#159B8A]">
            Welcome back
          </p>

          <h2 className="mb-2 text-3xl font-bold text-[#142B49]">
            Sign in
          </h2>

          <p className="mb-8 text-gray-500">
            Enter your details to access your student account.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#142B49]">
                College Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@college.edu"
                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-[#159B8A] focus:ring-2 focus:ring-[#159B8A]/20"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#142B49]">
                Password
              </label>
              <div className="flex rounded-xl border border-gray-200 focus-within:border-[#159B8A]">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-xl px-4 py-3 outline-none"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="px-4 text-sm font-semibold text-[#159B8A]"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#159B8A] py-3.5 font-semibold text-white transition hover:bg-[#117d70]"
            >
              Sign In
            </button>
          </form>

          <p className="mt-8 text-center text-xs text-gray-400">
            CampusConnect · Smart Faculty Availability System
          </p>
        </div>
      </div>
    </div>
  );
}
