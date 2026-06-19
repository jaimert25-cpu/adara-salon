import Image from "next/image";
import { site } from "@/data/content";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-bg">
        <Image
          className="hero-img"
          src={site.hero}
          alt="Salón de eventos Adara"
          fill
          priority
          sizes="100vw"
        />
        <div className="shimmer" />
      </div>
      <div className="wrap hero-inner">
        <p className="eyebrow reveal d1">
          Adara · Salón de Eventos
        </p>
        <h1 className="reveal d2">
          El lugar donde tus momentos se vuelven{" "}
          <em>inolvidables</em>
        </h1>
        <p className="lede reveal d3">
          Bodas, XV años y celebraciones de ensueño en un espacio elegante,
          con servicio premium de principio a fin.
        </p>
      </div>
    </section>
  );
}
