import React, { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
import PublicLayout from "./layouts/PublicLayout";
import ScrollToTop from "./components/ScrollToTop";
import HomePage from "./pages/HomePage";
import EmiratesPage from "./pages/EmiratesPage";
import EmiratePage from "./pages/EmiratePage";
import NotFoundPage from "./pages/NotFoundPage";
import AdvertisingPage from "./pages/AdvertisingPage";
import ProductAdvertisePage from "./pages/ProductAdvertisePage";
import PricingPage from "./pages/PricingPage";
import CategoriesPage from "./pages/CategoriesPage";
import CategoryPage from "./pages/CategoryPage";
import GroupsPage from "./pages/GroupsPage";
import CheckoutPage from "./pages/CheckoutPage";
import SubmitAdPage from "./pages/SubmitAdPage";
import MyPackagesPage from "./pages/MyPackagesPage";
import RealEstatePage from "./pages/realestate/RealEstatePage";
import RealEstateGroupsPage from "./pages/realestate/RealEstateGroupsPage";
import RealEstateAdvertisePage from "./pages/realestate/RealEstateAdvertisePage";
import MembershipPage from "./pages/MembershipPage";
import HowItWorksPage from "./pages/HowItWorksPage";
import FAQPage from "./pages/FAQPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import RequestCommunityPage from "./pages/RequestCommunityPage";
import HelpSupportPage from "./pages/HelpSupportPage";
import {
  TermsPage,
  PrivacyPage,
  DisclaimerPage,
  RefundPolicyPage,
  CommunityGuidelinesPage,
} from "./pages/policies";

const AdminLayout = lazy(() => import("./layouts/AdminLayout"));
const AdminLoginPage = lazy(() => import("./pages/admin/AdminLoginPage"));
const AdminOverviewPage = lazy(() => import("./pages/admin/AdminOverviewPage"));
const AdminEmiratesPage = lazy(() => import("./pages/admin/AdminEmiratesPage"));
const AdminGroupsPage = lazy(() => import("./pages/admin/AdminGroupsPage"));
const AdminBusinessesPage = lazy(() => import("./pages/admin/AdminBusinessesPage"));
const AdminRequestsPage = lazy(() => import("./pages/admin/AdminRequestsPage"));
const AdminCompaniesPage = lazy(() => import("./pages/admin/AdminCompaniesPage"));
const AdminCategoriesPage = lazy(() => import("./pages/admin/AdminCategoriesPage"));
const AdminRealEstatePage = lazy(() => import("./pages/admin/AdminRealEstatePage"));
const AdminPackagesPage = lazy(() => import("./pages/admin/AdminPackagesPage"));
const AdminSubmissionsPage = lazy(() => import("./pages/admin/AdminSubmissionsPage"));
const AdminPaymentsPage = lazy(() => import("./pages/admin/AdminPaymentsPage"));
const AdminAnalyticsPage = lazy(() => import("./pages/admin/AdminAnalyticsPage"));
const AdminDestinationsPage = lazy(() => import("./pages/admin/AdminDestinationsPage"));
const AdminContentPage = lazy(() => import("./pages/admin/AdminContentPage"));
const AdminSafetyPage = lazy(() => import("./pages/admin/AdminSafetyPage"));
const AdminSettingsPage = lazy(() => import("./pages/admin/AdminSettingsPage"));

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-green-700/20 border-t-brand-green-700" />
          </div>
        }
      >
        <Routes>
        <Route element={<PublicLayout />}>
          <Route index element={<HomePage />} />
          <Route path="/emirates" element={<EmiratesPage />} />
          <Route path="/emirates/:emirate" element={<EmiratePage />} />
          <Route path="/emirates/:emirate/category/:categorySlug" element={<EmiratePage />} />

          <Route path="/advertising" element={<AdvertisingPage />} />
          <Route path="/product-advertise" element={<ProductAdvertisePage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/categories/:slug" element={<CategoryPage />} />
          <Route path="/groups" element={<GroupsPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/real-estate" element={<RealEstatePage />} />
          <Route path="/real-estate/groups" element={<RealEstateGroupsPage />} />
          <Route path="/real-estate/advertise" element={<RealEstateAdvertisePage />} />
          <Route path="/submit-ad" element={<SubmitAdPage />} />
          <Route path="/my-packages" element={<MyPackagesPage />} />
          <Route path="/membership" element={<MembershipPage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/request-community" element={<RequestCommunityPage />} />
          <Route path="/help" element={<HelpSupportPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/disclaimer" element={<DisclaimerPage />} />
          <Route path="/refund-policy" element={<RefundPolicyPage />} />
          <Route path="/community-guidelines" element={<CommunityGuidelinesPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminLoginPage />} />
          <Route path="login" element={<AdminLoginPage />} />
          <Route path="dashboard" element={<AdminOverviewPage />} />
          <Route path="emirates" element={<AdminEmiratesPage />} />
          <Route path="groups" element={<AdminGroupsPage />} />
          <Route path="requests" element={<AdminRequestsPage />} />
          <Route path="companies" element={<AdminCompaniesPage />} />
          <Route path="categories" element={<AdminCategoriesPage />} />
          <Route path="real-estate" element={<AdminRealEstatePage />} />
          <Route path="packages" element={<AdminPackagesPage />} />
          <Route path="submissions" element={<AdminSubmissionsPage />} />
          <Route path="payments" element={<AdminPaymentsPage />} />
          <Route path="analytics" element={<AdminAnalyticsPage />} />
          <Route path="destinations" element={<AdminDestinationsPage />} />
          <Route path="content" element={<AdminContentPage />} />
          <Route path="safety" element={<AdminSafetyPage />} />
          <Route path="settings" element={<AdminSettingsPage />} />
        </Route>
        </Routes>
      </Suspense>
    </>
  );
}