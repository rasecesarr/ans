// ANS Surf - Pacific Flow Design
// RetreatDetail: Salty Souls-inspired premium storytelling landing page
// Structure: Hero → Quote → Chapter 1 (The Transformation) → Photo Break → Chapter 2 (Who Is This For) →
// Quick Stats → Mid CTA → Chapter 3 (Your Week) → Photo Grid → Chapter 4 (Radisson Riviera) →
// Chapter 5 (Gastronomy) → Chapter 6 (Beyond Surf) → Included/Not Included → Meet Team → FAQ → Final CTA
import { useParams, Link } from "wouter";
import { motion } from "framer-motion";
import {
  ArrowLeft, ArrowRight, Calendar, Users, Check, X, Hotel, Utensils,
  Camera, Star, Moon, Waves, Sun, Phone, ChevronDown, Compass, Coffee,
  Heart, Sparkles, Anchor
} from "lucide-react";
import { SURF_RETREATS, WHATSAPP_URL, WHATSAPP_NUMBER, LOCATION, IMAGES } from "@/lib/data";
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
  { text: "El viaje de mil millas comienza con un solo paso. El tuyo comienza con una ola.", author: "Lao Tzu, adaptado" },
  { text: "No se trata de encontrarte a ti mismo. Se trata de crearte a ti mismo. Y el océano es el mejor taller.", author: "George Bernard Shaw, adaptado" },
];

const GALLERY = [
  IMAGES.surfAction, IMAGES.surfLesson, IMAGES.surfGroup, IMAGES.surfGirls,
  IMAGES.chameWaves, IMAGES.surfSchool, IMAGES.surfKids, IMAGES.caracolBeach,
  IMAGES.beachAerial, IMAGES.surfSunset, IMAGES.radissonPool, IMAGES.ventoClub,
  IMAGES.radissonAerial, IMAGES.caracolAerial2, IMAGES.radissonFront, IMAGES.radissonLounge
];

export default function RetreatDetail() {
  const { content } = useCMS();
  const { slug } = useParams<{ slug: string }>();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const retreat = useMemo(() => {
    const staticRetreat = SURF_RETREATS.find((r) => r.slug === slug);
    if (!staticRetreat) return null;

    // Merge with CMS content if available
    const cmsItem = (content.retreats as any).items?.[slug as string];
    if (cmsItem) {
      return {
        ...staticRetreat,
        name: cmsItem.title || staticRetreat.name,
        description: cmsItem.description || staticRetreat.description,
        image: cmsItem.image || staticRetreat.image,
      };
    }
    return staticRetreat;
  }, [slug, content.retreats]);

  if (!retreat) return <NotFound />;

  const baseKey = `retreats.items.${slug}`;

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

  const retreatIndex = SURF_RETREATS.findIndex((r) => r.slug === slug);
  const otherRetreat = SURF_RETREATS.find((r) => r.slug !== slug);
  const quote = QUOTES[retreatIndex % QUOTES.length];
  const g = (offset: number) => GALLERY[(retreatIndex * 5 + offset) % GALLERY.length];

  const whatsappLink = `${WHATSAPP_URL}?text=Hola! Me interesa el Surf Retreat: ${encodeURIComponent(retreat.name)} (${encodeURIComponent(retreat.dates)})`;
  const whatsappCall = `${WHATSAPP_URL}?text=Hola! Quisiera hablar con alguien sobre el Surf Retreat: ${encodeURIComponent(retreat.name)}`;

  const faqs = [
    { q: "¿Qué nivel de surf necesito?", a: "Este retreat es para todos los niveles. Si no estás seguro, escríbenos y te orientamos. Lo importante es tener ganas de aprender y disfrutar." },
    { q: "¿Puedo ir solo/a?", a: "¡Claro! La mayoría de nuestros participantes vienen solos. Es una de las mejores formas de conocer gente increíble que comparte tu pasión por el surf y la aventura." },
    { q: "¿Qué tipo de habitación incluye?", a: "Habitación doble en el Hotel Radisson Riviera con vista al mar, aire acondicionado, baño privado y todas las amenidades del resort. Si deseas habitación individual, consulta el suplemento." },
    { q: "¿Qué pasa si no puedo surfear algún día?", a: "El programa es flexible. Si algún día prefieres descansar, puedes disfrutar de la piscina, el spa, o simplemente relajarte en la playa. No hay presión." },
    { q: "¿Están incluidos los tours?", a: "Sí. El retreat incluye excursiones a islas y otras actividades según la temporada. Todo está coordinado para que solo te preocupes por disfrutar." },
    { q: "¿Cómo llego a Playa Caracol?", a: "Está a 1.5 horas de Ciudad de Panamá. El transporte está incluido en el retreat. También puedes llegar en auto propio con estacionamiento gratuito." },
    { q: "¿Puedo cancelar?", a: "Cancelación gratuita hasta 14 días antes. Entre 14 y 7 días, se retiene el 50%. Menos de 7 días, no hay reembolso. Puedes transferir tu cupo a otra persona en cualquier momento." },
    { q: "¿Hay opciones vegetarianas/veganas?", a: "Sí. Vento Beach Club ofrece opciones para todas las dietas. Indícanos tus restricciones alimentarias al reservar y nos aseguramos de que cada comida sea perfecta para ti." },
  ];

  return (
    <div className="min-h-screen bg-foam">
      <Navbar />
      <StickyCTA label={retreat.name} price={retreat.price} whatsappLink={whatsappLink} />

      {/* ═══════════════════════════════════════════════════════════
          HERO - Premium full-screen immersive
      ═══════════════════════════════════════════════════════════ */}
      <section className="relative min-h-[80vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <Editable id={`retreats.items.${slug}.image`} type="image" src={retreat.image} alt={retreat.name} className="w-full h-full">
            <div className="absolute inset-0 bg-gradient-to-t from-ocean via-ocean/50 to-transparent pointer-events-none" />
          </Editable>
        </div>
        <div className="relative container pb-14 pt-32">
          <Link href="/retreats" className="inline-flex items-center gap-1 text-white/60 hover:text-white text-sm font-body mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Todos los Retreats
          </Link>
          <div className="flex items-center gap-3 mb-4 flex-wrap">
            <span className="bg-coral text-white text-sm font-display font-bold px-3 py-1 rounded">Surf Retreat</span>
            <span className="bg-white/15 text-white text-sm font-display px-3 py-1 rounded">{retreat.nights} Noches</span>
            <span className="bg-white/15 text-white text-sm font-display px-3 py-1 rounded flex items-center gap-1"><Star className="w-3 h-3" /> Experiencia Premium</span>
          </div>
          <Editable id={`retreats.items.${slug}.title`} type="text" as="h1" className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white mb-4 leading-[1.05]">
            {retreat.name}
          </Editable>
          <Editable id={`retreats.items.${slug}.description`} type="textarea" as="p" className="text-white/80 font-body text-lg sm:text-xl max-w-3xl mb-8">
            {retreat.description}
          </Editable>

          <div className="flex flex-wrap gap-5 text-white/70 text-sm font-body mb-8">
            <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-coral" /> {retreat.dates}</span>
            <span className="flex items-center gap-1.5"><Moon className="w-4 h-4 text-coral" /> {retreat.nights} noches, {retreat.days} días</span>
            <span className="flex items-center gap-1.5"><Users className="w-4 h-4 text-coral" /> Máximo {retreat.capacity} personas</span>
            <span className="flex items-center gap-1.5"><Hotel className="w-4 h-4 text-coral" /> Radisson Riviera</span>
          </div>

          <div className="flex flex-wrap gap-4">
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-coral hover:bg-coral-hover text-white px-8 py-4 rounded-md font-display font-bold text-lg transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">
              Reservar Mi Lugar — ${retreat.price.toLocaleString()} <ArrowRight className="w-5 h-5" />
            </a>
            <a href={whatsappCall} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-2 border-white/30 hover:border-white/60 text-white px-6 py-4 rounded-md font-display font-semibold transition-all">
              <Phone className="w-4 h-4" /> Hablar con Alguien
            </a>
          </div>
        </div>
      </section>

      {/* INSPIRATIONAL QUOTE */}
      <section className="bg-ocean py-16">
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
          CHAPTER 1: THE TRANSFORMATION
      ═══════════════════════════════════════════════════════════ */}
      <section className="bg-foam py-20">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
              <motion.div variants={fadeUp} className="relative">
                <Editable id={`${baseKey}.chapter1.image`} type="image" src={getV(`${baseKey}.chapter1.image`, g(0))} alt="Surf retreat experience" className="w-full h-[520px]">
                  <div className="absolute -bottom-6 -right-6 bg-coral text-white p-5 rounded-lg shadow-lg hidden lg:block">
                    <Sparkles className="w-6 h-6 mb-1" />
                    <Editable id={`${baseKey}.chapter1.badge.title`} type="text" as="span" className="font-display font-bold text-sm block">
                      {getV(`${baseKey}.chapter1.badge.title`, "Experiencia Premium")}
                    </Editable>
                    <Editable id={`${baseKey}.chapter1.badge.subtitle`} type="text" as="span" className="text-white/80 text-xs">
                      {getV(`${baseKey}.chapter1.badge.subtitle`, `${retreat.nights} noches all-inclusive`)}
                    </Editable>
                  </div>
                </Editable>
              </motion.div>

              <motion.div variants={fadeUp}>
                <Editable id={`${baseKey}.chapter1.overline`} type="text" as="span" className="text-coral text-xs font-display font-semibold uppercase tracking-[0.2em]">
                  {getV(`${baseKey}.chapter1.overline`, "Capítulo 1")}
                </Editable>
                <Editable id={`${baseKey}.chapter1.title`} type="text" as="h2" className="font-display text-3xl sm:text-4xl font-bold text-ocean mt-2 mb-6">
                  {getV(`${baseKey}.chapter1.title`, "Más Que Un Viaje de Surf")}
                </Editable>
                <Editable id={`${baseKey}.chapter1.p1`} type="textarea" as="p" className="text-foreground font-body text-lg leading-relaxed mb-6">
                  {getV(`${baseKey}.chapter1.p1`, `Un Surf Retreat ANS no es un curso de surf con hotel. Es una experiencia transformacional de ${retreat.nights} noches donde el surf es el vehículo, pero el destino eres tú. Cada día está diseñado para que crezcas como surfista, como persona, y como parte de una comunidad que comparte tu pasión.`)}
                </Editable>
                <Editable id={`${baseKey}.chapter1.p2`} type="textarea" as="p" className="text-muted-foreground font-body leading-relaxed mb-6">
                  {getV(`${baseKey}.chapter1.p2`, "Imagínate despertar cada mañana en el Hotel Radisson Riviera, con el sonido de las olas como despertador. Desayuno con vista al Pacífico. Surf con instructores que conocen cada corriente de Playa Caracol. Almuerzo gourmet en Vento Beach Club. Excursiones a islas vírgenes. Cenas bajo las estrellas. Y al final de cada día, la satisfacción de saber que estás viviendo algo único.")}
                </Editable>
                <Editable id={`${baseKey}.chapter1.mission`} type="textarea" as="p" className="text-muted-foreground font-body leading-relaxed mb-8 italic">
                  {getV(`${baseKey}.chapter1.mission`, `"${retreat.mission}"`)}
                </Editable>

                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: "surf", icon: <Waves className="w-5 h-5" />, label: "Surf Diario" },
                    { id: "food", icon: <Utensils className="w-5 h-5" />, label: "Pensión Completa" },
                    { id: "tours", icon: <Anchor className="w-5 h-5" />, label: "Tours a Islas" },
                    { id: "media", icon: <Camera className="w-5 h-5" />, label: "Video & Fotos" },
                    { id: "guest", icon: <Star className="w-5 h-5" />, label: "Surfer Invitado" },
                    { id: "hotel", icon: <Hotel className="w-5 h-5" />, label: `${retreat.nights} Noches Hotel` },
                  ].map((item, i) => (
                    <div key={i} className="bg-white rounded-lg p-4 shadow-sm border border-sand/50 text-center">
                      <div className="text-coral flex justify-center mb-2">{item.icon}</div>
                      <Editable id={`${baseKey}.chapter1.features.${item.id}`} type="text" as="span" className="font-display font-bold text-ocean text-xs">
                        {getV(`${baseKey}.chapter1.features.${item.id}`, item.label)}
                      </Editable>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FULL-WIDTH PHOTO BREAK */}
      <section className="grid grid-cols-3 h-[400px] lg:h-[500px] overflow-hidden">
        <img src={g(1)} alt="Retreat vibes" className="w-full h-full object-cover" />
        <img src={g(2)} alt="Nature" className="w-full h-full object-cover" />
        <img src={g(3)} alt="Community" className="w-full h-full object-cover" />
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
                {getV(`${baseKey}.chapter2.title`, "¿Es Este Retreat Para Ti?")}
              </Editable>
              <Editable id={`${baseKey}.chapter2.p1`} type="textarea" as="p" className="text-foreground font-body text-lg leading-relaxed mb-4">
                {getV(`${baseKey}.chapter2.p1`, "Este retreat es para ti si buscas más que vacaciones. Si quieres una semana que te devuelva la energía, te conecte con la naturaleza, y te deje con habilidades nuevas y amistades para toda la vida.")}
              </Editable>
              <Editable id={`${baseKey}.chapter2.p2`} type="textarea" as="p" className="text-muted-foreground font-body leading-relaxed mb-10">
                {getV(`${baseKey}.chapter2.p2`, `No necesitas ser un surfista experto. Necesitas tener ganas de vivir algo diferente. De soltar el teléfono, meter los pies en la arena, y dejarte llevar por el ritmo del océano durante ${retreat.nights} días.`)}
              </Editable>
            </motion.div>

            <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left max-w-xl mx-auto">
              {[
                "Buscas una experiencia transformacional, no solo vacaciones",
                "Quieres aprender surf o mejorar tu técnica en un entorno premium",
                "Valoras el bienestar: buena comida, descanso, naturaleza",
                "Te emociona la idea de explorar islas, cascadas y naturaleza",
                "Quieres desconectar de la rutina y reconectar contigo",
                "Buscas conocer personas con tu misma energía",
              ].map((trait, i) => (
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

      {/* QUICK STATS */}
      <section className="bg-foam py-12 border-y border-sand/30">
        <div className="container">
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-6 text-center">
            {[
              { id: "nights", icon: <Moon className="w-6 h-6" />, label: "Noches", value: String(retreat.nights) },
              { id: "group", icon: <Users className="w-6 h-6" />, label: "Grupo", value: `${retreat.capacity} máx` },
              { id: "surf", icon: <Waves className="w-6 h-6" />, label: "Sesiones Surf", value: `${retreat.days - 1}` },
              { id: "food", icon: <Utensils className="w-6 h-6" />, label: "Comidas", value: `${retreat.nights * 3}` },
              { id: "tours", icon: <Compass className="w-6 h-6" />, label: "Tours", value: "2+" },
              { id: "guest", icon: <Star className="w-6 h-6" />, label: "Pro Surfer", value: "Incluido" },
            ].map((stat, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="flex flex-col items-center gap-1.5">
                <div className="text-coral">{stat.icon}</div>
                <Editable id={`${baseKey}.stats.${stat.id}.value`} type="text" as="span" className="font-display font-bold text-ocean text-base">
                  {getV(`${baseKey}.stats.${stat.id}.value`, stat.value)}
                </Editable>
                <Editable id={`${baseKey}.stats.${stat.id}.label`} type="text" as="span" className="text-muted-foreground text-[10px] font-body uppercase tracking-wider">
                  {getV(`${baseKey}.stats.${stat.id}.label`, stat.label)}
                </Editable>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* MID-PAGE CTA */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <Editable id={`${baseKey}.cta1.image`} type="image" src={getV(`${baseKey}.cta1.image`, IMAGES.surfSunset)} alt="Sunset surf" className="w-full h-full">
            <div className="absolute inset-0 bg-ocean/80" />
          </Editable>
        </div>
        <div className="relative container text-center">
          <Editable id={`${baseKey}.cta1.title`} type="text" as="h3" className="font-display text-2xl sm:text-4xl font-bold text-white mb-3">
            {getV(`${baseKey}.cta1.title`, `${retreat.nights} Noches. Una Transformación.`)}
          </Editable>
          <Editable id={`${baseKey}.cta1.description`} type="textarea" as="p" className="text-white/70 font-body text-lg max-w-xl mx-auto mb-8">
            {getV(`${baseKey}.cta1.description`, `Surf, tours, pensión completa en Radisson Riviera. Solo ${retreat.capacity} lugares.`)}
          </Editable>
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-coral hover:bg-coral-hover text-white px-8 py-4 rounded-md font-display font-bold text-lg transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">
            Reservar Mi Lugar — ${retreat.price.toLocaleString()} <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          CHAPTER 3: YOUR WEEK — Day by day
      ═══════════════════════════════════════════════════════════ */}
      <section className="bg-foam py-20">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.div variants={fadeUp} className="text-center mb-12">
              <Editable id={`${baseKey}.chapter3.overline`} type="text" as="span" className="text-coral text-xs font-display font-semibold uppercase tracking-[0.2em]">
                {getV(`${baseKey}.chapter3.overline`, "Capítulo 3")}
              </Editable>
              <Editable id={`${baseKey}.chapter3.title`} type="text" as="h2" className="font-display text-3xl sm:text-4xl font-bold text-ocean mt-2">
                {getV(`${baseKey}.chapter3.title`, "Tu Semana")}
              </Editable>
              <Editable id={`${baseKey}.chapter3.description`} type="textarea" as="p" className="text-muted-foreground font-body mt-3 max-w-xl mx-auto">
                {getV(`${baseKey}.chapter3.description`, "Cada día es una aventura diferente. Aquí tienes un vistazo a lo que te espera.")}
              </Editable>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
              {retreat.dailySchedule.map((day, i) => (
                <motion.div key={i} variants={fadeUp} className="bg-white rounded-lg p-5 shadow-sm border border-sand/50 hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-coral flex items-center justify-center text-white font-display font-bold text-sm">
                      {day.day.replace("Día ", "D")}
                    </div>
                    <Editable id={`${baseKey}.schedule.items.${i}.title`} type="text" as="h4" className="font-display font-bold text-ocean text-sm">
                      {getV(`${baseKey}.schedule.items.${i}.title`, day.day)}
                    </Editable>
                  </div>
                  <div className="space-y-2">
                    {day.morning && (
                      <div className="flex items-start gap-2 text-xs font-body text-foreground">
                        <Sun className="w-3.5 h-3.5 text-coral shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-ocean">Mañana:</strong>{" "}
                          <Editable id={`${baseKey}.schedule.items.${i}.morning`} type="text" as="span">
                            {getV(`${baseKey}.schedule.items.${i}.morning`, day.morning)}
                          </Editable>
                        </span>
                      </div>
                    )}
                    {day.afternoon && (
                      <div className="flex items-start gap-2 text-xs font-body text-foreground">
                        <Compass className="w-3.5 h-3.5 text-coral shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-ocean">Tarde:</strong>{" "}
                          <Editable id={`${baseKey}.schedule.items.${i}.afternoon`} type="text" as="span">
                            {getV(`${baseKey}.schedule.items.${i}.afternoon`, day.afternoon)}
                          </Editable>
                        </span>
                      </div>
                    )}
                    {day.evening && (
                      <div className="flex items-start gap-2 text-xs font-body text-foreground">
                        <Moon className="w-3.5 h-3.5 text-coral shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-ocean">Noche:</strong>{" "}
                          <Editable id={`${baseKey}.schedule.items.${i}.evening`} type="text" as="span">
                            {getV(`${baseKey}.schedule.items.${i}.evening`, day.evening)}
                          </Editable>
                        </span>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* PHOTO GRID */}
      <section className="grid grid-cols-2 md:grid-cols-4 h-[400px] overflow-hidden">
        <Editable id={`${baseKey}.gallery2.img1`} type="image" src={getV(`${baseKey}.gallery2.img1`, g(4))} alt="Retreat life" className="w-full h-full" />
        <Editable id={`${baseKey}.gallery2.img2`} type="image" src={getV(`${baseKey}.gallery2.img2`, g(5))} alt="Nature" className="w-full h-full" />
        <Editable id={`${baseKey}.gallery2.img3`} type="image" src={getV(`${baseKey}.gallery2.img3`, g(6))} alt="Surf" className="w-full h-full md:block hidden" />
        <Editable id={`${baseKey}.gallery2.img4`} type="image" src={getV(`${baseKey}.gallery2.img4`, g(7))} alt="Community" className="w-full h-full md:block hidden" />
      </section>

      {/* ═══════════════════════════════════════════════════════════
          CHAPTER 4: RADISSON RIVIERA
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
                  {getV(`${baseKey}.chapter4.title`, "Tu Hogar Esta Semana")}
                </Editable>
                <Editable id={`${baseKey}.chapter4.p1`} type="textarea" as="p" className="text-foreground font-body text-lg leading-relaxed mb-6">
                  {getV(`${baseKey}.chapter4.p1`, `El Hotel Radisson Riviera en Playa Caracol es tu base durante los ${retreat.nights} días del retreat. Habitaciones con vista al mar, piscina infinita frente al Pacífico, acceso directo a la playa, y todas las amenidades de un resort de primera clase.`)}
                </Editable>
                <Editable id={`${baseKey}.chapter4.p2`} type="textarea" as="p" className="text-muted-foreground font-body leading-relaxed mb-6">
                  {getV(`${baseKey}.chapter4.p2`, "Después de cada sesión de surf, vuelves a un lugar donde todo está pensado para tu descanso y recuperación. La piscina para relajar los músculos. El restaurante para una comida que te recarga. Y tu habitación con la brisa del mar entrando por la ventana.")}
                </Editable>
                <Editable id={`${baseKey}.chapter4.p3`} type="textarea" as="p" className="text-muted-foreground font-body leading-relaxed mb-6">
                  {getV(`${baseKey}.chapter4.p3`, "No es camping. No es un hostel. Es un resort de verdad, porque creemos que la experiencia premium no termina cuando sales del agua.")}
                </Editable>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  {[
                    "Habitación con vista al mar", "Piscina infinita", "Restaurante Vento", "WiFi de alta velocidad",
                    "Acceso directo a la playa", "Aire acondicionado", "Room service", "Estacionamiento gratuito"
                  ].map((amenity, i) => (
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
                <Editable id={`${baseKey}.chapter4.img1`} type="image" src={getV(`${baseKey}.chapter4.img1`, IMAGES.radissonPool)} alt="Piscina Radisson Riviera" className="w-full h-[320px]" />
                <div className="grid grid-cols-2 gap-4">
                  <Editable id={`${baseKey}.chapter4.img2`} type="image" src={getV(`${baseKey}.chapter4.img2`, IMAGES.radissonAerial)} alt="Radisson aéreo" className="w-full h-[180px]" />
                  <Editable id={`${baseKey}.chapter4.img3`} type="image" src={getV(`${baseKey}.chapter4.img3`, IMAGES.radissonFront)} alt="Radisson entrada" className="w-full h-[180px]" />
                </div>
                <Editable id={`${baseKey}.chapter4.img4`} type="image" src={getV(`${baseKey}.chapter4.img4`, IMAGES.radissonLounge)} alt="Radisson lounge" className="w-full h-[200px]" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          CHAPTER 5: GASTRONOMY
      ═══════════════════════════════════════════════════════════ */}
      <section className="bg-foam py-20">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
              <motion.div variants={fadeUp}>
                <Editable id={`${baseKey}.chapter5.image`} type="image" src={getV(`${baseKey}.chapter5.image`, IMAGES.ventoClub)} alt="Vento Beach Club" className="w-full h-[420px]" />
              </motion.div>
              <motion.div variants={fadeUp}>
                <Editable id={`${baseKey}.chapter5.overline`} type="text" as="span" className="text-coral text-xs font-display font-semibold uppercase tracking-[0.2em]">
                  {getV(`${baseKey}.chapter5.overline`, "Capítulo 5")}
                </Editable>
                <Editable id={`${baseKey}.chapter5.title`} type="text" as="h2" className="font-display text-3xl sm:text-4xl font-bold text-ocean mt-2 mb-6">
                  {getV(`${baseKey}.chapter5.title`, "Pensión Completa")}
                </Editable>
                <Editable id={`${baseKey}.chapter5.p1`} type="textarea" as="p" className="text-foreground font-body text-lg leading-relaxed mb-6">
                  {getV(`${baseKey}.chapter5.p1`, "Todas tus comidas están incluidas. Desde el desayuno energético antes del surf hasta la cena de despedida bajo las estrellas. Vento Beach Club es el corazón gastronómico de tu retreat.")}
                </Editable>
                <Editable id={`${baseKey}.chapter5.p2`} type="textarea" as="p" className="text-muted-foreground font-body leading-relaxed mb-6">
                  {getV(`${baseKey}.chapter5.p2`, "La comida no es un detalle menor — es parte fundamental de la experiencia. Menús diseñados para surfistas: nutritivos, variados, deliciosos. Con opciones para todas las dietas y restricciones alimentarias. Y siempre con la mejor vista del Pacífico.")}
                </Editable>

                <div className="space-y-3">
                  {[
                    { id: "breakfast", icon: <Sun className="w-5 h-5" />, meal: "Desayunos", desc: "Energéticos y variados — frutas, proteínas, jugos naturales" },
                    { id: "snacks", icon: <Coffee className="w-5 h-5" />, meal: "Snacks & Hidratación", desc: "Frutas, barras, agua y bebidas durante todo el día" },
                    { id: "lunch", icon: <Utensils className="w-5 h-5" />, meal: "Almuerzos", desc: "Menú completo post-surf con opciones para todos" },
                    { id: "dinner", icon: <Moon className="w-5 h-5" />, meal: "Cenas", desc: "Gastronomía de resort con noches temáticas especiales" },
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
          CHAPTER 6: BEYOND SURF — Tours & Adventures
      ═══════════════════════════════════════════════════════════ */}
      <section className="bg-white py-20">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.div variants={fadeUp} className="text-center mb-12">
              <Editable id={`${baseKey}.chapter6.overline`} type="text" as="span" className="text-coral text-xs font-display font-semibold uppercase tracking-[0.2em]">
                {getV(`${baseKey}.chapter6.overline`, "Capítulo 6")}
              </Editable>
              <Editable id={`${baseKey}.chapter6.title`} type="text" as="h2" className="font-display text-3xl sm:text-4xl font-bold text-ocean mt-2">
                {getV(`${baseKey}.chapter6.title`, "Más Allá del Surf")}
              </Editable>
              <Editable id={`${baseKey}.chapter6.description`} type="textarea" as="p" className="text-muted-foreground font-body mt-3 max-w-xl mx-auto">
                {getV(`${baseKey}.chapter6.description`, "El retreat incluye experiencias que complementan tu transformación.")}
              </Editable>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {[
                { id: "tours", icon: <Anchor className="w-7 h-7 text-coral" />, title: "Tours a Islas", desc: "Excursiones a Isla Otoque y otras islas vírgenes del Golfo de Panamá. Snorkel, playas desiertas, y la sensación de estar en el paraíso. Incluye transporte en bote y almuerzo." },
                { id: "jetski", icon: <Waves className="w-7 h-7 text-coral" />, title: "Jet Ski & Aventura", desc: "Tour en jet ski por la costa de Playa Caracol. Adrenalina pura con vistas increíbles del Pacífico panameño. Una experiencia que complementa perfectamente el surf." },
                { id: "community", icon: <Heart className="w-7 h-7 text-coral" />, title: "Comunidad & Conexión", desc: "Cenas grupales, fogatas en la playa, y momentos compartidos que crean lazos para toda la vida. El surfer invitado te acompaña durante todo el retreat, no solo en el agua." },
              ].map((item, i) => (
                <motion.div key={i} variants={fadeUp} className="text-center">
                  <div className="w-16 h-16 rounded-full bg-coral/10 flex items-center justify-center mx-auto mb-4">
                    {item.icon}
                  </div>
                  <Editable id={`${baseKey}.chapter6.items.${item.id}.title`} type="text" as="h3" className="font-display font-bold text-ocean text-lg mb-3">
                    {getV(`${baseKey}.chapter6.items.${item.id}.title`, item.title)}
                  </Editable>
                  <Editable id={`${baseKey}.chapter6.items.${item.id}.description`} type="textarea" as="p" className="text-muted-foreground font-body text-sm leading-relaxed">
                    {getV(`${baseKey}.chapter6.items.${item.id}.description`, item.desc)}
                  </Editable>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* PHOTO BREAK */}
      <section className="grid grid-cols-3 h-[400px] lg:h-[500px] overflow-hidden">
        <img src={g(8)} alt="Retreat" className="w-full h-full object-cover" />
        <img src={IMAGES.caracolBeach} alt="Playa Caracol" className="w-full h-full object-cover" />
        <img src={g(10)} alt="Lifestyle" className="w-full h-full object-cover" />
      </section>

      {/* ═══════════════════════════════════════════════════════════
          INCLUDED / NOT INCLUDED
      ═══════════════════════════════════════════════════════════ */}
      <section className="bg-foam py-20">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <Editable id={`${baseKey}.included.title`} type="text" as="h2" className="font-display text-3xl font-bold text-ocean text-center mb-12">
              {getV(`${baseKey}.included.title`, "¿Qué Incluye Tu Retreat?")}
            </Editable>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <motion.div variants={fadeUp} className="bg-white rounded-lg p-8 shadow-sm border border-sand/50">
                <Editable id={`${baseKey}.included.box1.title`} type="text" as="h3" className="font-display font-bold text-ocean text-lg mb-6 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center"><Check className="w-4 h-4 text-green-600" /></div>
                  {getV(`${baseKey}.included.box1.title`, "Todo Incluido")}
                </Editable>
                <div className="space-y-3">
                  {retreat.includes.map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <Check className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                      <Editable id={`${baseKey}.included.items.${i}`} type="text" as="span" className="text-foreground font-body text-sm">
                        {getV(`${baseKey}.included.items.${i}`, item)}
                      </Editable>
                    </div>
                  ))}
                </div>
              </motion.div>
              <motion.div variants={fadeUp} className="bg-white rounded-lg p-8 shadow-sm border border-sand/50">
                <Editable id={`${baseKey}.notIncluded.box2.title`} type="text" as="h3" className="font-display font-bold text-ocean text-lg mb-6 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center"><X className="w-4 h-4 text-red-400" /></div>
                  {getV(`${baseKey}.notIncluded.box2.title`, "No Incluido")}
                </Editable>
                <div className="space-y-3">
                  {["Vuelos internacionales", "Bebidas alcohólicas premium", "Seguro de viaje personal", "Suplemento habitación individual (consultar)", "Propinas (opcionales)"].map((item, i) => (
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

      {/* MEET THE TEAM */}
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
                {getV(`${baseKey}.instructors.title`, "Tu Equipo de Retreat")}
              </Editable>
              <Editable id={`${baseKey}.instructors.description`} type="textarea" as="p" className="text-white/70 font-body max-w-xl mx-auto mb-12">
                {getV(`${baseKey}.instructors.description`, "Un equipo dedicado a que tu experiencia sea inolvidable.")}
              </Editable>
            </motion.div>
            <motion.div variants={fadeUp} className="grid grid-cols-2 sm:grid-cols-4 gap-8 max-w-3xl mx-auto">
              {[
                { id: "head", name: "Head Coach", role: "Surf Lead ISA", img: IMAGES.surfAction },
                { id: "guest", name: retreat.surferInvitado, role: "Guest Pro Surfer", img: IMAGES.surfLesson },
                { id: "photo", name: "Fotógrafo", role: "Video & Foto", img: IMAGES.surfGroup },
                { id: "coord", name: "Coordinador", role: "Logistics & Tours", img: IMAGES.surfSchool },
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
                    { id: "retreat", label: "Retreat", value: retreat.name },
                    { id: "dates", label: "Fechas", value: retreat.dates },
                    { id: "duration", label: "Duración", value: `${retreat.nights} noches, ${retreat.days} días` },
                    { id: "capacity", label: "Cupos", value: `${retreat.capacity} personas máximo` },
                    { id: "hotel", label: "Hotel", value: `Radisson Riviera (${retreat.nights} noches)` },
                    { id: "food", label: "Comidas", value: "Pensión completa" },
                    { id: "tours", label: "Tours", value: "Isla Otoque + Jet Ski" },
                    { id: "extras", label: "Extras", value: "Video, fotos, certificado" },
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
                <div className="font-display font-extrabold text-5xl text-ocean mb-2">
                  ${retreat.price.toLocaleString()}
                </div>
                <Editable id={`${baseKey}.summary.priceSubtext`} type="textarea" as="p" className="text-muted-foreground text-xs font-body mb-6">
                  {getV(`${baseKey}.summary.priceSubtext`, `${retreat.nights} noches all-inclusive en Radisson Riviera`)}
                </Editable>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-coral hover:bg-coral-hover text-white py-4 rounded-md font-display font-bold text-lg transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">
                  <Editable id={`${baseKey}.summary.button`} type="text" as="span">
                    {getV(`${baseKey}.summary.button`, "Reservar Mi Lugar")}
                  </Editable>
                  <ArrowRight className="w-5 h-5" />
                </a>
                <Editable id={`${baseKey}.summary.footerText`} type="text" as="p" className="text-muted-foreground text-xs mt-3 font-body">
                  {getV(`${baseKey}.summary.footerText`, `Solo ${retreat.capacity} lugares. Reserva con anticipación.`)}
                </Editable>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OTHER RETREAT */}
      {otherRetreat && (
        <section className="bg-white py-14">
          <div className="container max-w-3xl text-center">
            <h3 className="font-display text-xl font-bold text-ocean mb-6">¿No puedes en estas fechas?</h3>
            <Link href={`/retreats/${otherRetreat.slug}`} className="group inline-block bg-foam rounded-lg p-6 shadow-sm hover:shadow-md transition-all border border-sand/50 text-left max-w-md">
              <span className="text-coral text-xs font-display font-semibold">Próximo Retreat</span>
              <h4 className="font-display font-bold text-ocean text-lg group-hover:text-coral transition-colors mt-1">{otherRetreat.name}</h4>
              <p className="text-muted-foreground text-sm font-body mt-1">{otherRetreat.dates}</p>
              <span className="text-coral text-sm font-display font-semibold mt-3 inline-block">Ver Detalles →</span>
            </Link>
          </div>
        </section>
      )}

      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0">
          <Editable id={`${baseKey}.finalCta.image`} type="image" src={getV(`${baseKey}.finalCta.image`, IMAGES.heroAerial)} alt="Playa Caracol" className="w-full h-full">
            <div className="absolute inset-0 bg-ocean/80" />
          </Editable>
        </div>
        <div className="relative container text-center">
          <Editable id={`${baseKey}.finalCta.title`} type="text" as="h2" className="font-display text-3xl sm:text-5xl font-bold text-white mb-4">
            {getV(`${baseKey}.finalCta.title`, "Tu Transformación Empieza Aquí.")}
          </Editable>
          <Editable id={`${baseKey}.finalCta.description`} type="textarea" as="p" className="text-white/70 font-body text-lg max-w-xl mx-auto mb-8">
            {getV(`${baseKey}.finalCta.description`, `${retreat.nights} noches en el Pacífico panameño. Surf, tours, pensión completa. Solo ${retreat.capacity} lugares.`)}
          </Editable>
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-coral hover:bg-coral-hover text-white px-10 py-5 rounded-md font-display font-bold text-xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">
            <Editable id={`${baseKey}.finalCta.button`} type="text" as="span">
              {getV(`${baseKey}.finalCta.button`, "RESERVAR MI LUGAR")}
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
