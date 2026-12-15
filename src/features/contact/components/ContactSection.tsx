"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
} from "lucide-react";
import { CosmicButton, RevealSection, SectionHeader } from "@/shared/components/ui";
import type {
  ContactChannel,
  ContactContent,
  GalaxySectorNavItem,
} from "@/shared/types/portfolio";
import { copyTextToClipboard } from "../utils/clipboard";
import styles from "./ContactSection.module.scss";

interface ContactSectionProps {
  contact: ContactContent;
  sector: GalaxySectorNavItem;
}

function ChannelIcon({ id }: { id: ContactChannel["id"] }) {
  switch (id) {
    case "email":
      return <Mail className="h-5 w-5 text-pink-300" aria-hidden="true" />;
    case "github":
      return <Github className="h-5 w-5 text-purple-300" aria-hidden="true" />;
    case "linkedin":
      return <Linkedin className="h-5 w-5 text-sky-300" aria-hidden="true" />;
  }
}

/**
 * Seção de Contato com canais diretos (E-mail, GitHub, LinkedIn)
 * e ação interativa para copiar o e-mail com confirmação acessível.
 */
export function ContactSection({ contact, sector }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) {
      return;
    }
    const timer = window.setTimeout(() => setCopied(false), 2600);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopyEmail = async () => {
    try {
      const success = await copyTextToClipboard(contact.email);
      if (success) {
        setCopied(true);
      }
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id={sector.id}
      aria-label={sector.label}
      className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-4 pt-20 pb-28 sm:px-6 sm:pt-24"
    >
      <RevealSection>
        <div className={`${styles.contactShell} cosmic-border-glow p-7 sm:p-10 lg:p-12`}>
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <SectionHeader
                sectorCode={sector.sectorCode}
                sectorLabel={sector.subtitle}
                title={contact.title}
                description={contact.description}
              />

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <CosmicButton
                  type="button"
                  variant="primary"
                  size="md"
                  onClick={handleCopyEmail}
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>{copied ? "E-mail copiado!" : "Copiar e-mail"}</span>
                </CosmicButton>

                <CosmicButton
                  href={`mailto:${contact.email}`}
                  variant="secondary"
                  size="md"
                >
                  <Send className="h-4 w-4 text-sky-300" aria-hidden="true" />
                  <span>Enviar mensagem</span>
                </CosmicButton>
              </div>

              <p
                aria-live="polite"
                className="mt-3 min-h-5 font-[family-name:var(--font-mono)] text-xs text-slate-300"
              >
                {copied
                  ? `Endereço ${contact.email} copiado para a área de transferência.`
                  : `E-mail direto: ${contact.email}`}
              </p>
            </div>

            <div className="grid gap-4">
              {contact.channels.map((channel) => {
                const isExternal = !channel.href.startsWith("mailto:");
                return (
                  <a
                    key={channel.id}
                    href={channel.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className={`${styles.channelCard} group flex items-center justify-between gap-4 p-4 sm:p-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400`}
                  >
                    <div className="flex items-center gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-slate-950/75">
                        <ChannelIcon id={channel.id} />
                      </span>
                      <div>
                        <p className="font-[family-name:var(--font-display)] text-sm font-bold text-white">
                          {channel.label}
                        </p>
                        <p className="font-[family-name:var(--font-mono)] text-xs text-purple-200">
                          {channel.value}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-400">
                          {channel.helperText}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-300"
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </RevealSection>
    </section>
  );
}
