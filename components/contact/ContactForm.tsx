"use client";

import { useRef, useState, type FormEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import { waLink } from "@/lib/whatsapp";

interface FormErrors {
  name?: string;
  phone?: string;
  message?: string;
}

const INTERESTS = [
  "Disponibilidade de planta ou vaso",
  "Montagem de vasos na hora",
  "Arranjo ou flores para evento",
  "Entrega na região",
  "Atendimento atacadista",
];

export function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [interest, setInterest] = useState(INTERESTS[0]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [readyMessage, setReadyMessage] = useState<string | null>(null);

  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const msgRef = useRef<HTMLTextAreaElement>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nextErrors: FormErrors = {};

    if (name.trim().length < 2) {
      nextErrors.name = "Informe seu nome.";
    }
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 8) {
      nextErrors.phone = "Digite um telefone ou WhatsApp válido.";
    }
    if (message.trim().length < 8) {
      nextErrors.message = "Descreva brevemente o que procura.";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setReadyMessage(null);
      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.phone) phoneRef.current?.focus();
      else if (nextErrors.message) msgRef.current?.focus();
      return;
    }

    const formatted = [
      `Olá, equipe Recanto Garden!`,
      `Nome: ${name.trim()}`,
      `Contato: ${phone.trim()}`,
      `Assunto: ${interest}`,
      `Mensagem: ${message.trim()}`,
    ].join("\n");

    setReadyMessage(formatted);
  }

  return (
    <div className="rounded-[var(--radius-float)] border border-line bg-surface p-5 sm:p-7">
      <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-ink">
        Orçamento rápido
      </h2>

      <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-sm font-medium text-ink"
          >
            Nome *
          </label>
          <input
            ref={nameRef}
            id="contact-name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "err-name" : undefined}
            placeholder="Maria Clara"
            className="min-h-[44px] w-full rounded-2xl border border-line bg-bg px-3.5 py-2 text-sm text-ink placeholder:text-muted/75"
          />
          {errors.name ? (
            <p id="err-name" className="mt-1 text-xs font-medium text-accent">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="mb-1.5 block text-sm font-medium text-ink"
          >
            WhatsApp *
          </label>
          <input
            ref={phoneRef}
            id="contact-phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "err-phone" : undefined}
            placeholder="(12) 99999-9999"
            className="min-h-[44px] w-full rounded-2xl border border-line bg-bg px-3.5 py-2 text-sm text-ink placeholder:text-muted/75"
          />
          {errors.phone ? (
            <p id="err-phone" className="mt-1 text-xs font-medium text-accent">
              {errors.phone}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-interest"
            className="mb-1.5 block text-sm font-medium text-ink"
          >
            Assunto
          </label>
          <select
            id="contact-interest"
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            className="min-h-[44px] w-full rounded-2xl border border-line bg-bg px-3.5 py-2 text-sm text-ink"
          >
            {INTERESTS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="mb-1.5 block text-sm font-medium text-ink"
          >
            Mensagem *
          </label>
          <textarea
            ref={msgRef}
            id="contact-message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "err-message" : undefined}
            placeholder="Plantas, vasos ou cidade para entrega..."
            className="w-full rounded-2xl border border-line bg-bg px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/75"
          />
          {errors.message ? (
            <p
              id="err-message"
              className="mt-1 text-xs font-medium text-accent"
            >
              {errors.message}
            </p>
          ) : null}
        </div>

        <button
          type="submit"
          className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-green px-6 py-2.5 text-sm font-medium text-accent-ink transition-opacity hover:opacity-92 sm:w-auto"
        >
          <span>Preparar mensagem</span>
          <Icon name="arrow" size={16} />
        </button>
      </form>

      {readyMessage ? (
        <div
          role="status"
          className="mt-5 rounded-[var(--radius-card)] border border-green/40 bg-bg p-4"
        >
          <p className="text-sm font-semibold text-ink">
            Resumo pronto para enviar no WhatsApp:
          </p>
          <a
            href={waLink(readyMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex min-h-[46px] items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-accent-ink transition-opacity hover:opacity-92"
          >
            <Icon name="whatsapp" size={17} />
            <span>Enviar no WhatsApp</span>
          </a>
        </div>
      ) : null}
    </div>
  );
}
