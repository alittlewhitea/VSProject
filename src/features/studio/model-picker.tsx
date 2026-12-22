"use client";

import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { formatApproximateCreditValue } from "../../lib/billing";
import { modelLogoForProvider } from "../../lib/model-logos";
import { useStudioDialog } from "./use-studio-dialog";

export type ModelCapabilityTag = "audio" | "keyframes" | "free" | "budget" | "hd";

export type ModelPickerOption = {
  value: string;
  label: string;
  description: string;
  performanceNote?: string;
  speed: string;
  quality: string;
  duration?: string;
  credits: number;
  badge?: string;
  group: string;
  capabilities?: ModelCapabilityTag[];
};

const MODEL_CAPABILITY_ORDER: readonly ModelCapabilityTag[] = ["free", "audio", "keyframes", "budget", "hd"];

type ModelPickerProps = {
  compact?: boolean;
  inline?: boolean;
  variant?: "default" | "inline" | "card";
  videoAppearance?: boolean;
  value: string;
  options: ModelPickerOption[];
  translate: (key: string, values?: Record<string, string | number | null | undefined>) => string;
  onChange: (value: string) => void;
};

function ModelMark({provider,compact=false}:{provider?:string;compact?:boolean}) {
  const logo=modelLogoForProvider(provider);
  const [failedLogo,setFailedLogo]=useState<string|null>(null);
  return (
    <span aria-hidden="true" className={`df-model-mark grid shrink-0 place-items-center rounded-xl bg-white text-lg font-semibold text-[var(--df-primary)] shadow-none ${compact ? "mt-0.5 h-9 w-9" : "h-10 w-10"}`}>
      {logo && failedLogo !== logo ? <img src={logo} alt="" width={28} height={28} loading="lazy" decoding="async" onError={()=>setFailedLogo(logo)} className="h-7 w-7 object-contain" /> : "\u2723"}
    </span>
  );
}

export function ModelPicker({ value, options, translate, onChange, compact = false, inline = false, variant, videoAppearance = false }: ModelPickerProps) {
  const resolvedVariant = variant ?? (inline ? "inline" : "default");
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<"all" | ModelCapabilityTag>("all");
  const [failedTriggerLogo, setFailedTriggerLogo] = useState<string | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const dialogRef = useRef<HTMLElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const searchRef = useRef<HTMLInputElement | null>(null);
  const selected = options.find((option) => option.value === value) || options[0];
  const hasChoices = options.length > 1;
  const showPicker = open && hasChoices;
  const isAvatarPicker = Boolean(triggerRef.current?.closest(".df-avatar-composer"));
  const isPremiumPicker = isAvatarPicker || resolvedVariant === "card" || Boolean(triggerRef.current?.closest(".df-premium-composer, .df-apps-shell"));

  function openPicker() {
    if (!hasChoices) return;
    // Touch browsers may not focus a tapped button. Move focus off the composer input.
    triggerRef.current?.focus({ preventScroll: true });
    setOpen(true);
  }

  function closePicker() {
    setOpen(false);
    setQuery("");
    setActiveFilter("all");
  }

  function updateQuery(value: string) {
    setQuery(value);
    if (listRef.current) listRef.current.scrollTop = 0;
  }

  const availableFilters = useMemo(() => {
    if (options.length < 4) return [];
    const present = MODEL_CAPABILITY_ORDER.filter((tag) =>
      options.some((option) => option.capabilities?.includes(tag))
    );
    return present.length >= 2 ? present : [];
  }, [options]);

  useStudioDialog(showPicker, dialogRef, { onClose: closePicker });

  useLayoutEffect(() => {
    const viewport = window.visualViewport;
    const overlay = overlayRef.current;
    if (!showPicker || !viewport || !overlay) return;
    // With the keyboard open, the visual viewport can be shorter than the CSS viewport.
    const updateViewport = () => {
      overlay.style.setProperty("--df-model-viewport-top", `${viewport.offsetTop}px`);
      overlay.style.setProperty("--df-model-viewport-height", `${viewport.height}px`);
    };
    updateViewport();
    viewport.addEventListener("resize", updateViewport);
    viewport.addEventListener("scroll", updateViewport);
    return () => {
      viewport.removeEventListener("resize", updateViewport);
      viewport.removeEventListener("scroll", updateViewport);
    };
  }, [showPicker]);

  const groupedOptions = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const filtered = options.filter((option) => {
      if (activeFilter !== "all" && !option.capabilities?.includes(activeFilter)) return false;
      if (!normalizedQuery) return true;
      return `${option.label} ${option.description} ${option.performanceNote || ""} ${option.speed} ${option.quality}`.toLowerCase().includes(normalizedQuery);
    });
    return Array.from(new Set(filtered.map((option) => option.group))).map((group) => ({
      group,
      options: filtered.filter((option) => option.group === group)
    }));
  }, [activeFilter, options, query]);

  const panel = showPicker ? createPortal(
    <div ref={overlayRef} data-premium-model-picker={isPremiumPicker ? "true" : undefined} data-avatar-model-picker={isAvatarPicker ? "true" : undefined} data-video-model-picker={videoAppearance || undefined} dir={triggerRef.current?.closest("[dir]")?.getAttribute("dir") || undefined} className="studio-overlay df-model-overlay fixed inset-0 z-[300] flex items-end justify-center sm:items-center sm:p-6" role="presentation">
      <div aria-hidden="true" onClick={closePicker} className="df-model-backdrop absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
      <section ref={dialogRef} id="studio-model-picker" tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="model-picker-title" aria-describedby="model-picker-description" className="df-model-modal relative z-10 flex max-h-[88vh] w-full flex-col overflow-hidden rounded-t-[24px] border border-[var(--studio-border)] bg-[var(--studio-panel)] shadow-none sm:max-w-[660px] sm:rounded-[24px] sm:shadow-none">
        <div className="df-model-modal-header flex items-start justify-between gap-4 border-b border-[var(--studio-border)] px-5 py-4 sm:px-6 sm:py-5">
          <div className="flex min-w-0 items-center gap-3">
            {isPremiumPicker ? <span aria-hidden="true" className="df-model-mark grid shrink-0 place-items-center"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m9 5.25.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.847.813a4.5 4.5 0 0 0-3.09 3.09L9 18.75l-.813-2.847a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.847-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25Z"/><path d="m18 2.25.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456L18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.456-2.456L14.25 6l1.035-.259a3.375 3.375 0 0 0 2.456-2.456L18 2.25Z"/></svg></span> : <ModelMark />}
            <div className="min-w-0">
              <h2 id="model-picker-title" className="text-[17px] font-semibold tracking-[-0.02em] text-[var(--studio-text)]">{translate("studio.modelPicker.title")}</h2>
              <p id="model-picker-description" className="mt-0.5 text-xs font-semibold text-[var(--studio-muted)]">{translate("studio.modelPicker.subtitle")}</p>
            </div>
          </div>
          <button type="button" onClick={closePicker} aria-label={translate("studio.modelPicker.close")} className="df-model-close grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[var(--studio-border)] bg-[var(--studio-panel)] text-lg text-[var(--studio-muted)] transition hover:bg-[var(--studio-surface)]">{"\u00d7"}</button>
        </div>

        {options.length > 6 || isPremiumPicker ? (
          <div className="df-model-search border-b border-[var(--studio-border)] px-5 py-3 sm:px-6">
            <div className="df-model-search-field flex h-10 items-center rounded-xl border border-[var(--studio-border)] bg-[var(--studio-surface)] focus-within:border-[var(--studio-accent-border)] focus-within:bg-[var(--studio-panel)]">
              <label className="flex min-w-0 flex-1 items-center gap-2 self-stretch ps-3 pe-2">
                <span aria-hidden="true" className="text-[var(--studio-muted)]">{"\u2315"}</span>
                <input ref={searchRef} data-model-search aria-label={translate("studio.modelPicker.search")} value={query} onChange={(event) => updateQuery(event.target.value)} placeholder={translate("studio.modelPicker.search")} className="min-w-0 flex-1 self-stretch border-0 bg-transparent text-sm text-[var(--studio-text)] outline-none placeholder:text-[var(--studio-muted)]" />
              </label>
              {query ? <button type="button" aria-label={translate("studio.action.clear")} className="df-model-search-clear" onClick={() => {
                updateQuery("");
                searchRef.current?.focus({ preventScroll: true });
              }}><span aria-hidden="true">{"\u00d7"}</span></button> : null}
            </div>
            {availableFilters.length > 0 ? (
              <div className="df-model-filters" role="group" aria-label={translate("studio.modelPicker.title")}>
                <button
                  type="button"
                  aria-pressed={activeFilter === "all"}
                  className="df-model-filter-chip"
                  onClick={() => {
                    setActiveFilter("all");
                    if (listRef.current) listRef.current.scrollTop = 0;
                  }}
                >
                  {translate("studio.voiceGender.all")}
                </button>
                {availableFilters.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    aria-pressed={activeFilter === tag}
                    className="df-model-filter-chip"
                    onClick={() => {
                      setActiveFilter((current) => (current === tag ? "all" : tag));
                      if (listRef.current) listRef.current.scrollTop = 0;
                    }}
                  >
                    {translate(`studio.modelPicker.filter.${tag}`)}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        ) : null}

        <div ref={listRef} className="df-model-list px-3 py-3 sm:px-4 sm:py-4">
          {groupedOptions.map(({ group, options: groupItems }) => (
            <div key={group} className="mb-4 last:mb-0">
              <div className="df-model-group-label mb-2 px-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--studio-muted)]">{group}</div>
              <div className="grid gap-2">
                {groupItems.map((option) => {
                  const active = option.value === value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        if (!active) onChange(option.value);
                        closePicker();
                      }}
                      className={`df-model-option w-full rounded-2xl border p-3.5 text-start transition sm:p-4 ${active ? "border-[var(--studio-accent-border)] bg-[var(--studio-surface)] shadow-none" : "border-[var(--studio-border)] bg-[var(--studio-panel)] hover:border-[var(--studio-accent-border)] hover:bg-[var(--studio-accent-soft)]"}`}
                    >
                      {isPremiumPicker ? <span className="df-avatar-model-row">
                        <span className="df-avatar-model-identity">
                          <ModelMark provider={option.value} compact />
                          <span className="df-avatar-model-copy">
                            <span className="df-avatar-model-title"><strong>{option.label}</strong>{active ? <span className="df-avatar-model-selected"><svg aria-hidden="true" width="11" height="11" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.3"><path d="m4 10 4 4 8-8"/></svg>{translate("studio.modelPicker.selected")}</span> : null}</span>
                            <span className="df-avatar-model-notes">
                              {option.performanceNote ? <span>{option.performanceNote}</span> : null}
                              <span>{option.speed}</span>
                              {option.badge && option.badge.trim().toLowerCase() !== option.group.trim().toLowerCase() ? <span>{option.badge}</span> : null}
                            </span>
                          </span>
                        </span>
                        <span className="df-avatar-model-price"><span>{option.duration ? `${option.duration} = ` : ""}<strong>{option.credits} {translate("studio.common.credits")}</strong></span><span>= {formatApproximateCreditValue(option.credits)}</span></span>
                      </span> : <>
                      <span className="flex items-start gap-3">
                        <ModelMark provider={option.value} compact />
                        <span className="min-w-0 flex-1">
                          <span className="flex flex-wrap items-center gap-2">
                            <strong className="text-sm font-semibold text-[var(--studio-text)] sm:text-[15px]">{option.label}</strong>
                            {option.badge ? option.badge.trim().toLowerCase() === option.group.trim().toLowerCase() ? (
                              <span role="img" aria-label={option.badge} title={option.badge} data-model-recommendation className="grid h-5 w-5 place-items-center">
                                <svg aria-hidden="true" viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="m4 10 4 4 8-8" /></svg>
                              </span>
                            ) : <span className="rounded-full bg-[var(--studio-accent-soft)] px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.06em] text-[var(--studio-accent)]">{option.badge}</span> : null}
                            {active ? <span className="rounded-full bg-[var(--studio-accent-soft)] px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.06em] text-[var(--studio-accent)]">{translate("studio.modelPicker.selected")}</span> : null}
                          </span>
                          {option.description.trim().toLowerCase() !== option.group.trim().toLowerCase() ? <span className="mt-1.5 block text-xs leading-5 text-[var(--studio-muted)]">{option.description}</span> : null}
                          {option.performanceNote ? (
                            <span className="mt-2 inline-flex rounded-lg bg-[var(--studio-surface)] px-2.5 py-1 text-[11px] font-semibold text-[var(--studio-muted)]">
                              {option.performanceNote}
                            </span>
                          ) : null}
                          <span className="mt-2.5 flex flex-wrap items-center gap-1.5">
                            <span className="rounded-lg bg-[var(--studio-surface)] px-2 py-1 text-[10px] font-bold text-[var(--studio-muted)]">{option.speed}</span>
                            <span className="ms-auto whitespace-nowrap text-[11px] font-semibold text-[var(--studio-text)]">
                              {option.duration ? `${option.duration} = ` : ""}{option.credits} {translate("studio.common.credits")} <span className="font-bold text-[var(--studio-accent)]">= {formatApproximateCreditValue(option.credits)}</span>
                            </span>
                          </span>
                        </span>
                      </span>
                      </>}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
          {!groupedOptions.length ? <div role="status" className="px-4 py-10 text-center text-sm font-semibold text-[var(--studio-muted)]">{translate("studio.modelPicker.noMatches")}</div> : null}
        </div>
      </section>
    </div>,
    document.body
  ) : null;

  if (!selected) return null;

  if (resolvedVariant === "card") {
    const triggerLogo = modelLogoForProvider(selected.value);
    const creditTag = selected.credits === 0
      ? translate("studio.modelPicker.filter.free")
      : `${selected.credits} ${translate("studio.common.credits")}`;
    return (
      <>
        <button
          ref={triggerRef}
          type="button"
          className="df-model-card-trigger"
          data-model-picker-trigger
          data-has-choices={hasChoices ? "true" : undefined}
          onClick={openPicker}
          aria-label={`${translate("studio.modelPicker.label")}: ${selected.label}`}
          aria-haspopup={hasChoices ? "dialog" : undefined}
          aria-expanded={hasChoices ? showPicker : undefined}
          aria-controls={showPicker ? "studio-model-picker" : undefined}
        >
          <span className="df-model-card-head">
            <span className="df-model-card-eyebrow">{translate("studio.modelPicker.label")}</span>
            <span className="df-model-card-count">
              {hasChoices
                ? translate("studio.modelPicker.available", { count: options.length })
                : translate("studio.modelPicker.onlyAvailable")}
            </span>
          </span>
          <span className="df-model-card-body">
            <span className="df-model-card-logo" aria-hidden="true">
              {triggerLogo && failedTriggerLogo !== triggerLogo ? (
                <img
                  src={triggerLogo}
                  alt=""
                  width={22}
                  height={22}
                  loading="lazy"
                  decoding="async"
                  onError={() => setFailedTriggerLogo(triggerLogo)}
                />
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m9.75 17-.75 3-1 1h8l-1-1-.75-3M3 13h18"/><rect x="3" y="3" width="18" height="14" rx="2"/></svg>
              )}
            </span>
            <span className="df-model-card-copy">
              <span className="df-model-card-title-row">
                <strong title={selected.label}>{selected.label}</strong>
                {selected.badge ? <span className="df-model-card-badge">{selected.badge}</span> : null}
              </span>
              <span className="df-model-card-meta">
                <span>{selected.speed}</span>
                <span aria-hidden="true">·</span>
                <span className={selected.credits === 0 ? "df-model-card-meta--free" : ""}>{"\u2726"} {creditTag}</span>
              </span>
            </span>
            {hasChoices ? (
              <span className="df-model-card-action" aria-hidden="true">
                <span>{translate("studio.modelPicker.change")}</span>
                <svg width="13" height="13" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m6.5 7.5 3.5-3.5 3.5 3.5" />
                  <path d="m6.5 12.5 3.5 3.5 3.5-3.5" />
                </svg>
              </span>
            ) : null}
          </span>
        </button>
        {panel}
      </>
    );
  }

  if (resolvedVariant === "inline") {
    const triggerLogo = modelLogoForProvider(selected.value);
    const creditTag = selected.credits === 0
      ? translate("studio.modelPicker.filter.free")
      : `${selected.credits}`;
    const showInlineBadge = Boolean(
      selected.badge && selected.badge.trim().toLowerCase() !== selected.group.trim().toLowerCase()
    );
    return <>
      <button
        ref={triggerRef}
        type="button"
        className="df-inline-model-picker"
        data-model-picker-trigger
        data-has-choices={hasChoices ? "true" : undefined}
        onClick={openPicker}
        aria-label={`${translate("studio.modelPicker.label")}: ${selected.label}`}
        aria-haspopup={hasChoices ? "dialog" : undefined}
        aria-expanded={hasChoices ? showPicker : undefined}
        aria-controls={showPicker ? "studio-model-picker" : undefined}
      >
        <span className="df-model-trigger-badge" aria-hidden="true">
          {triggerLogo && failedTriggerLogo !== triggerLogo ? (
            <img
              src={triggerLogo}
              alt=""
              width={16}
              height={16}
              loading="lazy"
              decoding="async"
              onError={() => setFailedTriggerLogo(triggerLogo)}
              className="df-model-trigger-logo"
            />
          ) : (
            <svg className="df-model-trigger-icon" aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m9.75 17-.75 3-1 1h8l-1-1-.75-3M3 13h18"/><rect x="3" y="3" width="18" height="14" rx="2"/></svg>
          )}
        </span>
        <span className="df-model-trigger-copy">
          <span className="df-model-trigger-eyebrow">
            <span>{translate("studio.modelPicker.label")}</span>
            {hasChoices ? <span className="df-model-trigger-count">{options.length}</span> : null}
            {showInlineBadge ? (
              <span className="inline-flex items-center rounded-full bg-orange-500/15 px-1.5 py-0.5 text-[9.5px] font-bold leading-none text-orange-600 dark:text-orange-300">
                {selected.badge}
              </span>
            ) : null}
          </span>
          <span className="df-model-trigger-name" title={selected.label}>{selected.label}</span>
        </span>
        <span className={`df-model-trigger-credits${selected.credits === 0 ? " df-model-trigger-credits--free" : ""}`} aria-hidden="true">
          {selected.credits === 0 ? creditTag : `\u2726 ${creditTag}`}
        </span>
        {hasChoices ? (
          <span className="df-model-trigger-switch" aria-hidden="true">
            <svg width="13" height="13" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="m6.5 7.5 3.5-3.5 3.5 3.5" />
              <path d="m6.5 12.5 3.5 3.5 3.5-3.5" />
            </svg>
          </span>
        ) : null}
      </button>{panel}
    </>;
  }

  const selectedBadgeIsRecommendation = Boolean(
    selected.badge && selected.badge.trim().toLowerCase() === selected.group.trim().toLowerCase()
  );

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={openPicker}
        aria-haspopup={hasChoices ? "dialog" : undefined}
        aria-expanded={hasChoices ? showPicker : undefined}
        aria-controls={showPicker ? "studio-model-picker" : undefined}
        className={`${compact ? "df-model-card" : ""} group w-full rounded-2xl border p-3.5 text-start transition sm:p-4 ${hasChoices ? "border-[var(--studio-accent-border)] bg-[var(--studio-surface)] shadow-none hover:border-[var(--studio-accent-border)] hover:shadow-none" : "cursor-default border-[var(--studio-border)] bg-[var(--studio-surface)]"}`}
      >
        <span className="mb-2.5 flex items-center justify-between gap-3">
          <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--studio-accent)]">{translate("studio.modelPicker.label")}</span>
          <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${hasChoices ? "bg-[var(--studio-accent-soft)] text-[var(--studio-accent)]" : "bg-[var(--studio-surface)] text-[var(--studio-muted)]"}`}>
            {hasChoices ? translate("studio.modelPicker.available", { count: options.length }) : translate("studio.modelPicker.onlyAvailable")}
          </span>
        </span>
        <span className="flex items-center gap-3">
          <ModelMark provider={selected.value} />
          <span className="min-w-0 flex-1">
            <span className="flex flex-wrap items-center gap-2">
              <strong className="truncate text-[14px] font-semibold text-[var(--studio-text)]">{selected.label}</strong>
              {selected.badge ? selectedBadgeIsRecommendation ? (
                <span role="img" aria-label={selected.badge} title={selected.badge} data-model-recommendation className="grid h-5 w-5 place-items-center">
                  <svg aria-hidden="true" viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="m4 10 4 4 8-8" /></svg>
                </span>
              ) : <span className="rounded-full bg-[var(--studio-panel)] px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.06em] text-[var(--studio-accent)] shadow-none">{selected.badge}</span> : null}
            </span>
            <span className="mt-1.5 block text-[11px] font-semibold sm:hidden">
              <span className="block truncate text-[var(--studio-muted)]">{selected.performanceNote || selected.speed}</span>
              <span className="mt-0.5 block whitespace-nowrap text-[var(--studio-text)]">
                {selected.duration ? `${selected.duration} = ` : ""}{selected.credits} {translate("studio.common.credits")} = <strong className="text-[var(--studio-accent)]">{formatApproximateCreditValue(selected.credits)}</strong>
              </span>
            </span>
            <span className="mt-1.5 hidden text-[11px] font-semibold sm:block">
              <span className="block truncate text-[var(--studio-muted)]">
                {selected.performanceNote ? <strong className="text-[var(--studio-muted)]">{selected.performanceNote}</strong> : null}
                {selected.performanceNote ? " · " : ""}{selected.speed}{selectedBadgeIsRecommendation ? "" : ` · ${selected.group}`}
              </span>
              <span className="mt-0.5 block whitespace-nowrap text-[var(--studio-text)]">
                {selected.duration ? `${selected.duration} = ` : ""}{selected.credits} {translate("studio.common.credits")} = <strong className="text-[var(--studio-accent)]">{formatApproximateCreditValue(selected.credits)}</strong>
              </span>
            </span>
          </span>
          {hasChoices ? (
            <span className="flex shrink-0 items-center gap-2 text-xs font-semibold text-[var(--studio-accent)]">
              <span className="hidden sm:inline">{translate("studio.modelPicker.change")}</span>
              <span className="grid h-8 w-8 place-items-center rounded-full bg-[var(--studio-panel)] shadow-none transition group-hover:translate-x-0.5">{"\u203a"}</span>
            </span>
          ) : null}
        </span>
      </button>
      {panel}
    </>
  );
}
