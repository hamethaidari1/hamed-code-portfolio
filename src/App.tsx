import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import CybersecurityPage from "./pages/cybersecurity/CybersecurityPage.tsx";
import IPLookupPage from "./pages/cybersecurity/IPLookupPage.tsx";
import DomainCheckerPage from "./pages/cybersecurity/DomainCheckerPage.tsx";
import URLScannerPage from "./pages/cybersecurity/URLScannerPage.tsx";
import EmailCheckerPage from "./pages/cybersecurity/EmailCheckerPage.tsx";

import { AuthProvider } from "./context/AuthContext.tsx";
import ProtectedRoute from "./components/ProtectedRoute.tsx";
import Login from "./pages/Login.tsx";
import Register from "./pages/Register.tsx";
import Dashboard from "./pages/Dashboard.tsx";
import BlogPage from "./pages/BlogPage.tsx";
import AuthCallbackPage from "./pages/AuthCallbackPage.tsx";

// Admin Pages
import AdminLayout from "./pages/admin/AdminLayout.tsx";
import AdminDashboard from "./pages/admin/AdminDashboard.tsx";
import ProjectsManager from "./pages/admin/ProjectsManager.tsx";
import AdminOrdersPage from "./pages/admin/AdminOrdersPage.tsx";
import AddEditProject from "./pages/admin/AddEditProject.tsx";

// Tool Pages
import PasswordGeneratorPage from "./pages/tools/PasswordGeneratorPage.tsx";
import HashGeneratorPage from "./pages/tools/HashGeneratorPage.tsx";
import JWTDecoderPage from "./pages/tools/JWTDecoderPage.tsx";
import Base64EncoderPage from "./pages/tools/Base64EncoderPage.tsx";
import JSONFormatterPage from "./pages/tools/JSONFormatterPage.tsx";
import RegexTesterPage from "./pages/tools/RegexTesterPage.tsx";
import DNSLookupPage from "./pages/tools/DNSLookupPage.tsx";
import CSSMinifierPage from "./pages/tools/CSSMinifierPage.tsx";
import AppSizeCalculatorPage from "./pages/tools/AppSizeCalculatorPage.tsx";
import BundleIDCheckerPage from "./pages/tools/BundleIDCheckerPage.tsx";
import SwiftFormatterPage from "./pages/tools/SwiftFormatterPage.tsx";
import PlistViewerPage from "./pages/tools/PlistViewerPage.tsx";
import ProjectDetailPage from "./pages/ProjectDetailPage.tsx";
import ProjectPurchasePage from "./pages/ProjectPurchasePage.tsx";
import PaymentSuccessPage from "./pages/PaymentSuccessPage.tsx";
import PaymentCancelPage from "./pages/PaymentCancelPage.tsx";
import PricingPage from "./pages/PricingPage.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/auth/callback" element={<AuthCallbackPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            
            {/* Project & Payment Routes */}
            <Route path="/projects/:id" element={<ProjectDetailPage />} />
            <Route path="/projects/:id/purchase" element={<ProjectPurchasePage />} />
            <Route path="/payment/success" element={<PaymentSuccessPage />} />
            <Route path="/payment/cancel" element={<PaymentCancelPage />} />
            
            {/* Admin Routes */}
            <Route path="/admin" element={
              <ProtectedRoute adminOnly>
                <AdminLayout />
              </ProtectedRoute>
            }>
              <Route index element={<AdminDashboard />} />
              <Route path="projects" element={<ProjectsManager />} />
              <Route path="projects/new" element={<AddEditProject />} />
              <Route path="projects/edit/:id" element={<AddEditProject />} />
              <Route path="orders" element={<AdminOrdersPage />} />
              <Route path="users" element={<div className="p-8 text-center text-white/40">Users management coming soon</div>} />
              <Route path="settings" element={<div className="p-8 text-center text-white/40">Settings coming soon</div>} />
            </Route>

            {/* Protected Routes */}
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />
            <Route path="/blog" element={<BlogPage />} />
            
            <Route path="/cybersecurity" element={
              <ProtectedRoute>
                <CybersecurityPage />
              </ProtectedRoute>
            } />
            
            {/* Tool Routes - Security */}
            <Route path="/tools/password-generator" element={<ProtectedRoute><PasswordGeneratorPage /></ProtectedRoute>} />
            <Route path="/tools/hash-generator" element={<ProtectedRoute><HashGeneratorPage /></ProtectedRoute>} />
            <Route path="/tools/jwt-decoder" element={<ProtectedRoute><JWTDecoderPage /></ProtectedRoute>} />
            <Route path="/tools/base64-encoder" element={<ProtectedRoute><Base64EncoderPage /></ProtectedRoute>} />

            {/* Tool Routes - Web */}
            <Route path="/tools/json-formatter" element={<ProtectedRoute><JSONFormatterPage /></ProtectedRoute>} />
            <Route path="/tools/regex-tester" element={<ProtectedRoute><RegexTesterPage /></ProtectedRoute>} />
            <Route path="/tools/dns-lookup" element={<ProtectedRoute><DNSLookupPage /></ProtectedRoute>} />
            <Route path="/tools/css-minifier" element={<ProtectedRoute><CSSMinifierPage /></ProtectedRoute>} />

            {/* Tool Routes - iOS */}
            <Route path="/tools/app-size-calculator" element={<ProtectedRoute><AppSizeCalculatorPage /></ProtectedRoute>} />
            <Route path="/tools/bundle-id-checker" element={<ProtectedRoute><BundleIDCheckerPage /></ProtectedRoute>} />
            <Route path="/tools/swift-formatter" element={<ProtectedRoute><SwiftFormatterPage /></ProtectedRoute>} />
            <Route path="/tools/plist-viewer" element={<ProtectedRoute><PlistViewerPage /></ProtectedRoute>} />

            <Route path="/cybersecurity/ip-lookup" element={
              <ProtectedRoute>
                <IPLookupPage />
              </ProtectedRoute>
            } />
            
            <Route path="/cybersecurity/domain-checker" element={
              <ProtectedRoute>
                <DomainCheckerPage />
              </ProtectedRoute>
            } />
            
            <Route path="/cybersecurity/url-scanner" element={
              <ProtectedRoute>
                <URLScannerPage />
              </ProtectedRoute>
            } />
            
            <Route path="/cybersecurity/email-checker" element={
              <ProtectedRoute>
                <EmailCheckerPage />
              </ProtectedRoute>
            } />
            
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
