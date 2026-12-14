
import { useEffect, createElement } from "react";
import { Link } from "react-router";
import { motion as Motion, useReducedMotion } from "motion/react";

import { FaWhatsapp, FaInstagram } from "react-icons/fa";
import { FaTiktok } from "react-icons/fa6";

import {
  FiCalendar,
  FiShoppingBag,
  FiScissors,
  FiMapPin,
  FiClock,
  FiArrowUpRight,
  FiChevronDown,
  FiArrowLeft,
} from "react-icons/fi";

import HubLink from "../components/HubLink";

import {
  businessName,
  logoUrl,
  whatsappUrl,
  instagramUrl,
  tiktokUrl,
  bookingUrl,
  siteRoutes,
  locations,
  businessHours,
  regularHoursLabel,
} from "../data/site";

import { preciosServicios } from "../data/servicios";

export default function HubPage() {
  const reducirMovimiento = useReducedMotion();

  useEffect(() => {
    const previousTitle = document.title;

    document.title = "JStyles Hub | Todos nuestros accesos";

    window.scrollTo({
      top: 0,
      behavior: "instant",
    });

    return () => {
      document.title = previousTitle;
    };
  }, []);

  const whatsappMessage = encodeURIComponent(
    "Hola JStyles, llegué desde JStyles Hub y quería hacer una consulta.",
  );

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#080808] text-white">

      {/* ===================================================== */}
      {/* FONDO DECORATIVO */}
      {/* ===================================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-40 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#D4AF65]/10 blur-[120px]" />

        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-amber-700/5 blur-[100px]" />
      </div>

      {/* ===================================================== */}
      {/* CONTENEDOR PRINCIPAL */}
      {/* ===================================================== */}

      <div className="mx-auto w-full max-w-xl px-5 pb-8 pt-4 sm:px-8 sm:pt-8">

        {/* VOLVER AL INICIO */}

        <Link
          to={siteRoutes.home}
          className="inline-flex items-center gap-2 rounded-lg py-2 text-xs font-medium text-neutral-400 transition hover:text-[#D4AF65] focus-visible:outline-2 focus-visible:outline-amber-400"
        >
          <FiArrowLeft aria-hidden="true" />
          Volver al sitio web
        </Link>

        {/* ===================================================== */}
        {/* IDENTIDAD DE MARCA */}
        {/* ===================================================== */}

        <Motion.header
          initial={
            reducirMovimiento
              ? false
              : { opacity: 0, y: 18 }
          }
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: reducirMovimiento ? 0 : 0.65,
          }}
          className="mb-5 mt-2 text-center"
        >
          <img
            src={logoUrl}
            alt={businessName}
            width={192}
            height={96}
            fetchPriority="high"
            className="mx-auto h-24 w-48 object-contain mix-blend-screen"
          />

          <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/5 px-4 py-2">

            <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF65]" />

            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#D4AF65]">
              JStyles Hub
            </span>

          </div>

          <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
            Todo en un
            <span className="block text-[#D4AF65]">
              solo lugar.
            </span>
          </h1>

          <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-neutral-400">
            Tu próximo corte empieza acá. Reservá, descubrí nuestros
            productos y conectá con JStyles.
          </p>

        </Motion.header>

        {/* ===================================================== */}
        {/* ACCESOS PRINCIPALES */}
        {/* ===================================================== */}

        <section
          aria-label="Accesos principales"
          className="space-y-3"
        >

          {/* RESERVAS */}

          <HubLink
            title="Reservá tu turno"
            description="Agendá tu próxima visita"
            icon={FiCalendar}
            href={bookingUrl}
            variant="primary"
          />

          {/* CATÁLOGO */}

          <HubLink
            title="Catálogo de productos"
            description="Descubrí nuestros productos profesionales"
            icon={FiShoppingBag}
            to={siteRoutes.catalog}
            variant="secondary"
          />

          {/* ===================================================== */}
          {/* SERVICIOS Y PRECIOS */}
          {/* ===================================================== */}

          <details className="group overflow-hidden rounded-2xl border border-white/10 bg-[#141414]">

            <summary className="flex min-h-[76px] cursor-pointer list-none items-center gap-4 rounded-2xl px-4 py-4 transition hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-amber-400 [&::-webkit-details-marker]:hidden">

              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/5 text-2xl text-[#D4AF65]">
                <FiScissors aria-hidden="true" />
              </span>

              <span className="min-w-0 flex-1">

                <span className="block text-[15px] font-bold">
                  Servicios y precios
                </span>

                <span className="mt-1 block text-xs text-neutral-400">
                  Conocé nuestros servicios
                </span>

              </span>

              <FiChevronDown
                aria-hidden="true"
                className="shrink-0 text-xl text-neutral-400 transition-transform motion-reduce:transition-none group-open:rotate-180"
              />

            </summary>

            <div className="border-t border-white/10 px-5 pb-5 pt-2">

              {preciosServicios.map((item) => (
                <div
                  key={item.servicio}
                  className="flex items-center justify-between gap-4 border-b border-white/5 py-4"
                >
                  <span className="text-sm text-neutral-300">
                    {item.servicio}
                  </span>

                  <span className="shrink-0 text-sm font-bold text-[#D4AF65]">
                    {item.precio}
                  </span>

                </div>
              ))}

              <a
                href={bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#D4AF65] px-4 py-3 text-sm font-bold text-black transition hover:bg-[#E9C77C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400"
              >
                Reservar mi turno
                <FiArrowUpRight aria-hidden="true" />
              </a>

            </div>
          </details>

        </section>

        {/* ===================================================== */}
        {/* REDES SOCIALES Y CONTACTO */}
        {/* ===================================================== */}

        <section
          aria-labelledby="social-heading"
          className="mt-7"
        >

          <div className="mb-4 flex items-center justify-center gap-3">

            <span
              aria-hidden="true"
              className="h-px w-6 bg-[#D4AF65]"
            />

            <h2
              id="social-heading"
              className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400"
            >
              Conectá con nosotros
            </h2>

            <span
              aria-hidden="true"
              className="h-px w-6 bg-[#D4AF65]"
            />

          </div>

          <div className="grid grid-cols-3 gap-2 sm:gap-3">

            {[
              {
                name: "WhatsApp",
                icon: FaWhatsapp,
                href: `${whatsappUrl}?text=${whatsappMessage}`,
                color: "text-[#25D366]",
              },
              {
                name: "Instagram",
                icon: FaInstagram,
                href: instagramUrl,
                color: "text-pink-400",
              },
              {
                name: "TikTok",
                icon: FaTiktok,
                href: tiktokUrl,
                color: "text-white",
              },
            ].map(({ name, icon, href, color }) => (

              <Motion.a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                initial={
                  reducirMovimiento
                    ? false
                    : { opacity: 0, y: 12 }
                }
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                whileHover={
                  reducirMovimiento
                    ? undefined
                    : { y: -4 }
                }
                whileTap={
                  reducirMovimiento
                    ? undefined
                    : { scale: 0.96 }
                }
                transition={{
                  duration: reducirMovimiento ? 0 : 0.3,
                }}
                className="
                  group flex min-h-24 flex-col
                  items-center justify-center gap-3
                  rounded-2xl border border-white/10
                  bg-[#141414] px-1 py-4
                  transition-colors duration-300
                  hover:border-amber-400/40
                  hover:bg-[#1C1914]
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-amber-400
                "
              >

                {createElement(icon, {
                  "aria-hidden": true,
                  className: `text-2xl sm:text-3xl ${color}`,
                })}

                <span className="text-[11px] font-semibold text-neutral-200 sm:text-xs">
                  {name}
                </span>

              </Motion.a>

            ))}

          </div>
        </section>

        {/* ===================================================== */}
        {/* UBICACIONES */}
        {/* ===================================================== */}

        <section
          aria-labelledby="locations-heading"
          className="mt-7"
        >

          <div className="mb-4 flex items-center justify-center gap-3">

            <span
              aria-hidden="true"
              className="h-px w-6 bg-[#D4AF65]"
            />

            <h2
              id="locations-heading"
              className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400"
            >
              Encontranos
            </h2>

            <span
              aria-hidden="true"
              className="h-px w-6 bg-[#D4AF65]"
            />

          </div>

          <div className="grid grid-cols-2 gap-3">

            {locations.map((location) => (

              <Motion.a
                key={location.id}
                href={
                  location.mapsUrl ||
                  `${whatsappUrl}?text=${encodeURIComponent(
                    `Hola JStyles, ¿me pasan la ubicación de ${location.address}?`,
                  )}`
                }
                target="_blank"
                rel="noopener noreferrer"
                whileHover={
                  reducirMovimiento
                    ? undefined
                    : { y: -4 }
                }
                whileTap={
                  reducirMovimiento
                    ? undefined
                    : { scale: 0.97 }
                }
                className="
                  group flex min-h-36 flex-col
                  items-center justify-center gap-2
                  rounded-2xl border border-white/10
                  bg-[#141414] px-3 py-5
                  text-center transition-colors
                  hover:border-amber-400/40
                  hover:bg-[#1C1914]
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-amber-400
                "
              >

                <FiMapPin
                  aria-hidden="true"
                  className="mb-1 text-3xl text-[#D4AF65]"
                />

                <span className="text-sm font-bold text-white">
                  {location.address}
                </span>

                <span className="text-xs text-neutral-400">
                  {location.city || "Sucursal JStyles"}
                </span>

                <span className="mt-1 flex items-center justify-center gap-1 text-xs font-medium text-[#D4AF65]">

                  {location.mapsUrl
                    ? "Cómo llegar"
                    : "Consultar ubicación"}

                  <FiArrowUpRight
                    aria-hidden="true"
                    className="shrink-0"
                  />

                </span>

              </Motion.a>

            ))}

          </div>
        </section>

        {/* ===================================================== */}
        {/* HORARIOS DE ATENCIÓN */}
        {/* ===================================================== */}

        <section
          aria-labelledby="hours-heading"
          className="mt-6 rounded-2xl border border-amber-400/15 bg-[#15120E] p-6 text-center"
        >

          <FiClock
            aria-hidden="true"
            className="mx-auto text-2xl text-[#D4AF65]"
          />

          <h2
            id="hours-heading"
            className="mt-3 text-sm font-bold"
          >
            Horarios de atención
          </h2>

          {/* HORARIOS HABITUALES */}

          <p className="mt-2 text-sm text-neutral-400">
            {businessHours.regular.days}
          </p>

          <p className="mt-1 text-lg font-bold text-[#D4AF65]">
            {regularHoursLabel}
          </p>

          {/* DOMINGOS Y FERIADOS */}

          <div className="mt-4 space-y-2 border-t border-white/10 pt-4">

            <p className="text-xs text-neutral-400">
              {businessHours.sunday.days}:{" "}
              {businessHours.sunday.message}
            </p>

            <p className="text-xs text-neutral-400">
              Feriados: {businessHours.holidays.message}
            </p>

          </div>

          {/* CONSULTAR HORARIOS POR WHATSAPP */}

          <a
            href={`${whatsappUrl}?text=${encodeURIComponent(
              "Hola JStyles, quería consultar por los horarios de atención.",
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="
              mt-4 inline-flex min-h-11
              items-center justify-center gap-2
              rounded-xl border border-amber-400/20
              bg-amber-400/5 px-4 py-3
              text-xs font-semibold text-[#D4AF65]
              transition
              hover:border-amber-400/50
              hover:bg-amber-400/10
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-amber-400
            "
          >

            <FaWhatsapp aria-hidden="true" />
            Consultar horarios

          </a>

        </section>

        {/* ===================================================== */}
        {/* FOOTER */}
        {/* ===================================================== */}

        <footer className="mt-10 border-t border-white/10 pt-7 text-center">

          <img
            src={logoUrl}
            alt=""
            width={96}
            height={48}
            loading="lazy"
            className="mx-auto h-12 w-24 object-contain opacity-60"
          />

          <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.25em] text-[#D4AF65]">
            Estilo · Identidad · Actitud
          </p>

          <p className="mt-4 text-xs text-neutral-500">
            © {new Date().getFullYear()} {businessName}
          </p>

          <p className="mt-1 text-[10px] text-neutral-500">
            Todos los derechos reservados.
          </p>

        </footer>

      </div>
    </main>
  );
}
