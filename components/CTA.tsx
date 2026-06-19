import { site } from "@/data/content";

export default function CTA() {
  return (
    <section className="pad cta" id="contacto">
      <div className="wrap inner">
        <p className="eyebrow reveal">Reserva tu fecha</p>
        <h2 className="reveal d1">
          Hagamos de tu evento algo <em>inolvidable</em>
        </h2>
        <div className="actions reveal d2">
          <a href="#paquetes" className="pill primary">
            Ver paquetes
          </a>
          <a
            href={`${site.whatsapp}?text=${encodeURIComponent(
              "Hola, me gustaría cotizar un evento en Adara."
            )}`}
            target="_blank"
            rel="noopener"
            className="pill ghost"
          >
            Cotizar por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
