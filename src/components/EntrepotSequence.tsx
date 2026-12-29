import { Link } from 'react-router-dom'
import { useLocale } from '../i18n/locale'

type Step = { img: string; alt: string; title: string; desc: string }

const STEPS: Step[] = [
  {
    img: '/images/entrepot-sequence/etape-1-chaos-maximal.webp',
    alt: 'Entrepôt désorganisé, plusieurs chariots élévateurs, sol encombré',
    title: 'Le stade "papier" : invisible jusqu\'à ce qu\'il coûte cher',
    desc: "Zéro traçabilité, adressage à la mémoire de l'équipe, écarts de stock découverts trop tard. Chaque commande manquante ou en retard est un client qui doute. Chaque chariot mal utilisé est un coût qui n'apparaît sur aucun tableau de bord — parce qu'il n'y a pas de tableau de bord.",
  },
  {
    img: '/images/entrepot-sequence/etape-2-chaos-modere.webp',
    alt: 'Entrepôt avec un chariot élévateur et un tableau de management vide',
    title: "Excel a stoppé l'hémorragie, pas résolu le problème",
    desc: "Un fichier partagé donne l'illusion du contrôle. Mais sans gestion réelle des emplacements, chaque recherche de palette reste une loterie, et la donnée n'est fiable que jusqu'à la prochaine saisie oubliée.",
  },
  {
    img: '/images/entrepot-sequence/etape-3-transition.webp',
    alt: 'Chariot élévateur et robot AMR coexistant, marquage au sol partiel',
    title: 'DDMRP : la fin des prévisions qui se trompent',
    desc: "Des buffers de découplage calculés sur la consommation réelle (ADU), des zones vert/jaune/rouge qui pilotent la reconstitution automatiquement. On ne prévoit plus l'avenir — on réagit à la demande réelle, en continu.",
  },
  {
    img: '/images/entrepot-sequence/etape-4-amr-seul.webp',
    alt: 'Robot AMR autonome, marquage au sol complet, un seul opérateur',
    title: 'WMS, TMS, APS : trois systèmes, une seule vérité',
    desc: "Localisation temps réel, tournées optimisées, planification synchronisée. Ce que l'entrepôt sait, l'équipe le sait au même instant — et le client aussi, si besoin.",
  },
  {
    img: '/images/entrepot-sequence/etape-5-final.webp',
    alt: 'Cobot, poste de travail et écran de pilotage actif',
    title: "Ne plus gérer l'urgence — piloter la performance",
    desc: "Un SaaS qui prévoit, alerte, et n'a besoin de vous que pour les décisions qui comptent. Nos déploiements Control Tower divisent la détection d'anomalies par 5 à 10.",
  },
]

const STEPS_EN: Step[] = [
  {
    img: '/images/entrepot-sequence/etape-1-chaos-maximal.webp',
    alt: 'Disorganized warehouse, several forklifts, cluttered floor',
    title: 'The "paper" stage: invisible until it gets expensive',
    desc: "Zero traceability, locations tracked in the team's memory, stock discrepancies found too late. Every missing or late order is a customer losing trust. Every misused forklift is a cost that shows up on no dashboard — because there is no dashboard.",
  },
  {
    img: '/images/entrepot-sequence/etape-2-chaos-modere.webp',
    alt: 'Warehouse with a forklift and an empty management board',
    title: 'Excel stopped the bleeding, not the problem',
    desc: "A shared file gives the illusion of control. But without real location management, every pallet search stays a lottery, and the data is only reliable until the next forgotten entry.",
  },
  {
    img: '/images/entrepot-sequence/etape-3-transition.webp',
    alt: 'Forklift and AMR robot coexisting, partial floor marking',
    title: 'DDMRP: the end of forecasts that get it wrong',
    desc: "Decoupling buffers calculated from actual consumption (ADU), green/yellow/red zones that drive replenishment automatically. We no longer forecast the future — we react to real demand, continuously.",
  },
  {
    img: '/images/entrepot-sequence/etape-4-amr-seul.webp',
    alt: 'Autonomous AMR robot, full floor marking, a single operator',
    title: 'WMS, TMS, APS: three systems, one single truth',
    desc: "Real-time location, optimized routes, synchronized planning. What the warehouse knows, the team knows at the same instant — and the customer too, if needed.",
  },
  {
    img: '/images/entrepot-sequence/etape-5-final.webp',
    alt: 'Cobot, workstation and active control screen',
    title: 'Stop managing emergencies — start driving performance',
    desc: "A SaaS that forecasts, alerts, and only needs you for the decisions that matter. Our Control Tower deployments cut anomaly detection time by 5 to 10x.",
  },
]

// Les cinq étapes sont affichées ensemble, en texte lisible (29/12/2026) :
// l'ancienne version occupait cinq écrans de défilement pour une étape à la fois.
export default function EntrepotSequence() {
  const { locale, tr, href } = useLocale()
  const steps = locale === 'en' ? STEPS_EN : STEPS
  const last = steps[steps.length - 1]

  return (
    <section id="entrepot-sequence" style={{ background: 'var(--dark-2)', padding: 'var(--sp)' }}>
      <div className="section-inner">
        <h2 style={{ fontFamily: 'Manrope, sans-serif', fontSize: 'clamp(1.9rem, 3.6vw, 3.2rem)', fontWeight: 700, lineHeight: 1.1, letterSpacing: '-0.02em', color: 'var(--navy)', margin: '0 0 2.5rem', maxWidth: 760 }}>
          {tr('Où en est votre entrepôt ?', 'Where does your warehouse stand?')}
        </h2>
        <div className="etapes-grid">
          <img src={last.img} alt={last.alt} width={1600} height={900} loading="lazy" decoding="async" style={{ aspectRatio: '16 / 9', objectFit: 'cover' }} />
          <div>
            <ol style={{ listStyle: 'none', margin: 0, padding: 0 }}>
              {steps.map((s, i) => (
                <li key={s.img} style={{ display: 'grid', gridTemplateColumns: '2.25rem minmax(0, 1fr)', borderTop: '1px solid var(--border)', padding: '1.25rem 0' }}>
                  <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '1.15rem', fontWeight: 700, color: 'var(--blue-bright)' }}>{i + 1}</span>
                  <div>
                    <h3 style={{ fontFamily: 'Manrope, sans-serif', fontSize: '1.15rem', fontWeight: 700, lineHeight: 1.35, color: 'var(--navy)', margin: '0 0 0.4rem' }}>{s.title}</h3>
                    <p style={{ fontSize: '1rem', lineHeight: 1.65, color: 'var(--mid)', margin: 0 }}>{s.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Link to={href('/diagnostic-supply-chain')} className="btn-primary" style={{ marginTop: '1.5rem' }}>
              {tr('Faire mon diagnostic →', 'Get my diagnosis →')}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
