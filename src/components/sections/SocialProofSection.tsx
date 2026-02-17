import { Shield, Package, Clock, CheckCircle } from 'lucide-react';

const trustPoints = [
  {
    icon: Shield,
    title: 'Premium Sourcing Standards',
    description: 'Rigorous supplier vetting and quality control protocols'
  },
  {
    icon: Package,
    title: 'Secure Ordering',
    description: 'Encrypted transactions and discreet packaging'
  },
  {
    icon: CheckCircle,
    title: 'Consistent Packaging',
    description: 'Standardized handling and storage procedures'
  },
  {
    icon: Clock,
    title: 'Fast Fulfillment',
    description: 'Same-day processing on orders before 2PM EST'
  }
];

export function SocialProofSection() {
  return (
    <section className="py-24 bg-slate-50" id="about-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Trust Points */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Why Researchers Choose AuraReta
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Trusted by laboratories across the United States for consistent quality and reliable service.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {trustPoints.map((point, idx) => (
            <div 
              key={idx}
              className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 rounded-lg bg-slate-100 flex items-center justify-center mb-4">
                <point.icon className="w-6 h-6 text-slate-700" />
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">{point.title}</h3>
              <p className="text-sm text-slate-600">{point.description}</p>
            </div>
          ))}
        </div>

        {/* How it works */}
        <div className="mt-12 grid md:grid-cols-4 gap-6">
          <div>
            <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase mb-2">
              Step 1
            </p>
            <h3 className="font-semibold text-slate-900 mb-1">Place your order</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Researchers configure their bundle and any add-ons, then submit basic contact
              and shipping details at checkout.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase mb-2">
              Step 2
            </p>
            <h3 className="font-semibold text-slate-900 mb-1">Confirm payment via Zelle</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Payment is sent using Zelle with the order number in the memo, so your order
              can be matched quickly and accurately.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase mb-2">
              Step 3
            </p>
            <h3 className="font-semibold text-slate-900 mb-1">Processing &amp; packaging</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Orders are prepared for shipment after payment is confirmed. You can update
              this text with your exact handling and packaging practices.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase mb-2">
              Step 4
            </p>
            <h3 className="font-semibold text-slate-900 mb-1">Shipping &amp; tracking</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Once shipped, tracking details can be shared so you can monitor delivery to
              your lab or facility.
            </p>
          </div>
        </div>

        {/* Quality & documentation */}
        <div className="mt-16 grid md:grid-cols-2 gap-8 border-t border-slate-200 pt-8">
          <div>
            <h3 className="text-base font-semibold text-slate-900 mb-2">
              Quality &amp; documentation
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed mb-3">
              Use this section to describe your approach to sourcing, batch verification,
              and documentation. The copy here is intentionally neutral so you can replace
              it with your exact processes.
            </p>
            <ul className="list-disc pl-5 text-sm text-slate-600 space-y-1">
              <li>Batch-level testing performed by independent laboratories.</li>
              <li>Certificates of Analysis (COA) available upon request.</li>
              <li>Clear labeling intended for research use only.</li>
            </ul>
          </div>
          <div>
            <h3 className="text-base font-semibold text-slate-900 mb-2">
              Packaging &amp; handling
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Here you can explain how vials are packaged, any temperature control measures
              you use, and what researchers can expect when their shipment arrives.
            </p>
          </div>
        </div>

        {/* Shipping / process overview placeholder (truthful, non-numeric) */}
        <div
          id="shipping-section"
          className="mt-16 grid md:grid-cols-2 gap-8 py-8 border-t border-slate-200"
        >
          <div>
            <h3 className="text-base font-semibold text-slate-900 mb-2">
              Shipping &amp; Fulfillment
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Orders are typically processed in a short window after payment is received.
              You can customize this copy with your exact fulfillment timelines, carriers,
              and packaging details.
            </p>
          </div>
          <div>
            <h3 className="text-base font-semibold text-slate-900 mb-2">
              Support &amp; Communication
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Use this space to describe how researchers can reach you, expected response
              times, and how you share order updates or tracking information.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
