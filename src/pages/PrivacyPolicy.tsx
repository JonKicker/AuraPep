import { Link } from 'react-router-dom';
import { ArrowLeft, Shield, Lock, Eye, Share2, Database, Mail } from 'lucide-react';
import { ASSETS } from '@/constants/assets';
import { SafeImage } from '@/components/ui-custom/SafeImage';

export function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Page Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <SafeImage
                src={ASSETS.logo}
                alt="AuraReta"
                className="w-9 h-9 rounded-lg object-cover"
              />
              <span className="text-lg font-semibold text-slate-900 tracking-tight">
                AuraReta
              </span>
            </Link>

            {/* Back link */}
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-900 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Title Block */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold uppercase tracking-wide mb-4">
            <Shield className="w-3.5 h-3.5" />
            Legal
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-3">
            Privacy Policy
          </h1>
          <p className="text-sm text-slate-500">
            Last updated: January 1, 2026
            {/* Update this date whenever you revise the policy */}
          </p>
        </div>

        {/* Policy Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 divide-y divide-slate-100">

          {/* Section 1 */}
          <div className="p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Eye className="w-4.5 h-4.5 text-blue-600 w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-semibold text-slate-900 mb-2">
                  1. Overview
                </h2>
                <p className="text-sm leading-relaxed text-slate-600">
                  AuraReta ("we," "us," or "our") is committed to protecting your privacy. This
                  Privacy Policy explains how we collect, use, disclose, and safeguard your
                  information when you visit our website or place an order. Please read this
                  policy carefully. If you disagree with its terms, please discontinue use of
                  the site.
                </p>
                <p className="text-sm leading-relaxed text-slate-600 mt-2">
                  {/* Placeholder — replace with your actual overview and jurisdiction details */}
                  [Replace this paragraph with a brief description of your business, the
                  jurisdiction you operate in, and any other high-level context you want to
                  communicate to visitors about how their data is handled.]
                </p>
              </div>
            </div>
          </div>

          {/* Section 2 */}
          <div className="p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <div className="w-9 h-9 rounded-lg bg-indigo-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Database className="w-5 h-5 text-indigo-600" />
              </div>
              <div className="flex-1">
                <h2 className="text-base font-semibold text-slate-900 mb-2">
                  2. Information We Collect
                </h2>
                <p className="text-sm leading-relaxed text-slate-600 mb-3">
                  We may collect the following categories of information when you interact
                  with our site or place an order:
                </p>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-400 flex-shrink-0" />
                    <span>
                      <strong className="text-slate-800">Contact &amp; Identity Information</strong> — name,
                      email address, and shipping address provided at checkout.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-400 flex-shrink-0" />
                    <span>
                      <strong className="text-slate-800">Order &amp; Transaction Information</strong> — items
                      ordered, bundle selections, and order reference numbers.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-400 flex-shrink-0" />
                    <span>
                      <strong className="text-slate-800">Technical &amp; Usage Data</strong> — browser type,
                      device information, approximate location, and pages visited.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-400 flex-shrink-0" />
                    <span>
                      {/* Placeholder — add or remove bullet points as needed */}
                      [Add any additional data types you collect, e.g., cookies, analytics
                      identifiers, payment confirmation references, etc.]
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Section 3 */}
          <div className="p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <div className="w-9 h-9 rounded-lg bg-emerald-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Shield className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <h2 className="text-base font-semibold text-slate-900 mb-2">
                  3. How We Use Your Information
                </h2>
                <p className="text-sm leading-relaxed text-slate-600 mb-3">
                  We use the information we collect to:
                </p>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
                    Process and fulfill your orders, including communicating order status and
                    shipping updates.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
                    Respond to inquiries, support requests, and Certificate of Analysis (COA)
                    requests.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
                    Maintain the security and performance of our website and systems.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
                    {/* Placeholder — add any additional use cases that apply to your business */}
                    [Describe any additional uses, such as analytics, fraud prevention, or
                    legal compliance obligations.]
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Section 4 */}
          <div className="p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <div className="w-9 h-9 rounded-lg bg-amber-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Share2 className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <h2 className="text-base font-semibold text-slate-900 mb-2">
                  4. Data Sharing and Third Parties
                </h2>
                <p className="text-sm leading-relaxed text-slate-600 mb-2">
                  We do not sell or rent your personal information to third parties. We may
                  share your information with trusted service providers who assist us in
                  operating our website and fulfilling orders, including:
                </p>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-400 flex-shrink-0" />
                    Shipping and logistics partners who need your address to deliver orders.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-400 flex-shrink-0" />
                    Email service providers used to send order confirmations and communications.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-400 flex-shrink-0" />
                    {/* Placeholder — list any other third-party tools or services */}
                    [List any additional third parties, such as analytics platforms, payment
                    processors, or COA laboratory providers, along with the purpose of sharing.]
                  </li>
                </ul>
                <p className="text-sm leading-relaxed text-slate-600 mt-3">
                  All service providers are required to handle your data securely and only
                  for the purposes we specify.
                </p>
              </div>
            </div>
          </div>

          {/* Section 5 */}
          <div className="p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Lock className="w-5 h-5 text-slate-600" />
              </div>
              <div>
                <h2 className="text-base font-semibold text-slate-900 mb-2">
                  5. Data Retention and Security
                </h2>
                <p className="text-sm leading-relaxed text-slate-600 mb-2">
                  We retain customer information only as long as necessary to fulfill the
                  purposes outlined in this policy or as required by applicable law.
                </p>
                <p className="text-sm leading-relaxed text-slate-600">
                  We use reasonable administrative, technical, and physical safeguards to
                  protect your information from unauthorized access, disclosure, alteration,
                  or destruction. However, no method of transmission over the internet is
                  100% secure.
                </p>
                <p className="text-sm leading-relaxed text-slate-600 mt-2">
                  {/* Placeholder — describe your specific retention periods and security measures */}
                  [Add your specific data retention periods and any certifications, encryption
                  standards, or security practices that apply to your operations.]
                </p>
              </div>
            </div>
          </div>

          {/* Section 6 */}
          <div className="p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <div className="w-9 h-9 rounded-lg bg-purple-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Mail className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <h2 className="text-base font-semibold text-slate-900 mb-2">
                  6. Your Rights and Contact
                </h2>
                <p className="text-sm leading-relaxed text-slate-600 mb-3">
                  Depending on your location, you may have the right to access, correct,
                  delete, or restrict the processing of your personal information. To
                  exercise any of these rights or submit a privacy-related inquiry, please
                  contact us:
                </p>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700 space-y-1">
                  <p>
                    <strong className="text-slate-900">Email:</strong>{' '}
                    <a
                      href="mailto:hello@supportaurareta.com"
                      className="text-blue-600 hover:underline"
                    >
                      hello@supportaurareta.com
                    </a>
                  </p>
                  <p>
                    <strong className="text-slate-900">Hours:</strong> Mon–Fri, 9AM–5PM EST
                  </p>
                  {/* Placeholder — add your mailing address or other contact details if required */}
                  <p className="text-slate-500 italic text-xs mt-1">
                    [Optional: add a mailing address or additional contact channel here.]
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Section 7 */}
          <div className="p-6 sm:p-8">
            <h2 className="text-base font-semibold text-slate-900 mb-2">
              7. Changes to This Policy
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              We may update this Privacy Policy from time to time to reflect changes in our
              practices or applicable laws. When we do, we will revise the "Last updated"
              date at the top of this page. We encourage you to review this policy
              periodically. Continued use of the site after any changes constitutes your
              acceptance of the updated policy.
            </p>
          </div>
        </div>

        {/* Footer note */}
        <p className="text-center text-xs text-slate-400 mt-8">
          © {new Date().getFullYear()} AuraReta. All rights reserved.{' '}
          <Link to="/terms" className="hover:text-slate-600 underline underline-offset-2">
            Terms &amp; Conditions
          </Link>{' '}
          ·{' '}
          <Link to="/research-disclaimer" className="hover:text-slate-600 underline underline-offset-2">
            Research Disclaimer
          </Link>
        </p>
      </div>
    </div>
  );
}
