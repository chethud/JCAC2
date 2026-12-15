import { type Item } from "./data";
export function meta(route: string, a?: Item, description?: string) {
  const url = new URL(route, import.meta.env.VITE_SITE_URL || location.origin)
    .href;
  const desc =
    description ||
    a?.body ||
    "Explore the arts in Mysuru with JCAC. " + document.title;
  const photo = new URL(a?.image || "/images/7.webp", url).href;
  const canonical =
    document.querySelector("link[rel=canonical]") ||
    document.head.appendChild(document.createElement("link"));
  canonical.setAttribute("rel", "canonical");
  canonical.setAttribute("href", url);
  for (const [k, v] of Object.entries({
    "og:title": document.title,
    "og:image": photo,
    "og:url": url,
    "og:description": desc,
    description: desc,
  })) {
    const attr = k === "description" ? "name" : "property";
    const tag =
      document.querySelector("meta[" + attr + '="' + k + '"]') ||
      document.head.appendChild(document.createElement("meta"));
    tag.setAttribute(attr, k);
    tag.setAttribute("content", v);
  }
  document.getElementById("schema")?.remove();
  const el = document.createElement("script");
  el.type = "application/ld+json";
  el.id = "schema";
  const org = {
    "@type": "Organization",
    name: "Jagannatha Centre for Art & Culture",
    url: new URL("/", url).href,
  };
  el.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      org,
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "JCAC", item: org.url },
          { "@type": "ListItem", position: 2, name: document.title, item: url },
        ],
      },
      ...(a?.starts
        ? [
            {
              "@type": "Event",
              name: a.title,
              startDate: a.starts,
              endDate: a.ends,
              image: photo,
              location: {
                "@type": "Place",
                name: "JCAC",
                address: "Vijayanagar, Mysuru, Karnataka 570017, India",
              },
            },
          ]
        : a?.kind === "journal"
          ? [{ "@type": "Article", headline: a.title, image: photo }]
          : []),
    ],
  });
  document.head.appendChild(el);
}
