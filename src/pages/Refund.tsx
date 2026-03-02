import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const Refund = () => (
  <div className="min-h-screen bg-background pt-24 pb-16">
    <div className="container mx-auto px-6 max-w-3xl">
      <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8">
        <ArrowLeft size={16} /> Back to Home
      </Link>
      <h1 className="text-3xl font-bold text-foreground mb-8">Refund Policy</h1>
      <div className="prose prose-invert prose-sm max-w-none space-y-6 text-secondary-foreground">
        <p>Last updated: March 2026</p>
        <h2 className="text-xl font-semibold text-foreground">Satisfaction Guarantee</h2>
        <p>Client satisfaction is a top priority. If you are not satisfied with the delivered work, we will work with you to make revisions that meet the agreed-upon specifications at no additional cost.</p>
        <h2 className="text-xl font-semibold text-foreground">Refund Eligibility</h2>
        <p>Refunds are available under the following conditions:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Work has not yet commenced beyond the initial planning phase</li>
          <li>Delivered work materially fails to meet the agreed-upon specifications after two rounds of revisions</li>
          <li>Project is cancelled by the Provider due to unforeseen circumstances</li>
        </ul>
        <h2 className="text-xl font-semibold text-foreground">Non-Refundable Items</h2>
        <p>Consultation fees, third-party service costs, and completed milestones that have been approved by the client are non-refundable.</p>
        <h2 className="text-xl font-semibold text-foreground">Process</h2>
        <p>To request a refund, contact ryanlowe1255@outlook.com with your project details. Refund requests are processed within 10 business days of approval.</p>
        <h2 className="text-xl font-semibold text-foreground">Disputes</h2>
        <p>In the event of a dispute, both parties agree to attempt resolution through good-faith negotiation before pursuing any formal action.</p>
      </div>
    </div>
  </div>
);

export default Refund;
