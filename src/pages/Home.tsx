import { Hero } from '../components/Hero';
import { Nutrients } from '../components/Nutrients';
import { MealAnalyzer } from '../components/MealAnalyzer';
import { Tips } from '../components/Tips';
import { Footer } from '../components/Footer';

export function Home() {
  return (
    <>
      <Hero />
      <Nutrients />
      <MealAnalyzer />
      <Tips />
      <Footer />
    </>
  );
}
