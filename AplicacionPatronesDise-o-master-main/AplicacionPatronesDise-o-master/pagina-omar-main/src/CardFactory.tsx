import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

const fadeUp = {
    hidden: {opacity: 0, y: 28},
    visible: {opacity: 1, y: 0},

};
// Exportamos los tipos de tarjetas que estamos utilizando en nuestra app
export type CardType = "service" | "gallery" | "trust";

//Declaramos la interfaz de la tarjeta.
export interface CardData {
    title: string;
    description?: string;
    icon: LucideIcon;
}

//Creamos las tarjetas con sus propiedades para despues en App, solo llamarlas y que me entregue la tarjeta creada.
function ServiceCard({ icon: Icon, title, description }: CardData) {
  return (
    <motion.article className="premium-card group" variants={fadeUp}>
      <div className="mb-7 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-phoenix/25 bg-phoenix/10 text-phoenix shadow-ember-soft">
        <Icon className="h-7 w-7" />
      </div>
      <h3 className="text-lg font-extrabold uppercase tracking-[0.18em] text-ivory">
        {title}
      </h3>
      {description && (
        <p className="mt-4 leading-7 text-ash">{description}</p>
      )}
    </motion.article>
  );
}

function GalleryCard({ icon: Icon, title }: CardData) {
  return (
    <motion.article className="gallery-card group" variants={fadeUp}>
      <div className="relative z-10 flex h-full flex-col justify-between">
        <Icon className="h-9 w-9 text-phoenix transition group-hover:scale-110" />
        <h3 className="mt-16 text-base font-extrabold uppercase tracking-[0.18em] text-ivory">
          {title}
        </h3>
      </div>
    </motion.article>
  );
}

function TrustCard({ icon: Icon, title }: CardData) {
  return (
    <motion.div
      className="rounded-2xl border border-bronze/25 bg-card/60 p-4 text-left backdrop-blur"
      variants={fadeUp}
      transition={{ duration: 0.55 }}
    >
      <Icon className="mb-3 h-5 w-5 text-phoenix" />
      <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-ivory">
        {title}
      </p>
    </motion.div>
  );
}

//Function que exporta el tipo de tarjeta segun el parametro que le estemos pidiendo. Ejemplo: Pide la tarjeta ServiceCard, la fabrica crea la tarjeta y se la entrega.
//En caso de que no se encuentre el tipo de tarjeta que se esta pidiendo, lanza un error.

export function CardFactory(type: CardType, data: CardData) {
  switch (type) {
    case "service":
      return <ServiceCard key={data.title} {...data} />;
    case "gallery":
      return <GalleryCard key={data.title} {...data} />;
    case "trust":
      return <TrustCard key={data.title} {...data} />;
    default:
      throw new Error(`Tipo de tarjeta desconocido: ${type}`);
  }
}