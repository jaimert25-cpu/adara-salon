import Image from "next/image";
import { servicios, site } from "@/data/content";

const WaIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H9l-5 4V5a1 1 0 0 1 1-1z" />
  </svg>
);

export default function Servicios() {
  return (
    <section className="pad hotels" id="servicios">
      <div className="wrap">
        <div className="head">
          <div>
            <p className="eyebrow reveal">Lo que celebramos</p>
            <h2 className="reveal d1">Un espacio para cada ocasión</h2>
          </div>
          <p className="reveal d2">
            De la boda de tus sueños a los XV años más esperados. Adaptamos el
            salón, el montaje y el servicio al evento que imaginas.
          </p>
        </div>

        <div className="grid-hotels">
          {servicios.map((s, i) => (
            <article key={s.name} className={"hotel reveal" + (i % 2 ? " d1" : "")}>
              <div className="photo">
                {s.cover ? (
                  <Image
                    className="cover"
                    src={s.cover}
                    alt={s.name}
                    fill
                    sizes="(max-width:920px) 100vw, 50vw"
                  />
                ) : (
                  <div className={"tone " + s.tone} />
                )}
                <span className="tag">{s.tag}</span>
              </div>
              <div className="body">
                <div className="meta">{s.meta}</div>
                <h3>{s.name}</h3>
                <p>{s.desc}</p>
                <div className="foot" style={{ flexWrap: "wrap", rowGap: "14px" }}>
                  <a
                    href={`${site.whatsapp}?text=${encodeURIComponent(
                      `Hola, me interesa cotizar un evento de ${s.name} en Adara.`
                    )}`}
                    target="_blank"
                    rel="noopener"
                    aria-label={`Cotizar ${s.name} por WhatsApp`}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "7px",
                      background: "var(--teal)",
                      color: "#fff",
                      fontSize: ".8rem",
                      letterSpacing: ".05em",
                      padding: "10px 18px",
                      borderRadius: "999px",
                      whiteSpace: "nowrap",
                    }}
                  >
                    <WaIcon /> Cotizar por WhatsApp
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
