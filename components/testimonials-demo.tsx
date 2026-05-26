"use client";
import { TestimonialsColumn, type Testimonial } from "@/components/ui/testimonials-columns-1";
import { motion } from "motion/react";

const testimonials: Testimonial[] = [
  {
    text: "Dobila sam termin zakazan jako brzo. Nakon 1,5 sata, dolazim po psa — WOW, bez riječi! Kao da se samo bavi s Foxterrijerom. Jedva čekam ponovo!",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face",
    name: "Dragica Hut",
    role: "Vlasnica Foxtterijera",
  },
  {
    text: "SVE POHVALE! ❤️ Ekipa iz Amiga je odradila savršen posao! Sa tolikim strpljenjem, ljubavlju i pažnjom našu curicu napravili ljepoticom.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face",
    name: "Josipa Vukić",
    role: "Vlasnica Mapi",
  },
  {
    text: "Imali smo hitni slučaj sa našim pasićem Split. I poslije radnog vremena uspjela je da nam pomogne. Hvala za sve! 🙏",
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=80&h=80&fit=crop&crop=face",
    name: "Mar Mar",
    role: "Vlasnica Splita",
  },
  {
    text: "Vinka je prezadovoljna, vratila se ponovo! Svaka čast na odrađenom poslu. I Vinka se zahvaljuje na imenu koje je napisano kod vas! 🥰",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&crop=face",
    name: "Marina Strize",
    role: "Vlasnica Vinke",
  },
  {
    text: "S obzirom da je Zeusu bilo prvo šišanje, sve je prošlo glatko, bez straha. Prostor, usluga i pristup žene nas je sve oduševio. ❤️",
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=80&h=80&fit=crop&crop=face",
    name: "Jasminka Palada",
    role: "Vlasnica Zeusa",
  },
  {
    text: "Profesionalan pristup i ljubazno osoblje. Moj pas izlazi iz salona sretan i uredan svaki put. Toplo preporučujem svim vlasnicima!",
    image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=80&h=80&fit=crop&crop=face",
    name: "Ana Kovač",
    role: "Vlasnica Maxa",
  },
  {
    text: "Nikad nisam vidjela mog pudlicu tako sretnog nakon šišanja. Osoblje je strpljivo i pažljivo prema životinjama. Odlično!",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=80&h=80&fit=crop&crop=face",
    name: "Petra Tomić",
    role: "Vlasnica Lolija",
  },
  {
    text: "Rezervacija je bila jednostavna, usluga brza i kvalitetna. Naš Bubi izgleda fantastično. Definitivno se vraćamo!",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=80&h=80&fit=crop&crop=face",
    name: "Ivana Marić",
    role: "Vlasnica Bubija",
  },
  {
    text: "Cijene su razumne, a kvaliteta odlična. Zaposlenica je bila izuzetno ljubazna i strpljiva s našim starijim psom.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop&crop=face",
    name: "Maja Blažević",
    role: "Vlasnica Rockija",
  },
];

const firstColumn  = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn  = testimonials.slice(6, 9);

export const TestimonialsSection = () => {
  return (
    <section className="bg-background my-20 relative">
      <div className="container z-10 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-center max-w-[540px] mx-auto"
        >
          <div className="flex justify-center">
            <div className="border py-1 px-4 rounded-lg text-sm font-medium">
              Recenzije
            </div>
          </div>

          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-tighter mt-5 text-center">
            Psi i vlasnici nas vole
          </h2>
          <p className="text-center mt-5 opacity-75">
            Ne vjerujte samo nama — čujte što kažu obitelji koje Amigo-u
            povjeravaju svoje ljubimce.
          </p>
        </motion.div>

        <div className="flex justify-center gap-6 mt-10 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)] max-h-[740px] overflow-hidden">
          <TestimonialsColumn testimonials={firstColumn}  duration={15} />
          <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={19} />
          <TestimonialsColumn testimonials={thirdColumn}  className="hidden lg:block" duration={17} />
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
