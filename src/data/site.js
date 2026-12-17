
// =====================================================
// JSTYLES · CONFIGURACIÓN GENERAL
// =====================================================

// IDENTIDAD DE MARCA

export const businessName = "JStyles Barbershop";
export const logoUrl = "/images/logo.png";

// =====================================================
// CONTACTO
// =====================================================

export const whatsappNumber = "5491130182979";
export const whatsappUrl = `https://wa.me/${whatsappNumber}`;

// =====================================================
// REDES SOCIALES
// =====================================================

export const instagramUrl =
  "https://www.instagram.com/jstyles_haircuts/";

export const tiktokUrl =
  "https://www.tiktok.com/@jstyles_haircuts";

// =====================================================
// SISTEMA DE RESERVAS
// =====================================================

export const bookingUrl =
  "https://turnosconqr.com/j_style";

// =====================================================
// NAVEGACIÓN INTERNA
// =====================================================

export const siteRoutes = {
  home: "/",
  hub: "/hub",
  catalog: "/catalogo",
  services: "/#servicios",
};

// =====================================================
// IMAGEN DE RESPALDO
// =====================================================

export const fallbackImage =
  "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=1200&auto=format&fit=crop";

// =====================================================
// SUCURSALES JSTYLES
// =====================================================

export const locations = [
  {
    id: "laprida",
    name: "Sucursal Laprida",
    address: "Laprida 4177",
    city: "Villa Martelli",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=J+Styles+Barber%C3%ADa+Laprida+4177+Villa+Martelli",
  },
  {
    id: "cochabamba",
    name: "Sucursal Cochabamba",
    address: "Cochabamba 796",
    city: "Villa Martelli",
    mapsUrl: null,
  },
];

// =====================================================
// HORARIOS DE ATENCIÓN
// =====================================================

export const businessHours = {
  regular: {
    days: "Lunes a sábado",
    opens: "10:30",
    closes: "20:00",
  },

  sunday: {
    days: "Domingos",
    message: "Consultar disponibilidad",
  },

  holidays: {
    message: "Consultar horarios especiales",
  },
};

export const regularHoursLabel =
  `${businessHours.regular.opens} a ${businessHours.regular.closes} hs`;
