'use client';
import { useState, type FormEvent } from 'react';
import Counter from './Counter';

type Form = {
  prenom: string;
  nom: string;
  pays: string;
  role: string;
  email: string;
};

const INITIAL: Form = {
  prenom: '',
  nom: '',
  pays: '',
  role: 'Président·e de fédération',
  email: '',
};

export default function Signer() {
  const [form, setForm] = useState<Form>(INITIAL);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const update =
    (key: keyof Form) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement
      >
    ) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!form.prenom.trim() || !form.nom.trim() || !form.email.trim()) {
      setError('Veuillez renseigner les champs obligatoires.');
      return;
    }

    setSubmitting(true);

    // Simulated submission — remplacer par appel backend (API route, Supabase, Airtable…)
    await new Promise((r) => setTimeout(r, 600));

    try {
      // eslint-disable-next-line no-console
      console.log('[SIGNATURE]', form);
      setSubmitted(true);
      setForm(INITIAL);
    } catch (err) {
      setError("Une erreur est survenue. Merci de réessayer.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="section signer" id="signer">
      <div className="section-inner">
        <div className="section-head" style={{ marginBottom: '2.5rem' }}>
          <div className="section-kicker reveal">L&apos;appel</div>
          <h2 className="section-title reveal d1">
            Ajouter votre nom <em>à l&apos;appel continental.</em>
          </h2>
        </div>

        <div className="signer-inner">
          <div className="reveal">
            <p
              className="section-lede"
              style={{ fontSize: '1.1rem', marginBottom: '1.2rem' }}
            >
              Toute personne — pratiquante, dirigeante, athlète, officielle,
              journaliste, sympathisante — peut ajouter son nom à cet appel.
              Cette signature n&apos;engage aucun vote statutaire. Elle
              constitue une déclaration publique de soutien à un programme de
              service.
            </p>
            <p
              style={{
                color: 'var(--ink-quiet)',
                fontSize: '1rem',
                lineHeight: 1.65,
                maxWidth: '540px',
              }}
            >
              Les signatures recueillies sont rendues publiques sur le site
              officiel de la candidature, avec mention du nom, du pays et du
              rôle.
            </p>

            <div className="signer-counter reveal d1">
              <div className="signer-counter-row">
                <span className="signer-counter-num">
                  <Counter to={1247} />
                </span>
                <span className="signer-counter-target">Objectif : 2 000</span>
              </div>
              <div className="signer-counter-bar">
                <div className="signer-counter-fill" />
              </div>
              <div className="signer-counter-legend">
                Signatures recueillies à ce jour · mise à jour quotidienne
              </div>
            </div>

            <figure className="signer-photo reveal d2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/photo-05.JPG"
                alt="Aux côtés des athlètes de la Fédération Sénégalaise"
                loading="lazy"
              />
              <figcaption>
                <span className="loc">Fédération Sénégalaise · 2026</span>
                <span className="title">Aux côtés des athlètes</span>
              </figcaption>
            </figure>
          </div>

          <form
            className="form-panel reveal d2"
            onSubmit={handleSubmit}
            noValidate
          >
            <h3>Signer publiquement</h3>
            <p className="note">Les champs marqués sont obligatoires.</p>

            <div className="form-row">
              <div className="field">
                <label htmlFor="prenom">Prénom *</label>
                <input
                  id="prenom"
                  name="prenom"
                  type="text"
                  placeholder="Aminata"
                  value={form.prenom}
                  onChange={update('prenom')}
                  required
                  autoComplete="given-name"
                />
              </div>
              <div className="field">
                <label htmlFor="nom">Nom *</label>
                <input
                  id="nom"
                  name="nom"
                  type="text"
                  placeholder="Diallo"
                  value={form.nom}
                  onChange={update('nom')}
                  required
                  autoComplete="family-name"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="field">
                <label htmlFor="pays">Pays</label>
                <input
                  id="pays"
                  name="pays"
                  type="text"
                  placeholder="Sénégal"
                  value={form.pays}
                  onChange={update('pays')}
                  autoComplete="country-name"
                />
              </div>
              <div className="field">
                <label htmlFor="role">Rôle</label>
                <select
                  id="role"
                  name="role"
                  value={form.role}
                  onChange={update('role')}
                >
                  <option>Président·e de fédération</option>
                  <option>Dirigeant·e sportif·ve</option>
                  <option>Athlète</option>
                  <option>Officiel·le · arbitre</option>
                  <option>Journaliste</option>
                  <option>Sympathisant·e</option>
                </select>
              </div>
            </div>

            <div className="form-row full">
              <div className="field">
                <label htmlFor="email">Courriel · confidentiel *</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="aminata@federation.sn"
                  value={form.email}
                  onChange={update('email')}
                  required
                  autoComplete="email"
                />
              </div>
            </div>

            {error && (
              <p
                style={{
                  color: 'var(--signal)',
                  fontSize: '0.84rem',
                  marginTop: '-0.4rem',
                  marginBottom: '0.6rem',
                }}
                role="alert"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              className="btn-primary"
              disabled={submitting || submitted}
            >
              {submitted
                ? 'Signature enregistrée ✓'
                : submitting
                  ? 'Envoi en cours…'
                  : "Signer l'appel"}{' '}
              {!submitted && !submitting && <span className="arrow">→</span>}
            </button>

            {submitted && (
              <div className="form-success" role="status">
                <div>
                  <strong>Merci — votre signature a été reçue.</strong>
                  <br />
                  Elle rejoindra l&apos;appel public après une brève vérification
                  par le comité de campagne.
                </div>
              </div>
            )}

            <p className="consent">
              En signant, vous acceptez la publication de votre nom, pays et
              rôle. Votre adresse courriel n&apos;est jamais partagée.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
