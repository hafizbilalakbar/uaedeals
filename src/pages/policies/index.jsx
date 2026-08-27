import React from "react";
import { usePageMeta } from "../../lib/seo";
import PolicyPageLayout from "../../components/ui/PolicyPageLayout";
import { policyDocs, policies } from "../../config/policies";

export function TermsPage() {
  usePageMeta({ title: "Terms of Use | UAE Deals", description: "Terms of use for UAE Deals communities and advertising services." });
  const doc = policyDocs.terms;
  return <PolicyPageLayout title={doc.title} sections={doc.sections} />;
}

export function PrivacyPage() {
  usePageMeta({ title: "Privacy Policy | UAE Deals", description: "Privacy policy for UAE Deals — designed with privacy awareness in mind." });
  const doc = policyDocs.privacy;
  const points = policies.privacy.points;
  return (
    <PolicyPageLayout
      title={doc.title}
      intro={policies.privacy.intro}
      sections={[
        ...doc.sections,
        { heading: "What We Keep Minimal", body: points.join(" "), points },
        { heading: "Privacy by Design", note: policies.privacy.caveat },
      ]}
    />
  );
}

export function DisclaimerPage() {
  usePageMeta({ title: "Disclaimer | UAE Deals", description: "Legal information and disclaimer for UAE Deals." });
  const doc = policies.legalDisclaimer;
  return (
    <PolicyPageLayout
      title={doc.title}
      updated={doc.updated}
      intro="UAE Deals is an advertising and community management platform. This disclaimer explains what the platform does and does not do."
      sections={[
        { heading: "What UAE Deals Does Not Do", points: doc.paragraphs },
        { heading: "Your Responsibility", body: "Users must independently verify products, sellers, documents, payment methods and delivery arrangements. UAE Deals is not responsible for disputes, fraud, damaged products, delivery failures, payment losses or private agreements between users, except where applicable law provides otherwise." },
      ]}
    />
  );
}

export function RefundPolicyPage() {
  usePageMeta({ title: "Refund Policy | UAE Deals", description: "Refund policy for UAE Deals advertising services." });
  const doc = policyDocs.refund;
  return (
    <PolicyPageLayout
      title={doc.title}
      intro={policies.refund.lead}
      sections={[...doc.sections, { heading: "Note", note: policies.refund.note }]}
    />
  );
}

export function CommunityGuidelinesPage() {
  usePageMeta({ title: "Community Guidelines | UAE Deals", description: "Community guidelines and rules for UAE Deals WhatsApp communities." });
  const doc = policyDocs.rules;
  return (
    <PolicyPageLayout
      title={doc.title}
      intro={policies.terms.intro}
      sections={[
        ...doc.sections,
        { heading: "Prohibited Content", points: policies.terms.rules },
        { heading: "Consequences", body: policies.terms.note },
      ]}
    />
  );
}