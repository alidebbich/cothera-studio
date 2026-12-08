// @polsia:user-owned — Single unified i18n dictionary for FR (master), EN, and AR (MSA).
// Every visible string, meta tag, legal clause, form label, and WhatsApp prefill lives here.

import type { ContactProjectType } from '@/lib/business/services';

export type Lang = 'fr' | 'en' | 'ar';

export interface LegalClause {
  title: string;
  body: string;
}

export interface NeedOption {
  id: 'website' | 'app' | 'seo' | 'branding' | 'booking' | 'video' | 'other';
  label: string;
  tailoredLine: string;
  whatsappPrefill: string;
}

export interface HarbourCrate {
  id: string;
  crateTag: string;
  title: string;
  summary: string;
  bullets: string[];
  whatsappPrefill: string;
}

export interface TranslationBundle {
  lang: Lang;
  dir: 'ltr' | 'rtl';
  meta: {
    homeTitle: string;
    homeDescription: string;
    privacyTitle: string;
    privacyDescription: string;
    termsTitle: string;
    termsDescription: string;
    legalNoticeTitle: string;
    legalNoticeDescription: string;
    faqTitle: string;
    faqDescription: string;
  };
  a11y: {
    skipToContent: string;
    mainNavLabel: string;
    langSwitcherLabel: string;
    footerNavLabel: string;
    backHome: string;
  };
  brand: {
    name: string;
    shortName: string;
    pronunciationParts: {
      before: string;
      stressed: string;
      after: string;
    };
    pronunciationTooltip: string;
    pronunciationPlayLabel: string;
    pronunciationStopLabel: string;
  };
  nav: {
    services: string;
    demo: string;
    process: string;
    quote: string;
    why: string;
    faq: string;
    contact: string;
    whatsappCta: string;
  };
  preloader: {
    skip: string;
    tagline: string;
  };
  cinema: {
    scrollCue: string;
    archLabel: string;
    nightReturnEyebrow: string;
  };
  whatsapp: {
    prefillMessage: string;
    floatingLabel: string;
    heroCta: string;
    contactCta: string;
  };
  hero: {
    eyebrow: string;
    h1: string;
    sub: string;
    servicesCta: string;
    contactFallbackCta: string;
    harbourNote: string;
  };
  needSelector: {
    eyebrow: string;
    heading: string;
    ctaButton: string;
    items: NeedOption[];
  };
  crates: {
    eyebrow: string;
    heading: string;
    intro: string;
    openAction: string;
    closeAction: string;
    crateWhatsappCta: string;
    otherIdeaLine: string;
    otherIdeaCta: string;
    otherIdeaPrefill: string;
    firstPreviewTeaser: string;
    items: HarbourCrate[];
  };
  demo: {
    eyebrow: string;
    heading: string;
    intro: string;
    badgeLiveDemo: string;
    badgeVerticalExample: string;
    caption: string;
    externalButton: string;
    mediaAlt: string;
    adminTitle: string;
    adminHint: string;
    itemLabelCaption: string;
    itemExampleName: string;
    itemNoteCaption: string;
    itemDefaultNote: string;
    priceInputLabel: string;
    currency: string;
    availabilityLabel: string;
    availableText: string;
    soldOutText: string;
    previewHeader: string;
    previewCafeName: string;
    previewQrHint: string;
  };
  process: {
    eyebrow: string;
    heading: string;
    steps: Array<{
      number: string;
      title: string;
      description: string;
    }>;
    paymentLine: string;
  };
  quote: {
    eyebrow: string;
    heading: string;
    summary: string;
    points: string[];
    whatsappCta: string;
    whatsappPrefill: string;
    formCta: string;
  };
  why: {
    eyebrow: string;
    heading: string;
    story: string;
    locationLine: string;
  };
  faq: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: Array<{
      id: string;
      question: string;
      answer: string;
    }>;
    pageCtaTitle: string;
    pageCtaButton: string;
  };
  contact: {
    eyebrow: string;
    heading: string;
    intro: string;
    primaryChannelLabel: string;
    phoneLabel: string;
    emailLabel: string;
    formHeading: string;
    formSub: string;
    fields: {
      name: string;
      email: string;
      projectType: string;
      projectTypePlaceholder: string;
      phoneOrBudget: string;
      phoneOrBudgetOptional: string;
      phoneOrBudgetHint: string;
      message: string;
    };
    projectTypes: Record<ContactProjectType, string>;
    submitLabel: string;
    submittingLabel: string;
    privacyHintPrefix: string;
    privacyHintLink: string;
    successEyebrow: string;
    successTitle: string;
    successBody: string;
    toastSuccess: string;
    toastError: string;
    errors: {
      name_min: string;
      name_max: string;
      email_invalid: string;
      project_type_required: string;
      budget_max: string;
      message_min: string;
      message_max: string;
    };
  };
  footer: {
    tagline: string;
    location: string;
    legalLinks: {
      privacy: string;
      terms: string;
      legalNotice: string;
      faq: string;
    };
  };
  legalPages: {
    privacy: {
      eyebrow: string;
      title: string;
      harbourWord: string;
      clauses: LegalClause[];
      labels: {
        retention: string;
        hosting: string;
        contact: string;
      };
    };
    terms: {
      eyebrow: string;
      title: string;
      harbourWord: string;
      clauses: LegalClause[];
      labels: {
        delivery: string;
        revisions: string;
        hosting: string;
      };
    };
    legalNotice: {
      eyebrow: string;
      title: string;
      harbourWord: string;
      publisherTitle: string;
      hostingTitle: string;
      pendingNote: string;
      labels: {
        legalName: string;
        legalStatus: string;
        address: string;
        taxId: string;
        email: string;
        phone: string;
        hostingProvider: string;
      };
      intellectualPropertyTitle: string;
      intellectualPropertyBody: string;
    };
  };
}

export const translations: Record<Lang, TranslationBundle> = {
  fr: {
    lang: 'fr',
    dir: 'ltr',
    meta: {
      homeTitle: 'Cothéra Studio — Studio de conception web et développement digital en Tunisie',
      homeDescription:
        'Sites, applications web et mobile, réservation en ligne, SEO, identité visuelle et contenu vidéo : tout ce qu’il faut pour faire exister votre projet en ligne.',
      privacyTitle: 'Politique de confidentialité',
      privacyDescription:
        'Comment Cothéra Studio collecte et traite les demandes envoyées depuis le formulaire de contact, conformément à la loi tunisienne 2004-63.',
      termsTitle: 'Conditions générales de service',
      termsDescription:
        'Conditions générales encadrant la conception de sites, d’applications, de SEO et de supports visuels par Cothéra Studio.',
      legalNoticeTitle: 'Mentions légales',
      legalNoticeDescription: 'Informations légales et hébergement du site Cothéra Studio.',
      faqTitle: 'Questions fréquentes',
      faqDescription:
        'Réponses claires sur les délais, devis sur mesure, applications, maintenance, paiement par étapes et révisions.',
    },
    a11y: {
      skipToContent: 'Aller au contenu principal',
      mainNavLabel: 'Navigation principale',
      langSwitcherLabel: 'Choisir la langue',
      footerNavLabel: 'Pages légales et questions fréquentes',
      backHome: 'Retour à l’accueil',
    },
    brand: {
      name: 'Cothéra Studio',
      shortName: 'Cothéra',
      pronunciationParts: {
        before: 'ko · ',
        stressed: 'té',
        after: ' · ra',
      },
      pronunciationTooltip: 'Cothon : le port circulaire de Carthage',
      pronunciationPlayLabel: 'Écouter la prononciation de Cothéra',
      pronunciationStopLabel: 'Arrêter l’audio',
    },
    nav: {
      services: 'Services',
      demo: 'Démos & concepts',
      process: 'Comment on travaille',
      quote: 'Devis',
      why: 'Le studio',
      faq: 'FAQ',
      contact: 'Contact',
      whatsappCta: 'WhatsApp',
    },
    preloader: {
      skip: 'Passer l’intro',
      tagline: 'Port circulaire · Carthage',
    },
    cinema: {
      scrollCue: 'Défiler pour entrer dans le port',
      archLabel: 'Passage vers l’atelier du port',
      nightReturnEyebrow: 'Sortie du port · Nuit sur le bassin',
    },
    whatsapp: {
      prefillMessage: 'Bonjour Cothéra Studio, j’ai un projet digital à vous présenter.',
      floatingLabel: 'Écrire sur WhatsApp',
      heroCta: 'Écrire sur WhatsApp',
      contactCta: 'Écrire sur WhatsApp',
    },
    hero: {
      eyebrow: 'COTHÉRA STUDIO · TUNISIE',
      h1: 'Chaque projet digital trouve son port.',
      sub: 'Sites, applications, SEO, identité visuelle : tout ce qu’il faut pour faire exister votre projet en ligne, conçu et livré rapidement.',
      servicesCta: 'Voir ce qu’on fait',
      contactFallbackCta: 'Demander un devis',
      harbourNote: 'Pour entreprises, startups, marques et agences',
    },
    needSelector: {
      eyebrow: 'Orientation directe',
      heading: 'De quoi avez-vous besoin ?',
      ctaButton: 'En discuter sur WhatsApp',
      items: [
        {
          id: 'website',
          label: 'Site web',
          tailoredLine:
            'Site vitrine, page de conversion ou boutique rapide : conçu sur mesure et prêt pour mobile et Google.',
          whatsappPrefill: 'Bonjour Cothéra Studio, j’ai besoin d’un site web pour mon activité.',
        },
        {
          id: 'app',
          label: 'Application',
          tailoredLine:
            'Application web ou mobile sur mesure, espace client ou outil interne pensé pour vos utilisateurs.',
          whatsappPrefill: 'Bonjour Cothéra Studio, j’ai un projet d’application web ou mobile.',
        },
        {
          id: 'seo',
          label: 'SEO',
          tailoredLine:
            'Visibilité Google locale et nationale : structure technique propre, fiches Google et pages optimisées.',
          whatsappPrefill:
            'Bonjour Cothéra Studio, je souhaite améliorer mon SEO et ma visibilité sur Google.',
        },
        {
          id: 'branding',
          label: 'Logo & identité',
          tailoredLine:
            'Un logo mémorable, une direction typographique et une palette cohérente prête pour le web et les réseaux.',
          whatsappPrefill:
            'Bonjour Cothéra Studio, je cherche un logo et une identité visuelle pour ma marque.',
        },
        {
          id: 'booking',
          label: 'Réservation en ligne',
          tailoredLine:
            'Prise de rendez-vous, réservations et tableau de bord simple pour gérer votre activité depuis votre téléphone.',
          whatsappPrefill:
            'Bonjour Cothéra Studio, je veux mettre en place un système de réservation en ligne.',
        },
        {
          id: 'video',
          label: 'Montage vidéo',
          tailoredLine:
            'Reels, vidéos courtes, habillage et visuels nets pour capter l’attention sur Instagram et les réseaux.',
          whatsappPrefill:
            'Bonjour Cothéra Studio, j’ai besoin de montage vidéo et de visuels pour mon contenu.',
        },
        {
          id: 'other',
          label: 'Autre idée',
          tailoredLine:
            'Automatisation, correction d’un site existant ou projet spécifique : expliquez votre besoin en quelques mots.',
          whatsappPrefill:
            'Bonjour Cothéra Studio, j’ai une autre idée ou un besoin digital sur mesure.',
        },
      ],
    },
    crates: {
      eyebrow: 'Ce que nous construisons',
      heading: 'Six caisses de quai, un studio complet.',
      intro:
        'Sites web, applications, réservation, SEO, identité visuelle et contenu : sélectionnez une caisse pour voir ce qui est livré.',
      openAction: 'Ouvrir',
      closeAction: 'Fermer',
      crateWhatsappCta: 'En parler sur WhatsApp',
      otherIdeaLine: 'Autre idée ? Racontez-la nous.',
      otherIdeaCta: 'Décrire mon besoin sur WhatsApp',
      otherIdeaPrefill:
        'Bonjour Cothéra Studio, j’ai une autre idée de projet digital à vous raconter.',
      firstPreviewTeaser: 'Chaque projet reçoit un premier aperçu offert avant tout paiement.',
      items: [
        {
          id: 'websites',
          crateTag: 'Caisse 01',
          title: 'Sites & boutiques en ligne',
          summary: 'Des sites rapides et clairs pour présenter votre activité ou vendre en ligne.',
          bullets: [
            'Site vitrine, page de lancement ou boutique e-commerce légère',
            'Adaptation mobile soignée et temps de chargement rapides',
            'Connexion directe vers WhatsApp, formulaires ou prise de contact',
            'Reprise, refonte ou correction de site existant',
          ],
          whatsappPrefill:
            'Bonjour Cothéra Studio, je veux en savoir plus sur la création de sites & boutiques en ligne.',
        },
        {
          id: 'apps',
          crateTag: 'Caisse 02',
          title: 'Applications web & mobile',
          summary: 'Des outils sur mesure, plateformes métier et applications iOS / Android.',
          bullets: [
            'Applications web interactives (React / Next.js) et interfaces d’administration',
            'Applications mobiles pensées pour un usage fluide au quotidien',
            'Authentification, bases de données et connexions API sur mesure',
            'Débuggage, optimisation et ajout de fonctionnalités sur produit existant',
          ],
          whatsappPrefill:
            'Bonjour Cothéra Studio, je souhaite discuter d’une application web ou mobile.',
        },
        {
          id: 'booking',
          crateTag: 'Caisse 03',
          title: 'Systèmes de réservation & tableaux de bord',
          summary: 'Centralisez vos créneaux, commandes ou menus depuis votre téléphone.',
          bullets: [
            'Calendrier de rendez-vous ou réservation en ligne sans friction',
            'Tableau de bord privé pour modifier prix, stocks ou horaires en un clic',
            'Alertes automatiques par email ou suivi structuré des demandes',
            'Interface pensée pour être gérée sans compétence technique',
          ],
          whatsappPrefill:
            'Bonjour Cothéra Studio, je m’intéresse aux systèmes de réservation et tableaux de bord.',
        },
        {
          id: 'seo',
          crateTag: 'Caisse 04',
          title: 'SEO & visibilité Google',
          summary: 'Aidez vos clients à vous trouver sur Google et Google Maps.',
          bullets: [
            'Optimisation de votre fiche Google Business Profile',
            'Structure HTML, balises méta, données structurées et performance technique',
            'SEO local ciblé sur votre secteur et votre zone en Tunisie ou ailleurs',
            'Correction des blocages qui freinent l’indexation du site',
          ],
          whatsappPrefill:
            'Bonjour Cothéra Studio, je voudrais améliorer mon SEO et ma visibilité Google.',
        },
        {
          id: 'branding',
          crateTag: 'Caisse 05',
          title: 'Logo & identité visuelle',
          summary: 'Une image nette, reconnaissable et cohérente sur tous vos supports.',
          bullets: [
            'Création de logotype original et déclinaisons (clair, sombre, icône)',
            'Choix des couleurs et typographies adaptées à votre positionnement',
            'Kit visuel prêt pour Instagram, votre site et vos présentations',
            'Fichiers sources vectoriels propres prêts à l’usage',
          ],
          whatsappPrefill:
            'Bonjour Cothéra Studio, j’ai besoin d’un logo et d’une identité visuelle.',
        },
        {
          id: 'content',
          crateTag: 'Caisse 06',
          title: 'Montage & contenu (vidéo, visuels)',
          summary: 'Des vidéos dynamiques et visuels propres pour nourrir votre présence.',
          bullets: [
            'Montage de vidéos courtes pour Instagram Reels, TikTok ou YouTube',
            'Titrage, rythme, transitions propres et habillage à vos couleurs',
            'Retouche photo et création de visuels cohérents pour votre flux',
            'Formats prêts à publier pour campagnes ou lancement d’offre',
          ],
          whatsappPrefill:
            'Bonjour Cothéra Studio, je souhaite discuter de montage vidéo et de création de visuels.',
        },
      ],
    },
    demo: {
      eyebrow: 'Démos & concepts',
      heading: 'Démos & concepts en direct.',
      intro:
        'Testez un exemple concret issu de notre atelier. Ce module montre un cas d’usage complet — nous adaptons la même rigueur à chaque métier.',
      badgeLiveDemo: 'Démo interactive',
      badgeVerticalExample: 'Exemple : restaurant / café',
      caption:
        'Concept fonctionnel réalisé avec notre système. D’autres secteurs et types d’outils sont conçus sur mesure selon votre projet.',
      externalButton: 'Ouvrir la démo complète',
      mediaAlt: 'Aperçu visuel de la démo interactive Cothéra Studio',
      adminTitle: 'Interface téléphone · Exemple de gestion en direct',
      adminHint:
        'Modifiez le prix ou le statut ci-dessous : l’aperçu client réagit instantanément.',
      itemLabelCaption: 'Article',
      itemExampleName: 'Exemple',
      itemNoteCaption: 'Description',
      itemDefaultNote: 'Élément modifiable en temps réel depuis votre propre tableau de bord.',
      priceInputLabel: 'Tarif test (DT)',
      currency: 'DT',
      availabilityLabel: 'Statut en ligne',
      availableText: 'Disponible',
      soldOutText: 'Indisponible aujourd’hui',
      previewHeader: 'Aperçu QR / Mobile',
      previewCafeName: 'Exemple : restaurant / café',
      previewQrHint: 'Rendu client instantané après mise à jour',
    },
    process: {
      eyebrow: 'Comment on travaille',
      heading: 'Un parcours direct du premier message à la livraison.',
      steps: [
        {
          number: '01',
          title: 'Accostage',
          description:
            'On échange 15 minutes sur votre objectif, vos besoins précis et vos priorités.',
        },
        {
          number: '02',
          title: 'Construction',
          description:
            'Conception et développement avec aperçus concrets pendant l’avancement du projet.',
        },
        {
          number: '03',
          title: 'Livraison',
          description:
            'Mise en ligne propre, prise en main expliquée clairement et suivi selon vos besoins.',
        },
      ],
      paymentLine: 'Paiement par étapes : acompte au démarrage, solde à la livraison.',
    },
    quote: {
      eyebrow: 'Budget sur mesure',
      heading: 'Demander un devis',
      summary:
        'Un site vitrine, une application ou une refonte complète n’ont pas le même périmètre. Chaque devis est chiffré selon ce dont vous avez réellement besoin — rien de superflu.',
      points: [
        'Réponse claire sur le délai, le périmètre et les livrables',
        'Adapté aux PME, indépendants, startups et agences partenaires',
        'Sans engagement avant validation écrite du devis',
      ],
      whatsappCta: 'Demander un devis sur WhatsApp',
      whatsappPrefill: 'Bonjour Cothéra Studio, je souhaite demander un devis pour mon projet.',
      formCta: 'Ou remplir le formulaire',
    },
    why: {
      eyebrow: 'Pourquoi Cothéra ?',
      heading: 'Un port d’attache pour vos projets.',
      story:
        'Le Cothon était le port artificiel de Carthage, bâti autour d’un bassin circulaire et d’une île centrale. Un port d’attache pour vos projets : on les accueille, on les construit, on les livre vite.',
      locationLine: 'Studio web indépendant, basé en Tunisie.',
    },
    faq: {
      eyebrow: 'Questions fréquentes',
      heading: 'Réponses directes avant de démarrer.',
      intro: 'Délais, devis, applications, maintenance, paiement et révisions en clair.',
      items: [
        {
          id: 'timeline',
          question: 'Quels sont vos délais habituels de réalisation ?',
          answer:
            'Tout dépend de l’ampleur : une identité visuelle ou une landing page rapide demande quelques jours, un site complet ou système de réservation demande généralement une à trois semaines, et une application sur mesure est planifiée par jalons clairs dès le départ.',
        },
        {
          id: 'quote',
          question: 'Comment fonctionne la demande de devis ?',
          answer:
            'Vous nous expliquez votre objectif sur WhatsApp ou via le formulaire. Nous cadrons les fonctionnalités utiles ensemble et vous recevez une proposition claire avec périmètre, délai et tarif avant de vous engager.',
        },
        {
          id: 'apps',
          question: 'Faites-vous aussi des applications web, mobiles ou du code sur mesure ?',
          answer:
            'Oui. Au-delà des sites vitrines et e-commerce, le studio conçoit et corrige des applications React/Next.js, des espaces clients, des tableaux de bord, des APIs et des applications mobiles adaptées à votre activité.',
        },
        {
          id: 'maintenance',
          question: 'Proposez-vous de la maintenance après la mise en ligne ?',
          answer:
            'Oui. Nous pouvons assurer le suivi technique, les mises à jour de sécurité, l’hébergement ou l’ajout de nouvelles sections et contenus selon vos besoins, ponctuellement ou via un suivi régulier.',
        },
        {
          id: 'payment',
          question: 'Comment s’organise le paiement ?',
          answer:
            'Le règlement se fait par étapes : un acompte à la validation du devis pour lancer le travail, puis le solde final au moment de la livraison et de la mise en ligne.',
        },
        {
          id: 'revisions',
          question: 'Les révisions et ajustements sont-ils inclus ?',
          answer:
            'Oui. Chaque phase de conception prévoit des échanges et retours afin d’ajuster le design, les textes ou les détails techniques avant la validation finale et le déploiement.',
        },
      ],
      pageCtaTitle: 'Un projet à chiffrer ou débloquer ?',
      pageCtaButton: 'Nous contacter',
    },
    contact: {
      eyebrow: 'Accoster au studio',
      heading: 'Parlons de votre projet.',
      intro:
        'Le plus direct est de nous écrire sur WhatsApp avec votre idée ou votre lien existant. Le formulaire ci-contre reste disponible si vous préférez un échange par email.',
      primaryChannelLabel: 'Canal principal · Réponse rapide',
      phoneLabel: 'Téléphone',
      emailLabel: 'Email',
      formHeading: 'Demande écrite (secondaire)',
      formSub: 'Décrivez votre besoin, votre activité ou votre délai souhaité.',
      fields: {
        name: 'Nom ou entreprise',
        email: 'Email de réponse',
        projectType: 'Type de besoin',
        projectTypePlaceholder: 'Choisir un domaine',
        phoneOrBudget: 'Téléphone / WhatsApp',
        phoneOrBudgetOptional: 'Optionnel',
        phoneOrBudgetHint: 'Indiquez votre numéro si vous préférez une réponse sur WhatsApp.',
        message: 'Votre projet en quelques lignes',
      },
      projectTypes: {
        website: 'Site web ou boutique en ligne',
        app: 'Application web ou mobile',
        booking_dashboard: 'Système de réservation / tableau de bord',
        seo: 'SEO & visibilité Google',
        branding_logo: 'Logo & identité visuelle',
        video_content: 'Montage vidéo & contenu',
        maintenance: 'Maintenance / correction technique',
        other: 'Autre idée / projet mixte',
      },
      submitLabel: 'Envoyer la demande',
      submittingLabel: 'Envoi en cours…',
      privacyHintPrefix: 'Vos informations sont traitées selon notre ',
      privacyHintLink: 'politique de confidentialité',
      successEyebrow: 'Demande enregistrée',
      successTitle: 'Merci, votre message est bien arrivé.',
      successBody:
        'Nous avons enregistré votre demande et vous répondrons dans les plus brefs délais.',
      toastSuccess: 'Votre demande a bien été envoyée.',
      toastError:
        'Impossible d’envoyer le formulaire pour le moment. Réessayez ou écrivez sur WhatsApp.',
      errors: {
        name_min: 'Indiquez votre nom ou celui de votre structure (2 caractères minimum).',
        name_max: 'Maximum 120 caractères.',
        email_invalid: 'Saisissez une adresse email valide.',
        project_type_required: 'Choisissez un domaine ou « Autre idée / projet mixte ».',
        budget_max: 'Maximum 120 caractères.',
        message_min: 'Décrivez votre besoin en quelques mots (10 caractères minimum).',
        message_max: 'Maximum 5 000 caractères.',
      },
    },
    footer: {
      tagline: 'Studio digital : sites, applications, SEO, identité visuelle et contenu.',
      location: 'Tunisie',
      legalLinks: {
        privacy: 'Politique de confidentialité',
        terms: 'Conditions générales de service',
        legalNotice: 'Mentions légales',
        faq: 'FAQ',
      },
    },
    legalPages: {
      privacy: {
        eyebrow: 'Cothéra Studio · Confidentialité',
        title: 'Politique de confidentialité',
        harbourWord: 'Parole de port : nous collectons uniquement ce qui sert à vous répondre.',
        labels: {
          retention: 'Durée de conservation',
          hosting: 'Hébergement des données',
          contact: 'Contact pour vos droits',
        },
        clauses: [
          {
            title: '1. Données collectées',
            body: 'Le formulaire de contact recueille uniquement votre nom ou structure, votre adresse email de réponse, le type de besoin choisi, un numéro ou une précision facultative, ainsi que le contenu de votre message.',
          },
          {
            title: '2. Finalité du traitement',
            body: 'Ces données servent exclusivement à analyser votre demande, répondre à vos questions ou préparer un devis pour votre projet digital. Elles ne sont ni vendues ni cédées à des tiers.',
          },
          {
            title: '3. Conservation et hébergement',
            body: 'Les messages sont enregistrés dans la base technique de l’application et transmis à la boîte de réception du studio pour assurer le suivi de votre demande.',
          },
          {
            title: '4. Cadre légal et droits (Tunisie)',
            body: 'Le traitement respecte les principes de la loi organique tunisienne n° 2004-63 du 27 juillet 2004 relative à la protection des données à caractère personnel, sous le contrôle de l’Instance Nationale de Protection des Données Personnelles (INPDP). Vous pouvez demander l’accès, la rectification ou la suppression de vos données à tout moment.',
          },
        ],
      },
      terms: {
        eyebrow: 'Cothéra Studio · Conditions',
        title: 'Conditions générales de service',
        harbourWord:
          'Parole de port : chaque étape, livrable et paiement est validé clairement à l’avance.',
        labels: {
          delivery: 'Délai indicatif de livraison',
          revisions: 'Révisions incluses',
          hosting: 'Hébergement',
        },
        clauses: [
          {
            title: '1. Objet des prestations',
            body: 'Cothéra Studio assure la conception, le développement et la maintenance de solutions digitales sur mesure : sites web, boutiques en ligne, applications web et mobile, systèmes de réservation, optimisation SEO, identité visuelle et contenu média.',
          },
          {
            title: '2. Cadrage et devis',
            body: 'Chaque projet débute par un échange de cadrage aboutissant à un devis ou périmètre écrit précisant les livrables et délais. Aucune prestation payante n’est engagée sans validation préalable du client.',
          },
          {
            title: '3. Modalités de paiement',
            body: 'Sauf mention contraire sur le devis, le règlement s’effectue par étapes : un acompte à la validation de la commande, puis le solde à la livraison.',
          },
          {
            title: '4. Livraison, révisions et transfert de propriété',
            body: 'Le studio intègre les révisions prévues au périmètre avant la mise en ligne ou remise des fichiers finaux. La propriété intellectuelle des livrables spécifiques créés pour le client est transférée intégralement après paiement complet du solde.',
          },
          {
            title: '5. Hébergement et maintenance',
            body: 'L’hébergement, les noms de domaine et la maintenance évolutive font l’objet d’une prestation dédiée précisant les interventions et niveaux de support convenus.',
          },
          {
            title: '6. Responsabilités du client',
            body: 'Le client garantit disposer des droits sur les textes, marques, données, médias et éléments fournis et reste responsable de la conformité légale et commerciale des contenus publiés.',
          },
          {
            title: '7. Limitation de responsabilité et résiliation',
            body: 'La responsabilité du studio est limitée au montant des sommes effectivement perçues pour la prestation concernée. Tout accompagnement récurrent peut être résilié selon le préavis indiqué au devis.',
          },
        ],
      },
      legalNotice: {
        eyebrow: 'Cothéra Studio · Mentions légales',
        title: 'Mentions légales',
        harbourWord:
          'Parole de port : les informations d’identification du studio sont réunies ici.',
        publisherTitle: '1. Éditeur du site',
        hostingTitle: '2. Hébergement',
        pendingNote:
          'Les coordonnées légales complémentaires seront affichées dès leur confirmation par l’éditeur.',
        labels: {
          legalName: 'Raison sociale / Nom',
          legalStatus: 'Statut juridique',
          address: 'Adresse',
          taxId: 'Matricule fiscal',
          email: 'Email de contact',
          phone: 'Téléphone',
          hostingProvider: 'Hébergeur',
        },
        intellectualPropertyTitle: '3. Propriété intellectuelle',
        intellectualPropertyBody:
          'L’ensemble des textes, illustrations, marques, codes et éléments graphiques présentés sur ce site appartient à Cothéra Studio, sauf mention contraire. Toute reproduction sans autorisation écrite est interdite.',
      },
    },
  },

  en: {
    lang: 'en',
    dir: 'ltr',
    meta: {
      homeTitle: 'Cothéra Studio — Web Design & Digital Development Studio in Tunisia',
      homeDescription:
        'Websites, web and mobile apps, booking systems, SEO, brand identity, and video content: everything your digital project needs to exist online, built and delivered fast.',
      privacyTitle: 'Privacy Policy',
      privacyDescription:
        'How Cothéra Studio collects and processes contact inquiries under Tunisian Organic Law 2004-63.',
      termsTitle: 'Terms of Service',
      termsDescription:
        'General terms governing websites, apps, SEO, design, and custom development by Cothéra Studio.',
      legalNoticeTitle: 'Legal Notice',
      legalNoticeDescription: 'Legal publisher and hosting information for Cothéra Studio.',
      faqTitle: 'Frequently Asked Questions',
      faqDescription:
        'Clear answers on delivery timelines, custom quotes, web and mobile apps, maintenance, payment stages, and revisions.',
    },
    a11y: {
      skipToContent: 'Skip to main content',
      mainNavLabel: 'Primary navigation',
      langSwitcherLabel: 'Choose language',
      footerNavLabel: 'Legal pages and FAQ',
      backHome: 'Back to home',
    },
    brand: {
      name: 'Cothéra Studio',
      shortName: 'Cothéra',
      pronunciationParts: {
        before: 'ko · ',
        stressed: 'TAY',
        after: ' · ra',
      },
      pronunciationTooltip: 'Cothon: the circular harbour of ancient Carthage',
      pronunciationPlayLabel: 'Listen to how Cothéra is pronounced',
      pronunciationStopLabel: 'Stop audio',
    },
    nav: {
      services: 'Services',
      demo: 'Demos & concepts',
      process: 'How we work',
      quote: 'Quote',
      why: 'Studio',
      faq: 'FAQ',
      contact: 'Contact',
      whatsappCta: 'WhatsApp',
    },
    preloader: {
      skip: 'Skip intro',
      tagline: 'Circular harbour · Carthage',
    },
    cinema: {
      scrollCue: 'Scroll to enter the harbour',
      archLabel: 'Gateway into the workshop',
      nightReturnEyebrow: 'Leaving the harbour · Night over the basin',
    },
    whatsapp: {
      prefillMessage: 'Hello Cothéra Studio, I have a digital project to discuss.',
      floatingLabel: 'Message on WhatsApp',
      heroCta: 'Message on WhatsApp',
      contactCta: 'Message on WhatsApp',
    },
    hero: {
      eyebrow: 'COTHÉRA STUDIO · TUNISIA',
      h1: 'Every digital project finds its harbour.',
      sub: 'Websites, apps, SEO, brand identity: everything needed to establish your project online, crafted and shipped fast.',
      servicesCta: 'See what we build',
      contactFallbackCta: 'Request a quote',
      harbourNote: 'Built for local businesses, startups, brands, and agencies',
    },
    needSelector: {
      eyebrow: 'Direct routing',
      heading: 'What do you need?',
      ctaButton: 'Discuss on WhatsApp',
      items: [
        {
          id: 'website',
          label: 'Website',
          tailoredLine:
            'Fast marketing site, landing page, or online store shaped for mobile conversion and search.',
          whatsappPrefill: 'Hello Cothéra Studio, I need a website for my business.',
        },
        {
          id: 'app',
          label: 'Application',
          tailoredLine:
            'Custom web or mobile application, client portal, or internal tool engineered for real users.',
          whatsappPrefill: 'Hello Cothéra Studio, I am looking to build a web or mobile app.',
        },
        {
          id: 'seo',
          label: 'SEO',
          tailoredLine:
            'Clean technical structure, Google Business setup, and search optimization so customers find you first.',
          whatsappPrefill:
            'Hello Cothéra Studio, I want to improve my SEO and Google search visibility.',
        },
        {
          id: 'branding',
          label: 'Logo & identity',
          tailoredLine:
            'Distinctive logo, color system, and typography ready for your website, social channels, and print.',
          whatsappPrefill: 'Hello Cothéra Studio, I need a logo and brand identity.',
        },
        {
          id: 'booking',
          label: 'Online booking',
          tailoredLine:
            'Booking flows and phone-friendly dashboards to manage slots, requests, or menus in seconds.',
          whatsappPrefill:
            'Hello Cothéra Studio, I need an online booking system or management dashboard.',
        },
        {
          id: 'video',
          label: 'Video editing',
          tailoredLine:
            'Sharp short-form cuts, Reels, captions, and cohesive social visuals built to hold attention.',
          whatsappPrefill: 'Hello Cothéra Studio, I need video editing and visual content.',
        },
        {
          id: 'other',
          label: 'Other idea',
          tailoredLine:
            'Fixing a broken build, custom integrations, or a unique product: tell us what needs solving.',
          whatsappPrefill:
            'Hello Cothéra Studio, I have another digital idea or custom fix in mind.',
        },
      ],
    },
    crates: {
      eyebrow: 'Studio capabilities',
      heading: 'Six harbour crates. One digital studio.',
      intro:
        'Websites, apps, booking dashboards, SEO, branding, and content: open any crate to inspect what is delivered.',
      openAction: 'Open',
      closeAction: 'Close',
      crateWhatsappCta: 'Discuss on WhatsApp',
      otherIdeaLine: 'Have another idea? Tell us about it.',
      otherIdeaCta: 'Pitch your idea on WhatsApp',
      otherIdeaPrefill: 'Hello Cothéra Studio, I have another project idea to tell you about.',
      firstPreviewTeaser:
        'Every project receives a complimentary first preview before any payment.',
      items: [
        {
          id: 'websites',
          crateTag: 'Crate 01',
          title: 'Websites & online stores',
          summary: 'Fast, clear websites built to present your work or sell online.',
          bullets: [
            'Company showcase sites, launch pages, or lightweight online stores',
            'Mobile-first speed and clean responsive structure',
            'Direct WhatsApp routing, lead capture forms, and analytics hooks',
            'Redesigns or technical rescues of existing slow websites',
          ],
          whatsappPrefill:
            'Hello Cothéra Studio, I want to talk about building a website or online store.',
        },
        {
          id: 'apps',
          crateTag: 'Crate 02',
          title: 'Web & mobile applications',
          summary: 'Custom React/Next.js apps, portals, and mobile software.',
          bullets: [
            'Interactive web applications, portals, and custom admin tools',
            'Mobile apps engineered for smooth everyday performance',
            'Authentication, structured databases, and API integrations',
            'Bug fixing, performance tuning, and feature expansion',
          ],
          whatsappPrefill: 'Hello Cothéra Studio, I want to discuss a web or mobile application.',
        },
        {
          id: 'booking',
          crateTag: 'Crate 03',
          title: 'Booking systems & dashboards',
          summary: 'Manage appointments, slots, menus, or inventory straight from your phone.',
          bullets: [
            'Frictionless appointment or table booking workflows',
            'Simple private dashboard to update prices, hours, or items live',
            'Automated email alerts and organized inquiry logging',
            'Built for business owners—no developer required after launch',
          ],
          whatsappPrefill:
            'Hello Cothéra Studio, I am interested in a booking system or custom dashboard.',
        },
        {
          id: 'seo',
          crateTag: 'Crate 04',
          title: 'SEO & Google visibility',
          summary: 'Get discovered on Google Search and local Maps.',
          bullets: [
            'Google Business Profile setup and local search structuring',
            'Clean semantic markup, metadata, sitemaps, and Schema JSON-LD',
            'Technical speed fixes and crawlability improvements',
            'Clear search structure built around real customer queries',
          ],
          whatsappPrefill:
            'Hello Cothéra Studio, I would like to improve my SEO and Google ranking.',
        },
        {
          id: 'branding',
          crateTag: 'Crate 05',
          title: 'Logo & visual identity',
          summary: 'Sharp, memorable branding tailored across web and social platforms.',
          bullets: [
            'Original logo mark with dark, light, and icon variations',
            'Cohesive color palette and typography pairing',
            'Social profile kit ready for Instagram and launch visuals',
            'Clean vector master files delivered ready for print and digital',
          ],
          whatsappPrefill: 'Hello Cothéra Studio, I need a logo and visual identity system.',
        },
        {
          id: 'content',
          crateTag: 'Crate 06',
          title: 'Editing & content (video, visuals)',
          summary: 'Clean video cuts and social visuals crafted to fit your brand.',
          bullets: [
            'Short-form video editing for Instagram Reels, TikTok, and YouTube',
            'Motion titles, clean pacing, color polish, and branded framing',
            'Product image retouching and cohesive feed graphics',
            'Exported ready to publish across your social channels',
          ],
          whatsappPrefill:
            'Hello Cothéra Studio, I need video editing or visual content production.',
        },
      ],
    },
    demo: {
      eyebrow: 'Proof & concepts',
      heading: 'Demos & concepts',
      intro:
        'Test a working interactive example straight from our workshop. Hospitality is just one vertical we build—every system is adapted to your own business.',
      badgeLiveDemo: 'Interactive demo',
      badgeVerticalExample: 'Example: restaurant / café',
      caption:
        'Working system concept built by our studio. Additional demos across different industries can be plugged in here.',
      externalButton: 'Open full live demo',
      mediaAlt: 'Visual preview of the Cothéra Studio interactive concept',
      adminTitle: 'Phone editor · Live control example',
      adminHint: 'Change the price or stock status below and watch the guest preview update live.',
      itemLabelCaption: 'Item',
      itemExampleName: 'Example',
      itemNoteCaption: 'Description',
      itemDefaultNote: 'Editable item updated in real time from your phone dashboard.',
      priceInputLabel: 'Test price (DT)',
      currency: 'DT',
      availabilityLabel: 'Live availability',
      availableText: 'Available',
      soldOutText: 'Sold out today',
      previewHeader: 'Mobile / QR preview',
      previewCafeName: 'Example: restaurant / café',
      previewQrHint: 'Instant public view after live edit',
    },
    process: {
      eyebrow: 'How we work',
      heading: 'From first message to live launch without friction.',
      steps: [
        {
          number: '01',
          title: 'Docking',
          description:
            'A focused 15-minute conversation to lock scope, priorities, and target launch.',
        },
        {
          number: '02',
          title: 'Build',
          description: 'Design and development with clickable progress checkpoints along the way.',
        },
        {
          number: '03',
          title: 'Launch',
          description:
            'Production deployment, straightforward walkthrough, and optional ongoing support.',
        },
      ],
      paymentLine: 'Milestone payment: deposit at kickoff, balance on final delivery.',
    },
    quote: {
      eyebrow: 'Tailored scope',
      heading: 'Request a quote',
      summary:
        'A sharp marketing site, an application, or a full visual rebrand each require a different build. Pricing follows real scope—no bloated retainers.',
      points: [
        'Clear breakdown of timeline, deliverables, and total budget',
        'Suited to small businesses, startups, founders, and agencies',
        'Zero obligation before you sign off on the written quote',
      ],
      whatsappCta: 'Request a quote on WhatsApp',
      whatsappPrefill: 'Hello Cothéra Studio, I would like to request a quote for my project.',
      formCta: 'Or use the contact form',
    },
    why: {
      eyebrow: 'Why Cothéra?',
      heading: 'A home harbour for your digital projects.',
      story:
        'The Cothon was the artificial harbour of ancient Carthage, built with a circular basin and central island. A home port for your projects: we welcome them in, build them cleanly, and deliver them fast.',
      locationLine: 'Independent web studio based in Tunisia.',
    },
    faq: {
      eyebrow: 'Frequently asked questions',
      heading: 'Straight answers before we start.',
      intro:
        'Everything to know about timelines, quotes, apps, maintenance, payment, and revisions.',
      items: [
        {
          id: 'timeline',
          question: 'How fast can a project be delivered?',
          answer:
            'Timelines match project size: a visual identity or focused landing page typically ships in a few days, a full website or booking dashboard in one to three weeks, and custom applications follow a milestone schedule agreed upfront.',
        },
        {
          id: 'quote',
          question: 'How does requesting a quote work?',
          answer:
            'Tell us what you want to build on WhatsApp or via the form. We clarify the exact features needed and send a structured quote covering deliverables, timeline, and cost before anything begins.',
        },
        {
          id: 'apps',
          question: 'Do you build web apps, mobile apps, and custom tools too?',
          answer:
            'Yes. Beyond showcase websites, the studio builds and fixes React/Next.js applications, client portals, booking dashboards, custom APIs, and mobile applications.',
        },
        {
          id: 'maintenance',
          question: 'Do you offer ongoing maintenance after launch?',
          answer:
            'Yes. After launch you can stay self-reliant for content edits or opt into ongoing technical maintenance, hosting oversight, updates, and new feature additions.',
        },
        {
          id: 'payment',
          question: 'How is payment structured?',
          answer:
            'Payment is split across clear milestones: an initial deposit upon quote approval to start building, and the final balance upon delivery.',
        },
        {
          id: 'revisions',
          question: 'Are design and functional revisions included?',
          answer:
            'Yes. Every build includes structured review checkpoints to refine layout, copy, and technical details prior to final sign-off and deployment.',
        },
      ],
      pageCtaTitle: 'Have a project to scope or fix?',
      pageCtaButton: 'Contact us',
    },
    contact: {
      eyebrow: 'Come into harbour',
      heading: 'Let’s talk about your project.',
      intro:
        'Message us on WhatsApp for the fastest response—whether you have a fresh idea, an existing link to fix, or a tight deadline. The written form stays available alongside.',
      primaryChannelLabel: 'Primary channel · Fast reply',
      phoneLabel: 'Phone',
      emailLabel: 'Email',
      formHeading: 'Written inquiry (secondary)',
      formSub: 'Share what you need built, fixed, or designed.',
      fields: {
        name: 'Name or company',
        email: 'Reply email',
        projectType: 'Service area',
        projectTypePlaceholder: 'Select an area',
        phoneOrBudget: 'Phone / WhatsApp',
        phoneOrBudgetOptional: 'Optional',
        phoneOrBudgetHint: 'Share your number if you prefer a WhatsApp reply.',
        message: 'Project summary',
      },
      projectTypes: {
        website: 'Website or online store',
        app: 'Web or mobile application',
        booking_dashboard: 'Booking system / dashboard',
        seo: 'SEO & Google visibility',
        branding_logo: 'Logo & brand identity',
        video_content: 'Video editing & visuals',
        maintenance: 'Maintenance / bug fix',
        other: 'Other idea / mixed scope',
      },
      submitLabel: 'Send inquiry',
      submittingLabel: 'Sending…',
      privacyHintPrefix: 'Your details are handled under our ',
      privacyHintLink: 'privacy policy',
      successEyebrow: 'Inquiry saved',
      successTitle: 'Thank you, your message has been received.',
      successBody: 'We recorded your request and will get back to you shortly.',
      toastSuccess: 'Your inquiry was sent.',
      toastError: 'Could not send right now. Please retry or message us on WhatsApp.',
      errors: {
        name_min: 'Enter your name or company (at least 2 characters).',
        name_max: 'Keep under 120 characters.',
        email_invalid: 'Enter a valid reply email address.',
        project_type_required: 'Select a service area or “Other idea / mixed scope”.',
        budget_max: 'Keep under 120 characters.',
        message_min: 'Share a bit more detail (at least 10 characters).',
        message_max: 'Keep under 5,000 characters.',
      },
    },
    footer: {
      tagline: 'Digital studio: websites, apps, SEO, brand identity, and content.',
      location: 'Tunisia',
      legalLinks: {
        privacy: 'Privacy Policy',
        terms: 'Terms of Service',
        legalNotice: 'Legal Notice',
        faq: 'FAQ',
      },
    },
    legalPages: {
      privacy: {
        eyebrow: 'Cothéra Studio · Privacy',
        title: 'Privacy Policy',
        harbourWord: 'Harbour word: we only collect what is needed to answer your inquiry.',
        labels: {
          retention: 'Retention period',
          hosting: 'Data hosting',
          contact: 'Privacy contact',
        },
        clauses: [
          {
            title: '1. Data collected',
            body: 'The contact form only requests your name or company, reply email address, selected service area, an optional phone or note, and your message.',
          },
          {
            title: '2. Purpose of processing',
            body: 'Submitted details are used solely to review your inquiry, answer questions, or prepare a quote for your digital project. We never sell or share your data with third-party brokers.',
          },
          {
            title: '3. Storage and hosting',
            body: 'Messages are saved in the application database and forwarded to the studio inbox for follow-up.',
          },
          {
            title: '4. Legal framework & rights (Tunisia)',
            body: 'Processing follows Tunisian Organic Law No. 2004-63 of 27 July 2004 on personal data protection, overseen by the INPDP (Instance Nationale de Protection des Données Personnelles). You may request access, correction, or deletion of your data at any time.',
          },
        ],
      },
      terms: {
        eyebrow: 'Cothéra Studio · Terms',
        title: 'Terms of Service',
        harbourWord:
          'Harbour word: deliverables, timeline, and milestone payment are agreed upfront.',
        labels: {
          delivery: 'Estimated delivery',
          revisions: 'Included revisions',
          hosting: 'Hosting',
        },
        clauses: [
          {
            title: '1. Scope of services',
            body: 'Cothéra Studio provides custom digital design and development services including websites, e-commerce storefronts, web and mobile applications, booking systems, SEO setup, brand identity, and media content.',
          },
          {
            title: '2. Scoping and quotes',
            body: 'Each engagement begins with a scoping discussion followed by a written quote outlining deliverables and timeline. Paid work only starts after client sign-off.',
          },
          {
            title: '3. Payment schedule',
            body: 'Unless stated otherwise in the quote, payment follows clear milestones: an initial deposit upon confirmation and the final balance upon delivery.',
          },
          {
            title: '4. Delivery, revisions, and ownership',
            body: 'Included revisions are completed prior to final deployment or source handoff. Intellectual property rights to custom client deliverables transfer in full upon complete settlement of the balance.',
          },
          {
            title: '5. Hosting and maintenance',
            body: 'Hosting, domains, and ongoing maintenance or updates are covered by a dedicated scope detailing support terms.',
          },
          {
            title: '6. Client responsibilities',
            body: 'The client confirms rights to all supplied copy, trademarks, data, and media, and remains responsible for statutory disclosures published on their properties.',
          },
          {
            title: '7. Liability and termination',
            body: 'Studio liability is limited to fees actually paid for the relevant project. Recurring retainers may be terminated by either party according to the agreed notice period.',
          },
        ],
      },
      legalNotice: {
        eyebrow: 'Cothéra Studio · Legal Notice',
        title: 'Legal Notice',
        harbourWord: 'Harbour word: publisher and hosting details are listed clearly here.',
        publisherTitle: '1. Site publisher',
        hostingTitle: '2. Hosting',
        pendingNote:
          'Additional statutory registration details will be displayed once confirmed by the publisher.',
        labels: {
          legalName: 'Legal name',
          legalStatus: 'Legal status',
          address: 'Address',
          taxId: 'Tax ID',
          email: 'Contact email',
          phone: 'Phone',
          hostingProvider: 'Hosting provider',
        },
        intellectualPropertyTitle: '3. Intellectual property',
        intellectualPropertyBody:
          'All text, artwork, marks, code, and graphic assets on this website belong to Cothéra Studio unless otherwise noted. Unauthorized reproduction is prohibited.',
      },
    },
  },

  ar: {
    lang: 'ar',
    dir: 'rtl',
    meta: {
      homeTitle: 'كوثيرا ستوديو — استوديو تصميم المواقع والتطوير الرقمي في تونس',
      homeDescription:
        'مواقع إلكترونية، تطبيقات ويب وجوال، أنظمة حجز، SEO، هوية بصرية ومونتاج فيديو: كل ما يحتاجه مشروعك ليظهر باحترافية على الإنترنت وبسرعة.',
      privacyTitle: 'سياسة الخصوصية',
      privacyDescription:
        'كيف يعالج كوثيرا ستوديو بيانات نموذج التواصل وفق القانون الأساسي التونسي عدد 63 لسنة 2004.',
      termsTitle: 'شروط الخدمة العامة',
      termsDescription:
        'الشروط العامة المنظمة لخدمات تصميم المواقع والتطبيقات وSEO والهوية البصرية من كوثيرا ستوديو.',
      legalNoticeTitle: 'البيانات القانونية',
      legalNoticeDescription: 'بيانات الناشر والاستضافة الخاصة بموقع كوثيرا ستوديو.',
      faqTitle: 'الأسئلة الشائعة',
      faqDescription:
        'إجابات واضحة حول مدة الإنجاز، طلب العرض المالي، التطبيقات، الصيانة، مراحل الدفع والتعديلات.',
    },
    a11y: {
      skipToContent: 'الانتقال إلى المحتوى الرئيسي',
      mainNavLabel: 'التنقل الرئيسي',
      langSwitcherLabel: 'اختيار اللغة',
      footerNavLabel: 'الصفحات القانونية والأسئلة الشائعة',
      backHome: 'العودة إلى الرئيسية',
    },
    brand: {
      name: 'كوثيرا ستوديو',
      shortName: 'كوثيرا',
      pronunciationParts: {
        before: 'كو · ',
        stressed: 'تي',
        after: ' · را',
      },
      pronunciationTooltip: 'كوثون: الميناء الدائري لقرطاج',
      pronunciationPlayLabel: 'الاستماع إلى نطق كوثيرا',
      pronunciationStopLabel: 'إيقاف الصوت',
    },
    nav: {
      services: 'الخدمات',
      demo: 'نماذج وتجارب',
      process: 'كيف نعمل',
      quote: 'طلب عرض',
      why: 'الاستوديو',
      faq: 'الأسئلة',
      contact: 'تواصل',
      whatsappCta: 'واتساب',
    },
    preloader: {
      skip: 'تخطي المقدمة',
      tagline: 'الميناء الدائري · قرطاج',
    },
    cinema: {
      scrollCue: 'مرّر للدخول إلى الميناء',
      archLabel: 'بوابة العبور إلى ورشة الاستوديو',
      nightReturnEyebrow: 'الخروج من الميناء · ليل على الحوض',
    },
    whatsapp: {
      prefillMessage: 'مرحباً كوثيرا ستوديو، لدي مشروع رقمي أرغب في مناقشته معكم.',
      floatingLabel: 'تواصل عبر واتساب',
      heroCta: 'راسلنا على واتساب',
      contactCta: 'راسلنا على واتساب',
    },
    hero: {
      eyebrow: 'كوثيرا ستوديو · تونس',
      h1: 'كل مشروع رقمي يجد ميناءه.',
      sub: 'مواقع، تطبيقات، تهيئة لمحركات البحث وهوية بصرية: كل ما يلزم لوجود مشروعك على الإنترنت، مصمم ومنجز بسرعة.',
      servicesCta: 'اكتشف ما نصنعه',
      contactFallbackCta: 'اطلب عرض سعر',
      harbourNote: 'للشركات الناشئة والأعمال التجارية والعلامات والوكالات',
    },
    needSelector: {
      eyebrow: 'توجيه فوري',
      heading: 'ما الذي تحتاجه الآن؟',
      ctaButton: 'تحدث معنا على واتساب',
      items: [
        {
          id: 'website',
          label: 'موقع ويب',
          tailoredLine:
            'موقع تعريفي سريع، صفحة مبيعات أو متجر إلكتروني متجاوب جاهز للهاتف ومحركات البحث.',
          whatsappPrefill: 'مرحباً كوثيرا ستوديو، أحتاج إلى إنشاء موقع ويب لمشروعي.',
        },
        {
          id: 'app',
          label: 'تطبيق',
          tailoredLine:
            'تطبيق ويب أو جوال مخصص، بوابة عملاء أو أداة عمل داخلية مصممة خصيصاً لفريقك وزبائنك.',
          whatsappPrefill: 'مرحباً كوثيرا ستوديو، لدي مشروع تطبيق ويب أو جوال.',
        },
        {
          id: 'seo',
          label: 'SEO',
          tailoredLine: 'تهيئة تقنية سليمة، إعداد ملف Google Business وظهور أقوى في نتائج البحث.',
          whatsappPrefill: 'مرحباً كوثيرا ستوديو، أريد تحسين ظهور موقعي في محرك بحث Google.',
        },
        {
          id: 'branding',
          label: 'شعار وهوية بصرية',
          tailoredLine: 'تصميم شعار احترافي مع ألوان وخطوط متناسقة جاهزة لموقعك وحساباتك.',
          whatsappPrefill: 'مرحباً كوثيرا ستوديو، أحتاج إلى شعار وهوية بصرية لمشروعي.',
        },
        {
          id: 'booking',
          label: 'نظام حجز إلكتروني',
          tailoredLine:
            'حجز مواعيد أو طاولات عبر الإنترنت مع لوحة تحكم سهلة الإدارة مباشرة من الهاتف.',
          whatsappPrefill: 'مرحباً كوثيرا ستوديو، أرغب في بناء نظام حجز إلكتروني أو لوحة تحكم.',
        },
        {
          id: 'video',
          label: 'مونتاج فيديو',
          tailoredLine: 'مونتاج مقاطع قصيرة متقنة لـ Reels وتيك توك مع نصوص وتصميمات جذابة للنشر.',
          whatsappPrefill: 'مرحباً كوثيرا ستوديو، أحتاج إلى خدمة مونتاج فيديو ومحتوى مرئي.',
        },
        {
          id: 'other',
          label: 'فكرة أخرى',
          tailoredLine: 'إصلاح موقع قائم، ربط تقني خاص أو مشروع مختلف: اشرح لنا فكرتك باختصار.',
          whatsappPrefill: 'مرحباً كوثيرا ستوديو، لدي فكرة رقمية أخرى أود مناقشتها معكم.',
        },
      ],
    },
    crates: {
      eyebrow: 'قدرات الاستوديو',
      heading: 'ست حاويات على الرصيف، استوديو متكامل.',
      intro:
        'مواقع، تطبيقات، أنظمة حجز، SEO، هوية بصرية ومحتوى: افتح أي حاوية للاطلاع على التفاصيل.',
      openAction: 'فتح',
      closeAction: 'إغلاق',
      crateWhatsappCta: 'ناقش هذا الخيار عبر واتساب',
      otherIdeaLine: 'فكرة أخرى؟ احكِ لنا عنها.',
      otherIdeaCta: 'اشرح فكرتك على واتساب',
      otherIdeaPrefill: 'مرحباً كوثيرا ستوديو، لدي فكرة أخرى لمشروع رقمي.',
      firstPreviewTeaser: 'يحصل كل مشروع على معاينة أولى مجانية قبل أي دفع.',
      items: [
        {
          id: 'websites',
          crateTag: 'حاوية 01',
          title: 'مواقع ومتاجر إلكترونية',
          summary: 'مواقع سريعة وواضحة لعرض نشاطك أو البيع عبر الإنترنت.',
          bullets: [
            'مواقع تعريفية، صفحات إطلاق أو متاجر إلكترونية خفيفة',
            'تجربة سريعة ومتجاوبة على مختلف الهواتف',
            'ربط مباشر مع واتساب ونماذج الطلبات',
            'تحديث وإصلاح المواقع الحالية البطيئة أو القديمة',
          ],
          whatsappPrefill: 'مرحباً كوثيرا ستوديو، أود الاستفسار عن إنشاء موقع أو متجر إلكتروني.',
        },
        {
          id: 'apps',
          crateTag: 'حاوية 02',
          title: 'تطبيقات الويب والجوال',
          summary: 'منصات مخصصة وتطبيقات تفاعلية مصممة حسب طبيعة عملك.',
          bullets: [
            'تطبيقات ويب حديثة (React / Next.js) وبوابات إدارة',
            'تطبيقات جوال سلسة ومهيأة للاستخدام اليومي',
            'حسابات مستخدمين وقواعد بيانات وربط واجهات API',
            'معالجة الأخطاء التقنية وإضافة ميزات جديدة لمشروع قائم',
          ],
          whatsappPrefill: 'مرحباً كوثيرا ستوديو، أرغب في مناقشة بناء تطبيق ويب أو جوال.',
        },
        {
          id: 'booking',
          crateTag: 'حاوية 03',
          title: 'أنظمة الحجز ولوحات التحكم',
          summary: 'تنظيم المواعيد والطلبات والأسعار مباشرة من الهاتف.',
          bullets: [
            'واجهة حجز مواعيد أو خدمات بسهولة تامة للزبائن',
            'لوحة تحكم خاصة لتعديل الأسعار أو الأوقات أو المنتجات في ثوانٍ',
            'إشعارات فورية عبر البريد الإلكتروني وسجل منظم للطلبات',
            'مصممة لتعمل بسلاسة دون الحاجة إلى خبرة تقنية',
          ],
          whatsappPrefill: 'مرحباً كوثيرا ستوديو، أحتاج إلى نظام حجز أو لوحة تحكم مخصصة.',
        },
        {
          id: 'seo',
          crateTag: 'حاوية 04',
          title: 'SEO والظهور على Google',
          summary: 'اجعل عملاءك يعثرون عليك أولاً في نتائج البحث والخرائط.',
          bullets: [
            'تهيئة وتحسين ملف النشاط التجاري على Google',
            'بنية صفحات سليمة مع بيانات مهيكلة ووسوم واضحة',
            'تسريع الموقع ومعالجة مشاكل الأرشفة والفهرسة',
            'استهداف كلمات البحث الفعلية لجمهورك المحلي',
          ],
          whatsappPrefill: 'مرحباً كوثيرا ستوديو، أريد تحسين ترتيب موقعي والظهور على Google.',
        },
        {
          id: 'branding',
          crateTag: 'حاوية 05',
          title: 'الشعار والهوية البصرية',
          summary: 'مظهر احترافي متناسق يميّز علامتك على الويب ومنصات التواصل.',
          bullets: [
            'تصميم شعار أصلي بنسخ فاتحة وداكنة وأيقونة مصغّرة',
            'تحديد لوحة ألوان وخطوط عربية ولاتينية متناسقة',
            'حزمة بصرية جاهزة لحساب إنستغرام والصفحات الرقمية',
            'تسليم ملفات متجهة نظيفة جاهزة للطباعة والنشر',
          ],
          whatsappPrefill: 'مرحباً كوثيرا ستوديو، أحتاج إلى تصميم شعار وهوية بصرية.',
        },
        {
          id: 'content',
          crateTag: 'حاوية 06',
          title: 'المونتاج والمحتوى المرئي',
          summary: 'مقاطع فيديو قصيرة وتصميمات نظيفة تدعم حضورك الرقمي.',
          bullets: [
            'مونتاج مقاطع قصيرة لمنصات Reels وTikTok وYouTube',
            'إضافة عناوين متحركة وإيقاع بصري واضح ومتناسق',
            'معالجة صور المنتجات وإعداد تصاميم منسجمة للهوية',
            'مخرجات جاهزة للنشر الفوري في الحملات والمحتوى اليومي',
          ],
          whatsappPrefill: 'مرحباً كوثيرا ستوديو، أرغب في خدمات مونتاج الفيديو أو المحتوى.',
        },
      ],
    },
    demo: {
      eyebrow: 'نماذج وتجارب حيّة',
      heading: 'نماذج وتجارب',
      intro:
        'جرّب مثالاً تفاعلياً حقيقياً من ورشة الاستوديو. قطاع المطاعم والمقاهي هو مجرد مثال واحد — نطبّق نفس الدقة على كل مجال.',
      badgeLiveDemo: 'تجربة تفاعلية',
      badgeVerticalExample: 'مثال: مطعم / مقهى',
      caption: 'نموذج حيّ من نظامنا. يمكن إضافة نماذج لمجالات أخرى مع توسّع المشاريع.',
      externalButton: 'فتح التجربة الكاملة',
      mediaAlt: 'معاينة النموذج التفاعلي من كوثيرا ستوديو',
      adminTitle: 'محرر الهاتف · مثال للتحكم الفوري',
      adminHint: 'غيّر السعر أو الحالة هنا لترى التحديث ينعكس مباشرة في معاينة الزبون.',
      itemLabelCaption: 'العنصر',
      itemExampleName: 'مثال',
      itemNoteCaption: 'الوصف',
      itemDefaultNote: 'عنصر يتم تحديثه مباشرة من لوحة التحكم الخاصة بك.',
      priceInputLabel: 'سعر تجريبي (د.ت)',
      currency: 'د.ت',
      availabilityLabel: 'الحالة على الإنترنت',
      availableText: 'متوفر',
      soldOutText: 'غير متوفر اليوم',
      previewHeader: 'معاينة الجوال / QR',
      previewCafeName: 'مثال: مطعم / مقهى',
      previewQrHint: 'العرض المباشر فور حفظ التعديل',
    },
    process: {
      eyebrow: 'كيف نعمل',
      heading: 'مسار واضح من أول رسالة حتى الإطلاق.',
      steps: [
        {
          number: '01',
          title: 'الرسو',
          description: 'محادثة مركّزة لمدة 15 دقيقة لفهم الهدف والنطاق والأولويات.',
        },
        {
          number: '02',
          title: 'البناء',
          description: 'تصميم وتطوير تدريجي مع معاينات واضحة أثناء التنفيذ.',
        },
        {
          number: '03',
          title: 'التسليم',
          description: 'إطلاق منظم، شرح عملي للاستخدام ومتابعة حسب احتياجك.',
        },
      ],
      paymentLine: 'الدفع على مراحل: دفعة أولى عند الانطلاق، والباقي عند التسليم.',
    },
    quote: {
      eyebrow: 'تسعير حسب النطاق',
      heading: 'اطلب عرض سعر',
      summary:
        'الموقع التعريفي والتطبيق الكامل وإعادة الهوية البصرية تختلف في المتطلبات. نحدد السعر وفق ما يحتاجه مشروعك فعلاً دون إضافات زائدة.',
      points: [
        'توضيح المدة والمخرجات والتكلفة قبل بدء التنفيذ',
        'مرونة تامة للشركات الصغيرة والناشئة والوكالات',
        'دون أي التزام قبل موافقتك على العرض المكتوب',
      ],
      whatsappCta: 'اطلب عرض سعر عبر واتساب',
      whatsappPrefill: 'مرحباً كوثيرا ستوديو، أود طلب عرض سعر لمشروعي.',
      formCta: 'أو استخدم نموذج التواصل',
    },
    why: {
      eyebrow: 'لماذا كوثيرا؟',
      heading: 'ميناء انطلاق لمشاريعك الرقمية.',
      story:
        'كان الكوثون ميناء قرطاج الاصطناعي، مبنياً حول حوض دائري تتوسطه جزيرة. ميناء آمن لمشاريعك: نستقبلها، نبنيها بإتقان، ونسلّمها بسرعة.',
      locationLine: 'استوديو ويب مستقل، مقره في تونس.',
    },
    faq: {
      eyebrow: 'الأسئلة الشائعة',
      heading: 'إجابات مباشرة قبل أن نبدأ.',
      intro: 'المدة، عروض الأسعار، التطبيقات، الصيانة، مراحل الدفع والتعديلات.',
      items: [
        {
          id: 'timeline',
          question: 'كم يستغرق تنفيذ المشروع عادة؟',
          answer:
            'تتناسب المدة مع حجم العمل: الهوية البصرية أو الصفحة الواحدة تُنجز خلال أيام، والمواقع وأنظمة الحجز خلال أسبوع إلى ثلاثة أسابيع، أما التطبيقات المخصصة فتُنفذ وفق جدول مراحل واضح من البداية.',
        },
        {
          id: 'quote',
          question: 'كيف تتم عملية طلب عرض السعر؟',
          answer:
            'تشرح لنا فكرتك على واتساب أو عبر النموذج، نحدد المزايا الفعلية المطلوبة ونرسل لك عرضاً واضحاً يشمل المدة والمخرجات والتكلفة قبل أي التزام.',
        },
        {
          id: 'apps',
          question: 'هل تبنون تطبيقات ويب وجوال أو حلولاً برمجية خاصة؟',
          answer:
            'نعم. إلى جانب المواقع، يطوّر الاستوديو ويُصلح تطبيقات React وNext.js، بوابات العملاء، لوحات التحكم، واجهات API وتطبيقات الجوال.',
        },
        {
          id: 'maintenance',
          question: 'هل تتوفر خدمة الصيانة بعد التسليم؟',
          answer:
            'نعم. يمكنك الاستقلال بإدارة محتواك أو الاعتماد على متابعة تقنية مستمرة تشمل التحديثات والأمان والاستضافة وإضافة ميزات جديدة.',
        },
        {
          id: 'payment',
          question: 'كيف يتم نظام الدفع؟',
          answer:
            'يتم الدفع على مراحل واضحة: دفعة أولى عند اعتماد عرض السعر لبدء البناء، والدفعة النهائية عند التسليم والإطلاق.',
        },
        {
          id: 'revisions',
          question: 'هل التعديلات والمراجعات مشمولة أثناء العمل؟',
          answer:
            'نعم. يتضمن كل مشروع نقاط مراجعة محددة لضبط التصميم والنصوص والتفاصيل التقنية قبل التسليم النهائي.',
        },
      ],
      pageCtaTitle: 'لديك مشروع جاهز للتنفيذ أو التطوير؟',
      pageCtaButton: 'تواصل معنا',
    },
    contact: {
      eyebrow: 'الرسو في الاستوديو',
      heading: 'لنتحدث عن مشروعك.',
      intro:
        'راسلنا على واتساب للرد السريع حول مشروع جديد أو إصلاح موقع قائم، أو استخدم نموذج التواصل الثانوي عبر البريد.',
      primaryChannelLabel: 'القناة الأساسية · رد سريع',
      phoneLabel: 'الهاتف',
      emailLabel: 'البريد الإلكتروني',
      formHeading: 'طلب مكتوب (ثانوي)',
      formSub: 'شاركنا ما تريد بناءه أو تطويره أو إصلاحه.',
      fields: {
        name: 'الاسم أو الشركة',
        email: 'البريد الإلكتروني للرد',
        projectType: 'مجال الطلب',
        projectTypePlaceholder: 'اختر المجال',
        phoneOrBudget: 'رقم الهاتف / واتساب',
        phoneOrBudgetOptional: 'اختياري',
        phoneOrBudgetHint: 'أضف رقمك إذا كنت تفضّل الرد عبر واتساب.',
        message: 'ملخص مشروعك',
      },
      projectTypes: {
        website: 'موقع ويب أو متجر إلكتروني',
        app: 'تطبيق ويب أو جوال',
        booking_dashboard: 'نظام حجز / لوحة تحكم',
        seo: 'SEO والظهور على Google',
        branding_logo: 'شعار وهوية بصرية',
        video_content: 'مونتاج فيديو ومحتوى',
        maintenance: 'صيانة / إصلاح تقني',
        other: 'فكرة أخرى / نطاق متكامل',
      },
      submitLabel: 'إرسال الطلب',
      submittingLabel: 'جارٍ الإرسال…',
      privacyHintPrefix: 'تُعالج بياناتك وفق ',
      privacyHintLink: 'سياسة الخصوصية',
      successEyebrow: 'تم حفظ الطلب',
      successTitle: 'شكراً لك، وصلت رسالتك بنجاح.',
      successBody: 'تم تسجيل طلبك وسنتواصل معك في أقرب وقت.',
      toastSuccess: 'تم إرسال طلبك بنجاح.',
      toastError: 'تعذر الإرسال حالياً. يرجى المحاولة مجدداً أو مراسلتنا على واتساب.',
      errors: {
        name_min: 'أدخل اسمك أو اسم الجهة (حرفان على الأقل).',
        name_max: 'الحد الأقصى 120 حرفاً.',
        email_invalid: 'أدخل بريداً إلكترونياً صحيحاً.',
        project_type_required: 'اختر مجالاً أو «فكرة أخرى / نطاق متكامل».',
        budget_max: 'الحد الأقصى 120 حرفاً.',
        message_min: 'اكتب نبذة قصيرة عن طلبك (10 أحرف على الأقل).',
        message_max: 'الحد الأقصى 5000 حرف.',
      },
    },
    footer: {
      tagline: 'استوديو رقمي: مواقع، تطبيقات، SEO، هوية بصرية ومحتوى.',
      location: 'تونس',
      legalLinks: {
        privacy: 'سياسة الخصوصية',
        terms: 'شروط الخدمة',
        legalNotice: 'البيانات القانونية',
        faq: 'الأسئلة الشائعة',
      },
    },
    legalPages: {
      privacy: {
        eyebrow: 'كوثيرا ستوديو · الخصوصية',
        title: 'سياسة الخصوصية',
        harbourWord: 'كلمة ميناء: نجمع فقط ما يلزم للرد على طلبك.',
        labels: {
          retention: 'مدة الاحتفاظ',
          hosting: 'الاستضافة',
          contact: 'التواصل بشأن حقوقك',
        },
        clauses: [
          {
            title: '1. البيانات التي يتم جمعها',
            body: 'يطلب نموذج التواصل فقط الاسم أو الجهة، وبريد الرد الإلكتروني، ومجال المشروع المختار، وملاحظة اختيارية، ونص الرسالة.',
          },
          {
            title: '2. الغرض من المعالجة',
            body: 'تُستخدم البيانات حصراً لدراسة طلبك أو الإجابة عن استفسارك أو إعداد عرض سعر لمشروعك الرقمي. لا نبيع ولا نشارك بياناتك مع أطراف تجارية.',
          },
          {
            title: '3. الحفظ والاستضافة',
            body: 'تُحفظ الرسائل في قاعدة بيانات التطبيق وتُرسل إلى بريد الاستوديو لمتابعة طلبك.',
          },
          {
            title: '4. الإطار القانوني والحقوق (تونس)',
            body: 'تتم المعالجة وفق القانون الأساسي التونسي عدد 63 لسنة 2004 المؤرخ في 27 جويلية 2004 المتعلق بحماية المعطيات الشخصية وتحت إشراف الهيئة الوطنية لحماية المعطيات الشخصية (INPDP). يمكنك طلب الاطلاع على بياناتك أو تصحيحها أو حذفها في أي وقت.',
          },
        ],
      },
      terms: {
        eyebrow: 'كوثيرا ستوديو · الشروط',
        title: 'شروط الخدمة العامة',
        harbourWord: 'كلمة ميناء: النطاق والمخرجات والدفع على مراحل محددة بوضوح منذ البداية.',
        labels: {
          delivery: 'مدة التسليم التقديرية',
          revisions: 'التعديلات المشمولة',
          hosting: 'الاستضافة',
        },
        clauses: [
          {
            title: '1. موضوع الخدمات',
            body: 'يقدم كوثيرا ستوديو خدمات تصميم وتطوير الحلول الرقمية المخصصة بما في ذلك المواقع والمتاجر، وتطبيقات الويب والجوال، وأنظمة الحجز، وتهيئة محركات البحث SEO، والهوية البصرية، والمحتوى المرئي.',
          },
          {
            title: '2. تحديد النطاق وعرض السعر',
            body: 'يبدأ كل مشروع بمناقشة لتحديد النطاق يعقبها عرض سعر مكتوب يوضح المخرجات والمدة. لا يبدأ العمل المدفوع إلا بعد موافقة العميل.',
          },
          {
            title: '3. شروط الدفع',
            body: 'ما لم يُذكر خلاف ذلك في العرض المالي، يتم الدفع على مراحل: دفعة أولى عند التأكيد، والدفعة النهائية عند التسليم.',
          },
          {
            title: '4. التسليم ونقل الملكية',
            body: 'تُستكمل المراجعات المتفق عليها قبل الإطلاق أو تسليم الملفات النهائية. تنتقل ملكية المخرجات الخاصة للعميل بالكامل بعد سداد كامل المبلغ.',
          },
          {
            title: '5. الاستضافة والصيانة',
            body: 'تخضع الاستضافة والنطاقات والصيانة المستمرة لنطاق متفق عليه يحدد التحديثات والدعم المشمول.',
          },
          {
            title: '6. مسؤوليات العميل',
            body: 'يضمن العميل امتلاكه حقوق النصوص والعلامات والبيانات والصور التي يزودنا بها، ويبقى مسؤولاً عن دقة المعلومات المنشورة.',
          },
          {
            title: '7. حدود المسؤولية والإنهاء',
            body: 'تقتصر مسؤولية الاستوديو على المبالغ المدفوعة فعلياً عن المشروع المعني. يمكن إنهاء الصيانة الدورية وفق مهلة الإشعار المحددة في الاتفاق.',
          },
        ],
      },
      legalNotice: {
        eyebrow: 'كوثيرا ستوديو · البيانات القانونية',
        title: 'البيانات القانونية',
        harbourWord: 'كلمة ميناء: بيانات تعريف الاستوديو والاستضافة معروضة هنا بوضوح.',
        publisherTitle: '1. ناشر الموقع',
        hostingTitle: '2. الاستضافة',
        pendingNote: 'ستُعرض البيانات القانونية التكميلية فور تأكيدها من الناشر.',
        labels: {
          legalName: 'الاسم القانوني',
          legalStatus: 'الصفة القانونية',
          address: 'العنوان',
          taxId: 'المعرف الجبائي',
          email: 'البريد الإلكتروني',
          phone: 'الهاتف',
          hostingProvider: 'مزود الاستضافة',
        },
        intellectualPropertyTitle: '3. الملكية الفكرية',
        intellectualPropertyBody:
          'جميع النصوص والرسومات والعلامات والأكواد والعناصر البصرية في هذا الموقع ملك لكوثيرا ستوديو ما لم يُذكر خلاف ذلك، ويُمنع نسخها دون إذن كتابي.',
      },
    },
  },
};

export function resolvePreferredLang(): Lang {
  if (typeof window === 'undefined') return 'fr';

  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get('lang')?.toLowerCase();
  if (queryLang === 'fr' || queryLang === 'en' || queryLang === 'ar') {
    return queryLang;
  }

  try {
    const saved = window.localStorage.getItem('cothera_lang');
    if (saved === 'fr' || saved === 'en' || saved === 'ar') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in private browsing or restricted contexts.
  }

  const navLang = (window.navigator.language || '').toLowerCase();
  if (navLang.startsWith('ar')) return 'ar';
  if (navLang.startsWith('en')) return 'en';
  if (navLang.startsWith('fr')) return 'fr';
  return 'fr';
}
