import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const Privacy = () => (
  <div className="min-h-screen bg-background pt-24 pb-16">
    <div className="container mx-auto px-6 max-w-3xl">
      <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8">
        <ArrowLeft size={16} /> Back to Home
      </Link>
      <h1 className="text-3xl font-bold text-foreground mb-8">Privacy Policy</h1>
      <div className="prose prose-invert prose-sm max-w-none space-y-6 text-secondary-foreground">
        <p>Last updated: March 2026</p>
        <h2 className="text-xl font-semibold text-foreground">Information We Collect</h2>
        <p>We collect information you provide directly, including your name, email address, phone number, and project details when you submit a contact form or book a consultation.</p>
        <h2 className="text-xl font-semibold text-foreground">How We Use Your Information</h2>
        <p>Your information is used solely to respond to inquiries, provide services, communicate about projects, and improve our service offerings. We do not sell or share your personal information with third parties.</p>
        <h2 className="text-xl font-semibold text-foreground">Data Security</h2>
        <p>We implement industry-standard security measures to protect your personal information. However, no method of transmission over the Internet is 100% secure.</p>
        <h2 className="text-xl font-semibold text-foreground">Cookies</h2>
        <p>This website may use cookies to improve user experience. You can disable cookies through your browser settings without affecting core functionality.</p>
        <h2 className="text-xl font-semibold text-foreground">Your Rights</h2>
        <p>You have the right to access, correct, or delete your personal data at any time. Contact us at ryanlowe1255@outlook.com to exercise these rights.</p>
        <h2 className="text-xl font-semibold text-foreground">Changes</h2>
        <p>We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated revision date.</p>
      </div>
    </div>
  </div>
);

export default Privacy;
