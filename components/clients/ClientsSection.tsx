"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ArrowGlyph } from "@/components/shared/Button";
import { CLIENTS } from "@/lib/constants";
import { transition, VIEWPORT } from "@/lib/animations";

/**
 * The businesses Unfazed works for now, by name, with what we do for each.
 *
 * Plain names rather than logos, and no quotes or figures: the page only says
 * what the founders have confirmed. A client gets a link once their site is
 * live and ours to point at.
 */
export function ClientsSection() {
  return (
    <section id="clients" className="relative z-10 py-[var(--spacing-section)]">
      <div className="shell">
        <SectionHeading
          eyebrow="Clients"
          lines={["Who we're", "working for."]}
          lead="The businesses we build and run for right now, and what we do for each of them."
        />

        <ul className="mt-16 grid grid-cols-1 gap-4 sm:mt-20 md:grid-cols-2 md:gap-5">
          {CLIENTS.map((client, index) => (
            <motion.li
              key={client.id}
              className="flex flex-col rounded-[22px] border border-[color:var(--color-bg-accent)]/70 bg-[color:var(--color-card)] p-7 sm:p-9"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ ...transition.enter, delay: (index % 2) * 0.08 }}
            >
              <p className="type-mono text-[color:var(--color-bg-accent)]">
                {client.business}
                {client.city ? ` · ${client.city}` : ""}
              </p>

              <h3 className="type-display mt-5 text-[clamp(1.5rem,2.4vw,2.1rem)] text-[color:var(--color-fg)]">
                {client.name}
              </h3>

              <ul className="mt-7 flex flex-wrap gap-2" aria-label="What we do for them">
                {client.services.map((service) => (
                  <li
                    key={service}
                    className="type-mono rounded-full border border-[color:var(--color-bg-accent)] px-3.5 py-2 text-[color:var(--color-accent)]"
                  >
                    {service}
                  </li>
                ))}
              </ul>

              {client.url ? (
                <a
                  href={client.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="type-mono group mt-auto inline-flex items-center gap-2 pt-8 text-[color:var(--color-accent)] transition-colors duration-300 hover:text-[color:var(--color-fg)]"
                >
                  {new URL(client.url).hostname.replace(/^www\./, "")}
                  <ArrowGlyph />
                </a>
              ) : null}
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
