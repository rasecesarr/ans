// ANS Surf - Pacific Flow Design
// MasterclassDetail: Salty Souls-inspired storytelling landing page
// Structure: Hero → Quote → Chapter 1 (The Surf) → Photo Break → Chapter 2 (Who Is This For) →
// Quick Stats → Mid CTA → Chapter 3 (The Day) → Photo Grid → Chapter 4 (The Location) →
// Included/Not Included → Meet Instructors → FAQ → Final CTA
import { useParams, Link } from "wouter";
import { motion } from "framer-motion";
import {
  ArrowLeft, ArrowRight, Calendar, Clock, Users, Check, X, MapPin, Star,
  Video, Award, Waves, Phone, ChevronDown, Compass, Camera, Sun, Coffee
} from "lucide-react";
import { MASTERCLASSES, WHATSAPP_URL, WHATSAPP_NUMBER, LOCATION, IMAGES } from "@/lib/data";
import Navbar from "@/components/Navbar";
import StickyCTA from "@/components/StickyCTA";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import NotFound from "./NotFound";
import { useState, useMemo } from "react";
import { useCMS } from "@/contexts/CMSContext";
import { Editable } from "@/components/Editable";

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7 } } };
const fadeIn = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.8 } } };
const stagger = { visible: { transition: { staggerChildren: 0.12 } } };

// Inspirational quotes that rotate per masterclass
const QUOTES = [
  { text: "El mejor surfista es el que más se divierte.", author: "Duke Kahanamoku" },
  { text: "Las olas no se miden en pies y pulgadas, se miden en incrementos de miedo.", author: "Buzzy Trent" },
  { text: "El surf es la fuente más cercana a la eternidad.", author: "Patrick Swayze" },
  { text: "No puedes detener las olas, pero puedes aprender a surfear.", author: "Jon Kabat-Zinn" },
  { text: "El mar, una vez que te hechiza, te mantiene en su red de maravilla para siempre.", author: "Jacques Cousteau" },
  { text: "El surf te enseña a ser paciente. A esperar la ola correcta.", author: "Gerry Lopez" },
  { text: "La vida es como el surf. A veces te caes, pero siempre vuelves a remar.", author: "Bethany Hamilton" },
  { text: "Surfear es la cosa más cercana a caminar sobre el agua.", author: "Bob Simmons" },
  { text: "El océano no tiene compasión, pero tiene belleza infinita.", author: "Laird Hamilton" },
  { text: "Cada ola es una nueva oportunidad.", author: "Anónimo" },
  { text: "El surf es el deporte de los reyes.", author: "Tradición hawaiana" },
  { text: "No se trata de la ola, se trata de lo que sientes al montarla.", author: "Kelly Slater" },
  { text: "El mejor momento para surfear fue ayer. El segundo mejor es ahora.", author: "Proverbio surfista" },
  { text: "El surf te conecta con algo más grande que tú mismo.", author: "Rob Machado" },
  { text: "Cada sesión de surf es una lección de humildad y gratitud.", author: "Tom Curren" },
];

// Photo gallery for visual variety
const GALLERY = [
  IMAGES.surfAction, IMAGES.surfLesson, IMAGES.surfGroup, IMAGES.surfGirls,
  IMAGES.chameWaves, IMAGES.surfSchool, IMAGES.surfKids, IMAGES.caracolBeach,
  IMAGES.beachAerial, IMAGES.surfSunset, IMAGES.radissonPool, IMAGES.ventoClub,
  IMAGES.radissonAerial, IMAGES.caracolAerial2, IMAGES.radissonFront, IMAGES.radissonLounge
];

// "Who is this for" descriptions per level
const WHO_IS_THIS_FOR: Record<string, { title: string; description: string; traits: string[] }> = {
  "Principiantes": {
    title: "Para Ti Que Estás Empezando",
    description: "Esta masterclass es para ti si sueñas con pararte en una tabla por primera vez, o si ya tomaste una clase pero quieres entender realmente qué estás haciendo. No necesitas experiencia previa — solo ganas de mojarte y aprender.",
    traits: ["Nunca has surfeado o tienes pocas sesiones", "Quieres entender los fundamentos correctamente", "Buscas un ambiente seguro y sin presión", "Te emociona la idea de conectar con el océano"],
  },
  "Intermedios": {
    title: "Para Ti Que Quieres Más",
    description: "Ya te paras en la tabla, ya remaste hasta el lineup, pero sientes que estás en una meseta. Esta masterclass es para romper ese techo. Vamos a trabajar en las técnicas que separan a un surfista casual de uno que realmente domina las olas.",
    traits: ["Ya surfeas pero quieres mejorar tu técnica", "Sientes que estás estancado en tu progreso", "Quieres aprender maniobras específicas", "Buscas feedback profesional de tu surf"],
  },
  "Avanzados": {
    title: "Para Ti Que Vives el Surf",
    description: "Surfeas regularmente, tienes tu propio equipo, y buscas ese edge que te lleve al siguiente nivel. Esta masterclass es coaching de alto rendimiento con análisis detallado y técnicas avanzadas que normalmente solo se enseñan en competencia.",
    traits: ["Surfeas frecuentemente y tienes experiencia sólida", "Quieres perfeccionar maniobras avanzadas", "Buscas coaching de nivel competitivo", "Quieres video análisis detallado de tu técnica"],
  },
  "Intermedios+": {
    title: "Para Ti Que Quieres Dominar",
    description: "Estás entre intermedio y avanzado. Surfeas bien, pero sabes que hay técnicas específicas que te faltan dominar. Esta masterclass cierra esa brecha con coaching preciso y personalizado.",
    traits: ["Tienes buena base pero quieres especializarte", "Buscas dominar técnicas específicas", "Quieres transicionar a nivel avanzado", "Valoras el coaching personalizado"],
  },
  "Todos los niveles": {
    title: "Para Toda la Comunidad ANS",
    description: "No importa si es tu primera ola o tu ola número mil. Esta sesión es para toda la comunidad — un espacio donde compartimos, aprendemos juntos y celebramos el surf como estilo de vida.",
    traits: ["Quieres ser parte de la comunidad ANS", "Disfrutas surfear con otros", "Valoras la experiencia grupal", "Quieres cerrar el año con buena energía"],
  },
};

export default function MasterclassDetail() {
  const { content } = useCMS();
  const { slug } = useParams<{ slug: string }>();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const baseKey = `masterclasses.items.${slug}`;

  // Helper to get CMS value with fallback
  const getV = (path: string, fallback: any) => {
    const parts = path.split(".");
    let current = content;
    for (const part of parts) {
      if (current === undefined || current === null) return fallback;
      current = (current as any)[part];
    }
    return current !== undefined ? current : fallback;
  };

  const mc = useMemo(() => {
    const staticMc = MASTERCLASSES.find((m) => m.slug === slug);
    if (!staticMc) return null;

    return staticMc;
  }, [slug]);

  if (!mc) return <NotFound />;

  const mcIndex = MASTERCLASSES.findIndex((m) => m.slug === slug);
  const prevMc = mcIndex > 0 ? MASTERCLASSES[mcIndex - 1] : null;
  const nextMc = mcIndex < MASTERCLASSES.length - 1 ? MASTERCLASSES[mcIndex + 1] : null;
  const quote = QUOTES[mcIndex % QUOTES.length];
  const whoFor = WHO_IS_THIS_FOR[mc.level] || WHO_IS_THIS_FOR["Todos los niveles"];

  // Distribute gallery images across sections, prefer detail-specific images
  const g = (offset: number) => {
    if (mc.detailImages && mc.detailImages[offset]) return mc.detailImages[offset];
    return GALLERY[(mcIndex * 3 + offset) % GALLERY.length];
  };

  const whatsappLink = `${WHATSAPP_URL}?text=Hola! Me interesa la Masterclass %23${mc.number}: ${encodeURIComponent(mc.name)} del ${encodeURIComponent(mc.date)}`;
  const whatsappCall = `${WHATSAPP_URL}?text=Hola! Quisiera hablar con alguien sobre la Masterclass %23${mc.number}`;

  const faqs = [
    { q: "¿Necesito experiencia previa?", a: `Esta masterclass es para nivel ${mc.level.toLowerCase()}. Si no estás seguro de tu nivel, escríbenos por WhatsApp y te orientamos sin compromiso.` },
    { q: "¿Qué pasa si llueve?", a: "Las masterclasses se realizan llueva o haga sol — el surf no se detiene por la lluvia. Solo en caso de condiciones extremas (tormentas eléctricas) se reprograma sin costo." },
    { q: "¿Puedo traer mi propia tabla?", a: "Claro que sí. Pero también proporcionamos tablas de alta calidad adecuadas para cada nivel, sin costo adicional. Tú decides." },
    { q: "¿Cómo llego a Playa Caracol?", a: "Está a solo 1.5 horas de Ciudad de Panamá por la Panamericana. Tomas la salida a Punta Chame y sigues hasta Playa Caracol. Hay estacionamiento gratuito." },
    { q: "¿Puedo cancelar o cambiar de fecha?", a: "Sí. Puedes cancelar hasta 48 horas antes sin penalidad. También puedes transferir tu cupo a otra persona o cambiar a otra fecha disponible." },
    { q: "¿Qué incluye el almuerzo?", a: "Almuerzo completo en Vento Beach Club, el restaurante del resort Playa Caracol. Menú variado con opciones para todos los gustos." },
  ];

  return (
    <div className="min-h-screen bg-foam">
      <Navbar />
      <StickyCTA label={`Masterclass #${mc.number}: ${mc.name}`} price={mc.price} whatsappLink={whatsappLink} />

      {/* HERO - Full screen immersive with product overlay */}
      <section className="relative min-h-[70vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <Editable id={`${baseKey}.image`} type="image" src={getV(`${baseKey}.image`, mc.image)} alt={mc.name} className="w-full h-full">
            <div className="absolute inset-0 bg-gradient-to-t from-ocean via-ocean/60 to-ocean/20 pointer-events-none" />
          </Editable>
        </div>
        <div className="relative container pb-12 pt-32 pointer-events-none">
          <Link href="/masterclasses" className="inline-flex items-center gap-1 text-white/60 hover:text-white text-sm font-body mb-6 transition-colors pointer-events-auto">
            <ArrowLeft className="w-4 h-4" /> Todas las Masterclasses
          </Link>
          <div className="max-w-2xl pointer-events-auto">
            <div className="flex items-center gap-3 mb-4 flex-wrap">
              <Editable id={`${baseKey}.badge.number`} type="text" as="span" className="bg-coral text-white text-sm font-display font-bold px-3 py-1 rounded">
                {getV(`${baseKey}.badge.number`, `Masterclass #${mc.number}`)}
              </Editable>
              <Editable id={`${baseKey}.badge.level`} type="text" as="span" className="bg-white/15 text-white text-sm font-display px-3 py-1 rounded">
                {getV(`${baseKey}.badge.level`, mc.level)}
              </Editable>
            </div>
            <Editable id={`${baseKey}.title`} type="text" as="h1" className="font-display text-4xl sm:text-5xl lg:text-7xl font-extrabold text-white mb-4 leading-[1.05]">
              {getV(`${baseKey}.title`, mc.name)}
            </Editable>
            <Editable id={`${baseKey}.description`} type="textarea" as="p" className="text-white/80 font-body text-lg sm:text-xl max-w-2xl mb-6">
              {getV(`${baseKey}.description`, mc.topic)}
            </Editable>

            {/* Quick Info Bar */}
            <div className="flex flex-wrap gap-5 text-white/70 text-sm font-body mb-8">
              <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-coral" /> 
                <Editable id={`${baseKey}.info.date`} type="text" as="span">
                  {getV(`${baseKey}.info.date`, mc.date)}
                </Editable>
              </span>
              <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-coral" /> 
                <Editable id={`${baseKey}.info.schedule`} type="text" as="span">
                  {getV(`${baseKey}.info.schedule`, mc.schedule)}
                </Editable>
              </span>
              <span className="flex items-center gap-1.5"><Users className="w-4 h-4 text-coral" /> 
                <Editable id={`${baseKey}.info.capacity`} type="text" as="span">
                  {getV(`${baseKey}.info.capacity`, `Máximo ${mc.capacity} personas`)}
                </Editable>
              </span>
              <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-coral" /> 
                <Editable id={`${baseKey}.info.location`} type="text" as="span">
                  {getV(`${baseKey}.info.location`, LOCATION)}
                </Editable>
              </span>
            </div>

            {/* Hero CTA */}
            <div className="flex flex-wrap gap-4">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-coral hover:bg-coral-hover text-white px-8 py-4 rounded-md font-display font-bold text-lg transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                Reservar Mi Cupo — ${mc.price} <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href={whatsappCall}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-2 border-white/30 hover:border-white/60 text-white px-6 py-4 rounded-md font-display font-semibold transition-all"
              >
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
              {getV(`${baseKey}.quote.text`, `"${quote.text}"`)}
            </Editable>
            <Editable id={`${baseKey}.quote.author`} type="text" as="cite" className="block mt-4 text-coral font-body text-sm not-italic tracking-wider uppercase">
              {getV(`${baseKey}.quote.author`, `— ${quote.author}`)}
            </Editable>
          </motion.blockquote>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          CHAPTER 1: THE SURF — Split photo + text
      ═══════════════════════════════════════════════════════════ */}
      <section className="bg-foam py-20">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
              <motion.div variants={fadeUp} className="relative">
                <Editable id={`${baseKey}.chapter1.image`} type="image" src={getV(`${baseKey}.chapter1.image`, g(0))} alt="Surf en Playa Caracol" className="w-full h-[500px]">
                  <div className="absolute -bottom-6 -right-6 bg-coral text-white p-4 rounded-lg shadow-lg hidden lg:block">
                    <Waves className="w-6 h-6 mb-1" />
                    <Editable id={`${baseKey}.chapter1.badge.title`} type="text" as="span" className="font-display font-bold text-sm block">
                      {getV(`${baseKey}.chapter1.badge.title`, "Olas Consistentes")}
                    </Editable>
                    <Editable id={`${baseKey}.chapter1.badge.subtitle`} type="text" as="span" className="text-white/80 text-xs">
                      {getV(`${baseKey}.chapter1.badge.subtitle`, "Todo el año")}
                    </Editable>
                  </div>
                </Editable>
              </motion.div>

              <motion.div variants={fadeUp}>
                <Editable id={`${baseKey}.chapter1.overline`} type="text" as="span" className="text-coral text-xs font-display font-semibold uppercase tracking-[0.2em]">
                  {getV(`${baseKey}.chapter1.overline`, "Capítulo 1")}
                </Editable>
                <Editable id={`${baseKey}.chapter1.title`} type="text" as="h2" className="font-display text-3xl sm:text-4xl font-bold text-ocean mt-2 mb-6">
                  {getV(`${baseKey}.chapter1.title`, "El Surf")}
                </Editable>
                <Editable id={`${baseKey}.chapter1.description`} type="textarea" as="p" className="text-foreground font-body text-lg leading-relaxed mb-6">
                  {getV(`${baseKey}.chapter1.description`, mc.description)}
                </Editable>
                <Editable id={`${baseKey}.chapter1.p1`} type="textarea" as="p" className="text-muted-foreground font-body leading-relaxed mb-6">
                  {getV(`${baseKey}.chapter1.p1`, "Imagínate esto: llegas a Playa Caracol temprano en la mañana. El sol apenas asoma sobre el Pacífico y las olas rompen perfectas sobre el fondo de arena. Tu instructor te recibe con un café, revisan juntos el plan del día, y antes de que te des cuenta ya estás en el agua, sintiendo la energía del océano bajo tus pies.")}
                </Editable>
                <Editable id={`${baseKey}.chapter1.p2`} type="textarea" as="p" className="text-muted-foreground font-body leading-relaxed mb-8">
                  {getV(`${baseKey}.chapter1.p2`, `Esta no es una clase más. Es una sesión intensiva diseñada para que en un solo día domines técnicas que normalmente toman semanas de práctica. Con grupos reducidos de máximo ${mc.capacity} personas, cada participante recibe atención personalizada, feedback en tiempo real, y video análisis para que veas exactamente qué estás haciendo bien y qué puedes mejorar.`)}
                </Editable>

                <div className="grid grid-cols-2 gap-4">
                  {[
                    { id: "video", icon: <Video className="w-6 h-6" />, title: "Video Análisis", desc: "Te grabamos surfeando y analizamos tu técnica cuadro por cuadro. Te llevas el video a casa." },
                    { id: "award", icon: <Award className="w-6 h-6" />, title: "Certificado ANS", desc: "Recibe tu certificado oficial de nivel al completar la masterclass." },
                    { id: "photo", icon: <Camera className="w-6 h-6" />, title: "Fotografía Pro", desc: "Fotos profesionales de tu sesión para que compartas tu experiencia." },
                    { id: "food", icon: <Coffee className="w-6 h-6" />, title: "Almuerzo Incluido", desc: "Almuerzo completo en Vento Beach Club, el restaurante del resort." },
                  ].map((feature, i) => (
                    <div key={i} className="bg-white rounded-lg p-5 shadow-sm border border-sand/50">
                      <div className="text-coral mb-3">{feature.icon}</div>
                      <Editable id={`${baseKey}.chapter1.features.${feature.id}.title`} type="text" as="h4" className="font-display font-bold text-ocean text-sm">
                        {getV(`${baseKey}.chapter1.features.${feature.id}.title`, feature.title)}
                      </Editable>
                      <Editable id={`${baseKey}.chapter1.features.${feature.id}.desc`} type="textarea" as="p" className="text-muted-foreground text-xs mt-1 leading-relaxed">
                        {getV(`${baseKey}.chapter1.features.${feature.id}.desc`, feature.desc)}
                      </Editable>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          CHAPTER 2: WHO IS THIS FOR — Centered emotional text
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
              {whoFor.traits.map((trait, i) => (
                <div key={i} className="flex items-start gap-3 p-3">
                  <div className="w-6 h-6 rounded-full bg-coral/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-coral" />
                  </div>
                  <Editable id={`${baseKey}.chapter2.traits.${i}`} type="text" as="span" className="text-foreground font-body text-sm leading-relaxed">
                    {getV(`${baseKey}.chapter2.traits.${i}`, trait)}
                  </Editable>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          FULL-WIDTH PHOTO BREAK — Just vibes
      ═══════════════════════════════════════════════════════════ */}
      <section className="grid grid-cols-3 h-[250px] sm:h-[300px]">
        <Editable id={`${baseKey}.gallery1.img1`} type="image" src={getV(`${baseKey}.gallery1.img1`, g(1))} alt="Surf lifestyle" className="w-full h-full" />
        <Editable id={`${baseKey}.gallery1.img2`} type="image" src={getV(`${baseKey}.gallery1.img2`, g(2))} alt="Playa Caracol" className="w-full h-full" />
        <Editable id={`${baseKey}.gallery1.img3`} type="image" src={getV(`${baseKey}.gallery1.img3`, g(3))} alt="Comunidad ANS" className="w-full h-full" />
      </section>

      {/* ═══════════════════════════════════════════════════════════
          QUICK STATS — Icon-based at a glance
      ═══════════════════════════════════════════════════════════ */}
      <section className="bg-foam py-12 border-y border-sand/30 relative z-10">
        <div className="container">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            {[
              { id: "group", icon: <Users className="w-7 h-7" />, label: "Grupo Máximo", value: `${mc.capacity} personas` },
              { id: "duration", icon: <Clock className="w-7 h-7" />, label: "Duración", value: "6 horas" },
              { id: "level", icon: <Star className="w-7 h-7" />, label: "Nivel", value: mc.level },
              { id: "gear", icon: <Compass className="w-7 h-7" />, label: "Equipo", value: "Incluido" },
            ].map((stat, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex flex-col items-center gap-2">
                <div className="text-coral">{stat.icon}</div>
                <Editable id={`${baseKey}.stats.${stat.id}.value`} type="text" as="span" className="font-display font-bold text-ocean text-lg">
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

      {/* ═══════════════════════════════════════════════════════════
          MID-PAGE CTA BANNER
      ═══════════════════════════════════════════════════════════ */}
      <section className="relative py-16 overflow-hidden z-10">
        <div className="absolute inset-0">
          <Editable id={`${baseKey}.cta1.image`} type="image" src={getV(`${baseKey}.cta1.image`, IMAGES.chameWaves)} alt="Olas de Chame" className="w-full h-full">
            <div className="absolute inset-0 bg-ocean/85" />
          </Editable>
        </div>
        <div className="relative container text-center">
          <Editable id={`${baseKey}.cta1.title`} type="text" as="h3" className="font-display text-2xl sm:text-3xl font-bold text-white mb-3">
            {getV(`${baseKey}.cta1.title`, `Solo ${mc.capacity} cupos. No te quedes fuera.`)}
          </Editable>
          <Editable id={`${baseKey}.cta1.description`} type="textarea" as="p" className="text-white/70 font-body text-lg max-w-xl mx-auto mb-8">
            {getV(`${baseKey}.cta1.description`, "Las masterclasses ANS se llenan rápido. Reserva tu lugar y asegura tu transformación.")}
          </Editable>
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-coral hover:bg-coral-hover text-white px-8 py-4 rounded-md font-display font-bold text-lg transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">
            Reservar Ahora — ${mc.price} <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          CHAPTER 3: THE DAY — Schedule with storytelling
      ═══════════════════════════════════════════════════════════ */}
      <section className="bg-foam py-20 relative z-10">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
              <motion.div variants={fadeUp}>
                <Editable id={`${baseKey}.chapter3.overline`} type="text" as="span" className="text-coral text-xs font-display font-semibold uppercase tracking-[0.2em]">
                  {getV(`${baseKey}.chapter3.overline`, "Capítulo 3")}
                </Editable>
                <Editable id={`${baseKey}.chapter3.title`} type="text" as="h2" className="font-display text-3xl sm:text-4xl font-bold text-ocean mt-2 mb-6">
                  {getV(`${baseKey}.chapter3.title`, "Tu Día en ANS")}
                </Editable>
                <Editable id={`${baseKey}.chapter3.p1`} type="textarea" as="p" className="text-muted-foreground font-body leading-relaxed mb-8">
                  {getV(`${baseKey}.chapter3.p1`, "Un día completo de inmersión en el surf. Desde la teoría en la mañana hasta la práctica en el agua, pasando por almuerzo en Vento Beach Club y video análisis con tu instructor. Así se ve tu masterclass:")}
                </Editable>

                <div className="space-y-0 bg-white rounded-lg p-6 shadow-sm">
                  {mc.daySchedule.map((item, i) => (
                    <div key={i} className={`flex gap-4 py-4 ${i < mc.daySchedule.length - 1 ? "border-b border-sand/50" : ""}`}>
                      <div className="w-24 shrink-0">
                        <Editable id={`${baseKey}.schedule.items.${i}.time`} type="text" as="span" className="font-display font-bold text-coral text-sm">
                          {getV(`${baseKey}.schedule.items.${i}.time`, item.time)}
                        </Editable>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-ocean rounded-full mt-2 shrink-0" />
                        <Editable id={`${baseKey}.schedule.items.${i}.activity`} type="text" as="span" className="text-foreground font-body">
                          {getV(`${baseKey}.schedule.items.${i}.activity`, item.activity)}
                        </Editable>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div variants={fadeUp} className="space-y-4">
                <Editable id={`${baseKey}.chapter3.img1`} type="image" src={getV(`${baseKey}.chapter3.img1`, g(4))} alt="Sesión de surf" className="w-full h-[300px]" />
                <div className="grid grid-cols-2 gap-4">
                  <Editable id={`${baseKey}.chapter3.img2`} type="image" src={getV(`${baseKey}.chapter3.img2`, g(5))} alt="Video análisis" className="w-full h-[200px]" />
                  <Editable id={`${baseKey}.chapter3.img3`} type="image" src={getV(`${baseKey}.chapter3.img3`, IMAGES.ventoClub)} alt="Almuerzo en Vento" className="w-full h-[200px]" />
                </div>
                <Editable id={`${baseKey}.chapter3.footerText`} type="text" as="p" className="text-muted-foreground text-xs font-body text-center italic">
                  {getV(`${baseKey}.chapter3.footerText`, "Surf, almuerzo en Vento Beach Club, y video análisis — todo en un día.")}
                </Editable>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          PHOTO GRID — Full-width lifestyle collage
      ═══════════════════════════════════════════════════════════ */}
      <section className="grid grid-cols-2 md:grid-cols-4 h-[200px] sm:h-[280px] relative z-0">
        <Editable id={`${baseKey}.gallery2.img1`} type="image" src={getV(`${baseKey}.gallery2.img1`, g(6))} alt="Lifestyle" className="w-full h-full" />
        <Editable id={`${baseKey}.gallery2.img2`} type="image" src={getV(`${baseKey}.gallery2.img2`, g(7))} alt="Lifestyle" className="w-full h-full" />
        <Editable id={`${baseKey}.gallery2.img3`} type="image" src={getV(`${baseKey}.gallery2.img3`, g(8))} alt="Lifestyle" className="w-full h-full md:block hidden" />
        <Editable id={`${baseKey}.gallery2.img4`} type="image" src={getV(`${baseKey}.gallery2.img4`, g(9))} alt="Lifestyle" className="w-full h-full md:block hidden" />
      </section>

      {/* ═══════════════════════════════════════════════════════════
          CHAPTER 4: THE LOCATION — About Playa Caracol
      ═══════════════════════════════════════════════════════════ */}
      <section className="bg-white py-20 relative z-10">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
              <motion.div variants={fadeUp} className="order-2 lg:order-1">
                <Editable id={`${baseKey}.chapter4.overline`} type="text" as="span" className="text-coral text-xs font-display font-semibold uppercase tracking-[0.2em]">
                  {getV(`${baseKey}.chapter4.overline`, "Capítulo 4")}
                </Editable>
                <Editable id={`${baseKey}.chapter4.title`} type="text" as="h2" className="font-display text-3xl sm:text-4xl font-bold text-ocean mt-2 mb-6">
                  {getV(`${baseKey}.chapter4.title`, "Sobre Playa Caracol")}
                </Editable>
                <Editable id={`${baseKey}.chapter4.p1`} type="textarea" as="p" className="text-foreground font-body text-lg leading-relaxed mb-6">
                  {getV(`${baseKey}.chapter4.p1`, "Playa Caracol es el spot de surf más accesible del Pacífico panameño. A solo 1 hora y media de Ciudad de Panamá, en la península de Punta Chame, encontrarás olas consistentes todo el año y un fondo de arena que la hace perfecta para aprender y perfeccionar técnicas.")}
                </Editable>
                <Editable id={`${baseKey}.chapter4.p2`} type="textarea" as="p" className="text-muted-foreground font-body leading-relaxed mb-6">
                  {getV(`${baseKey}.chapter4.p2`, "El resort Playa Caracol cuenta con el Hotel Radisson Riviera, restaurantes frente al mar, piscinas, spa, y todo lo que necesitas para complementar tu experiencia de surf con el confort de un destino de primer nivel.")}
                </Editable>
                <Editable id={`${baseKey}.chapter4.p3`} type="textarea" as="p" className="text-muted-foreground font-body leading-relaxed mb-6">
                  {getV(`${baseKey}.chapter4.p3`, "Nuestros instructores certificados ISA llevan más de 5 años formando surfistas en estas aguas. Conocen cada corriente, cada banco de arena, y saben exactamente dónde posicionarte para que aproveches cada ola al máximo.")}
                </Editable>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-2 text-ocean">
                    <Sun className="w-4 h-4 text-coral" />
                    <Editable id={`${baseKey}.chapter4.info1`} type="text" as="span" className="font-body">
                      {getV(`${baseKey}.chapter4.info1`, "Agua cálida todo el año")}
                    </Editable>
                  </div>
                  <div className="flex items-center gap-2 text-ocean">
                    <Waves className="w-4 h-4 text-coral" />
                    <Editable id={`${baseKey}.chapter4.info2`} type="text" as="span" className="font-body">
                      {getV(`${baseKey}.chapter4.info2`, "Olas consistentes")}
                    </Editable>
                  </div>
                </div>
              </motion.div>

              <motion.div variants={fadeUp} className="order-1 lg:order-2">
                <Editable id={`${baseKey}.chapter4.image`} type="image" src={getV(`${baseKey}.chapter4.image`, IMAGES.caracolAerial2)} alt="Vista aérea de Playa Caracol" className="w-full h-[450px]" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          INCLUDED / NOT INCLUDED — Side by side
      ═══════════════════════════════════════════════════════════ */}
      <section className="bg-foam py-20 relative z-10">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <Editable id={`${baseKey}.included.title`} type="text" as="h2" className="font-display text-3xl font-bold text-ocean text-center mb-12">
              {getV(`${baseKey}.included.title`, "¿Qué Incluye Tu Masterclass?")}
            </Editable>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {/* Included */}
              <motion.div variants={fadeUp} className="bg-white rounded-lg p-8 shadow-sm border border-sand/50">
                <Editable id={`${baseKey}.included.box1.title`} type="text" as="h3" className="font-display font-bold text-ocean text-lg mb-6 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center"><Check className="w-4 h-4 text-green-600" /></div>
                  {getV(`${baseKey}.included.box1.title`, "Incluido")}
                </Editable>
                <div className="space-y-3">
                  {mc.includes.map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <Check className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                      <Editable id={`${baseKey}.included.items.${i}`} type="text" as="span" className="text-foreground font-body text-sm">
                        {getV(`${baseKey}.included.items.${i}`, item)}
                      </Editable>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Not Included */}
              <motion.div variants={fadeUp} className="bg-white rounded-lg p-8 shadow-sm border border-sand/50">
                <Editable id={`${baseKey}.notIncluded.box2.title`} type="text" as="h3" className="font-display font-bold text-ocean text-lg mb-6 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center"><X className="w-4 h-4 text-red-400" /></div>
                  {getV(`${baseKey}.notIncluded.box2.title`, "No Incluido")}
                </Editable>
                <div className="space-y-3">
                  {["Transporte hasta Playa Caracol", "Alojamiento (disponible en Radisson Riviera)", "Bebidas alcohólicas", "Seguro de viaje personal"].map((item, i) => (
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

      {/* ═══════════════════════════════════════════════════════════
          WHAT TO BRING
      ═══════════════════════════════════════════════════════════ */}
      <section className="bg-white py-14">
        <div className="container max-w-3xl">
          <Editable id={`${baseKey}.bring.title`} type="text" as="h3" className="font-display text-xl font-bold text-ocean text-center mb-8">
            {getV(`${baseKey}.bring.title`, "¿Qué Traer?")}
          </Editable>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {["Protector solar reef-safe", "Traje de baño", "Toalla", "Agua", "Gorra o sombrero", "Sandalias", "Ropa de cambio", "Buena actitud"].map((item, i) => (
              <div key={i} className="flex items-center gap-2 bg-foam rounded-lg p-3 text-sm text-foreground font-body">
                <Sun className="w-3.5 h-3.5 text-coral shrink-0" />
                <Editable id={`${baseKey}.bring.items.${i}`} type="text" as="span">
                  {getV(`${baseKey}.bring.items.${i}`, item)}
                </Editable>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          MEET YOUR INSTRUCTORS
      ═══════════════════════════════════════════════════════════ */}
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
                {getV(`${baseKey}.instructors.title`, "Conoce a Tus Instructores")}
              </Editable>
              <Editable id={`${baseKey}.instructors.subtitle`} type="textarea" as="p" className="text-white/70 font-body max-w-xl mx-auto mb-12">
                {getV(`${baseKey}.instructors.subtitle`, "Instructores certificados ISA con más de 5 años de experiencia formando surfistas en Playa Caracol.")}
              </Editable>
            </motion.div>
            <motion.div variants={fadeUp} className="grid grid-cols-2 sm:grid-cols-3 gap-8 max-w-2xl mx-auto">
              {[
                { id: "principal", defaultName: "Instructor Principal", role: "Head Coach ISA", img: IMAGES.surfAction },
                { id: "lead", defaultName: mc.instructor, role: "Masterclass Lead", img: IMAGES.surfLesson },
                { id: "photo", defaultName: "Fotógrafo ANS", role: "Video & Foto", img: IMAGES.surfGroup },
              ].map((person, i) => (
                <div key={i} className="flex flex-col items-center">
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-3 border-coral shadow-lg mb-3">
                    <Editable id={`${baseKey}.instructors.list.${person.id}.img`} type="image" src={getV(`${baseKey}.instructors.list.${person.id}.img`, person.img)} alt={person.defaultName} className="w-full h-full" />
                  </div>
                  <Editable id={`${baseKey}.instructors.list.${person.id}.name`} type="text" as="span" className="font-display font-bold text-white text-sm">
                    {getV(`${baseKey}.instructors.list.${person.id}.name`, person.defaultName)}
                  </Editable>
                  <Editable id={`${baseKey}.instructors.list.${person.id}.role`} type="text" as="span" className="text-coral text-xs font-body">
                    {getV(`${baseKey}.instructors.list.${person.id}.role`, person.role)}
                  </Editable>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          FAQ — Accordion style
      ═══════════════════════════════════════════════════════════ */}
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

      {/* ═══════════════════════════════════════════════════════════
          PERSONAL CTA — "Want to talk to someone?"
      ═══════════════════════════════════════════════════════════ */}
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

      {/* ═══════════════════════════════════════════════════════════
          BOOKING SUMMARY + FINAL CTA
      ═══════════════════════════════════════════════════════════ */}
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
                    { label: "Masterclass", value: `#${mc.number} — ${mc.name}` },
                    { label: "Fecha", value: mc.date },
                    { label: "Horario", value: mc.schedule },
                    { label: "Nivel", value: mc.level },
                    { label: "Cupos", value: `${mc.capacity} personas máximo` },
                    { label: "Ubicación", value: "Playa Caracol, Punta Chame" },
                    { label: "Equipo", value: "Incluido" },
                  ].map((row, i) => (
                    <div key={i} className="flex justify-between py-2 border-b border-sand/30">
                      <span className="text-muted-foreground font-body">{row.label}</span>
                      <span className="font-semibold text-foreground font-body text-right">{row.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-center items-center text-center">
                <Editable id={`${baseKey}.summary.priceLabel`} type="text" as="span" className="text-muted-foreground text-sm font-body mb-1">
                  {getV(`${baseKey}.summary.priceLabel`, "Precio por persona")}
                </Editable>
                <div className="font-display font-extrabold text-5xl text-ocean mb-6">
                  <Editable id={`${baseKey}.summary.price`} type="text" as="span">
                    {getV(`${baseKey}.summary.price`, `$${mc.price}`)}
                  </Editable>
                </div>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="w-full flex items-center justify-center gap-2 bg-coral hover:bg-coral-hover text-white py-4 rounded-md font-display font-bold text-lg transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">
                  <Editable id={`${baseKey}.summary.cta`} type="text" as="span">
                    {getV(`${baseKey}.summary.cta`, "Reservar Mi Cupo")}
                  </Editable>
                  <ArrowRight className="w-5 h-5" />
                </a>
                <Editable id={`${baseKey}.summary.footer`} type="text" as="p" className="text-muted-foreground text-xs mt-3 font-body">
                  {getV(`${baseKey}.summary.footer`, "Cupos limitados. Reserva con anticipación.")}
                </Editable>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          UPSELL — Want more?
      ═══════════════════════════════════════════════════════════ */}
      <section className="bg-white py-14">
        <div className="container max-w-4xl">
          <Editable id={`${baseKey}.upsell.title`} type="text" as="h3" className="font-display text-xl font-bold text-ocean text-center mb-8">
            {getV(`${baseKey}.upsell.title`, "¿Quieres Más Que Un Día?")}
          </Editable>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Link href="/surf-camps" className="group bg-foam rounded-lg p-6 shadow-sm hover:shadow-md transition-all border border-sand/50">
              <Waves className="w-6 h-6 text-coral mb-3" />
              <h4 className="font-display font-bold text-ocean group-hover:text-coral transition-colors">Surf Camps</h4>
              <p className="text-muted-foreground text-sm font-body mt-1">Fin de semana completo con alojamiento en Radisson Riviera, todas las comidas y surf intensivo.</p>
              <span className="text-coral text-sm font-display font-semibold mt-3 inline-block">Desde $550 →</span>
            </Link>
            <Link href="/retreats" className="group bg-foam rounded-lg p-6 shadow-sm hover:shadow-md transition-all border border-sand/50">
              <Star className="w-6 h-6 text-coral mb-3" />
              <h4 className="font-display font-bold text-ocean group-hover:text-coral transition-colors">Surf Retreats</h4>
              <p className="text-muted-foreground text-sm font-body mt-1">5 noches de inmersión total: surf diario, tours, pensión completa y la experiencia premium ANS.</p>
              <span className="text-coral text-sm font-display font-semibold mt-3 inline-block">Desde $1,150 →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          NAVIGATION — Prev / Next Masterclass
      ═══════════════════════════════════════════════════════════ */}
      <section className="bg-foam py-8 border-t border-sand/30">
        <div className="container max-w-3xl">
          <div className="flex gap-4">
            {prevMc && (
              <Link href={`/masterclasses/${prevMc.slug}`} className="flex-1 bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
                <span className="text-xs text-muted-foreground block font-body">← Anterior</span>
                <span className="text-sm font-display font-semibold text-ocean">#{prevMc.number} {prevMc.name}</span>
              </Link>
            )}
            {nextMc && (
              <Link href={`/masterclasses/${nextMc.slug}`} className="flex-1 bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow text-right">
                <span className="text-xs text-muted-foreground block font-body">Siguiente →</span>
                <span className="text-sm font-display font-semibold text-ocean">#{nextMc.number} {nextMc.name}</span>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          FINAL CTA — Full width with aerial photo
      ═══════════════════════════════════════════════════════════ */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <Editable id={`${baseKey}.ctaFinal.image`} type="image" src={getV(`${baseKey}.ctaFinal.image`, IMAGES.heroAerial)} alt="Playa Caracol desde el aire" className="w-full h-full">
            <div className="absolute inset-0 bg-ocean/80" />
          </Editable>
        </div>
        <div className="relative container text-center">
          <Editable id={`${baseKey}.ctaFinal.title`} type="text" as="h2" className="font-display text-3xl sm:text-5xl font-bold text-white mb-4">
            {getV(`${baseKey}.ctaFinal.title`, "¿Listo para Dominar las Olas?")}
          </Editable>
          <Editable id={`${baseKey}.ctaFinal.description`} type="textarea" as="p" className="text-white/70 font-body text-lg max-w-xl mx-auto mb-8">
            {getV(`${baseKey}.ctaFinal.description`, `Reserva tu cupo en la Masterclass #${mc.number} y transforma tu surf en un solo día.`)}
          </Editable>
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-coral hover:bg-coral-hover text-white px-10 py-5 rounded-md font-display font-bold text-xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">
            <Editable id={`${baseKey}.ctaFinal.cta`} type="text" as="span">
              {getV(`${baseKey}.ctaFinal.cta`, "RESERVAR MI CUPO")}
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
