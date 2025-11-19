import { MessageCircle, Heart, DollarSign, Shield, Sparkles, Star, Hash, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import heroImage from "@assets/generated_images/Master_Amayon_meditating_hero_7358b602.png";
import portraitImage from "@assets/generated_images/Master_Amayon_professional_portrait_898bc846.png";
import tarotIcon from "@assets/generated_images/Tarot_cards_service_symbol_7c4f3fc1.png";
import astrologyIcon from "@assets/generated_images/Astrology_service_symbol_601a7574.png";
import numerologyIcon from "@assets/generated_images/Numerology_service_symbol_79325110.png";
import protectionIcon from "@assets/generated_images/Protection_service_symbol_944f81ea.png";
import loveIcon from "@assets/generated_images/Love_service_symbol_c1c6b838.png";
import moneyIcon from "@assets/generated_images/Money_service_symbol_d47057dd.png";
import avatar1 from "@assets/generated_images/Testimonial_avatar_woman_1_1bcf5403.png";
import avatar2 from "@assets/generated_images/Testimonial_avatar_man_1_af6b26d8.png";
import avatar3 from "@assets/generated_images/Testimonial_avatar_woman_2_4b50237e.png";
import avatar4 from "@assets/generated_images/Testimonial_avatar_man_2_3ac6efac.png";
import avatar5 from "@assets/generated_images/Testimonial_avatar_woman_3_f3725a0a.png";
import avatar6 from "@assets/generated_images/Testimonial_avatar_man_3_fbdf6f8b.png";
import avatar7 from "@assets/generated_images/Testimonial_avatar_woman_4_3c67bf09.png";
import avatar8 from "@assets/generated_images/Testimonial_avatar_man_4_7164290b.png";
import { type Service, type Testimonial, type FAQItem } from "@shared/schema";

const PHONE_NUMBER = "+33780782681";
const PHONE_DISPLAY = "+33 7 80 78 26 81";

const createWhatsAppLink = (message: string) => {
  return `https://wa.me/${PHONE_NUMBER.replace(/\+/g, "")}?text=${encodeURIComponent(message)}`;
};

const services: Service[] = [
  {
    id: "love",
    name: "Amour & Relations",
    description: "Retrouvez l'harmonie dans votre vie sentimentale",
    icon: loveIcon,
    benefits: [
      "Réconciliation amoureuse",
      "Retour de l'être aimé",
      "Rencontre de l'âme sœur",
      "Protection du couple"
    ]
  },
  {
    id: "money",
    name: "Argent & Prospérité",
    description: "Débloquez vos finances et attirez l'abondance",
    icon: moneyIcon,
    benefits: [
      "Déblocage financier",
      "Attraction de la richesse",
      "Succès professionnel",
      "Opportunités d'affaires"
    ]
  },
  {
    id: "protection",
    name: "Protection Spirituelle",
    description: "Éliminez les énergies négatives et les blocages",
    icon: protectionIcon,
    benefits: [
      "Protection contre le mauvais œil",
      "Purification énergétique",
      "Désenvoûtement",
      "Bouclier spirituel"
    ]
  },
  {
    id: "tarot",
    name: "Tarot & Divination",
    description: "Voyez clairement votre avenir et prenez les bonnes décisions",
    icon: tarotIcon,
    benefits: [
      "Lecture précise des cartes",
      "Prédictions sur l'avenir",
      "Guidance dans vos choix",
      "Réponses à vos questions"
    ]
  },
  {
    id: "astrology",
    name: "Astrologie & Destinée",
    description: "Comprenez votre chemin de vie et votre destinée",
    icon: astrologyIcon,
    benefits: [
      "Thème astral personnalisé",
      "Compatibilité amoureuse",
      "Prévisions astrologiques",
      "Guidance cosmique"
    ]
  },
  {
    id: "numerology",
    name: "Numérologie Sacrée",
    description: "Découvrez les secrets cachés dans vos nombres",
    icon: numerologyIcon,
    benefits: [
      "Étude numérologique complète",
      "Chiffres de chance",
      "Chemin de vie",
      "Vibrations personnelles"
    ]
  }
];

const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Sophie",
    country: "France",
    problem: "Rupture amoureuse",
    review: "Après 6 mois de séparation douloureuse, j'ai contacté le Maître Amayon en désespoir de cause. En seulement 3 semaines, mon ex-compagnon m'a recontactée et nous sommes aujourd'hui plus heureux que jamais. Un grand merci pour votre aide précieuse !",
    avatar: avatar1
  },
  {
    id: "2",
    name: "Marc",
    country: "Belgique",
    problem: "Blocages financiers",
    review: "Mes affaires stagnaient depuis des années malgré tous mes efforts. Maître Amayon a identifié un blocage énergétique et a effectué un rituel de déblocage. Deux mois plus tard, j'ai signé le plus gros contrat de ma carrière. Je recommande vivement !",
    avatar: avatar2
  },
  {
    id: "3",
    name: "Claire",
    country: "Suisse",
    problem: "Mauvais œil",
    review: "Je sentais une énergie négative autour de moi, des malchances à répétition. Le Maître Amayon a effectué un travail de protection et de purification. Depuis, tout va mieux dans ma vie personnelle et professionnelle. Un vrai soulagement !",
    avatar: avatar3
  },
  {
    id: "4",
    name: "Thomas",
    country: "France",
    problem: "Solitude affective",
    review: "Célibataire depuis 5 ans, j'avais perdu espoir de rencontrer quelqu'un. Après la consultation et le rituel d'attraction amoureuse du Maître, j'ai rencontré ma compagne actuelle 3 semaines plus tard. C'est incroyable mais vrai !",
    avatar: avatar4
  },
  {
    id: "5",
    name: "Isabelle",
    country: "Belgique",
    problem: "Dettes accumulées",
    review: "Endettée et sans solution, je ne savais plus quoi faire. Le Maître Amayon m'a aidée avec un rituel de prospérité. En quelques mois, j'ai reçu une promotion inattendue et j'ai pu rembourser toutes mes dettes. Merci infiniment !",
    avatar: avatar5
  },
  {
    id: "6",
    name: "Laurent",
    country: "Suisse",
    problem: "Problèmes familiaux",
    review: "Ma famille était déchirée par des conflits constants. Grâce aux conseils éclairés du Maître Amayon et à son travail spirituel, l'harmonie est revenue dans notre foyer. Ses prédictions se sont toutes réalisées. Un grand maître très sérieux.",
    avatar: avatar6
  },
  {
    id: "7",
    name: "Marie",
    country: "France",
    problem: "Échecs professionnels",
    review: "J'échouais systématiquement dans mes projets professionnels. Le Maître Amayon a détecté un blocage karmique et a travaillé dessus. Aujourd'hui, ma carrière décolle enfin et je vis de ma passion. Je lui en suis éternellement reconnaissante !",
    avatar: avatar7
  },
  {
    id: "8",
    name: "Pierre",
    country: "Belgique",
    problem: "Mariage en crise",
    review: "Mon mariage de 15 ans était au bord du divorce. En dernier recours, j'ai consulté le Maître Amayon. Son travail a sauvé notre couple. Ma femme et moi avons retrouvé la complicité et l'amour du début. Un homme exceptionnel et très professionnel.",
    avatar: avatar8
  }
];

const faqItems: FAQItem[] = [
  {
    id: "1",
    question: "Mes informations personnelles sont-elles protégées ?",
    answer: "Absolument. Toutes vos consultations sont strictement confidentielles. Le Maître Amayon respecte le secret professionnel le plus total. Vos informations personnelles ne seront jamais partagées avec qui que ce soit."
  },
  {
    id: "2",
    question: "Comment se déroule une consultation ?",
    answer: "Après avoir contacté le Maître Amayon sur WhatsApp, vous expliquez votre situation. Il analyse votre cas et vous propose la meilleure approche. La consultation peut se faire par messages, appels vocaux ou vidéo selon votre préférence."
  },
  {
    id: "3",
    question: "Combien coûte une consultation ?",
    answer: "La première prise de contact est totalement gratuite. Le Maître Amayon évalue votre situation et vous propose un accompagnement personnalisé. Les tarifs sont transparents et adaptés à chaque cas. Le paiement se fait de manière sécurisée."
  },
  {
    id: "4",
    question: "En combien de temps puis-je voir des résultats ?",
    answer: "Les résultats varient selon chaque situation. Certaines personnes constatent des changements dès les premiers jours, d'autres en quelques semaines. Le Maître Amayon vous donnera une estimation réaliste lors de votre consultation."
  },
  {
    id: "5",
    question: "Dans quelles langues le Maître Amayon consulte-t-il ?",
    answer: "Le Maître Amayon consulte principalement en français, mais il peut également communiquer en anglais et dans plusieurs langues européennes pour mieux vous servir."
  },
  {
    id: "6",
    question: "Que se passe-t-il si je ne suis pas satisfait ?",
    answer: "Le Maître Amayon s'engage à vous accompagner jusqu'à ce que vous obteniez des résultats satisfaisants. Sa réputation repose sur la réussite de ses consultants et leur satisfaction totale."
  }
];

const whatsappMessages = {
  love: "Bonjour Maître Amayon, je vous contacte pour une consultation concernant mes problèmes sentimentaux. J'aimerais obtenir votre aide.",
  money: "Bonjour Maître Amayon, je souhaite une consultation concernant mes difficultés financières et professionnelles. Merci de votre aide.",
  urgent: "Bonjour Maître Amayon, j'ai besoin de votre aide de toute urgence. Pourriez-vous me consulter rapidement ?",
  general: "Bonjour Maître Amayon, je souhaite prendre rendez-vous pour une consultation. Merci."
};

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center text-white">
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 text-accent drop-shadow-lg" data-testid="heading-hero">
            Grand Maître Amayon
          </h1>
          <p className="text-xl sm:text-2xl md:text-3xl font-light mb-3 sm:mb-4 drop-shadow-md" data-testid="text-hero-subtitle">
            Votre Guide Spirituel Européen de Confiance
          </p>
          <p className="text-base sm:text-lg md:text-xl mb-6 sm:mb-8 max-w-2xl mx-auto drop-shadow-md" data-testid="text-hero-description">
            Problèmes d'amour, blocages financiers, difficultés personnelles ?<br className="hidden sm:block" />
            <span className="sm:hidden"> </span>Trouvez des réponses et des solutions concrètes.
          </p>
          <p className="text-sm md:text-base mb-8 sm:mb-10 opacity-90 drop-shadow-md" data-testid="text-hero-reassurance">
            Consultation rapide, confidentielle et sécurisée
          </p>
          <Button 
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg font-semibold shadow-xl hover:scale-105 transition-transform duration-200 rounded-full"
            asChild
          >
            <a 
              href={createWhatsAppLink(whatsappMessages.general)} 
              target="_blank" 
              rel="noopener noreferrer"
              data-testid="button-whatsapp-hero"
            >
              <MessageCircle className="mr-2 h-6 w-6" />
              Contactez Maître Amayon Maintenant
            </a>
          </Button>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1.5 h-3 bg-white/50 rounded-full mt-2"></div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-12 sm:py-16 md:py-20 px-4 bg-background" id="about">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="order-2 md:order-1">
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-accent mb-6" data-testid="heading-about">
                À Propos du Maître Amayon
              </h2>
              <div className="space-y-4 text-foreground/90">
                <p className="text-lg" data-testid="text-about-intro">
                  Reconnu à travers l'Europe pour son don exceptionnel et sa bienveillance, le Grand Maître Amayon consacre sa vie à aider les personnes en difficulté depuis plus de 25 ans.
                </p>
                <p data-testid="text-about-journey">
                  Initié très jeune aux arts divinatoires par sa grand-mère, une guérisseuse réputée, il a perfectionné ses capacités auprès de maîtres spirituels en Afrique, en Asie et en Europe. Son parcours unique lui confère une maîtrise exceptionnelle des sciences ésotériques.
                </p>
                <p data-testid="text-about-approach">
                  Sa méthode combine voyance pure, tarot, astrologie et rituels ancestraux. Chaque consultation est unique et personnalisée. Le Maître Amayon ne fait jamais de promesses en l'air : il analyse votre situation avec précision et vous propose des solutions concrètes et efficaces.
                </p>
                <p className="font-semibold text-accent" data-testid="text-about-mission">
                  Sa mission : vous redonner espoir et vous guider vers le bonheur que vous méritez.
                </p>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <img 
                src={portraitImage} 
                alt="Maître Amayon" 
                className="rounded-lg shadow-2xl w-full"
                data-testid="img-portrait"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-12 sm:py-16 md:py-20 px-4 bg-card" id="why-choose">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-accent text-center mb-10 sm:mb-12 md:mb-16" data-testid="heading-why-choose">
            Pourquoi Choisir le Maître Amayon ?
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            <Card className="p-6 text-center hover-elevate" data-testid="card-reason-1">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-accent" data-testid="icon-reason-1" />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-3 text-accent" data-testid="heading-reason-1">25+ Ans d'Expérience</h3>
              <p className="text-sm text-muted-foreground" data-testid="text-reason-1">
                Plus de deux décennies au service de milliers de personnes à travers l'Europe
              </p>
            </Card>

            <Card className="p-6 text-center hover-elevate" data-testid="card-reason-2">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="h-8 w-8 text-accent" data-testid="icon-reason-2" />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-3 text-accent" data-testid="heading-reason-2">Consultation Gratuite</h3>
              <p className="text-sm text-muted-foreground" data-testid="text-reason-2">
                Premier contact sans engagement pour comprendre votre situation
              </p>
            </Card>

            <Card className="p-6 text-center hover-elevate" data-testid="card-reason-3">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-accent" data-testid="icon-reason-3" />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-3 text-accent" data-testid="heading-reason-3">Totalement Confidentiel</h3>
              <p className="text-sm text-muted-foreground" data-testid="text-reason-3">
                Secret professionnel absolu, vos informations sont protégées
              </p>
            </Card>

            <Card className="p-6 text-center hover-elevate" data-testid="card-reason-4">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="h-8 w-8 text-accent" data-testid="icon-reason-4" />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-3 text-accent" data-testid="heading-reason-4">Résultats Prouvés</h3>
              <p className="text-sm text-muted-foreground" data-testid="text-reason-4">
                Des centaines de témoignages authentiques de clients satisfaits
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-12 sm:py-16 md:py-20 px-4 bg-background" id="services">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-accent text-center mb-4 sm:mb-6" data-testid="heading-services">
            Mes Spécialités
          </h2>
          <p className="text-center text-muted-foreground mb-10 sm:mb-12 md:mb-16 max-w-2xl mx-auto" data-testid="text-services-subtitle">
            Des solutions spirituelles adaptées à vos besoins spécifiques
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {services.map((service, index) => (
              <Card key={service.id} className="overflow-hidden hover-elevate group" data-testid={`card-service-${index}`}>
                <div className="h-48 overflow-hidden">
                  <img 
                    src={service.icon} 
                    alt={service.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-2xl font-semibold text-accent mb-3" data-testid={`text-service-name-${index}`}>
                    {service.name}
                  </h3>
                  <p className="text-muted-foreground mb-4" data-testid={`text-service-description-${index}`}>
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start text-sm" data-testid={`text-benefit-${index}-${idx}`}>
                        <span className="text-accent mr-2">•</span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-4 bg-card" id="how-it-works">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-accent text-center mb-16" data-testid="heading-how-it-works">
            Comment Ça Marche ?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center" data-testid="step-1">
              <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold" data-testid="step-number-1">
                1
              </div>
              <h3 className="font-serif text-xl font-semibold mb-3 text-accent" data-testid="heading-step-1">Contactez-Moi</h3>
              <p className="text-muted-foreground" data-testid="text-step-1">
                Cliquez sur le bouton WhatsApp et envoyez-moi un message décrivant votre situation
              </p>
            </div>

            <div className="text-center" data-testid="step-2">
              <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold" data-testid="step-number-2">
                2
              </div>
              <h3 className="font-serif text-xl font-semibold mb-3 text-accent" data-testid="heading-step-2">Consultation Personnalisée</h3>
              <p className="text-muted-foreground" data-testid="text-step-2">
                J'analyse votre cas avec précision et vous propose une solution adaptée
              </p>
            </div>

            <div className="text-center" data-testid="step-3">
              <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold" data-testid="step-number-3">
                3
              </div>
              <h3 className="font-serif text-xl font-semibold mb-3 text-accent" data-testid="heading-step-3">Résultats Concrets</h3>
              <p className="text-muted-foreground" data-testid="text-step-3">
                Suivez mes conseils et mon accompagnement pour voir votre vie s'améliorer
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Button 
              size="lg"
              className="bg-primary hover:bg-primary/90 rounded-full"
              asChild
            >
              <a 
                href={createWhatsAppLink(whatsappMessages.general)} 
                target="_blank" 
                rel="noopener noreferrer"
                data-testid="button-whatsapp-how-it-works"
              >
                <MessageCircle className="mr-2" />
                Commencer Maintenant
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 bg-background" id="testimonials">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-accent text-center mb-6" data-testid="heading-testimonials">
            Témoignages de Clients Satisfaits
          </h2>
          <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto" data-testid="text-testimonials-subtitle">
            Des centaines de personnes ont retrouvé le bonheur grâce à mon aide
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={testimonial.id} className="p-6 hover-elevate" data-testid={`card-testimonial-${index}`}>
                <div className="flex items-center mb-4">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover mr-4"
                    data-testid={`img-testimonial-avatar-${index}`}
                  />
                  <div>
                    <h4 className="font-semibold text-accent" data-testid={`text-testimonial-name-${index}`}>{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground" data-testid={`text-testimonial-country-${index}`}>{testimonial.country}</p>
                  </div>
                </div>
                <div className="mb-3">
                  <span className="text-xs font-semibold text-primary uppercase tracking-wide" data-testid={`text-testimonial-problem-${index}`}>
                    {testimonial.problem}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground italic leading-relaxed" data-testid={`text-testimonial-review-${index}`}>
                  "{testimonial.review}"
                </p>
                <div className="flex mt-4 text-accent">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 bg-card" id="faq">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-accent text-center mb-16" data-testid="heading-faq">
            Questions Fréquentes
          </h2>
          <Accordion type="single" collapsible className="space-y-4">
            {faqItems.map((item, index) => (
              <AccordionItem key={item.id} value={item.id} className="border rounded-md px-6" data-testid={`accordion-faq-${index}`}>
                <AccordionTrigger className="text-left font-semibold hover:text-accent" data-testid={`button-faq-question-${index}`}>
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground" data-testid={`text-faq-answer-${index}`}>
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-12 sm:py-16 md:py-20 px-4 bg-gradient-to-br from-background via-card to-accent/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-accent mb-4 sm:mb-6" data-testid="heading-final-cta">
            Prêt à Changer Votre Vie ?
          </h2>
          <p className="text-lg sm:text-xl text-foreground/80 mb-6 sm:mb-8 px-4" data-testid="text-final-cta-description">
            Ne laissez plus vos problèmes vous empêcher d'être heureux.<br className="hidden sm:block" />
            <span className="sm:hidden"> </span>Contactez-moi maintenant pour une consultation gratuite et confidentielle.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-stretch sm:items-center flex-wrap px-4">
            <Button 
              size="lg"
              className="bg-primary hover:bg-primary/90 px-8 rounded-full"
              asChild
            >
              <a 
                href={createWhatsAppLink(whatsappMessages.love)} 
                target="_blank" 
                rel="noopener noreferrer"
                data-testid="button-whatsapp-love"
              >
                <Heart className="mr-2" />
                Problème d'Amour
              </a>
            </Button>
            <Button 
              size="lg"
              className="bg-primary hover:bg-primary/90 px-8 rounded-full"
              asChild
            >
              <a 
                href={createWhatsAppLink(whatsappMessages.money)} 
                target="_blank" 
                rel="noopener noreferrer"
                data-testid="button-whatsapp-money"
              >
                <DollarSign className="mr-2" />
                Problème d'Argent
              </a>
            </Button>
            <Button 
              size="lg"
              className="bg-destructive hover:bg-destructive/90 px-8 rounded-full"
              asChild
            >
              <a 
                href={createWhatsAppLink(whatsappMessages.urgent)} 
                target="_blank" 
                rel="noopener noreferrer"
                data-testid="button-whatsapp-urgent"
              >
                <MessageCircle className="mr-2" />
                Urgence
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-sidebar text-sidebar-foreground py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-serif text-2xl font-bold text-accent mb-4" data-testid="heading-footer-brand">
                Grand Maître Amayon
              </h3>
              <p className="text-sm opacity-90" data-testid="text-footer-tagline">
                Votre guide spirituel de confiance depuis plus de 25 ans.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-accent" data-testid="heading-footer-contact">Contact</h4>
              <div className="space-y-2 text-sm">
                <a 
                  href={createWhatsAppLink(whatsappMessages.general)} 
                  className="flex items-center hover:text-accent transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="link-footer-whatsapp"
                >
                  <MessageCircle className="h-4 w-4 mr-2" />
                  WhatsApp : {PHONE_DISPLAY}
                </a>
                <a 
                  href={`tel:${PHONE_NUMBER}`}
                  className="flex items-center hover:text-accent transition-colors"
                  data-testid="link-footer-phone"
                >
                  <Phone className="h-4 w-4 mr-2" />
                  Téléphone : {PHONE_DISPLAY}
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-accent" data-testid="heading-footer-specialties">Spécialités</h4>
              <ul className="space-y-2 text-sm">
                <li className="opacity-90" data-testid="text-footer-specialty-1">Amour & Relations</li>
                <li className="opacity-90" data-testid="text-footer-specialty-2">Argent & Prospérité</li>
                <li className="opacity-90" data-testid="text-footer-specialty-3">Protection Spirituelle</li>
                <li className="opacity-90" data-testid="text-footer-specialty-4">Voyance & Divination</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-sidebar-border pt-8 text-center text-sm opacity-75">
            <p data-testid="text-footer-copyright">
              © {new Date().getFullYear()} Grand Maître Amayon. Tous droits réservés. Consultation confidentielle et sécurisée.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={createWhatsAppLink(whatsappMessages.general)}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-2xl hover:scale-110 transition-all duration-300 z-50"
        data-testid="button-floating-whatsapp"
        aria-label="Contact WhatsApp"
        style={{
          animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
        }}
      >
        <MessageCircle className="h-8 w-8" />
      </a>
    </div>
  );
}
