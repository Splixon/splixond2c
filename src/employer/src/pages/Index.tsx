import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import StatsSection from "@/components/StatsSection";
import ConversationSection from "@/components/ConversationSection";
import Footer from "@/components/Footer";
import VideoStepper from "@/components/VideoStepper";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <VideoStepper />
      <FeaturesSection />
      <StatsSection />
      <ConversationSection />
      <Footer />
    </div>
  );
};

export default Index;
