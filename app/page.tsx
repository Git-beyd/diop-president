import ScrollProgress from "@/components/ScrollProgress";
import ScrollReveal from "@/components/ScrollReveal";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

import Cover from "@/components/sections/Cover";
import Introduction from "@/components/sections/Introduction";
import Candidat from "@/components/sections/Candidat";
import ContexteMondial from "@/components/sections/ContexteMondial";
import MomentDemographie from "@/components/sections/MomentDemographie";
import MomentMobile from "@/components/sections/MomentMobile";
import Diagnostic from "@/components/sections/Diagnostic";
import EtudesDeCas from "@/components/sections/EtudesDeCas";
import Swot from "@/components/sections/Swot";
import Tendances from "@/components/sections/Tendances";
import ProgrammePiliers from "@/components/sections/ProgrammePiliers";
import ProgrammeChantiers from "@/components/sections/ProgrammeChantiers";
import ProgrammeDoctrine from "@/components/sections/ProgrammeDoctrine";
import ProgrammeModele from "@/components/sections/ProgrammeModele";
import FeuilleDeRoute from "@/components/sections/FeuilleDeRoute";
import Echeance from "@/components/sections/Echeance";
import Recommandations from "@/components/sections/Recommandations";
import Closing from "@/components/sections/Closing";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <ScrollReveal />
      <Nav />
      <main>
        <Cover />
        <Introduction />
        <Candidat />
        <ContexteMondial />
        <MomentDemographie />
        <MomentMobile />
        <Diagnostic />
        <EtudesDeCas />
        <Swot />
        <Tendances />
        <ProgrammePiliers />
        <ProgrammeChantiers />
        <ProgrammeDoctrine />
        <ProgrammeModele />
        <FeuilleDeRoute />
        <Echeance />
        <Recommandations />
        <Closing />
      </main>
      {/* <Footer /> */}
    </>
  );
}
