import { PageHeader } from "@/app/components/shared/PageHeader";

export default function PrivacyPolicyPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Privacy Policy"
        subtitle="Last updated: July 29, 2024"
      />

      <div className="max-w-4xl mx-auto prose prose-invert text-muted-foreground">
        <p>
          Welcome to Flarebytes. This Privacy Policy explains how we collect,
          use, disclose, and safeguard your information when you visit our website.
          We respect your privacy and are committed to protecting it through our
          compliance with this policy.
        </p>

        <h2>1. Information We Collect</h2>
        <p>
          We may collect personal information that you voluntarily provide to us
          when you express an interest in obtaining information about us or our
          products and services, when you participate in activities on the website
          or otherwise when you contact us.
        </p>
        <p>
          The personal information that we collect depends on the context of your
          interactions with us and the website, the choices you make and the
          products and features you use. The personal information we collect may
          include the following: Name, Email Address, Contact Data.
        </p>

        <h2>2. How We Use Your Information</h2>
        <p>
          We use personal information collected via our website for a variety of
          business purposes described below. We process your personal information
          for these purposes in reliance on our legitimate business interests, in
          order to enter into or perform a contract with you, with your consent,
          and/or for compliance with our legal obligations. We indicate the
          specific processing grounds we rely on next to each purpose listed below.
        </p>
        <ul>
          <li>To send you marketing and promotional communications.</li>
          <li>To send administrative information to you.</li>
          <li>To fulfill and manage your orders.</li>
          <li>To post testimonials.</li>
          <li>To request feedback.</li>
          <li>To protect our Services.</li>
          <li>To respond to legal requests and prevent harm.</li>
        </ul>

        <h2>3. Will Your Information Be Shared With Anyone?</h2>
        <p>
          We only share information with your consent, to comply with laws, to
          provide you with services, to protect your rights, or to fulfill
          business obligations.
        </p>

        <h2>4. How Long Do We Keep Your Information?</h2>
        <p>
          We will only keep your personal information for as long as it is
          necessary for the purposes set out in this privacy policy, unless a
          longer retention period is required or permitted by law (such as tax,
          accounting or other legal requirements).
        </p>

        <h2>5. How Do We Keep Your Information Safe?</h2>
        <p>
          We have implemented appropriate technical and organizational security
          measures designed to protect the security of any personal information we
          process. However, despite our safeguards and efforts to secure your
          information, no electronic transmission over the Internet or information
          storage technology can be guaranteed to be 100% secure.
        </p>

        <h2>6. Changes to This Privacy Policy</h2>
        <p>
          We may update this privacy policy from time to time. The updated
          version will be indicated by an updated “Revised” date and the updated
          version will be effective as soon as it is accessible.
        </p>

        <h2>7. Contact Us</h2>
        <p>
          If you have questions or comments about this policy, you may contact us
          through our contact page.
        </p>
      </div>
    </div>
  );
}
