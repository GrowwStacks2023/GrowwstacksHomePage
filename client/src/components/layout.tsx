import { Navigation } from '@/components/landing/navigation';
import { Footer } from '@/components/landing/footer';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        {children}
      </main>
      <Footer />
    </div>
  );
}
