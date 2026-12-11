/**
 * Store policies — TEMPLATES ONLY. Replace every [bracketed] placeholder and
 * have the text reviewed for your business before launch.
 * 政策页模板：上线前务必替换所有 [方括号] 内容，并按你的实际情况修改。
 * Stripe / PayPal 审核和 Google Merchant Center 都会检查这些页面。
 */
import type { ReactNode } from "react";
import { site } from "@/config/site";
import { formatMoney } from "@/lib/format";

const COMPANY = "[Your Company Legal Name]";
const ADDRESS = "[Your Business Address]";
const UPDATED = "[Month Day, Year]";

export type Policy = { slug: string; title: string; summary: string; body: ReactNode };

export const policies: Policy[] = [
  {
    slug: "shipping",
    title: "Shipping Policy",
    summary: "Processing times, delivery estimates and shipping rates.",
    body: (
      <>
        <p>Last updated: {UPDATED}</p>
        <h2>Processing time</h2>
        <p>All orders are processed within {site.shipping.processingDays} (excluding weekends and holidays).</p>
        <h2>Rates & delivery estimates</h2>
        <ul>
          <li>
            Free standard shipping on orders over {formatMoney(site.shipping.freeThreshold)}.
          </li>
          <li>Orders below that amount: flat {formatMoney(site.shipping.flatRate)}.</li>
          <li>Estimated delivery: {site.shipping.deliveryEstimate} after dispatch.</li>
        </ul>
        <h2>Where we ship</h2>
        <p>We currently ship to: {site.shipping.countries.join(", ")}.</p>
        <h2>Customs, duties & taxes</h2>
        <p>
          {site.name} is not responsible for any customs duties or taxes applied to your order. All fees imposed
          during or after shipping are the responsibility of the customer.
        </p>
        <h2>Tracking</h2>
        <p>You will receive an email with a tracking number once your order has shipped.</p>
        <h2>Lost or damaged packages</h2>
        <p>
          If your package arrives damaged or never arrives, contact us at {site.supportEmail} and we&apos;ll make it
          right.
        </p>
      </>
    ),
  },
  {
    slug: "returns",
    title: "Returns & Refunds",
    summary: `${site.returnWindowDays}-day return window and how refunds work.`,
    body: (
      <>
        <p>Last updated: {UPDATED}</p>
        <h2>Our {site.returnWindowDays}-day guarantee</h2>
        <p>
          You may return unused items in their original condition within {site.returnWindowDays} days of delivery.
        </p>
        <h2>How to start a return</h2>
        <p>
          Email {site.supportEmail} with your order reference. We&apos;ll reply with return instructions and the
          return address. Items sent back without first requesting a return will not be accepted.
        </p>
        <h2>Refunds</h2>
        <p>
          Once we receive and inspect your return, we&apos;ll notify you and issue a refund to your original payment
          method within [5–10] business days. [Return shipping costs are the customer&apos;s responsibility unless
          the item arrived damaged or incorrect.]
        </p>
        <h2>Damaged or incorrect items</h2>
        <p>Please inspect your order on arrival and contact us immediately if anything is wrong.</p>
        <h2>Non-returnable items</h2>
        <p>[List any exceptions, e.g. gift cards, sale items, personalized products.]</p>
      </>
    ),
  },
  {
    slug: "privacy",
    title: "Privacy Policy",
    summary: "What data we collect and how we use it.",
    body: (
      <>
        <p>Last updated: {UPDATED}</p>
        <p>
          This Privacy Policy describes how {COMPANY} (&quot;{site.name}&quot;, &quot;we&quot;) collects, uses and
          shares your personal information when you visit or make a purchase from this website.
        </p>
        <h2>Information we collect</h2>
        <ul>
          <li>Order information: name, shipping address, email, phone number.</li>
          <li>Payment information is processed by Stripe and PayPal; we never store your full card details.</li>
          <li>Newsletter: your email address, if you subscribe.</li>
          <li>Device information: browser, IP address and pages viewed, via essential cookies [and analytics].</li>
        </ul>
        <h2>How we use your information</h2>
        <p>To fulfil orders, communicate with you, prevent fraud, and — with your consent — send marketing emails.</p>
        <h2>Sharing</h2>
        <p>
          We share information only with service providers that help us run the store (payment processors, shipping
          carriers, email providers, hosting), or when required by law.
        </p>
        <h2>Your rights</h2>
        <p>
          Depending on where you live (e.g. the EU/UK under GDPR, or California under CCPA), you may have the right
          to access, correct or delete your personal data. Contact {site.supportEmail} to make a request.
        </p>
        <h2>Contact</h2>
        <p>
          {COMPANY}, {ADDRESS}. Email: {site.supportEmail}
        </p>
      </>
    ),
  },
  {
    slug: "terms",
    title: "Terms of Service",
    summary: "The terms that govern use of this website and purchases.",
    body: (
      <>
        <p>Last updated: {UPDATED}</p>
        <p>
          This website is operated by {COMPANY}. By visiting our site or purchasing from us, you agree to these
          terms.
        </p>
        <h2>Products & pricing</h2>
        <p>
          Prices are listed in {site.currency} and may change without notice. We reserve the right to refuse or
          cancel any order, for example in the case of a pricing error.
        </p>
        <h2>Payments</h2>
        <p>Payments are processed securely by Stripe and PayPal.</p>
        <h2>Limitation of liability</h2>
        <p>To the extent permitted by law, our liability is limited to the amount you paid for the product.</p>
        <h2>Governing law</h2>
        <p>These terms are governed by the laws of [Your Jurisdiction].</p>
        <h2>Contact</h2>
        <p>
          {COMPANY}, {ADDRESS}. Email: {site.supportEmail}
        </p>
      </>
    ),
  },
];

export function getPolicy(slug: string) {
  return policies.find((p) => p.slug === slug);
}
