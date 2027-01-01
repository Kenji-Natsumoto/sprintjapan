import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Platform from "./pages/Platform";
import Solutions from "./pages/Solutions";
import CaseStudies from "./pages/CaseStudies";
import Company from "./pages/Company";
import RFI from "./pages/RFI";
import Contact from "./pages/Contact";
import News from "./pages/News";
import NewsDetail from "./pages/NewsDetail";
import Services from "./pages/Services";
import VibeCodingLab from "./pages/VibeCodingLab";
import SuperVibeCoding from "./pages/SuperVibeCoding";
import SuperVibeCodingV2 from "./pages/SuperVibeCodingV2";
import ProfileNatsumoto from "./pages/ProfileNatsumoto";
import AINativeCompany from "./pages/AINativeCompany";
import HarnessInfrastructure from "./pages/HarnessInfrastructure";
import EffectivenessOverEfficiency from "./pages/EffectivenessOverEfficiency";
import OrganizationOptimization from "./pages/OrganizationOptimization";
import ToolIntegrationGuide from "./pages/ToolIntegrationGuide";
import Insights from "./pages/Insights";
import AceTwoStory from "./pages/insights/AceTwoStory";
import AIDiscoveryHome from "./pages/ai-discovery/Home";
import { Session1, Session2, Session3, Session4, Session5, Session6 } from "./pages/ai-discovery/Worksheet";
import Chat from "./pages/Chat";
import AiOps from "./pages/AiOps";
import AiPracticeCommunity from "./pages/AiPracticeCommunity";
import WhitepaperStart from "./pages/whitepaper/WhitepaperStart";
import WhitepaperThanks from "./pages/whitepaper/WhitepaperThanks";
import Privacy from "./pages/Privacy";
import KeieiJuku from "./pages/KeieiJuku";
import KeieiJukuLP from "./pages/KeieiJukuLP";
import NotFound from "./pages/NotFound";
import ChatPopup from "./components/ChatPopup";
import ScrollToTop from "./components/ScrollToTop";
import { AnalyticsPageTracker } from "./hooks/useAnalytics";
import { Navigate } from "react-router-dom";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <AnalyticsPageTracker />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/platform" element={<Platform />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/case-studies" element={<CaseStudies />} />
          <Route path="/vision" element={<Navigate to="/company#vision" replace />} />
          <Route path="/company" element={<Company />} />
          <Route path="/rfi" element={<RFI />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/news" element={<News />} />
          <Route path="/news/:id" element={<NewsDetail />} />
          <Route path="/vibe-coding-lab" element={<VibeCodingLab />} />
          <Route path="/super-vibe-coding" element={<SuperVibeCoding />} />
          <Route path="/super-vibe-coding-full" element={<SuperVibeCodingV2 />} />
          <Route path="/profile/kenji_natsumoto" element={<ProfileNatsumoto />} />
          {/* インサイト（論文・設計ガイド）: 索引と7本。旧 /ai-native-company/* は転送のみ（消さない） */}
          <Route path="/insights" element={<Insights />} />
          <Route path="/insights/" element={<Insights />} />
          <Route path="/insights/ace-two-story" element={<AceTwoStory />} />
          <Route path="/insights/ace-two-story/" element={<AceTwoStory />} />
          <Route path="/insights/closed-loop" element={<AINativeCompany />} />
          <Route path="/insights/closed-loop/" element={<AINativeCompany />} />
          <Route path="/insights/harness-infrastructure" element={<HarnessInfrastructure />} />
          <Route path="/insights/harness-infrastructure/" element={<HarnessInfrastructure />} />
          <Route path="/insights/effectiveness-over-efficiency" element={<EffectivenessOverEfficiency />} />
          <Route path="/insights/effectiveness-over-efficiency/" element={<EffectivenessOverEfficiency />} />
          <Route path="/insights/organization-optimization" element={<OrganizationOptimization />} />
          <Route path="/insights/organization-optimization/" element={<OrganizationOptimization />} />
          <Route path="/insights/tool-integration-guide" element={<ToolIntegrationGuide />} />
          <Route path="/insights/tool-integration-guide/" element={<ToolIntegrationGuide />} />
          <Route path="/ai-native-company" element={<Navigate to="/insights/" replace />} />
          <Route path="/ai-native-company/" element={<Navigate to="/insights/" replace />} />
          <Route path="/ai-native-company/harness-infrastructure" element={<Navigate to="/insights/harness-infrastructure/" replace />} />
          <Route path="/ai-native-company/harness-infrastructure/" element={<Navigate to="/insights/harness-infrastructure/" replace />} />
          <Route path="/ai-native-company/effectiveness-over-efficiency" element={<Navigate to="/insights/effectiveness-over-efficiency/" replace />} />
          <Route path="/ai-native-company/effectiveness-over-efficiency/" element={<Navigate to="/insights/effectiveness-over-efficiency/" replace />} />
          <Route path="/ai-native-company/organization-optimization" element={<Navigate to="/insights/organization-optimization/" replace />} />
          <Route path="/ai-native-company/organization-optimization/" element={<Navigate to="/insights/organization-optimization/" replace />} />
          <Route path="/ai-native-company/tool-integration-guide" element={<Navigate to="/insights/tool-integration-guide/" replace />} />
          <Route path="/ai-native-company/tool-integration-guide/" element={<Navigate to="/insights/tool-integration-guide/" replace />} />
          <Route path="/ai-discovery-community" element={<AIDiscoveryHome />} />
          <Route path="/ai-discovery-community/" element={<AIDiscoveryHome />} />
          {/* 資料（ホワイトペーパー）申込の入口と受け取りページ。所属は未定（第5のサービスか、コミュニティの中か） */}
          <Route path="/ai-discovery-community/start" element={<WhitepaperStart />} />
          <Route path="/ai-discovery-community/start/" element={<WhitepaperStart />} />
          <Route path="/ai-discovery-community/start/thanks" element={<WhitepaperThanks />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/ai-discovery-community/worksheets/session-1" element={<Session1 />} />
          <Route path="/ai-discovery-community/worksheets/session-2" element={<Session2 />} />
          <Route path="/ai-discovery-community/worksheets/session-3" element={<Session3 />} />
          <Route path="/ai-discovery-community/worksheets/session-4" element={<Session4 />} />
          <Route path="/ai-discovery-community/worksheets/session-5" element={<Session5 />} />
          <Route path="/ai-discovery-community/worksheets/session-6" element={<Session6 />} />
          <Route path="/services" element={<Services />} />
          {/* サービス3つは /services/ 配下。旧URLは転送のみ（消さない） */}
          <Route path="/services/ai-ops" element={<AiOps />} />
          <Route path="/services/ai-ops/" element={<AiOps />} />
          <Route path="/ai-ops" element={<Navigate to="/services/ai-ops" replace />} />
          <Route path="/ai-ops/" element={<Navigate to="/services/ai-ops" replace />} />
          <Route path="/services/ai-practice-community" element={<AiPracticeCommunity />} />
          <Route path="/services/ai-practice-community/" element={<AiPracticeCommunity />} />
          <Route path="/chat" element={<Chat />} />
          {/* AIネイティブ経営ラボ。旧URLは末尾スラッシュも含めて新URLへ転送する。 */}
          <Route path="/services/ai-native-management-lab" element={<KeieiJuku />} />
          <Route path="/services/ai-native-management-lab/" element={<KeieiJuku />} />
          <Route path="/service/ai-native-management-lab" element={<Navigate to="/services/ai-native-management-lab" replace />} />
          <Route path="/service/ai-native-management-lab/" element={<Navigate to="/services/ai-native-management-lab" replace />} />
          <Route path="/lp/ai-native-management-lab" element={<KeieiJukuLP />} />
          <Route path="/service/ai-native-management-school" element={<Navigate to="/services/ai-native-management-lab" replace />} />
          <Route path="/service/ai-native-management-school/" element={<Navigate to="/services/ai-native-management-lab" replace />} />
          <Route path="/lp/ai-native-management-school" element={<Navigate to="/lp/ai-native-management-lab" replace />} />
          <Route path="/lp/ai-native-management-school/" element={<Navigate to="/lp/ai-native-management-lab" replace />} />
          <Route path="/ai-native-management-school" element={<Navigate to="/services/ai-native-management-lab" replace />} />
          <Route path="/ai-native-management-school/" element={<Navigate to="/services/ai-native-management-lab" replace />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        <ChatPopup />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
