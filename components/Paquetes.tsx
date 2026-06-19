"use client";

import Image from "next/image";
import { paquetes } from "@/data/content";
import { useGallery } from "./GalleryProvider";

export default function Paquetes() {
  const { openGallery } = useGallery();

  return (
    <section className="pad dining" id="paquetes">
      <div className="wrap">
        <div className="head">
          <div>
            <p className="eyebrow reveal">Menú y paquetes</p>
            <h2 className="reveal d1">Todo incluido, a tu medida</h2>
          </div>
          <p className="reveal d2">
            Paquetes diseñados para que solo te preocupes por disfrutar. Menú,
            bebidas, montaje y coordinación, listos para tu evento.
          </p>
        </div>
        <div className="grid-dining">
          {paquetes.map((p, i) => {
            const clickable = !!(p.cover && p.gallery);
            return (
              <article key={p.name} className={"dish reveal" + (i ? " d" + i : "")}>
                <div
                  className="ph"
                  style={clickable ? { cursor: "pointer" } : undefined}
                  onClick={clickable ? () => openGallery(p.gallery!) : undefined}
                >
                  {p.cover ? (
                    <Image
                      className="cover"
                      src={p.cover}
                      alt={p.name}
                      fill
                      sizes="(max-width:920px) 100vw, 33vw"
                    />
                  ) : (
                    <div className={"tone " + p.tone} />
                  )}
                  {p.price && <span className="pill-price">{p.price}</span>}
                </div>
                <div className="body">
                  <div className="cui">{p.cui}</div>
                  <h3>{p.name}</h3>
                  <p>{p.desc}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
