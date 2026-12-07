export function generateOrganizationSchema(siteConfig) {
  return {
    "@context": "https://schema.org",
    "@type": "ArchitecturalService",
    "name": siteConfig.name,
    "description": siteConfig.description,
    "url": siteConfig.url,
    "foundingDate": "2010",
    "telephone": siteConfig.phone || "+91 11 4099 2210",
    "email": siteConfig.email || "hello@aravalligreens.in",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": siteConfig.address?.street || "Plot 18, Hauz Khas Enclave",
      "addressLocality": siteConfig.address?.city || "New Delhi",
      "addressRegion": siteConfig.address?.state || "Delhi",
      "postalCode": siteConfig.address?.postalCode || "110016",
      "addressCountry": siteConfig.address?.country || "India"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 28.5494,
      "longitude": 77.2019
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "09:00",
        "closes": "18:00"
      }
    ],
    "sameAs": siteConfig.social ? Object.values(siteConfig.social) : [],
    "priceRange": "$$$",
    "areaServed": {
      "@type": "GeoCircle",
      "geoMidpoint": {
        "@type": "GeoCoordinates",
        "latitude": 28.6139,
        "longitude": 77.209
      },
      "geoRadius": "50000"
    }
  };
}

export function generateWebSiteSchema(siteConfig) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": siteConfig.name,
    "url": siteConfig.url,
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": `${siteConfig.url}/projects?search={search_term_string}`
      },
      "query-input": "required name=search_term_string"
    }
  };
}

export function generateBreadcrumbSchema(breadcrumbs) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumbs.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.label,
      "item": item.href
    }))
  };
}

export function generateProjectSchema(project, siteConfig) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "name": project.name,
    "description": project.description,
    "url": `${siteConfig.url}/projects/${project.slug}`,
    "image": project.heroImage ? `${siteConfig.url}${project.heroImage}` : undefined,
    "creator": {
      "@type": "Organization",
      "name": siteConfig.name,
      "url": siteConfig.url
    },
    "locationCreated": {
      "@type": "Place",
      "name": project.location,
      "address": {
        "@type": "PostalAddress",
        "addressLocality": project.location.split(",")[0].trim(),
        "addressRegion": "Delhi",
        "addressCountry": "India"
      }
    },
    "dateCreated": project.completionYear.toString(),
    "keywords": [project.category, "Architecture", "New Delhi", "Residential"],
    "about": {
      "@type": "Thing",
      "name": project.category
    }
  };
}

export function generateFAQSchema(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
}

export function generateResidenceSchema(project, siteConfig) {
  const parts = project.location.split(",").map((p) => p.trim());
  const postalMatch = project.location.match(/\b\d{6}\b/);
  return {
    "@context": "https://schema.org",
    "@type": "Residence",
    "name": project.name,
    "description": project.description,
    "url": `${siteConfig.url}/projects/${project.slug}`,
    "image": project.heroImage ? `${siteConfig.url}${project.heroImage}` : undefined,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": parts[0] || "New Delhi",
      "addressLocality": parts[1] || "New Delhi",
      "addressRegion": "Delhi",
      "postalCode": postalMatch ? postalMatch[0] : "110057",
      "addressCountry": "India"
    },
    "floorSize": {
      "@type": "QuantitativeValue",
      "value": parseInt(project.area.replace(/[^\d]/g, ""), 10),
      "unitCode": "FTK"
    },
    "containedInPlace": {
      "@type": "Place",
      "name": `${parts[0] || "New Delhi"}, ${parts[1] || "New Delhi"}`
    }
  };
}