// ANS Surf - Pacific Flow Design
// Nosotros: About page with team, location, FAQ
import { motion } from "framer-motion";
import { MapPin, Award, Users, Heart, ChevronDown } from "lucide-react";
import { useState } from "react";
import { IMAGES, WHATSAPP_URL, LOCATION, GOOGLE_MAPS_URL } from "@/lib/data";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { useCMS } from "@/contexts/CMSContext";
import { Editable } from "@/components/Editable";

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const stagger = { visible: { transition: { staggerChildren: 0.12 } } };

const FAQ = [
  { q: "¿Necesito experiencia previa para tomar clases?", a: "No, nuestras clases están diseñadas para todos los niveles. Tenemos programas específicos para principiantes absolutos, intermedios y avanzados." },
  { q: "¿Qué incluye el equipo de surf?", a: "Todas las clases incluyen tabla de surf adecuada a tu nivel, leash, rash guard y chaleco de seguridad. No necesitas traer nada." },
  { q: "¿Cuál es la mejor época para surfear en Playa Caracol?", a: "Playa Caracol tiene olas todo el año. La temporada alta de surf es de abril a octubre, pero las condiciones son buenas durante todo el año para aprender." },
  { q: "¿Los Surf Camps incluyen alojamiento?", a: "Sí, todos los Surf Camps incluyen alojamiento en el Radisson Riviera Playa Caracol, todas las comidas en Vento Beach Club y transporte local." },
  { q: "¿Cómo llego a Playa Caracol?", a: "Playa Caracol está a 1.5 horas de Ciudad de Panamá por la carretera Interamericana. Tomando el desvío hacia Punta Chame, son 25 minutos hasta la playa." },
  { q: "¿Hay estacionamiento?", a: "Sí, el Radisson Riviera tiene estacionamiento gratuito para huéspedes y visitantes." },
  { q: "¿Cuál es la política de cancelación?", a: "Cancelaciones con más de 72 horas de anticipación reciben reembolso completo. Entre 24-72 horas, se puede reprogramar. Menos de 24 horas no tiene reembolso." },
  { q: "¿Aceptan niños?", a: "Sí, tenemos clases especiales para niños desde los 6 años. Los Surf Camps son para mayores de 12 años y los Retreats para mayores de 16." },
];

export default function Nosotros() {
  const { content } = useCMS();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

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

  return (
    <div className="min-h-screen font-body">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-20 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <Editable id="nosotros.hero.image" type="image" src={content.nosotros.hero.image} alt="Hero Background" className="w-full h-full">
            <div className="absolute inset-0 bg-gradient-to-b from-ocean/80 via-ocean/60 to-ocean/80 pointer-events-none" />
          </Editable>
        </div>
        <div className="relative container pt-12 text-center pointer-events-none">
          <div className="max-w-2xl mx-auto pointer-events-auto">
            <Editable id="nosotros.hero.overline" type="text" as="p" className="text-coral font-display font-semibold text-sm uppercase tracking-widest mb-2">
              {content.nosotros.hero.overline}
            </Editable>
            <Editable id="nosotros.hero.title" type="text" as="h1" className="font-display text-4xl sm:text-5xl font-extrabold text-white mb-4">
              {content.nosotros.hero.title}
            </Editable>
            <Editable id="nosotros.hero.description" type="textarea" as="p" className="text-white/70 font-body text-lg max-w-2xl mx-auto">
              {content.nosotros.hero.description}
            </Editable>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="bg-foam py-20">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div variants={fadeUp}>
              <Editable id="nosotros.story.overline" type="text" as="p" className="text-coral font-display font-semibold text-sm uppercase tracking-widest mb-2">
                {content.nosotros.story.overline}
              </Editable>
              <Editable id="nosotros.story.title" type="text" as="h2" className="font-display text-3xl font-extrabold text-ocean mb-4">
                {content.nosotros.story.title}
              </Editable>
              <Editable id="nosotros.story.content1" type="textarea" as="p" className="text-foreground font-body text-lg leading-relaxed mb-4">
                {content.nosotros.story.content1}
              </Editable>
              <Editable id="nosotros.story.content2" type="textarea" as="p" className="text-foreground font-body text-lg leading-relaxed mb-4">
                {content.nosotros.story.content2}
              </Editable>
              <Editable id="nosotros.story.content3" type="textarea" as="p" className="text-foreground font-body text-lg leading-relaxed">
                {content.nosotros.story.content3}
              </Editable>
            </motion.div>
            <motion.div variants={fadeUp} className="grid grid-cols-2 gap-3">
              <Editable id="nosotros.story.image1" type="image" src={getV("nosotros.story.image1", IMAGES.surfGroup)} alt="Grupo de surf" className="rounded-lg w-full h-44" />
              <Editable id="nosotros.story.image2" type="image" src={getV("nosotros.story.image2", IMAGES.surfKids)} alt="Clases de surf" className="rounded-lg w-full h-44" />
              <Editable id="nosotros.story.image3" type="image" src={getV("nosotros.story.image3", IMAGES.surfSchool)} alt="Escuela de surf" className="rounded-lg w-full h-44 col-span-2" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-20">
        <div className="container">
          <div className="text-center mb-12">
            <Editable id="nosotros.values.overline" type="text" as="p" className="text-coral font-display font-semibold text-sm uppercase tracking-widest mb-2">
              {content.nosotros.values.overline}
            </Editable>
            <Editable id="nosotros.values.title" type="text" as="h2" className="font-display text-3xl font-extrabold text-ocean">
              {content.nosotros.values.title}
            </Editable>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {content.nosotros.values.items.map((v: any, i: number) => (
              <div key={v.id} className="text-center">
                <div className="w-14 h-14 bg-coral/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  {i === 0 && <Award className="w-7 h-7 text-coral" />}
                  {i === 1 && <Users className="w-7 h-7 text-coral" />}
                  {i === 2 && <Heart className="w-7 h-7 text-coral" />}
                  {i === 3 && <MapPin className="w-7 h-7 text-coral" />}
                </div>
                <Editable id={`nosotros.values.items.${i}.title`} type="text" as="h3" className="font-display font-bold text-ocean mb-2">
                  {v.title}
                </Editable>
                <Editable id={`nosotros.values.items.${i}.desc`} type="textarea" as="p" className="text-muted-foreground text-sm font-body">
                  {v.desc}
                </Editable>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <Editable id="nosotros.location.image" type="image" src={content.nosotros.hero.image} alt="Ubicación" className="w-full h-full">
            <div className="absolute inset-0 bg-ocean/80 pointer-events-none" />
          </Editable>
        </div>
        <div className="relative container text-center pointer-events-none">
          <div className="max-w-2xl mx-auto pointer-events-auto">
            <MapPin className="w-10 h-10 text-coral mx-auto mb-4" />
            <Editable id="nosotros.location.title" type="text" as="h2" className="font-display text-3xl font-extrabold text-white mb-3">
              {content.nosotros.location.title}
            </Editable>
            <Editable id="nosotros.location.description" type="textarea" as="p" className="text-white/70 font-body text-lg max-w-xl mx-auto mb-6">
              {content.nosotros.location.description}
            </Editable>
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-coral hover:bg-coral-hover text-white px-6 py-3 rounded-md font-display font-semibold transition-colors"
            >
              <MapPin className="w-4 h-4" /> <Editable id="nosotros.location.button" type="text" as="span">{content.nosotros.location.button}</Editable>
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-foam py-20" id="faq">
        <div className="container max-w-3xl">
          <div className="text-center mb-12">
            <p className="text-coral font-display font-semibold text-sm uppercase tracking-widest mb-2">FAQ</p>
            <h2 className="font-display text-3xl font-extrabold text-ocean">Preguntas Frecuentes</h2>
          </div>
          <div className="space-y-3">
            {FAQ.map((faq, i) => (
              <div key={i} className="bg-white rounded-lg overflow-hidden shadow-sm">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between p-5 text-left">
                  <Editable id={`nosotros.faq.items.${i}.q`} type="text" as="span" className="font-display font-semibold text-ocean pr-4">
                    {getV(`nosotros.faq.items.${i}.q`, faq.q)}
                  </Editable>
                  <ChevronDown className={`w-5 h-5 text-coral shrink-0 transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5">
                    <Editable id={`nosotros.faq.items.${i}.a`} type="textarea" as="p" className="text-muted-foreground font-body">
                      {getV(`nosotros.faq.items.${i}.a`, faq.a)}
                    </Editable>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
