import { useState } from "react";
import { Server, Database, Briefcase, ChevronDown, ChevronUp, CheckCircle2, Circle, BookOpen, ExternalLink } from "lucide-react";
import Layout from "@/components/Layout";
import SectionTitle from "@/components/SectionTitle";
import { cn } from "@/lib/utils";

type ProjectLink = { label: string; href: string };
type AC = { id: string; label: string; mastered?: boolean; justification?: string; projects?: ProjectLink[] };
type Situation = { label: string };
type Level = { id: string; title: string; semester: string; acs: AC[] };
type Competence = {
  id: number;
  color: string;
  bgColor: string;
  borderColor: string;
  glowColor: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  keypoints: string[];
  situations: Situation[];
  levels: Level[];
};

const competences: Competence[] = [
  {
    id: 3,
    color: "text-amber-400",
    bgColor: "bg-amber-400/10",
    borderColor: "border-amber-400/30",
    glowColor: "shadow-amber-400/20",
    icon: <Server className="h-6 w-6" />,
    title: "Administrer des systèmes informatiques communicants complexes",
    description:
      "Installer, configurer, mettre à disposition, maintenir en conditions opérationnelles des infrastructures, des services et des réseaux et optimiser le système informatique d'une organisation.",
    keypoints: [
      "En sécurisant le système d'information",
      "En appliquant les normes en vigueur et les bonnes pratiques architecturales et de sécurité",
      "En offrant une qualité de service optimale",
      "En assurant la continuité d'activité",
    ],
    situations: [
      { label: "Déployer une nouvelle architecture technique" },
      { label: "Améliorer une infrastructure existante" },
      { label: "Sécuriser les applications et les services" },
    ],
    levels: [
      {
        id: "c3-n1",
        title: "Installer et configurer un poste de travail",
        semester: "Niveau 1",
        acs: [
          {
            id: "AC3-1.1",
            label: "Identifier les différents composants (matériels et logiciels) d'un système numérique",
            mastered: true,
            justification: "Au fil de mes cours et TP en première année de BUT informatique, j'ai appris à identifier les composants matériels (processeur, mémoire, carte réseau) et les logiciels systèmes (noyau, shell, gestionnaires de paquets). L'utilisation régulière de Linux en cours et en TP m'a permis de manipuler ces éléments concrètement.",
          },
          {
            id: "AC3-1.2",
            label: "Utiliser les fonctionnalités de base d'un système multitâches / multiutilisateurs",
            mastered: true,
            justification: "J'ai utilisé des systèmes Unix-like en ligne de commande tout au long de ma formation, en gérant les droits d'accès (chmod, chown) et les processus (ps, kill). Ces compétences ont été mises en pratique dans plusieurs projets nécessitant un environnement Linux.",
          },
          {
            id: "AC3-1.3",
            label: "Installer et configurer un système d'exploitation et des outils de développement",
            mastered: true,
            justification: "J'ai installé moi-même des distributions Linux (Ubuntu) sur machines virtuelles via VirtualBox durant ma formation. J'ai également configuré des environnements de développement complets avec des outils comme Git, PHPStorm, IntelliJ IDEA et Docker.",
          },
          {
            id: "AC3-1.4",
            label: "Configurer un poste de travail dans un réseau d'entreprise",
            mastered: true,
            justification: "Cette compétence a été abordée en cours et en TP lors de travaux pratiques sur la configuration réseau (adresses IP, DNS, passerelles). J'ai appliqué ces notions directement sur les postes de travail de l'IUT.",
          },
        ],
      },
      {
        id: "c3-n2",
        title: "Déployer des services dans une architecture réseau",
        semester: "Niveau 2",
        acs: [
          {
            id: "AC3-2.1",
            label: "Concevoir et développer des applications communicantes",
            mastered: true,
            justification: "J'ai développé des applications web avec communication front-end / back-end (requêtes HTTP, échanges avec une base de données). Mes projets web de S3 et S4 exploitent tous ces architectures communicantes (PHP + MySQL).",
            projects: [
              { label: "Projet Développement Web S3", href: "/projects/sae-web-s3" },
              { label: "Projet Développement Web S4", href: "/projects/sae-web-s4" },
            ],
          },
          {
            id: "AC3-2.2",
            label: "Utiliser des serveurs et des services réseaux virtualisés",
            mastered: true,
            justification: "J'ai utilisé Docker tout au long de ma formation pour créer des environnements de développement isolés (serveur Apache, MySQL, PhpMyAdmin). J'ai mis en place des fichiers Docker Compose dans mes projets web pour orchestrer ces services.",
            projects: [
              { label: "Projet Développement Web S3", href: "/projects/sae-web-s3" },
            ],
          },
          {
            id: "AC3-2.3",
            label: "Sécuriser les services et données d'un système",
            mastered: false,
          },
        ],
      },
    ],
  },

  {
    id: 4,
    color: "text-emerald-400",
    bgColor: "bg-emerald-400/10",
    borderColor: "border-emerald-400/30",
    glowColor: "shadow-emerald-400/20",
    icon: <Database className="h-6 w-6" />,
    title: "Gérer des données de l'information",
    description:
      "Concevoir, gérer, administrer et exploiter les données de l'entreprise et mettre à disposition toutes les informations pour un bon pilotage de l'entreprise.",
    keypoints: [
      "En respectant les réglementations sur le respect de la vie privée et la protection des données personnelles",
      "En respectant les enjeux économiques, sociétaux et écologiques de l'utilisation du stockage de données",
      "En s'appuyant sur des bases mathématiques",
      "En assurant la cohérence et la qualité",
    ],
    situations: [
      { label: "Lancer un nouveau projet" },
      { label: "Sécuriser des données" },
      { label: "Exploiter des données pour la prise de décisions" },
    ],
    levels: [
      {
        id: "c4-n1",
        title: "Concevoir et mettre en place une base de données à partir d'un cahier des charges client",
        semester: "Niveau 1",
        acs: [
          {
            id: "AC4-1.1",
            label: "Mettre à jour et interroger une base de données relationnelle (en requêtes directes ou à travers une application)",
            mastered: true,
            justification: "J'ai écrit et optimisé de nombreuses requêtes SQL (SELECT, INSERT, UPDATE, DELETE, jointures) dans mes projets. Le projet Noodle (S4) m'a notamment amené à analyser et corriger des requêtes SQL défaillantes dans une base de données existante.",
            projects: [
              { label: "Projet Développement Web S3", href: "/projects/sae-web-s3" },
              { label: "Projet Développement Web S4", href: "/projects/sae-web-s4" },
            ],
          },
          {
            id: "AC4-1.2",
            label: "Visualiser des données",
            mastered: true,
            justification: "J'ai conçu des interfaces permettant de visualiser les résultats de votes et sondages sous forme de graphiques et tableaux dynamiques dans mes projets web.",
            projects: [
              { label: "Projet Développement Web S3", href: "/projects/sae-web-s3" },
            ],
          },
          {
            id: "AC4-1.3",
            label: "Concevoir une base de données relationnelle à partir d'un cahier des charges",
            mastered: true,
            justification: "J'ai modélisé le schéma de base de données de mes projets web à partir d'un cahier des charges : analyse des besoins, création des entités, définition des relations et des clés. Le projet S4 m'a aussi permis de restructurer un schéma existant présentant des défauts.",
            projects: [
              { label: "Projet Développement Web S3", href: "/projects/sae-web-s3" },
              { label: "Projet Développement Web S4", href: "/projects/sae-web-s4" },
            ],
          },
        ],
      },
      {
        id: "c4-n2",
        title: "Optimiser une base de données, interagir avec une application et mettre en œuvre la sécurité",
        semester: "Niveau 2",
        acs: [
          {
            id: "AC4-2.1",
            label: "Optimiser les modèles de données de l'entreprise",
            mastered: true,
            justification: "Le projet Noodle (S4) m'a directement confronté à l'optimisation d'un modèle de données existant : restructuration des tables, normalisation, correction des dépendances fonctionnelles et amélioration des requêtes pour la performance.",
            projects: [
              { label: "Projet Développement Web S4", href: "/projects/sae-web-s4" },
            ],
          },
          {
            id: "AC4-2.2",
            label: "Assurer la confidentialité des données (intégrité et sécurité)",
            mastered: false,
          },
          {
            id: "AC4-2.3",
            label: "Organiser la restitution de données à travers la programmation et la visualisation",
            mastered: true,
            justification: "J'ai mis en place des vues dynamiques pour restituer des données de vote et de sondage aux utilisateurs, avec des pages de résultats structurées. La Nuit de l'Info m'a également invité à présenter de l'information de manière pédagogique et visuelle.",
            projects: [
              { label: "Projet Développement Web S3", href: "/projects/sae-web-s3" },
              { label: "Nuit de l'Info 2025", href: "/projects/nuit-info-2025" },
            ],
          },
          {
            id: "AC4-2.4",
            label: "Manipuler des données hétérogènes",
            mastered: false,
          },
        ],
      },
    ],
  },

  {
    id: 5,
    color: "text-violet-400",
    bgColor: "bg-violet-400/10",
    borderColor: "border-violet-400/30",
    glowColor: "shadow-violet-400/20",
    icon: <Briefcase className="h-6 w-6" />,
    title: "Conduire un projet",
    description:
      "Satisfaire les besoins des utilisateurs au regard de la chaîne de valeur du client, organiser et piloter un projet informatique avec des méthodes classiques ou agiles.",
    keypoints: [
      "En communiquant efficacement avec les différents acteurs d'un projet",
      "En respectant les règles juridiques et les normes en vigueur",
      "En sensibilisant à une gestion éthique, responsable, durable et interculturelle",
      "En adoptant une démarche proactive, créative et critique",
    ],
    situations: [
      { label: "Lancer un nouveau projet" },
      { label: "Piloter le maintien d'un projet en condition opérationnelle" },
      { label: "Faire évoluer un système d'information" },
    ],
    levels: [
      {
        id: "c5-n1",
        title: "Identifier les besoins métiers des clients et des utilisateurs",
        semester: "Niveau 1",
        acs: [
          {
            id: "AC5-1.1",
            label: "Appréhender les besoins du client et de l'utilisateur",
            mastered: true,
            justification: "Dans le cadre du projet S3, j'ai travaillé avec un enseignant jouant le rôle de client. J'ai participé à l'analyse du cahier des charges, identifié les besoins fonctionnels et formulé des questions pour lever les ambiguïtés avant le développement.",
            projects: [
              { label: "Projet Développement Web S3", href: "/projects/sae-web-s3" },
            ],
          },
          {
            id: "AC5-1.2",
            label: "Mettre en place les outils de gestion de projet",
            mastered: true,
            justification: "J'ai utilisé des outils de gestion de projet dans mes projets : backlog Scrum, tableaux Kanban, Git/GitHub pour le versioning et les revues de code, et des outils de suivi des tâches en équipe.",
            projects: [
              { label: "Projet Développement Web S3", href: "/projects/sae-web-s3" },
              { label: "Code Game Jam 2025", href: "/projects/code-game-jam-2025" },
              { label: "Code Game Jam 2026", href: "/projects/code-game-jam-2026"},
            ],
          },
          {
            id: "AC5-1.3",
            label: "Identifier les acteurs et les différentes phases d'un cycle de développement",
            mastered: true,
            justification: "J'ai mis en pratique les phases du cycle de développement logiciel (analyse, conception, développement, test, livraison) dans mes projets académiques, avec une équipe jouant différents rôles (développeur, testeur, chef de projet).",
            projects: [
              { label: "Projet Développement Web S3", href: "/projects/sae-web-s3" },
              { label: "Code Game Jam 2025", href: "/projects/code-game-jam-2025" },
              { label: "Code Game Jam 2026", href: "/projects/code-game-jam-2026"},
            ],
          },
        ],
      },
      {
        id: "c5-n2",
        title: "Appliquer une démarche de suivi de projet en fonction des besoins métiers des clients et des utilisateurs",
        semester: "Niveau 2",
        acs: [
          {
            id: "AC5-2.1",
            label: "Identifier les processus présents dans une organisation en vue d'améliorer les systèmes d'information",
            mastered: true,
            justification: "Lors du projet Noodle (S4), j'ai analysé le code et les processus d'une application existante pour identifier ses dysfonctionnements. Cette analyse m'a permis de proposer et d'implémenter des améliorations structurées.",
            projects: [
              { label: "Projet Développement Web S4", href: "/projects/sae-web-s4" },
            ],
          },
          {
            id: "AC5-2.2",
            label: "Formaliser les besoins du client et de l'utilisateur",
            mastered: true,
            justification: "J'ai formalisé les besoins clients via des user stories et un cahier des charges lors du projet S3. Cette formalisation a guidé le développement tout au long du projet et servi de référence lors des réunions d'avancement.",
            projects: [
              { label: "Projet Développement Web S3", href: "/projects/sae-web-s3" },
            ],
          },
          {
            id: "AC5-2.3",
            label: "Identifier les critères de faisabilité d'un projet informatique",
            mastered: true,
            justification: "Dans mes projets en équipe, j'ai participé à l'évaluation de la faisabilité technique et temporelle : estimation des charges, identification des risques et ajustement du périmètre selon les contraintes du projet.",
            projects: [
              { label: "Projet Développement Web S3", href: "/projects/sae-web-s3" },
              { label: "Projet Développement Web S4", href: "/projects/sae-web-s4" },
            ],
          },
          {
            id: "AC5-2.4",
            label: "Définir et mettre en œuvre une démarche de suivi de projet",
            mastered: false,
          },
        ],
      },
    ],
  },
];

const ACItem = ({ ac, color }: { ac: AC; color: string }) => (
  <li className="py-3 border-b border-border/30 last:border-0">
    <div className="flex items-start gap-3">
      <span className="mt-0.5 shrink-0">
        {ac.mastered ? (
          <CheckCircle2 className={cn("h-4 w-4", color)} />
        ) : (
          <Circle className="h-4 w-4 text-muted-foreground/40" />
        )}
      </span>
      <div className="flex-1 min-w-0">
        <span
          className={cn(
            "text-sm leading-relaxed transition-colors",
            ac.mastered ? "text-foreground" : "text-muted-foreground"
          )}
        >
          <span className={cn("font-mono text-xs mr-2 opacity-60", color)}>{ac.id}</span>
          {ac.label}
        </span>

        {ac.mastered && ac.justification && (
          <div className="mt-2 pl-1 border-l-2 border-border/40">
            <p className="text-xs text-muted-foreground leading-relaxed italic">
              {ac.justification}
            </p>
            {ac.projects && ac.projects.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-1.5">
                {ac.projects.map((p) => (
                  <a
                    key={p.href}
                    href={p.href}
                    className={cn(
                      "inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full transition-colors",
                      "bg-border/30 hover:bg-border/60 text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <ExternalLink className="h-3 w-3 shrink-0" />
                    {p.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  </li>
);

const LevelCard = ({
  level,
  color,
  bgColor,
  borderColor,
  isLast,
}: {
  level: Level;
  color: string;
  bgColor: string;
  borderColor: string;
  isLast: boolean;
}) => {
  const [open, setOpen] = useState(false);
  const masteredCount = level.acs.filter((a) => a.mastered).length;
  const total = level.acs.length;
  const pct = Math.round((masteredCount / total) * 100);

  return (
    <div className={cn("glass rounded-xl border transition-all duration-300", borderColor, isLast && "opacity-80")}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between gap-4 p-5 text-left"
        aria-expanded={open}
      >
        <div className="flex-1 space-y-1">
          <p className={cn("text-xs font-mono uppercase tracking-widest", color)}>{level.semester}</p>
          <h4 className="font-semibold text-foreground text-sm md:text-base leading-snug">{level.title}</h4>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <div className={cn("hidden sm:flex flex-col items-end")}>
            <span className={cn("text-sm font-bold font-mono", color)}>
              {masteredCount}/{total}
            </span>
            <div className="w-20 h-1.5 rounded-full bg-border/50 mt-1">
              <div
                className={cn("h-full rounded-full transition-all duration-500", bgColor.replace("/10", "/80"))}
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
          {open ? (
            <ChevronUp className={cn("h-5 w-5", color)} />
          ) : (
            <ChevronDown className={cn("h-5 w-5 text-muted-foreground")} />
          )}
        </div>
      </button>

      {open && (
        <div className="px-5 pb-5">
          <ul className="space-y-0.5">
            {level.acs.map((ac) => (
              <ACItem key={ac.id} ac={ac} color={color} />
            ))}
          </ul>
          <div className="sm:hidden mt-3 flex items-center gap-2">
            <div className="flex-1 h-1.5 rounded-full bg-border/50">
              <div
                className={cn("h-full rounded-full", bgColor.replace("/10", "/80"))}
                style={{ width: `${pct}%` }}
              />
            </div>
            <span className={cn("text-xs font-mono", color)}>{masteredCount}/{total}</span>
          </div>
        </div>
      )}
    </div>
  );
};

const CompetenceCard = ({ comp }: { comp: Competence }) => {
  const allACs = comp.levels.flatMap((l) => l.acs);
  const masteredTotal = allACs.filter((a) => a.mastered).length;
  const total = allACs.length;

  return (
    <article className="space-y-6 animate-slide-up">
      <div className={cn("glass rounded-2xl border p-6 md:p-8", comp.borderColor)}>
        <div className="flex flex-wrap items-start gap-4">
          <div className={cn("p-3 rounded-xl shrink-0", comp.bgColor)}>
            <span className={comp.color}>{comp.icon}</span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className={cn("font-mono text-xs uppercase tracking-widest font-bold px-2 py-0.5 rounded", comp.bgColor, comp.color)}>
                Compétence {comp.id}
              </span>
              <span className={cn("font-mono text-xs text-muted-foreground")}>Niveau 2</span>
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-foreground leading-tight mb-3">
              {comp.title}
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed">{comp.description}</p>
          </div>
        </div>

        <div className="mt-6 grid md:grid-cols-2 gap-4">
          <div>
            <h3 className={cn("text-xs font-mono uppercase tracking-widest mb-3", comp.color)}>Modalités</h3>
            <ul className="space-y-1.5">
              {comp.keypoints.map((kp, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className={cn("mt-1 shrink-0 h-1.5 w-1.5 rounded-full", comp.bgColor.replace("/10", "/60"))} />
                  {kp}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className={cn("text-xs font-mono uppercase tracking-widest mb-3", comp.color)}>Situations professionnelles</h3>
            <ul className="space-y-1.5">
              {comp.situations.map((s, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className={cn("mt-1 shrink-0 h-1.5 w-1.5 rounded-full", comp.bgColor.replace("/10", "/60"))} />
                  {s.label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-border/30 flex items-center gap-4">
          <p className="text-xs text-muted-foreground">Progression globale</p>
          <div className="flex-1 h-2 rounded-full bg-border/50">
            <div
              className={cn("h-full rounded-full transition-all duration-700", comp.bgColor.replace("/10", "/80"))}
              style={{ width: `${Math.round((masteredTotal / total) * 100)}%` }}
            />
          </div>
          <span className={cn("font-mono text-sm font-bold whitespace-nowrap", comp.color)}>
            {masteredTotal} / {total} AC
          </span>
        </div>
      </div>

      <div className="space-y-3 pl-2 md:pl-6 border-l-2 border-border/30">
        {comp.levels.map((level, i) => (
          <LevelCard
            key={level.id}
            level={level}
            color={comp.color}
            bgColor={comp.bgColor}
            borderColor={comp.borderColor}
            isLast={i === comp.levels.length - 1}
          />
        ))}
      </div>
    </article>
  );
};

const PortfolioApprentissage = () => {
  const allACs = competences.flatMap((c) => c.levels.flatMap((l) => l.acs));
  const masterGlobal = allACs.filter((a) => a.mastered).length;
  const totalGlobal = allACs.length;

  return (
    <Layout>
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-violet-500/8 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: "2s" }} />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4 animate-fade-in">
              <div className="p-2 bg-primary/10 rounded-lg">
                <BookOpen className="h-5 w-5 text-primary" />
              </div>
              <span className="font-mono text-primary text-sm uppercase tracking-widest">Portfolio d'apprentissage</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 animate-slide-up" style={{ animationDelay: "100ms" }}>
              Référentiel de compétences
              <br />
              <span className="text-gradient">BUT Informatique</span>
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed animate-slide-up" style={{ animationDelay: "200ms" }}>
              Suivi de ma progression sur les trois compétences du référentiel national qui s'arrêtent
              au <strong className="text-foreground">niveau 2</strong> dans mon parcours RACDV.
              Chaque apprentissage critique (AC) est renseigné selon mon niveau de maîtrise actuel.
            </p>

            <div className="mt-8 flex flex-wrap gap-4 animate-slide-up" style={{ animationDelay: "300ms" }}>
              {competences.map((c) => {
                const acs = c.levels.flatMap((l) => l.acs);
                const done = acs.filter((a) => a.mastered).length;
                return (
                  <div key={c.id} className={cn("glass rounded-xl px-4 py-3 border flex items-center gap-3", c.borderColor)}>
                    <span className={c.color}>{c.icon}</span>
                    <div>
                      <p className={cn("text-xs font-mono", c.color)}>Compétence {c.id}</p>
                      <p className="text-sm font-semibold">
                        {done}/{acs.length} AC
                      </p>
                    </div>
                  </div>
                );
              })}
              <div className="glass rounded-xl px-4 py-3 border border-primary/30 flex items-center gap-3">
                <div className="p-1.5 bg-primary/10 rounded-lg">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs font-mono text-primary">Total maîtrisé</p>
                  <p className="text-sm font-semibold">{masterGlobal}/{totalGlobal} AC</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-8">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              <span>Apprentissage critique maîtrisé</span>
            </div>
            <div className="flex items-center gap-2">
              <Circle className="h-4 w-4 text-muted-foreground/40" />
              <span>En cours / à acquérir</span>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container mx-auto px-6 space-y-16">
          {competences.map((comp, i) => (
            <div key={comp.id} className="animate-slide-up" style={{ animationDelay: `${i * 100}ms` }}>
              <CompetenceCard comp={comp} />
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 bg-card/30">
        <div className="container mx-auto px-6">
          <div className="glass rounded-2xl p-8 max-w-2xl mx-auto text-center border border-primary/20">
            <div className="p-3 bg-primary/10 rounded-xl w-fit mx-auto mb-4">
              <BookOpen className="h-6 w-6 text-primary" />
            </div>
            <h2 className="text-xl font-bold mb-2">À propos de ce portfolio</h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Ce portfolio d'apprentissage est basé sur le <strong className="text-foreground">référentiel national du BUT Informatique</strong>.
              Les compétences 3, 4 et 5 ne vont que jusqu'au niveau 2 dans mon parcours&nbsp;
              <strong className="text-foreground">RACDV</strong> (Réalisation d'Applications : Conception, Développement et Validation).
              La progression affichée reflète mon état de maîtrise en fin de 2ème année.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default PortfolioApprentissage;
