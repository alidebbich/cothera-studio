// @polsia:user-owned — Single unified i18n dictionary for FR (master), EN, and AR (MSA).
// Every visible string, meta tag, legal clause, form label, and WhatsApp prefill lives here.

import type { ContactProjectType } from '@/lib/business/services';

export type Lang = 'fr' | 'en' | 'ar';

export interface LegalClause {
  title: string;
  body: string;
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
    pricing: string;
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
    galleryTitle: string;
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
    demoCta: string;
    contactFallbackCta: string;
    harbourNote: string;
  };
  services: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: Array<{
      quai: string;
      title: string;
      description: string;
    }>;
  };
  demo: {
    eyebrow: string;
    heading: string;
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
  pricing: {
    eyebrow: string;
    heading: string;
    intro: string;
    recommendedTag: string;
    currency: string;
    maintenancePrefix: string;
    maintenanceSuffix: string;
    packages: Array<{
      id: 'vitrine' | 'menuQrAdmin' | 'complet';
      dock: string;
      name: string;
      summary: string;
      features: string[];
      recommended?: boolean;
    }>;
  };
  why: {
    eyebrow: string;
    heading: string;
    story: string;
    locationLine: string;
    founderSuffix: string;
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
      homeTitle: 'Cothéra Studio — Sites et menus QR pour cafés et restaurants en Tunisie',
      homeDescription:
        'Un site et un menu QR pour votre café ou restaurant en Tunisie. Modifiez vos prix, vos photos et vos plats en une minute depuis votre téléphone. Démo gratuite avant tout paiement.',
      privacyTitle: 'Politique de confidentialité',
      privacyDescription:
        'Comment Cothéra Studio collecte et traite les demandes envoyées depuis le formulaire de contact, conformément à la loi tunisienne 2004-63.',
      termsTitle: 'Conditions générales de service',
      termsDescription:
        'Conditions générales encadrant la conception de sites vitrines, menus QR et tableaux de bord par Cothéra Studio.',
      legalNoticeTitle: 'Mentions légales',
      legalNoticeDescription: 'Informations légales et hébergement du site Cothéra Studio.',
      faqTitle: 'Questions fréquentes',
      faqDescription:
        'Réponses claires sur la démo gratuite, le menu QR modifiable et la mise en ligne pour cafés et restaurants en Tunisie.',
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
      demo: 'Démo',
      process: 'Parcours',
      pricing: 'Formules',
      why: 'Pourquoi Cothéra',
      faq: 'FAQ',
      contact: 'Contact',
      whatsappCta: 'WhatsApp',
    },
    preloader: {
      skip: 'Passer l’intro',
      tagline: 'Port circulaire · Carthage',
    },
    cinema: {
      scrollCue: 'Faites défiler pour entrer dans le port',
      archLabel: 'Passage vers l’îlot central',
      galleryTitle: 'Galerie des trois quais',
      nightReturnEyebrow: 'Sortie du port · Nuit sur le bassin',
    },
    whatsapp: {
      prefillMessage:
        'Bonjour Cothéra Studio, je souhaite voir une démo pour mon café ou restaurant.',
      floatingLabel: 'Écrire sur WhatsApp',
      heroCta: 'Écrire sur WhatsApp',
      contactCta: 'Écrire sur WhatsApp',
    },
    hero: {
      eyebrow: 'Port numérique · Tunisie',
      h1: 'Un site et un menu QR pour votre café ou restaurant.',
      sub: 'Modifiez vos prix, vos photos et vos plats vous-même, en une minute, depuis votre téléphone. Démo gratuite avant tout paiement.',
      demoCta: 'Voir la démo',
      contactFallbackCta: 'Demander une démo',
      harbourNote: 'Conçu pour être consulté et géré depuis votre téléphone',
    },
    services: {
      eyebrow: 'À quai',
      heading: 'Trois livrables clairs pour votre établissement.',
      intro:
        'Chaque projet rassemble l’essentiel pour attirer vos clients et garder la main sur votre carte sans dépendre d’un prestataire.',
      items: [
        {
          quai: 'Quai 1',
          title: 'Site vitrine',
          description:
            'Une page rapide à l’image de votre café ou restaurant, avec horaires, localisation, photos et accès direct à votre carte.',
        },
        {
          quai: 'Quai 2',
          title: 'Menu QR modifiable',
          description:
            'Un menu scannable à table qui s’ouvre instantanément sur téléphone, sans application à télécharger ni PDF illisible.',
        },
        {
          quai: 'Quai 3',
          title: 'Tableau de bord simple',
          description:
            'Un espace privé pensé pour le mobile pour ajuster un prix, masquer un plat épuisé ou changer une photo en quelques secondes.',
        },
      ],
    },
    demo: {
      eyebrow: 'Dans l’atelier',
      heading: 'Testez la mise à jour d’un tarif en direct.',
      caption:
        'Exemple de site réalisé avec notre système. Votre version sera à l’image de votre établissement.',
      externalButton: 'Ouvrir la démo complète',
      mediaAlt: 'Aperçu visuel du système de site et menu QR pour café et restaurant',
      adminTitle: 'Votre téléphone · Gestion rapide',
      adminHint:
        'Changez le tarif ou l’état ci-dessous : le menu client se met à jour tout de suite.',
      itemLabelCaption: 'Article',
      itemExampleName: 'Exemple',
      itemNoteCaption: 'Description',
      itemDefaultNote: 'Plat ou boisson modifiable à tout moment depuis votre téléphone.',
      priceInputLabel: 'Prix (DT)',
      currency: 'DT',
      availabilityLabel: 'Disponibilité sur le menu',
      availableText: 'Disponible',
      soldOutText: 'Épuisé aujourd’hui',
      previewHeader: 'Aperçu menu QR client',
      previewCafeName: 'Votre établissement',
      previewQrHint: 'Vue client après scan du QR code',
    },
    process: {
      eyebrow: 'Traversée en trois temps',
      heading: 'Du premier message à la mise en ligne, sans complication.',
      steps: [
        {
          number: '01',
          title: 'Accostage',
          description: 'Accostage : on discute 10 minutes.',
        },
        {
          number: '02',
          title: 'Chargement',
          description: 'Chargement : vous recevez une démo à votre nom.',
        },
        {
          number: '03',
          title: 'Appareillage',
          description:
            'Appareillage : vous validez, on met en ligne et on vous montre comment modifier.',
        },
      ],
      paymentLine: 'Paiement en deux étapes : acompte, puis solde à la livraison.',
    },
    pricing: {
      eyebrow: 'Les trois quais',
      heading: 'Choisissez la formule adaptée à votre établissement.',
      intro:
        'Vous recevez d’abord une démo gratuite à votre nom. Le règlement ne démarre qu’après validation.',
      recommendedTag: 'Recommandé',
      currency: 'DT',
      maintenancePrefix: 'Option maintenance & mises à jour :',
      maintenanceSuffix: 'DT/mois',
      packages: [
        {
          id: 'vitrine',
          dock: 'Quai 1',
          name: 'Vitrine',
          summary: 'Pour présenter votre établissement clairement sur mobile et Google.',
          features: [
            'Site vitrine responsive aux couleurs de votre lieu',
            'Horaires, adresse, itinéraire et bouton WhatsApp',
            'Formulaire ou accès contact direct',
          ],
        },
        {
          id: 'menuQrAdmin',
          dock: 'Quai 2',
          name: 'Menu QR + Admin',
          recommended: true,
          summary: 'Pour piloter votre carte et vos prix vous-même au quotidien.',
          features: [
            'Tout le contenu du quai Vitrine',
            'Menu QR rapide optimisé pour téléphone',
            'Tableau de bord simple pour prix, plats et photos',
          ],
        },
        {
          id: 'complet',
          dock: 'Quai 3',
          name: 'Complet',
          summary: 'Pour combiner site, menu QR et visibilité locale complète.',
          features: [
            'Tout le contenu du quai Menu QR + Admin',
            'Optimisation fiche Google Business Profile',
            'SEO local structuré pour votre ville et quartier',
          ],
        },
      ],
    },
    why: {
      eyebrow: 'Pourquoi Cothéra ?',
      heading: 'Un port d’attache pensé pour les lieux d’accueil.',
      story:
        'Le Cothon était le port artificiel de Carthage, bâti autour d’un bassin circulaire avec une île au centre. C’est l’image du studio : un port d’attache qui accueille votre projet et vous livre vite ce dont vous avez besoin.',
      locationLine: 'Studio web indépendant, basé en Tunisie.',
      founderSuffix: 'conçoit chaque site lui-même.',
    },
    faq: {
      eyebrow: 'Questions fréquentes',
      heading: 'Réponses directes avant de commencer.',
      intro: 'Tout ce qu’il faut savoir sur la démo gratuite, le menu QR et le suivi.',
      items: [
        {
          id: 'free-demo',
          question: 'Comment fonctionne la démo gratuite avant paiement ?',
          answer:
            'Après un échange de 10 minutes sur votre établissement et votre carte, nous préparons une première version fonctionnelle à votre nom. Vous la testez sur votre téléphone avant de décider de poursuivre.',
        },
        {
          id: 'mobile-edit',
          question: 'Puis-je changer mes prix et mes plats seul depuis mon téléphone ?',
          answer:
            'Oui. Le tableau de bord est conçu pour un usage sur smartphone : vous modifiez un prix, masquez un plat indisponible ou mettez à jour une photo en moins d’une minute, sans compétence technique.',
        },
        {
          id: 'qr-speed',
          question: 'Pourquoi un menu QR web plutôt qu’un fichier PDF ?',
          answer:
            'Un PDF oblige vos clients à zoomer et reste figé dès qu’un tarif change. Le menu web s’adapte à chaque écran, charge vite sur réseau mobile et reflète immédiatement vos modifications.',
        },
        {
          id: 'payment-steps',
          question: 'Comment se déroule le paiement ?',
          answer:
            'Une fois la démo validée, le paiement se fait en deux étapes : un acompte au lancement du projet, puis le solde à la livraison au moment de la mise en ligne.',
        },
        {
          id: 'handover',
          question: 'Est-ce que vous nous montrez comment utiliser l’outil ?',
          answer:
            'Oui. À l’étape Appareillage, nous mettons le site en ligne et nous vous montrons concrètement comment modifier vos plats, tarifs et photos depuis votre téléphone.',
        },
        {
          id: 'maintenance',
          question: 'Que se passe-t-il après la mise en ligne ?',
          answer:
            'Vous restez autonome pour vos modifications quotidiennes. Si vous souhaitez un suivi technique continu, des ajustements réguliers ou l’assistance d’hébergement, l’option de maintenance mensuelle est disponible.',
        },
      ],
      pageCtaTitle: 'Prêt à voir une démo à votre nom ?',
      pageCtaButton: 'Nous contacter',
    },
    contact: {
      eyebrow: 'Accoster au studio',
      heading: 'Parlons de votre café ou restaurant.',
      intro:
        'Le plus rapide est de nous écrire sur WhatsApp pour recevoir une démo à votre nom. Vous pouvez aussi utiliser le formulaire secondaire ci-contre.',
      primaryChannelLabel: 'Canal principal · Réponse rapide',
      phoneLabel: 'Téléphone',
      emailLabel: 'Email',
      formHeading: 'Demande écrite (secondaire)',
      formSub: 'Décrivez votre établissement et ce dont vous avez besoin.',
      fields: {
        name: 'Nom et établissement',
        email: 'Email de réponse',
        projectType: 'Formule souhaitée',
        projectTypePlaceholder: 'Choisir une formule',
        phoneOrBudget: 'Téléphone / WhatsApp',
        phoneOrBudgetOptional: 'Optionnel',
        phoneOrBudgetHint: 'Indiquez votre numéro si vous préférez être recontacté par message.',
        message: 'Votre projet en quelques lignes',
      },
      projectTypes: {
        vitrine: 'Vitrine',
        menu_qr_admin: 'Menu QR + Admin',
        complet: 'Complet (Site + Menu QR + Google)',
        maintenance: 'Maintenance mensuelle',
        other: 'Autre / à définir ensemble',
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
        name_min: 'Indiquez votre nom ou celui de votre établissement (2 caractères minimum).',
        name_max: 'Maximum 120 caractères.',
        email_invalid: 'Saisissez une adresse email valide.',
        project_type_required: 'Choisissez une formule ou « Autre / à définir ensemble ».',
        budget_max: 'Maximum 120 caractères.',
        message_min: 'Décrivez votre besoin en quelques mots (10 caractères minimum).',
        message_max: 'Maximum 5 000 caractères.',
      },
    },
    footer: {
      tagline: 'Sites vitrines et menus QR modifiables pour cafés et restaurants.',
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
            body: 'Le formulaire de contact recueille uniquement votre nom, votre adresse email de réponse, la formule souhaitée, un numéro ou une précision facultative, ainsi que le contenu de votre message.',
          },
          {
            title: '2. Finalité du traitement',
            body: 'Ces données servent exclusivement à préparer une démonstration, répondre à votre demande de renseignements ou établir un devis pour votre établissement. Elles ne sont ni vendues ni cédées à des tiers.',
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
          'Parole de port : chaque étape et chaque paiement sont validés clairement à l’avance.',
        labels: {
          delivery: 'Délai indicatif de livraison',
          revisions: 'Révisions incluses',
          hosting: 'Hébergement',
        },
        clauses: [
          {
            title: '1. Objet des prestations',
            body: 'Cothéra Studio conçoit des sites vitrines, des menus QR modifiables, des tableaux de bord simples et des prestations de visibilité locale destinés aux cafés, restaurants et établissements de proximité.',
          },
          {
            title: '2. Démonstration et devis',
            body: 'Une première démonstration personnalisée peut être présentée gratuitement avant tout engagement. Toute prestation payante fait l’objet d’un périmètre écrit et d’un devis validé par le client.',
          },
          {
            title: '3. Modalités de paiement',
            body: 'Le règlement s’effectue en deux étapes : un acompte à la validation de la commande, puis le solde à la livraison lors de la mise en ligne.',
          },
          {
            title: '4. Livraison, retours et transfert de propriété',
            body: 'Le studio livre le site et forme le client à la modification de son menu. La propriété des livrables réalisés pour le client est transférée intégralement après paiement complet du solde.',
          },
          {
            title: '5. Hébergement et maintenance',
            body: 'L’hébergement et la maintenance mensuelle font l’objet d’une formule ou d’un accord séparé précisant les mises à jour techniques et le support inclus.',
          },
          {
            title: '6. Responsabilités du client',
            body: 'Le client garantit disposer des droits sur les textes, logos, tarifs et photographies qu’il fournit et reste responsable de l’exactitude des prix et mentions affichés sur son menu.',
          },
          {
            title: '7. Limitation de responsabilité et résiliation',
            body: 'La responsabilité du studio est limitée au montant des sommes effectivement perçues pour la prestation concernée. Chacune des parties peut mettre fin à un accompagnement récurrent selon le préavis convenu au devis.',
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
          'L’ensemble des textes, illustrations, marques et éléments graphiques présentés sur ce site appartient à Cothéra Studio, sauf mention contraire. Toute reproduction sans autorisation écrite est interdite.',
      },
    },
  },

  en: {
    lang: 'en',
    dir: 'ltr',
    meta: {
      homeTitle:
        'Cothéra Studio — Websites and editable QR menus for cafés & restaurants in Tunisia',
      homeDescription:
        'A website and editable QR menu for your café or restaurant in Tunisia. Update prices, photos, and dishes yourself in one minute from your phone. Free demo before any payment.',
      privacyTitle: 'Privacy Policy',
      privacyDescription:
        'How Cothéra Studio collects and processes contact inquiries under Tunisian Organic Law 2004-63.',
      termsTitle: 'Terms of Service',
      termsDescription:
        'Terms governing website, QR menu, and simple dashboard services provided by Cothéra Studio.',
      legalNoticeTitle: 'Legal Notice',
      legalNoticeDescription: 'Legal publisher and hosting information for Cothéra Studio.',
      faqTitle: 'Frequently Asked Questions',
      faqDescription:
        'Clear answers about the free demo, phone-editable QR menu, and launch process.',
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
      demo: 'Live demo',
      process: 'Process',
      pricing: 'Packages',
      why: 'Why Cothéra',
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
      archLabel: 'Archway to the central island',
      galleryTitle: 'Gallery of the three quays',
      nightReturnEyebrow: 'Leaving the harbour · Night over the basin',
    },
    whatsapp: {
      prefillMessage: 'Hello Cothéra Studio, I would like to see a demo for my café or restaurant.',
      floatingLabel: 'Message on WhatsApp',
      heroCta: 'Message on WhatsApp',
      contactCta: 'Message on WhatsApp',
    },
    hero: {
      eyebrow: 'Digital harbour · Tunisia',
      h1: 'A website and QR menu for your café or restaurant.',
      sub: 'Edit your prices, photos, and dishes yourself in one minute from your phone. Free demo before any payment.',
      demoCta: 'View the demo',
      contactFallbackCta: 'Request a demo',
      harbourNote: 'Built to be opened and updated straight from your phone',
    },
    services: {
      eyebrow: 'At the dock',
      heading: 'Three clear deliverables for your venue.',
      intro:
        'Every build brings together what brings guests through your door and lets you update your menu without waiting on a developer.',
      items: [
        {
          quai: 'Quay 1',
          title: 'Showcase website',
          description:
            'A fast mobile page shaped around your café or restaurant, with opening hours, map location, photos, and direct menu access.',
        },
        {
          quai: 'Quay 2',
          title: 'Editable QR menu',
          description:
            'A table-ready menu that opens instantly in any phone browser—no app download and no pinching a blurry PDF.',
        },
        {
          quai: 'Quay 3',
          title: 'Simple dashboard',
          description:
            'A clean private phone interface to adjust a price, hide a sold-out dish, or swap a photo in seconds.',
        },
      ],
    },
    demo: {
      eyebrow: 'Inside the workshop',
      heading: 'Try updating a menu price live.',
      caption: 'Example of a site built with our system. Your version will reflect your own venue.',
      externalButton: 'Open full live demo',
      mediaAlt: 'Visual preview of the café and restaurant website and QR menu system',
      adminTitle: 'Your phone · Quick editor',
      adminHint: 'Change the price or status below and watch the guest QR menu update live.',
      itemLabelCaption: 'Item',
      itemExampleName: 'Example',
      itemNoteCaption: 'Description',
      itemDefaultNote: 'Dish or drink editable anytime straight from your phone.',
      priceInputLabel: 'Price (DT)',
      currency: 'DT',
      availabilityLabel: 'Menu availability',
      availableText: 'Available',
      soldOutText: 'Sold out today',
      previewHeader: 'Guest QR menu preview',
      previewCafeName: 'Your venue',
      previewQrHint: 'Guest view after scanning the table QR code',
    },
    process: {
      eyebrow: 'Three-step crossing',
      heading: 'From first message to launch, kept straightforward.',
      steps: [
        {
          number: '01',
          title: 'Docking',
          description: 'Docking: we talk for 10 minutes.',
        },
        {
          number: '02',
          title: 'Loading',
          description: 'Loading: you receive a demo in your venue’s name.',
        },
        {
          number: '03',
          title: 'Setting sail',
          description: 'Setting sail: you approve, we launch online, and we show you how to edit.',
        },
      ],
      paymentLine: 'Two-step payment: deposit at kickoff, balance on delivery.',
    },
    pricing: {
      eyebrow: 'Three docks',
      heading: 'Choose the package that fits your venue.',
      intro: 'You receive a free demo in your name first. Payment only starts once you approve.',
      recommendedTag: 'Recommended',
      currency: 'DT',
      maintenancePrefix: 'Optional maintenance & updates:',
      maintenanceSuffix: 'DT/month',
      packages: [
        {
          id: 'vitrine',
          dock: 'Quay 1',
          name: 'Vitrine',
          summary: 'Present your café or restaurant clearly on mobile and search.',
          features: [
            'Responsive showcase site tailored to your brand',
            'Hours, address, directions, and WhatsApp button',
            'Direct contact path and inquiry form',
          ],
        },
        {
          id: 'menuQrAdmin',
          dock: 'Quay 2',
          name: 'Menu QR + Admin',
          recommended: true,
          summary: 'Manage your menu items, photos, and prices yourself every day.',
          features: [
            'Everything included in Vitrine',
            'Fast mobile-first QR menu',
            'Simple phone dashboard for prices, dishes, and photos',
          ],
        },
        {
          id: 'complet',
          dock: 'Quay 3',
          name: 'Complet',
          summary: 'Combine website, QR menu, and full local search visibility.',
          features: [
            'Everything included in Menu QR + Admin',
            'Google Business Profile optimization',
            'Structured local SEO for your city and neighborhood',
          ],
        },
      ],
    },
    why: {
      eyebrow: 'Why Cothéra?',
      heading: 'A home harbour built for hospitality businesses.',
      story:
        'The Cothon was the artificial harbour of ancient Carthage, built around a circular basin with an island at its center. It is the studio’s image: a home port that welcomes your project and delivers what you need fast.',
      locationLine: 'Independent web studio based in Tunisia.',
      founderSuffix: 'designs and builds every site personally.',
    },
    faq: {
      eyebrow: 'Frequently asked questions',
      heading: 'Clear answers before we get started.',
      intro: 'Everything you need to know about the free demo, QR menu, and handover.',
      items: [
        {
          id: 'free-demo',
          question: 'How does the free demo before payment work?',
          answer:
            'After a 10-minute chat about your café or restaurant and your menu, we build a working preview under your venue’s name. You test it on your phone before deciding to move forward.',
        },
        {
          id: 'mobile-edit',
          question: 'Can I update prices and dishes myself from my phone?',
          answer:
            'Yes. The dashboard is built for mobile use: change a price, hide a sold-out dish, or swap a photo in under a minute without technical skills.',
        },
        {
          id: 'qr-speed',
          question: 'Why use a web QR menu instead of a PDF?',
          answer:
            'PDFs force guests to pinch and zoom and go stale the moment a price changes. A web menu fits every phone screen, loads quickly on mobile data, and shows your edits right away.',
        },
        {
          id: 'payment-steps',
          question: 'How does payment work?',
          answer:
            'Once you approve your demo, payment happens in two steps: a deposit to begin full setup and the remaining balance on delivery when your site goes live.',
        },
        {
          id: 'handover',
          question: 'Will you show us how to use the editor?',
          answer:
            'Yes. At launch, we walk you through adding dishes, updating prices, and changing photos from your phone.',
        },
        {
          id: 'maintenance',
          question: 'What happens after launch?',
          answer:
            'You stay in control of everyday updates. If you want ongoing technical upkeep, periodic adjustments, or hosting support, our optional monthly maintenance plan is available.',
        },
      ],
      pageCtaTitle: 'Ready to see a demo in your venue’s name?',
      pageCtaButton: 'Contact us',
    },
    contact: {
      eyebrow: 'Come into harbour',
      heading: 'Let’s talk about your café or restaurant.',
      intro:
        'The fastest way is to message us on WhatsApp to receive a free demo under your name. You can also use the secondary form alongside.',
      primaryChannelLabel: 'Primary channel · Fast reply',
      phoneLabel: 'Phone',
      emailLabel: 'Email',
      formHeading: 'Written inquiry (secondary)',
      formSub: 'Share a few details about your venue and what you need.',
      fields: {
        name: 'Your name & venue',
        email: 'Reply email',
        projectType: 'Package',
        projectTypePlaceholder: 'Select a package',
        phoneOrBudget: 'Phone / WhatsApp',
        phoneOrBudgetOptional: 'Optional',
        phoneOrBudgetHint: 'Share your number if you prefer a reply by message.',
        message: 'Tell us about your project',
      },
      projectTypes: {
        vitrine: 'Vitrine',
        menu_qr_admin: 'Menu QR + Admin',
        complet: 'Complet (Site + QR Menu + Google)',
        maintenance: 'Monthly maintenance',
        other: 'Other / decide together',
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
        name_min: 'Enter your name or venue name (at least 2 characters).',
        name_max: 'Keep under 120 characters.',
        email_invalid: 'Enter a valid reply email address.',
        project_type_required: 'Select a package or “Other / decide together”.',
        budget_max: 'Keep under 120 characters.',
        message_min: 'Share a bit more detail (at least 10 characters).',
        message_max: 'Keep under 5,000 characters.',
      },
    },
    footer: {
      tagline: 'Websites and phone-editable QR menus for cafés and restaurants.',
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
            body: 'The contact form only asks for your name, reply email address, selected package, an optional phone or note, and your message.',
          },
          {
            title: '2. Purpose of processing',
            body: 'Submitted details are used solely to prepare your free demo, answer questions, or issue a quote for your venue. We never sell or share your data with third-party brokers.',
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
        harbourWord: 'Harbour word: scope, timeline, and two-step payment are agreed upfront.',
        labels: {
          delivery: 'Estimated delivery',
          revisions: 'Included revisions',
          hosting: 'Hosting',
        },
        clauses: [
          {
            title: '1. Scope of services',
            body: 'Cothéra Studio designs and builds showcase websites, editable QR menus, simple mobile dashboards, and local SEO setup for cafés, restaurants, and hospitality businesses.',
          },
          {
            title: '2. Free demo and quotes',
            body: 'An initial custom demo may be presented free of charge before commitment. Paid work begins only after written scope and quote approval.',
          },
          {
            title: '3. Payment schedule',
            body: 'Payment takes place in two stages: an initial deposit upon order confirmation, and the remaining balance on delivery when going live.',
          },
          {
            title: '4. Delivery, revisions, and ownership',
            body: 'The studio delivers the site and walks the client through editing their menu. Ownership of custom deliverables transfers to the client once full payment is completed.',
          },
          {
            title: '5. Hosting and maintenance',
            body: 'Hosting and ongoing monthly maintenance are governed by an explicit add-on or separate agreement detailing included support.',
          },
          {
            title: '6. Client responsibilities',
            body: 'The client confirms they hold rights to all supplied copy, logos, prices, and photos, and remains responsible for the accuracy of published menu pricing and disclosures.',
          },
          {
            title: '7. Liability and termination',
            body: 'Studio liability is limited to fees actually paid for the relevant project. Recurring maintenance may be terminated by either party according to the notice period stated in the quote.',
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
          'All text, artwork, marks, and graphic assets on this website belong to Cothéra Studio unless otherwise noted. Unauthorized reproduction is prohibited.',
      },
    },
  },

  ar: {
    lang: 'ar',
    dir: 'rtl',
    meta: {
      homeTitle: 'كوثيرا ستوديو — مواقع وقوائم QR قابلة للتعديل للمقاهي والمطاعم في تونس',
      homeDescription:
        'موقع وقائمة QR قابلة للتعديل لمقهاك أو مطعمك في تونس. عدّل الأسعار والصور والأطباق بنفسك خلال دقيقة من هاتفك. عرض تجريبي مجاني قبل أي دفع.',
      privacyTitle: 'سياسة الخصوصية',
      privacyDescription:
        'كيف يعالج كوثيرا ستوديو بيانات نموذج التواصل وفق القانون الأساسي التونسي عدد 63 لسنة 2004.',
      termsTitle: 'شروط الخدمة العامة',
      termsDescription:
        'الشروط العامة المنظمة لتصميم المواقع وقوائم QR ولوحات التحكم البسيطة من كوثيرا ستوديو.',
      legalNoticeTitle: 'البيانات القانونية',
      legalNoticeDescription: 'بيانات الناشر والاستضافة الخاصة بموقع كوثيرا ستوديو.',
      faqTitle: 'الأسئلة الشائعة',
      faqDescription:
        'إجابات واضحة حول العرض التجريبي المجاني وقائمة QR القابلة للتعديل من الهاتف.',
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
      demo: 'التجربة',
      process: 'المسار',
      pricing: 'الباقات',
      why: 'لماذا كوثيرا',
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
      archLabel: 'بوابة الجزيرة الوسطى',
      galleryTitle: 'رواق الأرصفة الثلاثة',
      nightReturnEyebrow: 'الخروج من الميناء · ليل على الحوض',
    },
    whatsapp: {
      prefillMessage: 'مرحباً كوثيرا ستوديو، أرغب في الحصول على عرض تجريبي لمقهاي أو مطعمي.',
      floatingLabel: 'تواصل عبر واتساب',
      heroCta: 'راسلنا على واتساب',
      contactCta: 'راسلنا على واتساب',
    },
    hero: {
      eyebrow: 'ميناء رقمي · تونس',
      h1: 'موقع وقائمة QR لمقهاك أو مطعمك.',
      sub: 'عدّل أسعارك وصورك وأطباقك بنفسك خلال دقيقة واحدة من هاتفك. عرض تجريبي مجاني قبل أي دفع.',
      demoCta: 'شاهد التجربة',
      contactFallbackCta: 'اطلب عرضاً تجريبياً',
      harbourNote: 'مصمم للتصفح والتعديل السريع مباشرة من الهاتف',
    },
    services: {
      eyebrow: 'على الرصيف',
      heading: 'ثلاث خدمات واضحة لمشروعك.',
      intro: 'كل مشروع يجمع ما يحتاجه زبائنك مع إمكانية تعديل قائمتك بنفسك دون انتظار أي مبرمج.',
      items: [
        {
          quai: 'رصيف 1',
          title: 'موقع تعريفي',
          description:
            'صفحة سريعة تعكس هوية مقهاك أو مطعمك مع أوقات العمل والموقع الجغرافي والصور ورابط القائمة.',
        },
        {
          quai: 'رصيف 2',
          title: 'قائمة QR قابلة للتعديل',
          description:
            'قائمة تُفتح فوراً عند مسح الرمز على الطاولة، دون تحميل تطبيق ودون ملفات PDF صعبة القراءة.',
        },
        {
          quai: 'رصيف 3',
          title: 'لوحة تحكم بسيطة',
          description:
            'مساحة خاصة للهاتف لتغيير سعر أو إخفاء طبق غير متوفر أو تحديث صورة خلال ثوانٍ.',
        },
      ],
    },
    demo: {
      eyebrow: 'داخل الورشة',
      heading: 'جرّب تعديل السعر مباشرة الآن.',
      caption: 'مثال لموقع مُنجز بنظامنا. نسختك الخاصة ستكون بهوية مطعمك أو مقهاك.',
      externalButton: 'فتح التجربة الكاملة',
      mediaAlt: 'معاينة نظام الموقع وقائمة QR للمقاهي والمطاعم',
      adminTitle: 'هاتفك · تعديل سريع',
      adminHint: 'غيّر السعر أو الحالة هنا لترى التحديث فوراً في معاينة قائمة الزبون.',
      itemLabelCaption: 'الصنف',
      itemExampleName: 'مثال',
      itemNoteCaption: 'الوصف',
      itemDefaultNote: 'طبق أو مشروب قابل للتعديل في أي وقت من هاتفك.',
      priceInputLabel: 'السعر (د.ت)',
      currency: 'د.ت',
      availabilityLabel: 'التوفر في القائمة',
      availableText: 'متوفر',
      soldOutText: 'غير متوفر اليوم',
      previewHeader: 'معاينة قائمة QR للزبون',
      previewCafeName: 'محلك التجاري',
      previewQrHint: 'ما يراه الزبون بعد مسح رمز QR',
    },
    process: {
      eyebrow: 'مسار من ثلاث خطوات',
      heading: 'من أول رسالة إلى الإطلاق دون تعقيد.',
      steps: [
        {
          number: '01',
          title: 'الرسو',
          description: 'الرسو: نتحدث لمدة 10 دقائق.',
        },
        {
          number: '02',
          title: 'التحميل',
          description: 'التحميل: تصلك نسخة تجريبية باسم محلك.',
        },
        {
          number: '03',
          title: 'الإبحار',
          description: 'الإبحار: توافق، نطلق الموقع ونشرح لك طريقة التعديل.',
        },
      ],
      paymentLine: 'الدفع على مرحلتين: دفعة أولى، ثم الباقي عند التسليم.',
    },
    pricing: {
      eyebrow: 'الأرصفة الثلاثة',
      heading: 'اختر الباقة المناسبة لمشروعك.',
      intro: 'تستلم أولاً عرضاً تجريبياً مجانياً باسمك. لا يبدأ الدفع إلا بعد موافقتك.',
      recommendedTag: 'موصى به',
      currency: 'د.ت',
      maintenancePrefix: 'إضافة الصيانة والتحديثات الشهرية:',
      maintenanceSuffix: 'د.ت / شهر',
      packages: [
        {
          id: 'vitrine',
          dock: 'رصيف 1',
          name: 'تعريفي (Vitrine)',
          summary: 'لعرض مقهاك أو مطعمك بوضوح على الهاتف ومحركات البحث.',
          features: [
            'موقع تعريفي متجاوب بألوان وهوية مكانك',
            'أوقات العمل والموقع على الخريطة وزر واتساب',
            'نموذج تواصل مباشر',
          ],
        },
        {
          id: 'menuQrAdmin',
          dock: 'رصيف 2',
          name: 'قائمة QR + إدارة',
          recommended: true,
          summary: 'لإدارة أطباقك وأسعارك وصورك بنفسك يومياً.',
          features: [
            'كل ميزات باقة الموقع التعريفي',
            'قائمة QR سريعة مخصصة للهاتف',
            'لوحة تحكم بسيطة لتعديل الأسعار والأطباق والصور',
          ],
        },
        {
          id: 'complet',
          dock: 'رصيف 3',
          name: 'الباقة الكاملة',
          summary: 'لجمع الموقع وقائمة QR والظهور المحلي على خرائط غوغل.',
          features: [
            'كل ميزات باقة قائمة QR + إدارة',
            'تحسين ملف النشاط التجاري على Google',
            'تهيئة SEO محلي لمدينتك ومنطقتك',
          ],
        },
      ],
    },
    why: {
      eyebrow: 'لماذا كوثيرا؟',
      heading: 'ميناء آمن لأصحاب المقاهي والمطاعم.',
      story:
        'كان الكوثون ميناء قرطاج الاصطناعي، مبنياً حول حوض دائري تتوسطه جزيرة. هذه هي صورة الاستوديو: ميناء استقبال يحتضن مشروعك ويسلّمك بسرعة ما تحتاجه فعلاً.',
      locationLine: 'استوديو ويب مستقل مقره في تونس.',
      founderSuffix: 'يصمم وينجز كل موقع بنفسه.',
    },
    faq: {
      eyebrow: 'الأسئلة الشائعة',
      heading: 'إجابات واضحة قبل أن نبدأ.',
      intro: 'كل ما تحتاج معرفته حول التجربة المجانية وقائمة QR والتسليم.',
      items: [
        {
          id: 'free-demo',
          question: 'كيف يعمل العرض التجريبي المجاني قبل الدفع؟',
          answer:
            'بعد حديث سريع لمدة 10 دقائق حول مقهاك أو مطعمك وقائمتك، نجهّز نسخة أولية تعمل باسم مكانك لتجربها على هاتفك قبل اتخاذ أي قرار.',
        },
        {
          id: 'mobile-edit',
          question: 'هل أستطيع تعديل الأسعار والأطباق بنفسي من الهاتف؟',
          answer:
            'نعم. لوحة التحكم مصممة للهاتف لتتمكن من تغيير السعر أو إخفاء طبق غير متوفر أو تحديث صورة خلال أقل من دقيقة دون خبرة تقنية.',
        },
        {
          id: 'qr-speed',
          question: 'لماذا قائمة QR على الويب بدلاً من ملف PDF؟',
          answer:
            'ملف PDF يجبر الزبون على التكبير ويصبح قديماً فور تغيّر أي سعر. قائمة الويب تتكيف مع شاشة الهاتف وتفتح بسرعة وتعرض تعديلاتك فوراً.',
        },
        {
          id: 'payment-steps',
          question: 'كيف يتم الدفع؟',
          answer:
            'بعد موافقتك على العرض التجريبي، يتم الدفع على مرحلتين: دفعة أولى عند الانطلاق، والباقي عند التسليم وإطلاق الموقع.',
        },
        {
          id: 'handover',
          question: 'هل تشرحون لنا طريقة التعديل بعد الإطلاق؟',
          answer:
            'نعم. عند التسليم وإطلاق الموقع نريك عملياً كيف تعدّل الأطباق والأسعار والصور من هاتفك.',
        },
        {
          id: 'maintenance',
          question: 'ماذا بعد إطلاق الموقع؟',
          answer:
            'تبقى مستقلاً في تعديلاتك اليومية. وإذا رغبت في متابعة تقنية مستمرة أو تحديثات دورية، تتوفر إضافة الصيانة الشهرية.',
        },
      ],
      pageCtaTitle: 'هل تود رؤية عرض تجريبي باسم مكانك؟',
      pageCtaButton: 'تواصل معنا',
    },
    contact: {
      eyebrow: 'الرسو في الاستوديو',
      heading: 'لنتحدث عن مقهاك أو مطعمك.',
      intro:
        'أسرع طريقة هي مراسلتنا على واتساب للحصول على عرض تجريبي باسم مكانك، كما يمكنك استخدام النموذج الثانوي هنا.',
      primaryChannelLabel: 'القناة الأساسية · رد سريع',
      phoneLabel: 'الهاتف',
      emailLabel: 'البريد الإلكتروني',
      formHeading: 'طلب مكتوب (ثانوي)',
      formSub: 'شاركنا تفاصيل مشروعك وما تحتاجه.',
      fields: {
        name: 'الاسم واسم المحل',
        email: 'البريد الإلكتروني للرد',
        projectType: 'الباقة المطلوبة',
        projectTypePlaceholder: 'اختر الباقة',
        phoneOrBudget: 'رقم الهاتف / واتساب',
        phoneOrBudgetOptional: 'اختياري',
        phoneOrBudgetHint: 'أضف رقمك إذا كنت تفضّل الرد عبر رسالة.',
        message: 'تفاصيل مشروعك باختصار',
      },
      projectTypes: {
        vitrine: 'موقع تعريفي (Vitrine)',
        menu_qr_admin: 'قائمة QR + إدارة',
        complet: 'الباقة الكاملة (موقع + QR + Google)',
        maintenance: 'صيانة شهرية',
        other: 'أخرى / نتفق معاً',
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
        name_min: 'أدخل اسمك أو اسم المحل (حرفان على الأقل).',
        name_max: 'الحد الأقصى 120 حرفاً.',
        email_invalid: 'أدخل بريداً إلكترونياً صحيحاً.',
        project_type_required: 'اختر باقة أو «أخرى / نتفق معاً».',
        budget_max: 'الحد الأقصى 120 حرفاً.',
        message_min: 'اكتب نبذة قصيرة عن طلبك (10 أحرف على الأقل).',
        message_max: 'الحد الأقصى 5000 حرف.',
      },
    },
    footer: {
      tagline: 'مواقع وقوائم QR قابلة للتعديل من الهاتف للمقاهي والمطاعم.',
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
            body: 'يطلب نموذج التواصل فقط الاسم، وبريد الرد الإلكتروني، والباقة المختارة، وملاحظة اختيارية، ونص الرسالة.',
          },
          {
            title: '2. الغرض من المعالجة',
            body: 'تُستخدم البيانات حصراً لإعداد عرض تجريبي أو الإجابة عن استفسارك أو إعداد عرض سعر. لا نبيع ولا نشارك بياناتك مع أطراف تجارية.',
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
        harbourWord: 'كلمة ميناء: النطاق والمدة والدفع على مرحلتين محددان بوضوح منذ البداية.',
        labels: {
          delivery: 'مدة التسليم التقديرية',
          revisions: 'التعديلات المشمولة',
          hosting: 'الاستضافة',
        },
        clauses: [
          {
            title: '1. موضوع الخدمات',
            body: 'يصمم كوثيرا ستوديو مواقع تعريفية وقوائم QR قابلة للتعديل ولوحات تحكم بسيطة وإعداد الظهور المحلي للمقاهي والمطاعم.',
          },
          {
            title: '2. العرض التجريبي وعرض السعر',
            body: 'يمكن تقديم نسخة تجريبية مجانية باسم العميل قبل أي التزام. لا يبدأ العمل المدفوع إلا بعد الموافقة الكتابية على النطاق وعرض السعر.',
          },
          {
            title: '3. شروط الدفع',
            body: 'يتم الدفع على مرحلتين: دفعة أولى عند تأكيد الطلب، ثم باقي المبلغ عند التسليم وإطلاق الموقع.',
          },
          {
            title: '4. التسليم ونقل الملكية',
            body: 'يسلّم الاستوديو الموقع ويشرح للعميل طريقة تعديل القائمة. تنتقل ملكية المخرجات المنجزة للعميل بالكامل بعد سداد كامل المبلغ.',
          },
          {
            title: '5. الاستضافة والصيانة',
            body: 'تخضع الاستضافة والصيانة الشهرية لاتفاق أو إضافة مستقلة تحدد التحديثات التقنية والدعم المشمول.',
          },
          {
            title: '6. مسؤوليات العميل',
            body: 'يضمن العميل امتلاكه حقوق النصوص والشعارات والأسعار والصور التي يزودنا بها، ويبقى مسؤولاً عن صحة الأسعار والمعلومات المنشورة في قائمته.',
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
          'جميع النصوص والرسومات والعلامات والعناصر البصرية في هذا الموقع ملك لكوثيرا ستوديو ما لم يُذكر خلاف ذلك، ويُمنع نسخها دون إذن كتابي.',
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
