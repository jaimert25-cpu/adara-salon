import { site } from "@/data/content";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="fgrid">
          <div className="fcol">
            <div className="mark">Adara</div>
            <p className="tagline">
              Salón de eventos para bodas, XV años y toda celebración. Un espacio
              elegante con servicio premium de principio a fin.
            </p>
          </div>
          <div className="fcol">
            <h5>Servicios</h5>
            <ul>
              <li><a href="#servicios">Bodas</a></li>
              <li><a href="#servicios">XV Años</a></li>
              <li><a href="#servicios">Eventos corporativos</a></li>
              <li><a href="#servicios">Cumpleaños y sociales</a></li>
            </ul>
          </div>
          <div className="fcol">
            <h5>Explora</h5>
            <ul>
              <li><a href="#galeria">Galería</a></li>
              <li><a href="#paquetes">Paquetes</a></li>
              <li><a href="#contacto">Contacto</a></li>
            </ul>
          </div>
          <div className="fcol">
            <h5>Contacto</h5>
            <ul>
              <li><a href={site.whatsapp} target="_blank" rel="noopener">WhatsApp</a></li>
              <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
            </ul>
          </div>
        </div>
        <div className="fbottom">
          <span>© 2026 Adara · Salón de Eventos</span>
          <span>Aviso de privacidad · Términos y condiciones</span>
        </div>
      </div>
    </footer>
  );
}
