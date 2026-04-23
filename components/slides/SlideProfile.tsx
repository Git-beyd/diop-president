'use client';
import { useEffect, useState } from 'react';

type TabId = 1 | 2 | 3 | 4;

const TAB_LABELS: Record<TabId, string> = {
  1: '◆ 01 · Sport de combat',
  2: '◆ 02 · WAKO Africa',
  3: '◆ 03 · JOJ Dakar 2026',
  4: '◆ 04 · Leadership Africain',
};

const TABS: { id: TabId; icon: string; short: string }[] = [
  { id: 1, icon: '🥊', short: 'Sport de\nCombat' },
  { id: 2, icon: '🏅', short: 'WAKO\nAfrica' },
  { id: 3, icon: '🏛️', short: 'JOJ\nDakar 2026' },
  { id: 4, icon: '🌍', short: 'Leadership\nAfricain' },
];

export default function SlideProfile({ active }: { active: boolean }) {
  const [tab, setTab] = useState<TabId>(1);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!active || paused) return;
    const interval = setInterval(() => {
      setTab((t) => ((t % 4) + 1) as TabId);
    }, 4500);
    return () => clearInterval(interval);
  }, [active, paused]);

  const handleClick = (id: TabId) => {
    setTab(id);
    setPaused(true);
    setTimeout(() => setPaused(false), 8000);
  };

  return (
    <section className={`slide${active ? ' active' : ''}`} id="s2">
      <div className="content">
        <div className={`profile-visual tint-${tab}`}>
          <div className="profile-visual-img" />
          <div className="profile-visual-frame" />
          <div className="profile-visual-tag">{TAB_LABELS[tab]}</div>
          <div className="profile-visual-name">
            Yakhya Diop
            <small>Président · FSBKMT</small>
          </div>
        </div>

        <div className="profile-right">
          <div className="eyebrow reveal">Profil du Candidat</div>
          <h2 className="slide-heading reveal d1">
            Homme de <em>Terrain</em>
            <br />
            &amp; de <em>Vision</em>
          </h2>
          <div className="gold-line reveal d2" />

          <div className="profile-tabs reveal d3">
            {TABS.map((t) => (
              <button
                key={t.id}
                className={`profile-tab${tab === t.id ? ' active' : ''}`}
                onClick={() => handleClick(t.id)}
                type="button"
              >
                <span className="tab-icon">{t.icon}</span>
                <span>
                  {t.short.split('\n').map((line, i) => (
                    <span key={i}>
                      {line}
                      {i === 0 && <br />}
                    </span>
                  ))}
                </span>
              </button>
            ))}
          </div>

          <div className="profile-detail-wrap reveal d4">
            <div className={`profile-detail${tab === 1 ? ' active' : ''}`}>
              <div className="profile-detail-num">
                01<sup>/04</sup>
              </div>
              <h3 className="profile-detail-title">
                Président · Sport de Combat
              </h3>
              <p className="profile-detail-text">
                À la tête de la Fédération Sénégalaise de Kickboxing &amp; Muay
                Thaï. Dirigeant des championnats nationaux et internationaux,
                ambassadeur des disciplines sur le continent.
              </p>
              <div className="profile-detail-facts">
                <div>
                  <strong>12+</strong>Championnats nationaux
                </div>
                <div>
                  <strong>500+</strong>Athlètes fédérés
                </div>
                <div>
                  <strong>10</strong>Ans d'engagement
                </div>
              </div>
            </div>

            <div className={`profile-detail${tab === 2 ? ' active' : ''}`}>
              <div className="profile-detail-num">
                02<sup>/04</sup>
              </div>
              <h3 className="profile-detail-title">Acteur WAKO Africa</h3>
              <p className="profile-detail-text">
                Engagé dans le développement du kickboxing continental.
                Représentant du Sénégal sur la scène africaine, porteur d'une
                vision d'unité et d'excellence pour toute la zone.
              </p>
              <div className="profile-detail-facts">
                <div>
                  <strong>54</strong>Nations africaines
                </div>
                <div>
                  <strong>4</strong>Zones continentales
                </div>
                <div>
                  <strong>2027</strong>Horizon mondial
                </div>
              </div>
            </div>

            <div className={`profile-detail${tab === 3 ? ' active' : ''}`}>
              <div className="profile-detail-num">
                03<sup>/04</sup>
              </div>
              <h3 className="profile-detail-title">
                Directeur Cybersécurité COJOJ
              </h3>
              <p className="profile-detail-text">
                Garant de la sécurité numérique des Jeux Olympiques de la
                Jeunesse Dakar 2026. Pont stratégique entre sport, technologie et
                souveraineté continentale.
              </p>
              <div className="profile-detail-facts">
                <div>
                  <strong>2026</strong>JOJ Dakar
                </div>
                <div>
                  <strong>200+</strong>Nations attendues
                </div>
                <div>
                  <strong>
                    1<sup>ère</sup>
                  </strong>
                  Édition africaine
                </div>
              </div>
            </div>

            <div className={`profile-detail${tab === 4 ? ' active' : ''}`}>
              <div className="profile-detail-num">
                04<sup>/04</sup>
              </div>
              <h3 className="profile-detail-title">
                Directeur Général · Saiyans Consulting
              </h3>
              <p className="profile-detail-text">
                Expert en transformation digitale au service du sport et des
                institutions africaines. Architecte d'une gouvernance sportive
                moderne, outillée, et mesurable.
              </p>
              <div className="profile-detail-facts">
                <div>
                  <strong>15+</strong>Années tech
                </div>
                <div>
                  <strong>30+</strong>Missions continentales
                </div>
                <div>
                  <strong>6</strong>Pays couverts
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="slide-label">02 · Profil</div>
      <div className="slide-num">
        <strong>02</strong> / 08
      </div>
    </section>
  );
}
