import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const Terms = () => (
  <div className="min-h-screen bg-background pt-24 pb-16">
    <div className="container mx-auto px-6 max-w-3xl">
      <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8">
        <ArrowLeft size={16} /> Back to Home
      </Link>
      <h1 className="text-3xl font-bold text-foreground mb-8">Terms & Conditions</h1>
      <div className="prose prose-invert prose-sm max-w-none space-y-6 text-secondary-foreground">
        <p>Last updated: March 2026</p>
        <h2 className="text-xl font-semibold text-foreground">1. Services</h2>
        <p>Christopher Lowe ("Provider") offers software engineering services including but not limited to custom development, web development, API integration, bug fixing, performance optimization, and infrastructure setup. All services are subject to mutual agreement on scope, timeline, and deliverables.</p>
        <h2 className="text-xl font-semibold text-foreground">2. Engagement</h2>
        <p>Each project begins with a consultation to define requirements. A formal proposal outlining scope, deliverables, timeline, and cost will be provided prior to commencement. Work begins only upon written acceptance of the proposal.</p>
        <h2 className="text-xl font-semibold text-foreground">3. Payment</h2>
        <p>Payment terms are specified in each project proposal. Typically, a deposit of 50% is required before work begins, with the balance due upon delivery. Late payments may incur additional charges.</p>
        <h2 className="text-xl font-semibold text-foreground">4. Intellectual Property</h2>
        <p>Upon full payment, all intellectual property rights for custom-developed work transfer to the client. Pre-existing tools, libraries, or frameworks used remain the property of their respective owners.</p>
        <h2 className="text-xl font-semibold text-foreground">5. Confidentiality</h2>
        <p>Both parties agree to maintain confidentiality of proprietary information shared during the engagement. This obligation survives the termination of the agreement.</p>
        <h2 className="text-xl font-semibold text-foreground">6. Limitation of Liability</h2>
        <p>The Provider's liability is limited to the total fees paid for the specific project. The Provider is not liable for indirect, incidental, or consequential damages arising from the use of delivered software.</p>
        <h2 className="text-xl font-semibold text-foreground">7. Termination</h2>
        <p>Either party may terminate an engagement with 14 days' written notice. The client is responsible for payment for all work completed up to the termination date.</p>
      </div>
    </div>
  </div>
);

export default Terms;
