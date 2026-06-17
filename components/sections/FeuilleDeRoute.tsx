import Section from '@/components/layout/Section';
import MilestoneTimeline from '@/components/ui/MilestoneTimeline';

const MILESTONES = [
  { key: 'J+100', text: 'Compte bancaire actif. Comité juridique installé. Facturation générale émise. Premiers kits clubs expédiés.' },
  { key: '12 mois', text: 'Quatre zones structurées et présidées. Plateforme digitale v1 déployée. Premier camp Team Africa.' },
  { key: '24 mois', text: '30 fédérations équipées. 80 % connectées à la plateforme. Quota d’athlètes renégocié avec WAKO IF.' },
  { key: '2030', text: '54 fédérations actives. 100 000 licenciés digitaux. 40 % de pratiquantes. Podiums mondiaux en hausse de 50 %.' },
];

export default function FeuilleDeRoute() {
  return (
    <Section
      id="feuille-de-route"
      num="16"
      title="Feuille de route"
      lede="Du premier jour au terme du mandat. Discipline d’exécution : chaque jalon est daté, budgété et publié — la crédibilité du mandat se joue dans les cent premiers jours."
    >
      <MilestoneTimeline items={MILESTONES} />
    </Section>
  );
}
