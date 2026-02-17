import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { AlertTriangle } from 'lucide-react';

export function AccessDenied() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-sm border border-slate-200 p-8 text-center">
        <div className="mx-auto w-14 h-14 rounded-full bg-amber-100 flex items-center justify-center mb-5">
          <AlertTriangle className="w-7 h-7 text-amber-600" />
        </div>
        <h1 className="text-2xl font-semibold text-slate-900 mb-2">
          Access Denied
        </h1>
        <p className="text-slate-600 text-sm mb-6">
          This site is intended only for users who are 21 years of age or older.
          If you are under 21, you cannot access this content.
        </p>
        <div className="space-y-3">
          <Button asChild className="w-full bg-slate-900 hover:bg-slate-800 text-white">
            <a href="https://www.google.com" rel="noreferrer">
              Leave site
            </a>
          </Button>
          <Button asChild variant="outline" className="w-full border-slate-300 text-slate-700 hover:bg-slate-50">
            <Link to="/">
              I am 21+, take me back
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

