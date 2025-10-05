import { Header } from '@/components/header';
import { Hero } from '@/components/sections/hero';
import { Experience } from '@/components/sections/experience';
import { Education } from '@/components/sections/education';
import { Skills } from '@/components/sections/skills';
import { Portfolio } from '@/components/sections/portfolio';
import { AiReview } from '@/components/sections/ai-review';
import { Footer } from '@/components/footer';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto max-w-5xl px-4 py-16 md:px-8">
          <div className="flex flex-col gap-24">
            <Hero />
            <Experience />
            <Education />
            <Skills />
            <Portfolio />
            <AiReview />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
