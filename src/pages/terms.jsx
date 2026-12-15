import { useEffect } from "react";
import { Link } from "react-router-dom";
import leftLight from "../assets/left-light.webp";
import rightLight from "../assets/right-light.webp";
import { FileText } from "lucide-react";
import Footer from "../components/layout/footer";

const SUPPORT_EMAIL = "info@corehives.com";
const SUPPORT_PHONE_DISPLAY = "+1 3072008084";
const SUPPORT_PHONE_HREF = "tel:+13072008084";

function Section({ number, title, children }) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-3">
        <span className="text-[#07BEB8]">{number}.</span> {title}
      </h2>
      <div className="h-[1px] w-full bg-[#07BEB8]/20 mb-4" />
      {children}
    </div>
  );
}

const pClass = "text-sm sm:text-base text-gray-300 leading-relaxed";

export default function TermsOfService() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#000405] text-[#e8f0f4] pt-28 pb-16 md:pt-36">
      {/* Background glow effects */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <img
          src={leftLight}
          className="absolute -top-40 -left-60 w-3/4 opacity-40 md:opacity-50"
          alt=""
        />
        <img
          src={rightLight}
          className="absolute top-1/3 -right-60 w-3/4 opacity-40 md:opacity-50"
          alt=""
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center p-3 rounded-full bg-[#07BEB8]/10 border border-[#07BEB8]/30 mb-6 text-[#07BEB8]">
            <FileText className="h-8 w-8" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Terms of <span className="precision-gradient">Service</span>
          </h1>
          <p className="text-[#8ca0b0] max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            These Terms of Service govern your use of the CoreHives website, services, and communications, including our SMS text messaging program.
          </p>
          <p className="text-[#8ca0b0]/70 text-xs mt-4">
            Last updated: December 15, 2026
          </p>
        </div>

        {/* Content Section */}
        <div
          className="rounded-2xl p-6 sm:p-10 md:p-12 mb-12 border border-white/10"
          style={{
            background: "rgba(7, 190, 184, 0.03)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            boxShadow: "0 0 30px rgba(7, 190, 184, 0.04)",
          }}
        >
          <div className="prose prose-invert max-w-none space-y-12">
            <Section number="01" title="Acceptance of Terms">
              <p className={pClass}>
                By accessing or using the CoreHives website (corehives.com), submitting a form, or engaging our services, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our website or services.
              </p>
              <p className={pClass}>
                We may update these terms from time to time. Any changes will be published on this page and become effective immediately upon publication. Your continued use of our website or services after changes are posted constitutes acceptance of the updated terms.
              </p>
            </Section>

            <Section number="02" title="Use of Our Website">
              <p className={pClass}>
                You agree to use our website only for lawful purposes. You may not:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pl-4 list-disc text-sm sm:text-base text-gray-300">
                <li>Submit false, misleading, or fraudulent information</li>
                <li>Attempt to gain unauthorized access to our systems</li>
                <li>Interfere with the security or performance of the website</li>
                <li>Copy or reuse our content without written permission</li>
              </ul>
            </Section>

            <Section number="03" title="Services & Intellectual Property">
              <p className={pClass}>
                Specific project scope, deliverables, timelines, pricing, and ownership of work product are governed by the individual proposal, statement of work, or agreement signed between CoreHives and the client.
              </p>
              <p className={pClass}>
                All content on this website, including text, graphics, logos, and design, is the property of CoreHives unless otherwise stated, and is protected by applicable intellectual property laws.
              </p>
            </Section>

            <Section number="04" title="SMS Text Messaging Terms">
              <p className={pClass}>
                You agree to receive information messages (appointment reminders, account notifications, etc.) from CoreHives LLC. Message frequency varies. Message and data rates may apply. For help, reply HELP or email us at info@corehives.com. You can opt out at any time by replying STOP.
              </p>
              <p className={pClass}>
                CoreHives offers an SMS text messaging program to people who opt in. By checking the SMS consent box on our contact or quote form and providing your mobile number, you agree to receive text messages from CoreHives at the number you provided.
              </p>

              <h3 className="text-base sm:text-lg font-semibold text-white pt-2">
                How messages are sent
              </h3>
              <ul className="pl-4 list-disc space-y-2 text-sm sm:text-base text-gray-300">
                <li>
                  Messages are sent only to mobile numbers that have opted in through our website forms. Opting in is optional and is never a condition of purchasing any service.
                </li>
                <li>
                  Messages may include replies to your inquiry, quote and project updates, appointment and meeting reminders, customer support, and occasional promotional offers about CoreHives services.
                </li>
                <li>
                  Message frequency varies based on your inquiry and interaction with us.
                </li>
              </ul>

              <h3 className="text-base sm:text-lg font-semibold text-white pt-2">
                Opting out (STOP)
              </h3>
              <p className={pClass}>
                You can cancel the SMS service at any time. Simply reply <strong className="text-white">STOP</strong> to any message from us. After you send STOP, we will send you one final message confirming that you have been unsubscribed, and you will no longer receive SMS messages from us. To rejoin, sign up again through our website form or reply <strong className="text-white">START</strong>.
              </p>

              <h3 className="text-base sm:text-lg font-semibold text-white pt-2">
                Getting help (HELP)
              </h3>
              <p className={pClass}>
                If you have trouble with our messaging program, reply <strong className="text-white">HELP</strong> to any message for assistance, or contact us directly at{" "}
                <a href={`mailto:${SUPPORT_EMAIL}`} className="text-[#07BEB8] hover:underline">{SUPPORT_EMAIL}</a>{" "}
                or{" "}
                <a href={SUPPORT_PHONE_HREF} className="text-[#07BEB8] hover:underline">{SUPPORT_PHONE_DISPLAY}</a>.
              </p>

              <h3 className="text-base sm:text-lg font-semibold text-white pt-2">
                Rates & carriers
              </h3>
              <p className={pClass}>
                <strong className="text-white">Message and data rates may apply</strong> for any messages sent to you from us and to us from you. If you have questions about your text or data plan, please contact your wireless provider. Carriers are not liable for delayed or undelivered messages.
              </p>

              <h3 className="text-base sm:text-lg font-semibold text-white pt-2">
                Privacy
              </h3>
              <p className={pClass}>
                SMS opt-in data and consent will not be shared with third parties or affiliates for marketing purposes. For more details on how we handle your information, please see our{" "}
                <Link to="/privacy" className="text-[#07BEB8] hover:underline">Privacy Policy</Link>.
              </p>
            </Section>

            <Section number="05" title="Limitation of Liability">
              <p className={pClass}>
                Our website and its content are provided on an &quot;as is&quot; and &quot;as available&quot; basis. To the fullest extent permitted by law, CoreHives is not liable for any indirect, incidental, or consequential damages arising from your use of the website or our communications.
              </p>
            </Section>

            <Section number="06" title="Third-Party Links">
              <p className={pClass}>
                Our website may contain links to third-party websites or services. CoreHives is not responsible for the content, policies, or practices of any third-party website.
              </p>
            </Section>

            <Section number="07" title="Contact Us">
              <p className={pClass}>
                If you have any questions about these Terms of Service or our SMS program, please contact us:
              </p>
              <div className="p-5 rounded-xl border border-white/5 bg-white/[0.01] space-y-2 text-sm sm:text-base">
                <p className="text-white font-semibold">CoreHives</p>
                <p className="text-gray-300">Email: <a href={`mailto:${SUPPORT_EMAIL}`} className="text-[#07BEB8] hover:underline">{SUPPORT_EMAIL}</a></p>
                <p className="text-gray-300">Phone: <a href={SUPPORT_PHONE_HREF} className="text-[#07BEB8] hover:underline">{SUPPORT_PHONE_DISPLAY}</a></p>
                <p className="text-gray-300">Website: <a href="https://corehives.com" target="_blank" rel="noopener noreferrer" className="text-[#07BEB8] hover:underline">https://corehives.com</a></p>
              </div>
            </Section>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
