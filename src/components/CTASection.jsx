import React from "react";
import Button from "./ui/Button";
import { MapPin, Globe } from "lucide-react";

const CTASection = ({ emirate }) => {
  const ctaMap = {
    abudhabi: {
      title: "Start Selling in Abu Dhabi",
      description: "List your products and services in the capital's premier buy & sell community.",
      button: "Join Community",
      link: "/request-community",
    },
    dubai: {
      title: "Explore Dubai Communities",
      description: "Connect with buyers and sellers across the UAE's largest marketplace.",
      button: "Browse Communities",
      link: "/groups",
    },
    sharjah: {
      title: "Shop Sharjah Marketplace",
      description: "Find furniture, cars, electronics and more from local Sharjah sellers.",
      button: "Explore Deals",
      link: "/groups",
    },
    ajman: {
      title: "Buy & Sell Ajman",
      description: "Property, cars, furniture and home appliances from local Ajman sellers.",
      button: "Join Community",
      link: "/request-community",
    },
    "ras-al-khaimah": {
      title: "Discover RAK Opportunities",
      description: "Tourism, industry and construction services from Ras Al Khaimah.",
      button: "Explore Communities",
      link: "/groups",
    },
    fujairah: {
      title: "Fujairah Port & Logistics",
      description: "Seafood, imports, exports and warehousing communities.",
      button: "Browse Communities",
      link: "/groups",
    },
    "umm-al-quwain": {
      title: "Umm Al Quwain Local Finds",
      description: "Hyper-local buy & sell for cars, property, seafood and services.",
      button: "Join Community",
      link: "/request-community",
    },
  };

  const cta = ctaMap[emirate.slug] || {
    title: "Join the Community",
    description: "Connect with buyers and sellers in your emirate.",
    button: "Join Community",
    link: "/request-community",
  };

  return (
    <section className="bg-cream py-12">
      <div className="shell max-w-3xl mx-auto text-center">
        <div className="rounded-3xl bg-brand-green-50 p-8">
          <div className="flex items-center justify-center gap-3">
            <MapPin className="h-5 w-5 text-brand-green-600" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-wider text-brand-green-600">
              {emirate.name}
            </span>
          </div>
          <h3 className="mt-4 font-display text-xl font-bold text-ink">
            {cta.title}
          </h3>
          <p className="mt-2 text-base leading-relaxed text-ink/60">
            {cta.description}
          </p>
        </div>
        <div className="mt-6">
          <Button to={cta.link} variant="primary">
            {cta.button}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;