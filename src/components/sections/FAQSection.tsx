export function FAQSection() {
  return (
    <section
      id="faq-section"
      className="py-20 bg-white border-t border-slate-200"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-slate-600">
            This content is a placeholder. You can edit or replace each answer with your own details.
          </p>
        </div>

        <div className="space-y-6 text-sm text-slate-700">
          <div>
            <h3 className="font-semibold text-slate-900 mb-1">
              Are these products for human use?
            </h3>
            <p className="leading-relaxed">
              No. All products offered on this site are intended strictly for laboratory research
              purposes only and are not for human consumption. You can update this text to match
              your final compliance language.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900 mb-1">
              How long does shipping usually take?
            </h3>
            <p className="leading-relaxed">
              This is placeholder copy. Use this area to describe your typical processing and
              transit times, as well as any shipping methods or regions you support.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900 mb-1">
              How can I request a Certificate of Analysis (COA)?
            </h3>
            <p className="leading-relaxed">
              You can describe here how researchers can request a Janoshik COA or other batch
              documentation, and how it will be delivered alongside orders.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900 mb-1">
              Who do I contact with questions about an order?
            </h3>
            <p className="leading-relaxed">
              Use this answer to direct researchers to your preferred support email address or
              contact form, along with typical response times.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

