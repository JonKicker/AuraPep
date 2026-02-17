export function FAQPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-10">
          <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase mb-2">
            Help
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-3">
            Frequently Asked Questions
          </h1>
        </header>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 space-y-6 text-sm text-slate-700 leading-relaxed">
          <p>
            This page mirrors the FAQ content shown on the home page, but exists as a
            standalone route. You can edit or expand the questions and answers here to
            reflect the topics that matter most to your customers.
          </p>
        </div>
      </div>
    </div>
  );
}

