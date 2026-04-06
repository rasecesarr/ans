// ANS Surf - Pacific Flow Design
// SurfCampDetail: Salty Souls-inspired storytelling landing page
// Structure: Hero → Quote → Chapter 1 (The Experience) → Photo Break → Chapter 2 (Who Is This For) →
// Quick Stats → Mid CTA → Chapter 3 (The Weekend) → Photo Grid → Chapter 4 (Radisson Riviera) →
// Chapter 5 (Gastronomy) → Included/Not Included → Meet Instructors → FAQ → Final CTA
import { useParams, Link } from "wouter";
import { motion } from "framer-motion";
import {
  ArrowLeft, ArrowRight, Calendar, Users, Check, X, MapPin, Hotel, Utensils,
  Camera, Star, Moon, Waves, Sun, Phone, ChevronDown, Compass, Coffee, Dumbbell
} from "lucide-react";
import { SURF_CAMPS, WHATSAPP_URL, WHATSAPP_NUMBER, LOCATION, IMAGES } from "@/lib/data";
import Navbar from "@/components/Navbar";
import StickyCTA from "@/components/StickyCTA";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import NotFound from "./NotFound";
import { useState, useMemo } from "react";
import { useCMS } from "@/contexts/CMSContext";
import { Editable } from "@/components/Editable";

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7 } } };
const stagger = { visible: { transition: { staggerChildren: 0.12 } } };

const QUOTES = [
  { text: "El surf te enseña que la paciencia y la persistencia son las mejores herramientas.", author: "Kelly Slater" },
  { text: "No hay nada como un fin de semana en el agua para resetear el alma.", author: "Laird Hamilton" },
  { text: "El océano es un maestro silencioso que enseña a través de la experiencia.", author: "Gerry Lopez" },
  { text: "La vida es mejor cuando surfeas con amigos.", author: "Rob Machado" },
  { text: "El surf camp es donde los desconocidos se convierten en familia.", author: "Bethany Hamilton" },
  { text: "Cada ola que surfeas te acerca más a quien realmente eres.", author: "Tom Curren" },
  { text: "El mejor viaje es el que te transforma.", author: "Mark Twain" },
  { text: "No se trata de la ola perfecta, se trata de la experiencia perfecta.", author: "Tradición surfista" },
];

const GALLERY = [
  IMAGES.surfAction, IMAGES.surfLesson, IMAGES.surfGroup, IMAGES.surfGirls,
  IMAGES.chameWaves, IMAGES.surfSchool, IMAGES.surfKids, IMAGES.caracolBeach,
  IMAGES.beachAerial, IMAGES.surfSunset, IMAGES.radissonPool, IMAGES.ventoClub,
  IMAGES.radissonAerial, IMAGES.caracolAerial2, IMAGES.radissonFront, IMAGES.radissonLounge
];

const WHO_IS_THIS_FOR: Record<string, { title: string; description: string; traits: string[] }> = {
  "Principiantes": {
    title: "Para Ti Que Sueñas con Surfear",
    description: "Este camp es para ti si siempre quisiste aprender surf pero nunca tuviste un fin de semana completo para dedicarle. No necesitas experiencia — solo ganas. Llegarás sin saber nada y te irás surfeando olas reales, con video para probarlo.",
    traits: ["Nunca has surfeado o tienes muy poca experiencia", "Quieres un fin de semana diferente, lejos de la rutina", "Te atrae la idea de aprender algo nuevo en la playa", "Buscas una experiencia completa: surf, hotel, comida, comunidad"],
  },
  "Intermedios": {
    title: "Para Ti Que Quieres Romper la Meseta",
    description: "Ya te paras, ya remas, ya atrapas olas. Pero sientes que llevas meses haciendo lo mismo. Este camp está diseñado para darte ese empujón técnico que necesitas, con coaching intensivo, video análisis y un surfer invitado que ha estado exactamente donde tú estás.",
    traits: ["Surfeas pero sientes que no avanzas", "Quieres aprender maniobras nuevas", "Buscas feedback profesional detallado", "Quieres conocer surfistas de tu nivel"],
  },
  "Mixto": {
    title: "Para Todos los Que Aman el Océano",
    description: "No importa tu nivel. Este camp reúne a surfistas de todos los backgrounds en una experiencia compartida. Cada uno recibe coaching personalizado según su nivel, pero la experiencia — las comidas, las noches, la energía — es de todos.",
    traits: ["Quieres una experiencia grupal diversa", "Te gusta conocer gente nueva que comparte tu pasión", "Buscas un fin de semana completo de desconexión", "Valoras tanto el surf como la experiencia social"],
  },
  "Avanzados": {
    title: "Para Ti Que Vives en el Agua",
    description: "Surfeas regularmente y buscas llevar tu performance al siguiente nivel. Este camp es coaching intensivo con un surfer invitado de alto nivel, video análisis detallado y sesiones diseñadas para pulir tu técnica competitiva.",
    traits: ["Surfeas frecuentemente y tienes nivel sólido", "Buscas coaching de nivel competitivo", "Quieres video análisis profesional de tu surf", "Te interesa el networking con otros surfistas avanzados"],
  },
  "Todos": {
    title: "Para Toda la Familia ANS",
    description: "El último camp del año es para todos. Principiantes, intermedios, avanzados — todos juntos cerrando la temporada con la mejor energía. Es más que surf, es celebración.",
    traits: ["Quieres cerrar el año surfeando", "Buscas una experiencia de comunidad", "No importa tu nivel, solo tu actitud", "Quieres crear recuerdos inolvidables"],
  },
};

export default function SurfCampDetail() {
  const { content } = useCMS();
  const { slug } = useParams<{ slug: string }>();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const camp = useMemo(() => {
    const staticCamp = SURF_CAMPS.find((c) => c.slug === slug);
    if (!staticCamp) return null;

    // Merge with CMS content if available
    const cmsItem = (content.surfCamps as any).items?.[slug as string];
    if (cmsItem) {
      return {
        ...staticCamp,
        name: cmsItem.title || staticCamp.name,
        description: cmsItem.description || staticCamp.description,
        image: cmsItem.image || staticCamp.image,
      };
    }
    return staticCamp;
  }, [slug, content.surfCamps]);

  if (!camp) return <NotFound />;

  // Helper to safely get CMS values with deep path support
  const getV = (path: string, fallback: any) => {
    const parts = path.split(".");
    let current: any = content;
    for (const part of parts) {
      if (current === undefined || current === null) return fallback;
      current = current[part];
    }
    return current !== undefined && current !== null ? current : fallback;
  };

  const campIndex = SURF_CAMPS.findIndex((c) => c.slug === slug);
  const prevCamp = campIndex > 0 ? SURF_CAMPS[campIndex - 1] : null;
  const nextCamp = campIndex < SURF_CAMPS.length - 1 ? SURF_CAMPS[campIndex + 1] : null;
  const quote = QUOTES[campIndex % QUOTES.length];
  const whoFor = WHO_IS_THIS_FOR[camp.level] || WHO_IS_THIS_FOR["Mixto"];
  const g = (offset: number) => GALLERY[(campIndex * 3 + offset) % GALLERY.length];

  const baseKey = `surfCamps.items.${slug}.details`;

  const whatsappLink = `${WHATSAPP_URL}?text=Hola! Me interesa el Surf Camp %23${camp.number}: ${encodeURIComponent(camp.name)} (${encodeURIComponent(camp.dates)})`;
  const whatsappCall = `${WHATSAPP_URL}?text=Hola! Quisiera hablar con alguien sobre el Surf Camp %23${camp.number}`;

  const faqs = [
    { q: "¿Qué nivel necesito para este camp?", a: `Este camp es para nivel ${camp.level.toLowerCase()}. Si no estás seguro de tu nivel, escríbenos y te orientamos.` },
    { q: "¿Qué incluye el alojamiento?", a: "Incluye 1 noche en el Hotel Radisson Riviera (habitación doble compartida). El hotel cuenta con piscina, spa, restaurante y todas las amenidades de un resort de primera." },
    { q: "¿Qué pasa si llueve?", a: "El camp se realiza llueva o haga sol. El surf no se detiene por la lluvia. Solo en caso de condiciones extremas se ajusta el programa." },
    { q: "¿Puedo traer mi propia tabla?", a: "Sí, pero también proporcionamos tablas de alta calidad para todos los niveles sin costo adicional." },
    { q: "¿Cómo llego?", a: "Playa Caracol está a 1.5 horas de Ciudad de Panamá. Hay estacionamiento gratuito. Si necesitas transporte, podemos coordinarlo." },
    { q: "¿Puedo cancelar?", a: "Sí. Cancelación gratuita hasta 72 horas antes. También puedes transferir tu cupo a otra persona." },
    { q: "¿Quién es el surfer invitado?", a: "Cada camp cuenta con un surfer invitado relevante del área. Los anunciamos 2 semanas antes del evento en nuestras redes sociales." },
  ];

  return (
    <div className="min-h-screen bg-foam">
      <Navbar />
      <StickyCTA label={`Camp #${camp.number}: ${getV(`${baseKey}.hero.title`, camp.name)}`} price={camp.price} whatsappLink={whatsappLink} />

      {/* ═══════════════════════════════════════════════════════════
          HERO
      ═══════════════════════════════════════════════════════════ */}
      <section className="relative min-h-[70vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <Editable id={`surfCamps.items.${slug}.image`} type="image" src={getV(`surfCamps.items.${slug}.image`, camp.image)} alt={camp.name} className="w-full h-full">
            <div className="absolute inset-0 bg-gradient-to-t from-ocean via-ocean/60 to-ocean/20 pointer-events-none" />
          </Editable>
        </div>
        <div className="relative container pb-12 pt-32 pointer-events-none">
          <Link href="/surf-camps" className="inline-flex items-center gap-1 text-white/60 hover:text-white text-sm font-body mb-6 transition-colors pointer-events-auto">
            <ArrowLeft className="w-4 h-4" /> Todos los Surf Camps
          </Link>
          <div className="max-w-2xl pointer-events-auto">
            <div className="flex items-center gap-3 mb-4 flex-wrap">
            <span className="bg-coral text-white text-sm font-display font-bold px-3 py-1 rounded">Camp #{camp.number}</span>
            <Editable id={`${baseKey}.hero.level`} type="text" as="span" className="bg-white/15 text-white text-sm font-display px-3 py-1 rounded">
              {getV(`${baseKey}.hero.level`, camp.level)}
            </Editable>
            <Editable id={`${baseKey}.hero.highlight`} type="text" as="span" className="bg-white/15 text-white text-sm font-display px-3 py-1 rounded">
              {getV(`${baseKey}.hero.highlight`, camp.highlight)}
            </Editable>
          </div>
          <Editable id={`surfCamps.items.${slug}.title`} type="text" as="h1" className="font-display text-4xl sm:text-5xl lg:text-7xl font-extrabold text-white mb-4 leading-[1.05]">
            {getV(`surfCamps.items.${slug}.title`, camp.name)}
          </Editable>
          <Editable id={`surfCamps.items.${slug}.description`} type="textarea" as="p" className="text-white/80 font-body text-lg sm:text-xl max-w-2xl mb-6">
            {getV(`surfCamps.items.${slug}.description`, camp.description)}
          </Editable>

          <div className="flex flex-wrap gap-5 text-white/70 text-sm font-body mb-8">
            <Editable id={`${baseKey}.hero.dates`} type="text" as="span" className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-coral" /> {getV(`${baseKey}.hero.dates`, camp.dates)}
            </Editable>
            <Editable id={`${baseKey}.hero.duration`} type="text" as="span" className="flex items-center gap-1.5">
              <Moon className="w-4 h-4 text-coral" /> {getV(`${baseKey}.hero.duration`, "2 días, 1 noche")}
            </Editable>
            <Editable id={`${baseKey}.hero.capacity`} type="text" as="span" className="flex items-center gap-1.5">
              <Users className="w-4 h-4 text-coral" /> Máximo {getV(`${baseKey}.hero.capacity`, camp.capacity)} personas
            </Editable>
            <Editable id={`${baseKey}.hero.hotel`} type="text" as="span" className="flex items-center gap-1.5">
              <Hotel className="w-4 h-4 text-coral" /> {getV(`${baseKey}.hero.hotel`, "Radisson Riviera")}
            </Editable>
          </div>

            <div className="flex flex-wrap gap-4">
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-coral hover:bg-coral-hover text-white px-8 py-4 rounded-md font-display font-bold text-lg transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">
                Reservar Mi Cupo — ${camp.price} <ArrowRight className="w-5 h-5" />
              </a>
              <a href={whatsappCall} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-2 border-white/30 hover:border-white/60 text-white px-6 py-4 rounded-md font-display font-semibold transition-all">
                <Phone className="w-4 h-4" /> Hablar con Alguien
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          INSPIRATIONAL QUOTE
      ═══════════════════════════════════════════════════════════ */}
      <section className="bg-ocean py-14">
        <div className="container text-center">
          <motion.blockquote initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="max-w-3xl mx-auto">
            <Editable id={`${baseKey}.quote.text`} type="textarea" as="p" className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-white italic leading-relaxed">
              "{getV(`${baseKey}.quote.text`, quote.text)}"
            </Editable>
            <Editable id={`${baseKey}.quote.author`} type="text" as="cite" className="block mt-4 text-coral font-body text-sm not-italic tracking-wider uppercase">
              — {getV(`${baseKey}.quote.author`, quote.author)}
            </Editable>
          </motion.blockquote>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          CHAPTER 1: THE EXPERIENCE — Split photo + text
      ═══════════════════════════════════════════════════════════ */}
      <section className="bg-foam py-20">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
              <motion.div variants={fadeUp} className="relative">
                <Editable id={`${baseKey}.chapter1.image`} type="image" src={getV(`${baseKey}.chapter1.image`, g(0))} alt="Surf Camp experience" className="w-full h-[500px]">
                  <div className="absolute -bottom-6 -right-6 bg-coral text-white p-4 rounded-lg shadow-lg hidden lg:block">
                    <Hotel className="w-6 h-6 mb-1" />
                    <span className="font-display font-bold text-sm block">Radisson Riviera</span>
                    <span className="text-white/80 text-xs">1 noche incluida</span>
                  </div>
                </Editable>
              </motion.div>

              <motion.div variants={fadeUp}>
                <Editable id={`${baseKey}.chapter1.overline`} type="text" as="span" className="text-coral text-xs font-display font-semibold uppercase tracking-[0.2em]">
                  {getV(`${baseKey}.chapter1.overline`, "Capítulo 1")}
                </Editable>
                <Editable id={`${baseKey}.chapter1.title`} type="text" as="h2" className="font-display text-3xl sm:text-4xl font-bold text-ocean mt-2 mb-6">
                  {getV(`${baseKey}.chapter1.title`, "La Experiencia")}
                </Editable>
                <Editable id={`${baseKey}.chapter1.p1`} type="textarea" as="p" className="text-foreground font-body text-lg leading-relaxed mb-6">
                  {getV(`${baseKey}.chapter1.p1`, "Un fin de semana completo de inmersión en el surf. Desde el viernes por la tarde hasta el domingo, vivirás la experiencia ANS en su máxima expresión: surf intensivo con un surfer invitado de renombre, alojamiento en el Hotel Radisson Riviera, todas las comidas en Vento Beach Club, y la mejor comunidad de surf de Panamá.")}
                </Editable>
                <Editable id={`${baseKey}.chapter1.p2`} type="textarea" as="p" className="text-muted-foreground font-body leading-relaxed mb-6">
                  {getV(`${baseKey}.chapter1.p2`, "Imagínate despertar en un hotel frente al mar, desayunar con vista al Pacífico, caminar a la playa y encontrar a tu instructor esperándote con las tablas listas. Surfeas toda la mañana, almuerzas con el grupo en el restaurante del resort, y por la tarde revisas tu video con el surfer invitado que te da tips que normalmente solo comparte en competencia. Así es un Surf Camp ANS.")}
                </Editable>
                <Editable id={`${baseKey}.chapter1.p3`} type="textarea" as="p" className="text-muted-foreground font-body leading-relaxed mb-8">
                  {getV(`${baseKey}.chapter1.p3`, "No es solo un curso de surf. Es un fin de semana donde todo está pensado para que solo te preocupes por una cosa: mejorar tu surf y disfrutar el proceso.")}
                </Editable>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white rounded-lg p-5 shadow-sm border border-sand/50">
                    <Waves className="w-6 h-6 text-coral mb-3" />
                    <Editable id={`${baseKey}.chapter1.feature1.title`} type="text" as="h4" className="font-display font-bold text-ocean text-sm">
                      {getV(`${baseKey}.chapter1.feature1.title`, "4 Sesiones de Surf")}
                    </Editable>
                    <Editable id={`${baseKey}.chapter1.feature1.desc`} type="text" as="p" className="text-muted-foreground text-xs mt-1 leading-relaxed">
                      {getV(`${baseKey}.chapter1.feature1.desc`, "2 horas cada sesión, 2 por día, con coaching personalizado.")}
                    </Editable>
                  </div>
                  <div className="bg-white rounded-lg p-5 shadow-sm border border-sand/50">
                    <Star className="w-6 h-6 text-coral mb-3" />
                    <Editable id={`${baseKey}.chapter1.feature2.title`} type="text" as="h4" className="font-display font-bold text-ocean text-sm">
                      {getV(`${baseKey}.chapter1.feature2.title`, "Surfer Invitado")}
                    </Editable>
                    <Editable id={`${baseKey}.chapter1.feature2.desc`} type="text" as="p" className="text-muted-foreground text-xs mt-1 leading-relaxed">
                      {getV(`${baseKey}.chapter1.feature2.desc`, "Un surfista relevante del área comparte su experiencia contigo.")}
                    </Editable>
                  </div>
                  <div className="bg-white rounded-lg p-5 shadow-sm border border-sand/50">
                    <Camera className="w-6 h-6 text-coral mb-3" />
                    <Editable id={`${baseKey}.chapter1.feature3.title`} type="text" as="h4" className="font-display font-bold text-ocean text-sm">
                      {getV(`${baseKey}.chapter1.feature3.title`, "Video + Fotos")}
                    </Editable>
                    <Editable id={`${baseKey}.chapter1.feature3.desc`} type="text" as="p" className="text-muted-foreground text-xs mt-1 leading-relaxed">
                      {getV(`${baseKey}.chapter1.feature3.desc`, "Video análisis personal + fotografía profesional incluida.")}
                    </Editable>
                  </div>
                  <div className="bg-white rounded-lg p-5 shadow-sm border border-sand/50">
                    <Hotel className="w-6 h-6 text-coral mb-3" />
                    <Editable id={`${baseKey}.chapter1.feature4.title`} type="text" as="h4" className="font-display font-bold text-ocean text-sm">
                      {getV(`${baseKey}.chapter1.feature4.title`, "Todo Incluido")}
                    </Editable>
                    <Editable id={`${baseKey}.chapter1.feature4.desc`} type="text" as="p" className="text-muted-foreground text-xs mt-1 leading-relaxed">
                      {getV(`${baseKey}.chapter1.feature4.desc`, "Hotel, desayunos, almuerzos, cena, snacks y bebidas.")}
                    </Editable>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FULL-WIDTH PHOTO BREAK */}
      <section className="grid grid-cols-3 h-[400px] lg:h-[500px] overflow-hidden">
        <Editable id={`${baseKey}.gallery.img1`} type="image" src={getV(`${baseKey}.gallery.img1`, g(1))} className="w-full h-full" />
        <Editable id={`${baseKey}.gallery.img2`} type="image" src={getV(`${baseKey}.gallery.img2`, g(2))} className="w-full h-full" />
        <Editable id={`${baseKey}.gallery.img3`} type="image" src={getV(`${baseKey}.gallery.img3`, g(3))} className="w-full h-full" />
      </section>

      {/* ═══════════════════════════════════════════════════════════
          CHAPTER 2: WHO IS THIS FOR
      ═══════════════════════════════════════════════════════════ */}
      <section className="bg-white py-20">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="max-w-3xl mx-auto text-center">
            <motion.div variants={fadeUp}>
              <Editable id={`${baseKey}.chapter2.overline`} type="text" as="span" className="text-coral text-xs font-display font-semibold uppercase tracking-[0.2em]">
                {getV(`${baseKey}.chapter2.overline`, "Capítulo 2")}
              </Editable>
              <Editable id={`${baseKey}.chapter2.title`} type="text" as="h2" className="font-display text-3xl sm:text-4xl font-bold text-ocean mt-2 mb-6">
                {getV(`${baseKey}.chapter2.title`, whoFor.title)}
              </Editable>
              <Editable id={`${baseKey}.chapter2.description`} type="textarea" as="p" className="text-foreground font-body text-lg leading-relaxed mb-10">
                {getV(`${baseKey}.chapter2.description`, whoFor.description)}
              </Editable>
            </motion.div>
            <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left max-w-xl mx-auto">
              {(getV(`${baseKey}.chapter2.traits`, whoFor.traits) as string[]).map((trait, i) => (
                <div key={i} className="flex items-start gap-3 p-3">
                  <div className="w-6 h-6 rounded-full bg-coral/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-coral" />
                  </div>
                  <Editable id={`${baseKey}.chapter2.traits.${i}`} type="text" as="span" className="text-foreground font-body text-sm leading-relaxed">
                    {trait}
                  </Editable>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* QUICK STATS */}
      <section className="bg-foam py-12 border-y border-sand/30">
        <div className="container">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-6 text-center">
            {[
              { id: "capacity", icon: <Users className="w-7 h-7" />, label: "Grupo", value: `${camp.capacity} máx` },
              { id: "duration", icon: <Moon className="w-7 h-7" />, label: "Duración", value: "2 días, 1 noche" },
              { id: "level", icon: <Star className="w-7 h-7" />, label: "Nivel", value: camp.level },
              { id: "equipment", icon: <Compass className="w-7 h-7" />, label: "Equipo", value: "Incluido" },
              { id: "hotel", icon: <Hotel className="w-7 h-7" />, label: "Hotel", value: "Radisson Riviera" },
            ].map((stat, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex flex-col items-center gap-2">
                <div className="text-coral">{stat.icon}</div>
                <Editable id={`${baseKey}.stats.${stat.id}.value`} type="text" as="span" className="font-display font-bold text-ocean text-base">
                  {getV(`${baseKey}.stats.${stat.id}.value`, stat.value)}
                </Editable>
                <Editable id={`${baseKey}.stats.${stat.id}.label`} type="text" as="span" className="text-muted-foreground text-xs font-body uppercase tracking-wider">
                  {getV(`${baseKey}.stats.${stat.id}.label`, stat.label)}
                </Editable>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* MID-PAGE CTA */}
      <section className="relative py-16 overflow-hidden">
        <div className="absolute inset-0">
          <Editable id={`${baseKey}.cta1.image`} type="image" src={getV(`${baseKey}.cta1.image`, IMAGES.chameWaves)} alt="Olas" className="w-full h-full">
            <div className="absolute inset-0 bg-ocean/85" />
          </Editable>
        </div>
        <div className="relative container text-center">
          <Editable id={`${baseKey}.cta1.title`} type="text" as="h3" className="font-display text-2xl sm:text-3xl font-bold text-white mb-3">
            {getV(`${baseKey}.cta1.title`, "Un Fin de Semana Que Cambia Todo.")}
          </Editable>
          <Editable id={`${baseKey}.cta1.description`} type="textarea" as="p" className="text-white/70 font-body text-lg max-w-xl mx-auto mb-8">
            {getV(`${baseKey}.cta1.description`, `Solo ${camp.capacity} cupos. Surf, hotel, comidas, comunidad — todo incluido por $${camp.price}.`)}
          </Editable>
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-coral hover:bg-coral-hover text-white px-8 py-4 rounded-md font-display font-bold text-lg transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">
            Reservar Ahora <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          CHAPTER 3: THE WEEKEND — Two-day schedule
      ═══════════════════════════════════════════════════════════ */}
      <section className="bg-foam py-20">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.div variants={fadeUp} className="text-center mb-12">
              <Editable id={`${baseKey}.chapter3.overline`} type="text" as="span" className="text-coral text-xs font-display font-semibold uppercase tracking-[0.2em]">
                {getV(`${baseKey}.chapter3.overline`, "Capítulo 3")}
              </Editable>
              <Editable id={`${baseKey}.chapter3.title`} type="text" as="h2" className="font-display text-3xl sm:text-4xl font-bold text-ocean mt-2">
                {getV(`${baseKey}.chapter3.title`, "Tu Fin de Semana")}
              </Editable>
              <Editable id={`${baseKey}.chapter3.description`} type="textarea" as="p" className="text-muted-foreground font-body mt-3 max-w-xl mx-auto">
                {getV(`${baseKey}.chapter3.description`, "Dos días diseñados para maximizar tu tiempo en el agua y tu experiencia fuera de ella.")}
              </Editable>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {/* Saturday */}
              <motion.div variants={fadeUp} className="bg-white rounded-lg p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-coral flex items-center justify-center text-white font-display font-bold text-sm">S</div>
                  <div>
                    <Editable id={`${baseKey}.schedule.saturday.title`} type="text" as="h3" className="font-display font-bold text-ocean">
                      {getV(`${baseKey}.schedule.saturday.title`, "Sábado")}
                    </Editable>
                    <Editable id={`${baseKey}.schedule.saturday.subtitle`} type="text" as="p" className="text-muted-foreground text-xs font-body">
                      {getV(`${baseKey}.schedule.saturday.subtitle`, "Día completo de inmersión")}
                    </Editable>
                  </div>
                </div>
                <div className="space-y-0">
                  {camp.saturdaySchedule.map((item, i) => (
                    <div key={i} className={`flex gap-3 py-3 ${i < camp.saturdaySchedule.length - 1 ? "border-b border-sand/30" : ""}`}>
                      <Editable id={`${baseKey}.schedule.saturday.items.${i}.time`} type="text" as="span" className="w-16 shrink-0 font-display font-bold text-coral text-xs">
                        {getV(`${baseKey}.schedule.saturday.items.${i}.time`, item.time)}
                      </Editable>
                      <Editable id={`${baseKey}.schedule.saturday.items.${i}.activity`} type="text" as="span" className="text-foreground font-body text-sm">
                        {getV(`${baseKey}.schedule.saturday.items.${i}.activity`, item.activity)}
                      </Editable>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Sunday */}
              <motion.div variants={fadeUp} className="bg-white rounded-lg p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-ocean flex items-center justify-center text-white font-display font-bold text-sm">D</div>
                  <div>
                    <Editable id={`${baseKey}.schedule.sunday.title`} type="text" as="h3" className="font-display font-bold text-ocean">
                      {getV(`${baseKey}.schedule.sunday.title`, "Domingo")}
                    </Editable>
                    <Editable id={`${baseKey}.schedule.sunday.subtitle`} type="text" as="p" className="text-muted-foreground text-xs font-body">
                      {getV(`${baseKey}.schedule.sunday.subtitle`, "Cierre y certificación")}
                    </Editable>
                  </div>
                </div>
                <div className="space-y-0">
                  {camp.sundaySchedule.map((item, i) => (
                    <div key={i} className={`flex gap-3 py-3 ${i < camp.sundaySchedule.length - 1 ? "border-b border-sand/30" : ""}`}>
                      <Editable id={`${baseKey}.schedule.sunday.items.${i}.time`} type="text" as="span" className="w-16 shrink-0 font-display font-bold text-coral text-xs">
                        {getV(`${baseKey}.schedule.sunday.items.${i}.time`, item.time)}
                      </Editable>
                      <Editable id={`${baseKey}.schedule.sunday.items.${i}.activity`} type="text" as="span" className="text-foreground font-body text-sm">
                        {getV(`${baseKey}.schedule.sunday.items.${i}.activity`, item.activity)}
                      </Editable>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PHOTO GRID */}
      <section className="grid grid-cols-2 md:grid-cols-4 h-[400px] overflow-hidden">
        <Editable id={`${baseKey}.gallery2.img1`} type="image" src={getV(`${baseKey}.gallery2.img1`, g(4))} alt="Lifestyle" className="w-full h-full" />
        <Editable id={`${baseKey}.gallery2.img2`} type="image" src={getV(`${baseKey}.gallery2.img2`, g(5))} alt="Lifestyle" className="w-full h-full" />
        <Editable id={`${baseKey}.gallery2.img3`} type="image" src={getV(`${baseKey}.gallery2.img3`, g(6))} alt="Lifestyle" className="w-full h-full md:block hidden" />
        <Editable id={`${baseKey}.gallery2.img4`} type="image" src={getV(`${baseKey}.gallery2.img4`, g(7))} alt="Lifestyle" className="w-full h-full md:block hidden" />
      </section>

      {/* ═══════════════════════════════════════════════════════════
          CHAPTER 4: RADISSON RIVIERA — Where you stay
      ═══════════════════════════════════════════════════════════ */}
      <section className="bg-white py-20">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
              <motion.div variants={fadeUp} className="order-2 lg:order-1">
                <Editable id={`${baseKey}.chapter4.overline`} type="text" as="span" className="text-coral text-xs font-display font-semibold uppercase tracking-[0.2em]">
                  {getV(`${baseKey}.chapter4.overline`, "Capítulo 4")}
                </Editable>
                <Editable id={`${baseKey}.chapter4.title`} type="text" as="h2" className="font-display text-3xl sm:text-4xl font-bold text-ocean mt-2 mb-6">
                  {getV(`${baseKey}.chapter4.title`, "Tu Casa Este Fin de Semana")}
                </Editable>
                <Editable id={`${baseKey}.chapter4.p1`} type="textarea" as="p" className="text-foreground font-body text-lg leading-relaxed mb-6">
                  {getV(`${baseKey}.chapter4.p1`, "El Hotel Radisson Riviera en Playa Caracol es mucho más que un lugar para dormir. Es donde tu experiencia de surf se convierte en una experiencia de resort completa.")}
                </Editable>
                <Editable id={`${baseKey}.chapter4.p2`} type="textarea" as="p" className="text-muted-foreground font-body leading-relaxed mb-6">
                  {getV(`${baseKey}.chapter4.p2`, "Habitaciones con vista al mar, piscina infinita frente al Pacífico, restaurante Vento Beach Club con gastronomía de primer nivel, y la playa literalmente a tus pies. Después de un día intenso de surf, no hay mejor lugar para recargar energías.")}
                </Editable>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  {["Habitación doble con A/C", "Piscina infinita", "Restaurante Vento", "WiFi incluido", "Estacionamiento", "Acceso a la playa"].map((amenity, i) => (
                    <div key={i} className="flex items-center gap-2 text-foreground font-body">
                      <Check className="w-4 h-4 text-coral shrink-0" />
                      <Editable id={`${baseKey}.chapter4.amenities.${i}`} type="text" as="span">
                        {getV(`${baseKey}.chapter4.amenities.${i}`, amenity)}
                      </Editable>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div variants={fadeUp} className="order-1 lg:order-2 space-y-4">
                <Editable id={`${baseKey}.chapter4.img1`} type="image" src={getV(`${baseKey}.chapter4.img1`, IMAGES.radissonPool)} alt="Piscina Radisson Riviera" className="w-full h-[300px]" />
                <div className="grid grid-cols-2 gap-4">
                  <Editable id={`${baseKey}.chapter4.img2`} type="image" src={getV(`${baseKey}.chapter4.img2`, IMAGES.radissonAerial)} alt="Radisson aéreo" className="w-full h-[180px]" />
                  <Editable id={`${baseKey}.chapter4.img3`} type="image" src={getV(`${baseKey}.chapter4.img3`, IMAGES.radissonLounge)} alt="Radisson lounge" className="w-full h-[180px]" />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          CHAPTER 5: GASTRONOMY — Vento Beach Club
      ═══════════════════════════════════════════════════════════ */}
      <section className="bg-foam py-20">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
              <motion.div variants={fadeUp}>
                <Editable id={`${baseKey}.chapter5.image`} type="image" src={getV(`${baseKey}.chapter5.image`, IMAGES.ventoClub)} alt="Vento Beach Club" className="w-full h-[400px]" />
              </motion.div>
              <motion.div variants={fadeUp}>
                <Editable id={`${baseKey}.chapter5.overline`} type="text" as="span" className="text-coral text-xs font-display font-semibold uppercase tracking-[0.2em]">
                  {getV(`${baseKey}.chapter5.overline`, "Capítulo 5")}
                </Editable>
                <Editable id={`${baseKey}.chapter5.title`} type="text" as="h2" className="font-display text-3xl sm:text-4xl font-bold text-ocean mt-2 mb-6">
                  {getV(`${baseKey}.chapter5.title`, "La Gastronomía")}
                </Editable>
                <Editable id={`${baseKey}.chapter5.p1`} type="textarea" as="p" className="text-foreground font-body text-lg leading-relaxed mb-6">
                  {getV(`${baseKey}.chapter5.p1`, "Todas tus comidas están incluidas en Vento Beach Club, el restaurante del resort Playa Caracol. Desayunos energéticos antes de surfear, almuerzos completos después de las sesiones, y una cena grupal el sábado por la noche.")}
                </Editable>
                <Editable id={`${baseKey}.chapter5.p2`} type="textarea" as="p" className="text-muted-foreground font-body leading-relaxed mb-6">
                  {getV(`${baseKey}.chapter5.p2`, "La gastronomía es parte integral de la experiencia. No es un \"almuerzo rápido\" — es sentarte con tu grupo, compartir las historias del día, reírte de las caídas y celebrar las olas que atrapaste. Todo frente al mar.")}
                </Editable>

                <div className="space-y-3">
                  {[
                    { id: "breakfast", icon: <Coffee className="w-5 h-5" />, meal: "Desayunos", desc: "Sábado y domingo — energía para surfear" },
                    { id: "lunch", icon: <Utensils className="w-5 h-5" />, meal: "Almuerzos", desc: "Sábado y domingo — menú completo" },
                    { id: "dinner", icon: <Moon className="w-5 h-5" />, meal: "Cena Grupal", desc: "Sábado noche — la mejor del fin de semana" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4 bg-white rounded-lg p-4 shadow-sm">
                      <div className="text-coral">{item.icon}</div>
                      <div>
                        <Editable id={`${baseKey}.chapter5.meals.${item.id}.title`} type="text" as="span" className="font-display font-bold text-ocean text-sm block">
                          {getV(`${baseKey}.chapter5.meals.${item.id}.title`, item.meal)}
                        </Editable>
                        <Editable id={`${baseKey}.chapter5.meals.${item.id}.desc`} type="text" as="p" className="text-muted-foreground text-xs font-body">
                          {getV(`${baseKey}.chapter5.meals.${item.id}.desc`, item.desc)}
                        </Editable>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          INCLUDED / NOT INCLUDED
      ═══════════════════════════════════════════════════════════ */}
      <section className="bg-white py-20">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <Editable id={`${baseKey}.included.title`} type="text" as="h2" className="font-display text-3xl font-bold text-ocean text-center mb-12">
              {getV(`${baseKey}.included.title`, "¿Qué Incluye Tu Surf Camp?")}
            </Editable>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <motion.div variants={fadeUp} className="bg-foam rounded-lg p-8 shadow-sm border border-sand/50">
                <Editable id={`${baseKey}.included.box1.title`} type="text" as="h3" className="font-display font-bold text-ocean text-lg mb-6 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center"><Check className="w-4 h-4 text-green-600" /></div>
                  {getV(`${baseKey}.included.box1.title`, "Incluido")}
                </Editable>
                <div className="space-y-3">
                  {camp.includes.map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <Check className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                      <Editable id={`${baseKey}.included.items.${i}`} type="text" as="span" className="text-foreground font-body text-sm">
                        {getV(`${baseKey}.included.items.${i}`, item)}
                      </Editable>
                    </div>
                  ))}
                </div>
              </motion.div>
              <motion.div variants={fadeUp} className="bg-foam rounded-lg p-8 shadow-sm border border-sand/50">
                <Editable id={`${baseKey}.notIncluded.box2.title`} type="text" as="h3" className="font-display font-bold text-ocean text-lg mb-6 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center"><X className="w-4 h-4 text-red-400" /></div>
                  {getV(`${baseKey}.notIncluded.box2.title`, "No Incluido")}
                </Editable>
                <div className="space-y-3">
                  {["Transporte hasta Playa Caracol", "Bebidas alcohólicas", "Seguro de viaje personal", "Propinas (opcionales)"].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <X className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                      <Editable id={`${baseKey}.notIncluded.items.${i}`} type="text" as="span" className="text-muted-foreground font-body text-sm">
                        {getV(`${baseKey}.notIncluded.items.${i}`, item)}
                      </Editable>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* MEET INSTRUCTORS */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <Editable id={`${baseKey}.instructors.bg`} type="image" src={getV(`${baseKey}.instructors.bg`, IMAGES.beachAerial)} alt="Playa Caracol" className="w-full h-full">
            <div className="absolute inset-0 bg-ocean/90" />
          </Editable>
        </div>
        <div className="relative container text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.div variants={fadeUp}>
              <Editable id={`${baseKey}.instructors.title`} type="text" as="h2" className="font-display text-3xl font-bold text-white mb-3">
                {getV(`${baseKey}.instructors.title`, "Conoce a Tu Equipo")}
              </Editable>
              <Editable id={`${baseKey}.instructors.description`} type="textarea" as="p" className="text-white/70 font-body max-w-xl mx-auto mb-12">
                {getV(`${baseKey}.instructors.description`, "Instructores certificados ISA + un surfer invitado de renombre en cada camp.")}
              </Editable>
            </motion.div>
            <motion.div variants={fadeUp} className="grid grid-cols-2 sm:grid-cols-4 gap-8 max-w-3xl mx-auto">
              {[
                { id: "head", name: "Head Coach", role: "Instructor ISA", img: IMAGES.surfAction },
                { id: "guest", name: "Surfer Invitado", role: "Guest Pro", img: IMAGES.surfLesson },
                { id: "assistant", name: "Asistente", role: "Coach Jr.", img: IMAGES.surfGroup },
                { id: "photo", name: "Fotógrafo", role: "Video & Foto", img: IMAGES.surfGirls },
              ].map((person, i) => (
                <div key={i} className="flex flex-col items-center">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-3 border-coral shadow-lg mb-3">
                    <Editable id={`${baseKey}.instructors.items.${person.id}.img`} type="image" src={getV(`${baseKey}.instructors.items.${person.id}.img`, person.img)} alt={person.name} className="w-full h-full" />
                  </div>
                  <Editable id={`${baseKey}.instructors.items.${person.id}.name`} type="text" as="span" className="font-display font-bold text-white text-sm">
                    {getV(`${baseKey}.instructors.items.${person.id}.name`, person.name)}
                  </Editable>
                  <Editable id={`${baseKey}.instructors.items.${person.id}.role`} type="text" as="span" className="text-coral text-xs font-body">
                    {getV(`${baseKey}.instructors.items.${person.id}.role`, person.role)}
                  </Editable>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="bg-foam py-20">
        <div className="container max-w-3xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <Editable id={`${baseKey}.faq.title`} type="text" as="h2" className="font-display text-3xl font-bold text-ocean text-center mb-12">
              {getV(`${baseKey}.faq.title`, "Preguntas Frecuentes")}
            </Editable>
            <motion.div variants={fadeUp} className="space-y-3">
              {faqs.map((faq, i) => (
                <div key={i} className="bg-white rounded-lg shadow-sm border border-sand/50 overflow-hidden">
                  <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between p-5 text-left">
                    <Editable id={`${baseKey}.faq.items.${i}.q`} type="text" as="span" className="font-display font-bold text-ocean text-sm pr-4">
                      {getV(`${baseKey}.faq.items.${i}.q`, faq.q)}
                    </Editable>
                    <ChevronDown className={`w-5 h-5 text-coral shrink-0 transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
                  </button>
                  {openFaq === i && (
                    <div className="px-5 pb-5 -mt-1">
                      <Editable id={`${baseKey}.faq.items.${i}.a`} type="textarea" as="p" className="text-muted-foreground font-body text-sm leading-relaxed">
                        {getV(`${baseKey}.faq.items.${i}.a`, faq.a)}
                      </Editable>
                    </div>
                  )}
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="bg-white py-12 border-y border-sand/30">
        <div className="container max-w-2xl text-center">
          <Editable id={`${baseKey}.personalCta.text`} type="textarea" as="p" className="text-muted-foreground font-body mb-4">
            {getV(`${baseKey}.personalCta.text`, "¿Tienes más preguntas? ¿Quieres hablar con alguien antes de reservar?")}
          </Editable>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href={whatsappCall} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-ocean hover:text-coral font-display font-semibold transition-colors">
              <Phone className="w-4 h-4" />
              <Editable id={`${baseKey}.personalCta.linkText`} type="text" as="span">
                {getV(`${baseKey}.personalCta.linkText`, "Habla con Nuestro Equipo →")}
              </Editable>
            </a>
            <span className="text-sand hidden sm:block">|</span>
            <span className="text-muted-foreground font-body text-sm">{WHATSAPP_NUMBER}</span>
          </div>
        </div>
      </section>

      <section className="bg-foam py-16">
        <div className="container max-w-3xl">
          <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-coral/20">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <Editable id={`${baseKey}.summary.title`} type="text" as="h3" className="font-display font-bold text-ocean text-xl mb-4">
                  {getV(`${baseKey}.summary.title`, "Resumen")}
                </Editable>
                <div className="space-y-3 text-sm">
                  {[
                    { id: "name", label: "Surf Camp", value: `#${camp.number} — ${camp.name}` },
                    { id: "dates", label: "Fechas", value: camp.dates },
                    { id: "level", label: "Nivel", value: camp.level },
                    { id: "capacity", label: "Cupos", value: `${camp.capacity} personas máximo` },
                    { id: "hotel", label: "Hotel", value: "Radisson Riviera (1 noche)" },
                    { id: "food", label: "Comidas", value: "2 desayunos, 2 almuerzos, 1 cena" },
                    { id: "equipment", label: "Equipo", value: "Incluido" },
                  ].map((row, i) => (
                    <div key={i} className="flex justify-between py-2 border-b border-sand/30">
                      <Editable id={`${baseKey}.summary.items.${row.id}.label`} type="text" as="span" className="text-muted-foreground font-body">
                        {getV(`${baseKey}.summary.items.${row.id}.label`, row.label)}
                      </Editable>
                      <Editable id={`${baseKey}.summary.items.${row.id}.value`} type="text" as="span" className="font-semibold text-foreground font-body text-right">
                        {getV(`${baseKey}.summary.items.${row.id}.value`, row.value)}
                      </Editable>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex flex-col justify-center items-center text-center">
                <Editable id={`${baseKey}.summary.priceLabel`} type="text" as="span" className="text-muted-foreground text-sm font-body mb-1">
                  {getV(`${baseKey}.summary.priceLabel`, "Precio por persona")}
                </Editable>
                <div className="font-display font-extrabold text-5xl text-ocean mb-6">${camp.price}</div>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-coral hover:bg-coral-hover text-white py-4 rounded-md font-display font-bold text-lg transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">
                  <Editable id={`${baseKey}.summary.button`} type="text" as="span">
                    {getV(`${baseKey}.summary.button`, "Reservar Mi Cupo")}
                  </Editable>
                  <ArrowRight className="w-5 h-5" />
                </a>
                <Editable id={`${baseKey}.summary.footerText`} type="text" as="p" className="text-muted-foreground text-xs mt-3 font-body">
                  {getV(`${baseKey}.summary.footerText`, "Cupos limitados. Reserva con anticipación.")}
                </Editable>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* UPSELL */}
      <section className="bg-white py-14">
        <div className="container max-w-4xl">
          <Editable id={`${baseKey}.upsell.title`} type="text" as="h3" className="font-display text-xl font-bold text-ocean text-center mb-8">
            {getV(`${baseKey}.upsell.title`, "¿Quieres la Experiencia Completa?")}
          </Editable>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Link href="/masterclasses" className="group bg-foam rounded-lg p-6 shadow-sm hover:shadow-md transition-all border border-sand/50">
              <Waves className="w-6 h-6 text-coral mb-3" />
              <Editable id={`${baseKey}.upsell.box1.title`} type="text" as="h4" className="font-display font-bold text-ocean group-hover:text-coral transition-colors">
                {getV(`${baseKey}.upsell.box1.title`, "Masterclasses")}
              </Editable>
              <Editable id={`${baseKey}.upsell.box1.desc`} type="textarea" as="p" className="text-muted-foreground text-sm font-body mt-1">
                {getV(`${baseKey}.upsell.box1.desc`, "Sesiones de un día enfocadas en técnicas específicas. Perfecto para complementar tu camp.")}
              </Editable>
              <Editable id={`${baseKey}.upsell.box1.link`} type="text" as="span" className="text-coral text-sm font-display font-semibold mt-3 inline-block">
                {getV(`${baseKey}.upsell.box1.link`, "Desde $175 →")}
              </Editable>
            </Link>
            <Link href="/retreats" className="group bg-foam rounded-lg p-6 shadow-sm hover:shadow-md transition-all border border-sand/50">
              <Star className="w-6 h-6 text-coral mb-3" />
              <Editable id={`${baseKey}.upsell.box2.title`} type="text" as="h4" className="font-display font-bold text-ocean group-hover:text-coral transition-colors">
                {getV(`${baseKey}.upsell.box2.title`, "Surf Retreats")}
              </Editable>
              <Editable id={`${baseKey}.upsell.box2.desc`} type="textarea" as="p" className="text-muted-foreground text-sm font-body mt-1">
                {getV(`${baseKey}.upsell.box2.desc`, "5 noches de inmersión total: surf diario, tours a islas, pensión completa y la experiencia premium.")}
              </Editable>
              <Editable id={`${baseKey}.upsell.box2.link`} type="text" as="span" className="text-coral text-sm font-display font-semibold mt-3 inline-block">
                {getV(`${baseKey}.upsell.box2.link`, "Desde $1,150 →")}
              </Editable>
            </Link>
          </div>
        </div>
      </section>

      {/* NAVIGATION */}
      <section className="bg-foam py-8 border-t border-sand/30">
        <div className="container max-w-3xl">
          <div className="flex gap-4">
            {prevCamp && (
              <Link href={`/surf-camps/${prevCamp.slug}`} className="flex-1 bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
                <span className="text-xs text-muted-foreground block font-body">← Anterior</span>
                <span className="text-sm font-display font-semibold text-ocean">#{prevCamp.number} {prevCamp.name}</span>
              </Link>
            )}
            {nextCamp && (
              <Link href={`/surf-camps/${nextCamp.slug}`} className="flex-1 bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow text-right">
                <span className="text-xs text-muted-foreground block font-body">Siguiente →</span>
                <span className="text-sm font-display font-semibold text-ocean">#{nextCamp.number} {nextCamp.name}</span>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <Editable id={`${baseKey}.finalCta.image`} type="image" src={getV(`${baseKey}.finalCta.image`, IMAGES.heroAerial)} alt="Playa Caracol" className="w-full h-full">
            <div className="absolute inset-0 bg-ocean/80" />
          </Editable>
        </div>
        <div className="relative container text-center">
          <Editable id={`${baseKey}.finalCta.title`} type="text" as="h2" className="font-display text-3xl sm:text-5xl font-bold text-white mb-4">
            {getV(`${baseKey}.finalCta.title`, "Tu Fin de Semana Te Espera.")}
          </Editable>
          <Editable id={`${baseKey}.finalCta.description`} type="textarea" as="p" className="text-white/70 font-body text-lg max-w-xl mx-auto mb-8">
            {getV(`${baseKey}.finalCta.description`, `Surf, hotel, comidas, comunidad. Todo incluido. Solo ${camp.capacity} cupos.`)}
          </Editable>
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-coral hover:bg-coral-hover text-white px-10 py-5 rounded-md font-display font-bold text-xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">
            <Editable id={`${baseKey}.finalCta.button`} type="text" as="span">
              {getV(`${baseKey}.finalCta.button`, "RESERVAR MI CUPO")}
            </Editable>
            <ArrowRight className="w-6 h-6" />
          </a>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
