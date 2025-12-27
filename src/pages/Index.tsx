import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/home/HeroSection';
import { HowItWorks } from '@/components/home/HowItWorks';
import { ReportChannels } from '@/components/home/ReportChannels';
import { RecentReports } from '@/components/home/RecentReports';

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <HowItWorks />
        <ReportChannels />
        <RecentReports />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
