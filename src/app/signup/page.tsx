import Link from "next/link";
import { signUp } from "../auth-actions";

export default async function SignupPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const params = await searchParams;
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6 py-12 text-slate-900">
      <div className="w-full max-w-md rounded-2xl border border-blue-100 bg-white p-8 shadow-sm">
        <Link href="/" className="font-bold text-blue-700">Talent AI</Link>
        <h1 className="mt-8 text-3xl font-bold tracking-tight">Create your account</h1>
        <p className="mt-2 text-slate-600">Get started with your recruitment workspace.</p>
        {params.error && <p role="alert" className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-800">Unable to create your account. Check your details and try again.</p>}
        <form action={signUp} className="mt-6 space-y-5">
          <div><label htmlFor="email" className="block text-sm font-medium">Email</label><input id="email" name="email" type="email" autoComplete="email" required className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 focus:outline-2 focus:outline-blue-700" /></div>
          <div><label htmlFor="password" className="block text-sm font-medium">Password</label><input id="password" name="password" type="password" autoComplete="new-password" minLength={8} required aria-describedby="password-help" className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 focus:outline-2 focus:outline-blue-700" /><p id="password-help" className="mt-2 text-sm text-slate-500">Use at least 8 characters.</p></div>
          <button className="w-full rounded-lg bg-blue-700 px-4 py-3 font-semibold text-white hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">Create account</button>
        </form>
        <p className="mt-6 text-sm text-slate-600">Already have an account? <Link href="/login" className="font-semibold text-blue-700 hover:underline">Sign in</Link></p>
      </div>
    </main>
  );
}
