import ScrollProgress from '@/components/ScrollProgress';
import ScrollReveal from '@/components/ScrollReveal';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Methode from '@/components/Methode';
import Candidat from '@/components/Candidat';
import Contexte from '@/components/Contexte';
import Engagements from '@/components/Engagements';
import Interlude from '@/components/Interlude';
import Charte from '@/components/Charte';
import Signer from '@/components/Signer';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <ScrollReveal />
      <Nav />
      <main>
        <Hero />
        <Methode />
        <Candidat />
        <Contexte />
        <Engagements />
        <Interlude />
        <Charte />
        <Signer />
      </main>
      <Footer />
    </>
  );
}
