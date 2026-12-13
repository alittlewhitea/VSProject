"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { AppButton } from "../../components/ui/button";
import { createBrowserSupabaseClient } from "../../lib/supabase-client";

type AdminUser = {
  id: string;
  email: string | null;
  createdAt: string | null;
  lastSignInAt: string | null;
  balance: number;
  freeGranted: boolean;
  creditAccountUpdatedAt: string | null;
  countryCode: string | null;
  countryName: string | null;
  countryEventCount: number;
  creditsSpent: number;
  creditsRefunded: number;
  creditsPurchased: number;
  purchaseRevenueCents: number;
  completedPurchases: number;
  generationTasks: number;
  completedTasks: number;
  failedTasks: number;
  runningTasks: number;
  lastTaskAt: string | null;
  hasSpentCredits: boolean;
};

type Account = {
  user_id: string;
  balance: number;
  free_granted: boolean;
  created_at: string;
  updated_at: string;
};

type Ledger = {
  id: number | string;
  user_id: string;
  amount: number;
  reason: string;
  reference_id: string | null;
  created_at: string;
};

type Purchase = {
  id: number | string;
  user_id: string;
  payment_provider: "stripe" | "paypal" | "kyrenpay" | "dodo";
  provider_order_id: string | null;
  provider_transaction_id: string | null;
  provider_capture_id: string | null;
  stripe_checkout_id: string | null;
  pack_id: string;
  credits: number;
  amount_cents: number;
  currency: string;
  status: string;
  created_at: string;
  updated_at: string;
};

type PaymentIncident = {
  id: number | string;
  payment_provider: "paypal" | "kyrenpay" | "dodo";
  event_type: string;
  user_id: string | null;
  purchase_id: number | string | null;
  provider_transaction_id: string | null;
  amount_cents: number | null;
  currency: string | null;
  status: "review_required" | "resolved" | "ignored";
  reason: string;
  resolved_at: string | null;
  resolved_by: string | null;
  resolution_note: string | null;
  created_at: string;
  updated_at: string;
};

type Task = {
  id: string;
  user_id: string;
  mode: "image" | "video" | "audio";
  provider: string;
  prompt: string;
  status: "queued" | "running" | "completed" | "failed";
  estimated_credits: number;
  transport: "real" | "mock";
  provider_request_id: string | null;
  failure_code: string | null;
  failure_reason: string | null;
  created_at: string;
  updated_at: string | null;
};

type OpsFinding = {
  kind: "failed_without_refund" | "orphan_without_tracking" | "task_timeout" | "completed_without_output";
  severity: "critical" | "warning";
  label: string;
  count: number;
  description: string;
  taskIds: string[];
};

type SystemHealth = {
  ok: boolean;
  critical: number;
  warnings: number;
  checks: Array<{
    key: string;
    label: string;
    status: "ok" | "warning" | "critical";
    detail: string;
  }>;
};

type FunnelStep = {
  event: string;
  label: string;
  count: number;
  uniqueSessions: number;
  uniqueUsers: number;
  conversionFromPrevious: number | null;
};

type CountrySummaryRow = {
  countryCode: string;
  countryName: string;
  users: number;
  events: number;
};

type AnalyticsEvent = {
  event_name: string;
  user_id: string | null;
  anonymous_id: string | null;
  session_id: string | null;
  properties: Record<string, unknown> | null;
  created_at: string;
};

type OpsPayload = {
  adminEmail?: string;
  summary?: Record<string, number | null>;
  analytics?: {
    summary: {
      totalEvents: number;
      todayEvents: number;
      uniqueSessions: number;
      uniqueUsers: number;
      byEvent: Record<string, number>;
      byModel: Record<string, number>;
      byMode: Record<string, number>;
      byCountry: Record<string, number>;
    };
    funnel: FunnelStep[];
    countries: CountrySummaryRow[];
    recentEvents: AnalyticsEvent[];
    storageWarning: string | null;
  };
  health?: SystemHealth;
  findings?: OpsFinding[];
  users?: AdminUser[];
  accounts?: Account[];
  ledger?: Ledger[];
  purchases?: Purchase[];
  paymentIncidents?: PaymentIncident[];
  tasks?: Task[];
  failedTasks?: Task[];
  error?: string;
  runtimeConfig?: {
    paymentProvider: "stripe" | "paypal" | "kyrenpay" | "dodo";
    paypalCreditCheckoutConfigured: boolean;
    dodoCreditCheckoutConfigured: boolean;
    dodoEnvironment: "test_mode" | "live_mode" | null;
    stripeConfigured: boolean;
    paypalConfigured: boolean;
    paypalPlansConfigured: number;
    paypalPlansTotal: number;
    paypalUpgradeCompatible: boolean;
    paypalProductCount: number;
    paypalPlanChecks: Array<{ key: string; env: string; valid: boolean; productId: string | null; error: string | null }>;
  };
};

const USERS_PER_PAGE = 10;

const adminSubPages = [
  { href: "/admin", label: "Overview", active: true },
  { href: "/admin/tasks", label: "Tasks", active: false },
  { href: "/admin/growth", label: "Growth", active: false },
  { href: "/admin/gallery", label: "Gallery", active: false },
  { href: "/admin/referrals", label: "Referrals", active: false }
] as const;

const adminSections = [
  ["overview", "Overview"],
  ["user-detail", "User detail"],
  ["analytics", "Analytics"],
  ["health", "Health"],
  ["generation-safety", "Safety"],
  ["users", "Users"],
  ["countries", "Countries"],
  ["credit-ledger", "Ledger"],
  ["purchases", "Purchases"],
  ["payment-incidents", "Incidents"],
  ["tasks", "Tasks"],
  ["failed-tasks", "Failed"],
  ["events", "Events"]
] as const;

function formatDate(value: string | null | undefined) {
  if (!value) return "—";
  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(value));
}

function formatUsd(cents: number, currency = "usd") {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency.toUpperCase()
  }).format(cents / 100);
}

function statusClass(status: string) {
  if (status === "completed" || status === "resolved") return "bg-emerald-50 text-emerald-700 ring-emerald-200/80";
  if (status === "failed" || status === "review_required") return "bg-rose-50 text-rose-700 ring-rose-200/80";
  if (status === "running") return "bg-sky-50 text-sky-700 ring-sky-200/80";
  return "bg-amber-50 text-amber-700 ring-amber-200/80";
}

function amountClass(amount: number) {
  return amount >= 0 ? "text-emerald-700" : "text-rose-600";
}

function healthCardClass(status: "ok" | "warning" | "critical") {
  if (status === "critical") return "border-rose-200/90 border-l-rose-500 bg-rose-50/40";
  if (status === "warning") return "border-amber-200/90 border-l-amber-500 bg-amber-50/40";
  return "border-slate-200/90 border-l-emerald-500 bg-white";
}

function healthDotClass(status: "ok" | "warning" | "critical") {
  if (status === "critical") return "bg-rose-500";
  if (status === "warning") return "bg-amber-500";
  return "bg-emerald-500";
}

function countryLabel(user: AdminUser) {
  if (!user.countryCode) return "Unknown";
  return `${user.countryName || user.countryCode} (${user.countryCode})`;
}

function shortId(value: string | null | undefined) {
  if (!value) return "—";
  if (value.length <= 20) return value;
  return `${value.slice(0, 8)}…${value.slice(-6)}`;
}

function csvCell(value: string | number | boolean | null | undefined) {
  const text = value === null || value === undefined ? "" : String(value);
  return `"${text.replace(/"/g, '""')}"`;
}

function downloadUsersCsv(users: AdminUser[]) {
  const headers = [
    "email",
    "user_id",
    "registered_at",
    "last_sign_in_at",
    "country_code",
    "country_name",
    "balance",
    "free_granted",
    "has_spent_credits",
    "credits_spent",
    "credits_refunded",
    "credits_purchased",
    "completed_purchases",
    "purchase_revenue_cents",
    "generation_tasks",
    "completed_tasks",
    "failed_tasks",
    "running_tasks",
    "last_task_at"
  ];
  const rows = users.map((user) => [
    user.email,
    user.id,
    user.createdAt,
    user.lastSignInAt,
    user.countryCode,
    user.countryName,
    user.balance,
    user.freeGranted,
    user.hasSpentCredits,
    user.creditsSpent,
    user.creditsRefunded,
    user.creditsPurchased,
    user.completedPurchases,
    user.purchaseRevenueCents,
    user.generationTasks,
    user.completedTasks,
    user.failedTasks,
    user.runningTasks,
    user.lastTaskAt
  ]);
  const csv = [headers, ...rows].map((row) => row.map(csvCell).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `dreamface-users-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

function countValues(values: string[]) {
  const counts = new Map<string, number>();
  for (const value of values) {
    counts.set(value || "unknown", (counts.get(value || "unknown") || 0) + 1);
  }
  return Object.fromEntries([...counts.entries()].sort((a, b) => b[1] - a[1]));
}

export default function AdminHomePage() {
  const router = useRouter();
  const supabase = useMemo(() => createBrowserSupabaseClient(), []);
  const [token, setToken] = useState<string | null>(null);
  const [payload, setPayload] = useState<OpsPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [filterUserId, setFilterUserId] = useState("");
  const [adjustUserId, setAdjustUserId] = useState("");
  const [adjustAmount, setAdjustAmount] = useState("");
  const [adjustNote, setAdjustNote] = useState("");
  const [saving, setSaving] = useState(false);
  const [repairing, setRepairing] = useState(false);

  const [reconcilingPayPal, setReconcilingPayPal] = useState(false);
  const [resolvingIncidentId, setResolvingIncidentId] = useState<number | string | null>(null);
  const [userPage, setUserPage] = useState(1);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      const accessToken = data.session?.access_token || null;
      if (!accessToken) {
        router.replace("/auth?next=/admin");
        return;
      }
      setToken(accessToken);
    });
  }, [router, supabase]);

  async function loadOps(accessToken = token, userId = filterUserId) {
    if (!accessToken) return;
    setLoading(true);
    setMessage("");
    const params = new URLSearchParams();
    if (userId.trim()) params.set("userId", userId.trim());

    try {
      const response = await fetch(`/api/admin/ops?${params.toString()}`, {
        headers: { Authorization: `Bearer ${accessToken}` }
      });
      const nextPayload = (await response.json()) as OpsPayload;
      if (!response.ok) throw new Error(nextPayload.error || "Admin data could not be loaded.");
      setPayload(nextPayload);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Admin data could not be loaded.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (token) loadOps(token);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  async function submitAdjustment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!token || saving) return;
    setSaving(true);
    setMessage("");

    try {
      const response = await fetch("/api/admin/ops", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          action: "credit_adjustment",
          userId: adjustUserId,
          amount: Number(adjustAmount),
          note: adjustNote
        })
      });
      const result = (await response.json()) as { error?: string; balance?: number };
      if (!response.ok) throw new Error(result.error || "Credit adjustment failed.");
      setMessage(`Adjustment saved. New balance: ${result.balance ?? "unknown"}.`);
      setAdjustAmount("");
      setAdjustNote("");
      await loadOps(token, filterUserId);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Credit adjustment failed.");
    } finally {
      setSaving(false);
    }
  }

  async function repairGenerationSafety() {
    if (!token || repairing) return;
    setRepairing(true);
    setMessage("");

    try {
      const response = await fetch("/api/admin/ops", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          action: "repair_generation_safety",
          userId: filterUserId.trim() || undefined
        })
      });
      const result = (await response.json()) as {
        error?: string;
        repair?: { totalRepaired: number; failedRefunded: number; orphanRefunded: number; timedOutRefunded: number };
      };
      if (!response.ok) throw new Error(result.error || "Generation safety repair failed.");
      setMessage(
        `Repair complete. ${result.repair?.totalRepaired ?? 0} tasks repaired: ${
          result.repair?.failedRefunded ?? 0
        } failed refunds, ${result.repair?.orphanRefunded ?? 0} orphan tasks, ${
          result.repair?.timedOutRefunded ?? 0
        } timed-out tasks.`
      );
      await loadOps(token, filterUserId);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Generation safety repair failed.");
    } finally {
      setRepairing(false);
    }
  }

  async function reconcilePayPal() {
    if (!token || reconcilingPayPal) return;
    setReconcilingPayPal(true);
    setMessage("");
    try {
      const response = await fetch("/api/admin/ops", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ action: "reconcile_paypal" })
      });
      const result = (await response.json()) as { error?: string; reconciliation?: { purchasesCompleted: number; errors: unknown[] } };
      if (!response.ok) throw new Error(result.error || "PayPal reconciliation failed.");
      setMessage(`PayPal reconciliation complete: ${result.reconciliation?.purchasesCompleted ?? 0} purchases completed, ${result.reconciliation?.errors.length ?? 0} errors.`);
      await loadOps(token, filterUserId);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "PayPal reconciliation failed.");
    } finally {
      setReconcilingPayPal(false);
    }
  }

  async function resolvePaymentIncident(incidentId: number | string) {
    if (!token || resolvingIncidentId) return;
    const note = window.prompt("Describe what was reviewed and any credit adjustment applied:")?.trim();
    if (!note) return;
    setResolvingIncidentId(incidentId);
    setMessage("");
    try {
      const response = await fetch("/api/admin/ops", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ action: "resolve_payment_incident", incidentId, note })
      });
      const result = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(result.error || "Payment incident could not be resolved.");
      setMessage("Payment incident marked resolved.");
      await loadOps(token, filterUserId);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Payment incident could not be resolved.");
    } finally {
      setResolvingIncidentId(null);
    }
  }

  const summary = payload?.summary || {};
  const users = useMemo(() => [...(payload?.users || [])].sort((a, b) =>
    (b.createdAt ? new Date(b.createdAt).getTime() : 0) - (a.createdAt ? new Date(a.createdAt).getTime() : 0)
  ), [payload?.users]);
  const ledger = payload?.ledger || [];
  const purchases = useMemo(() => [...(payload?.purchases || [])].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()), [payload?.purchases]);
  const paymentIncidents = payload?.paymentIncidents || [];
  const tasks = payload?.tasks || [];
  const failedTasks = payload?.failedTasks || [];
  const findings = payload?.findings || [];
  const health = payload?.health;
  const analytics = payload?.analytics;
  const funnel = analytics?.funnel || [];
  const countries = analytics?.countries || [];
  const analyticsSummary = analytics?.summary;
  const criticalFindingCount = findings.filter((finding) => finding.severity === "critical").reduce((sum, finding) => sum + finding.count, 0);
  const openIncidentCount = paymentIncidents.filter((item) => item.status === "review_required").length;
  const failedTaskTotal = summary.failedTasks ?? failedTasks.length;
  const runningTaskTotal = summary.runningTasks ?? 0;
  const selectedUser = filterUserId.trim() ? users[0] || null : null;
  const selectedCompletedPurchases = purchases.filter((purchase) => purchase.status === "completed");
  const userPageCount = Math.max(1, Math.ceil(users.length / USERS_PER_PAGE));
  const visibleUsers = users.slice((userPage - 1) * USERS_PER_PAGE, userPage * USERS_PER_PAGE);

  useEffect(() => {
    setUserPage(1);
  }, [filterUserId, users.length]);

  const selectedUserStats = useMemo(() => {
    const completed = tasks.filter((task) => task.status === "completed").length;
    const failed = tasks.filter((task) => task.status === "failed").length;
    const running = tasks.filter((task) => task.status === "queued" || task.status === "running").length;
    const creditsSpent = Math.abs(ledger.filter((entry) => entry.amount < 0).reduce((sum, entry) => sum + entry.amount, 0));
    const creditsRefunded = ledger.filter((entry) => entry.reason === "generation_refund").reduce((sum, entry) => sum + entry.amount, 0);
    const creditsPurchased = selectedCompletedPurchases.reduce((sum, purchase) => sum + purchase.credits, 0);
    const revenueCents = selectedCompletedPurchases.reduce((sum, purchase) => sum + purchase.amount_cents, 0);

    return {
      completed,
      failed,
      running,
      creditsSpent,
      creditsRefunded,
      creditsPurchased,
      revenueCents,
      byMode: countValues(tasks.map((task) => task.mode)),
      byProvider: countValues(tasks.map((task) => task.provider)),
      byStatus: countValues(tasks.map((task) => task.status))
    };
  }, [ledger, selectedCompletedPurchases, tasks]);

  const sectionAlertCount = (id: string) => {
    if (id === "generation-safety") return criticalFindingCount;
    if (id === "payment-incidents") return openIncidentCount;
    if (id === "failed-tasks") return failedTasks.length;
    return 0;
  };

  return (
    <main className="min-h-screen overflow-x-clip bg-[#f3f4f6] text-slate-900">
      {/* Professional Admin Console Top Bar */}
      <header className="border-b border-slate-200/90 bg-white">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-3 px-3 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <Link
                href="/studio"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-xs font-bold text-white transition hover:bg-slate-800"
                title="Back to Studio"
              >
                DF
              </Link>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="truncate text-sm font-semibold tracking-tight text-slate-900">DreamFace Admin</span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ring-1 ${
                      health
                        ? health.ok
                          ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
                          : "bg-rose-50 text-rose-700 ring-rose-200"
                        : "bg-slate-100 text-slate-600 ring-slate-200"
                    }`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${health ? (health.ok ? "bg-emerald-500" : "bg-rose-500") : "bg-slate-400"}`} />
                    {health ? (health.ok ? "Healthy" : `${health.critical} Alert`) : "Syncing"}
                  </span>
                </div>
                {payload?.adminEmail ? (
                  <p className="truncate text-[11px] text-slate-500">{payload.adminEmail}</p>
                ) : null}
              </div>
            </div>
            <Link
              href="/studio"
              className="inline-flex shrink-0 items-center rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100 lg:hidden"
            >
              Studio ↗
            </Link>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {adminSubPages.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex shrink-0 items-center rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  item.active
                    ? "bg-slate-900 text-white shadow-xs"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <span className="mx-1 hidden h-4 w-px bg-slate-200 lg:inline-block" aria-hidden="true" />
            <Link
              href="/studio"
              className="hidden shrink-0 items-center rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50 lg:inline-flex"
            >
              Studio ↗
            </Link>
          </div>
        </div>
      </header>

      {/* Sticky Section Jump Bar */}
      <nav
        aria-label="Admin sections"
        className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md"
      >
        <div className="mx-auto flex w-full max-w-[1440px] items-center gap-1.5 overflow-x-auto px-3 py-2 sm:px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {adminSections
            .filter(([id]) => id !== "user-detail" || Boolean(filterUserId.trim()))
            .map(([id, label]) => {
              const alert = sectionAlertCount(id);
              return (
                <a
                  key={id}
                  href={`#${id}`}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-slate-200/80 bg-slate-50/80 px-2.5 py-1 text-xs font-medium text-slate-600 transition hover:border-slate-300 hover:bg-white hover:text-slate-900"
                >
                  <span>{label}</span>
                  {alert > 0 ? (
                    <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold tabular-nums text-white">
                      {alert}
                    </span>
                  ) : null}
                </a>
              );
            })}
        </div>
      </nav>

      <div className="mx-auto w-full max-w-[1440px] px-3 py-4 sm:px-6 sm:py-6">
        {/* Overview & Operations Command Center */}
        <section id="overview" className="scroll-mt-14 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">Operations Console</p>
              <h1 className="mt-0.5 text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
                Platform Overview
              </h1>
              <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm">
                Users, revenue, credit ledger, generation tasks, failure recovery, and payment operations.
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <AppButton
                onClick={() => loadOps()}
                disabled={loading}
                className="w-full sm:w-auto"
              >
                {loading ? "Refreshing..." : "Refresh"}
              </AppButton>
            </div>
          </div>

          {/* Primary KPI Row (4 core metrics) */}
          <div className="mt-5 grid grid-cols-2 gap-2.5 lg:grid-cols-4 lg:gap-3">
            <div className="rounded-xl border border-slate-200/90 bg-slate-50/60 p-3.5 sm:p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-500">Total users</p>
              <p className="mt-1.5 text-xl font-semibold tracking-tight tabular-nums text-slate-900 sm:text-2xl">
                {summary.authUsers?.toLocaleString("en-US") ?? "—"}
              </p>
            </div>
            <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/40 p-3.5 sm:p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-emerald-700/80">Revenue</p>
              <p className="mt-1.5 text-xl font-semibold tracking-tight tabular-nums text-emerald-800 sm:text-2xl">
                {formatUsd(summary.completedPurchaseRevenueCents ?? 0)}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200/90 bg-slate-50/60 p-3.5 sm:p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-500">Outstanding credits</p>
              <p className="mt-1.5 text-xl font-semibold tracking-tight tabular-nums text-slate-900 sm:text-2xl">
                {(summary.totalOutstandingCredits ?? 0).toLocaleString("en-US")}
              </p>
            </div>
            <div className={`rounded-xl border p-3.5 sm:p-4 ${failedTaskTotal > 0 ? "border-rose-200/90 bg-rose-50/50" : "border-slate-200/90 bg-slate-50/60"}`}>
              <p className={`text-[11px] font-semibold uppercase tracking-[0.08em] ${failedTaskTotal > 0 ? "text-rose-700/80" : "text-slate-500"}`}>
                Failed tasks
              </p>
              <p className={`mt-1.5 text-xl font-semibold tracking-tight tabular-nums sm:text-2xl ${failedTaskTotal > 0 ? "text-rose-700" : "text-slate-900"}`}>
                {failedTaskTotal.toLocaleString("en-US")}
              </p>
            </div>
          </div>

          {/* Secondary Operational Metrics Strip (5 balanced cells) */}
          <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
            {[
              { label: "Critical findings", value: criticalFindingCount.toLocaleString("en-US"), tone: criticalFindingCount > 0 ? "text-rose-700" : "text-slate-900" },
              { label: "Running tasks", value: runningTaskTotal.toLocaleString("en-US"), tone: runningTaskTotal > 0 ? "text-sky-700" : "text-slate-900" },
              { label: "Credits purchased", value: (summary.creditsPurchased ?? 0).toLocaleString("en-US"), tone: "text-slate-900" },
              { label: "Credits spent", value: (summary.creditsSpent ?? 0).toLocaleString("en-US"), tone: "text-slate-900" },
              { label: "Credits refunded", value: (summary.creditsRefunded ?? 0).toLocaleString("en-US"), tone: "text-slate-900" }
            ].map((item, idx) => (
              <div
                key={item.label}
                className={`flex flex-col justify-between rounded-xl border border-slate-200/80 bg-white px-3 py-2.5 ${idx === 4 ? "col-span-2 sm:col-span-1" : ""}`}
              >
                <p className="text-[10.5px] font-medium uppercase tracking-[0.06em] text-slate-400">{item.label}</p>
                <p className={`mt-1 text-base font-semibold tabular-nums ${item.tone}`}>{item.value}</p>
              </div>
            ))}
          </div>

          {/* Operations Action Bar */}
          <div className="mt-4 grid gap-3 lg:grid-cols-[0.9fr_1.3fr]">
            <div className="rounded-xl border border-slate-200/90 bg-slate-50/70 p-3.5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-slate-800">Filter by user</p>
                {filterUserId.trim() ? (
                  <button
                    type="button"
                    onClick={() => {
                      setFilterUserId("");
                      setAdjustUserId("");
                      if (token) loadOps(token, "");
                    }}
                    className="text-[11px] font-semibold text-slate-500 underline-offset-2 hover:text-slate-900 hover:underline"
                  >
                    Reset
                  </button>
                ) : null}
              </div>
              <div className="mt-2.5 flex gap-2">
                <input
                  value={filterUserId}
                  onChange={(event) => setFilterUserId(event.target.value)}
                  placeholder="User UUID"
                  className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-xs text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-900/5"
                />
                <AppButton variant="secondary" onClick={() => loadOps()} disabled={loading} className="shrink-0">
                  Apply
                </AppButton>
              </div>
            </div>

            <form onSubmit={submitAdjustment} className="rounded-xl border border-slate-200/90 bg-slate-50/70 p-3.5">
              <p className="text-xs font-semibold text-slate-800">Manual credits adjustment</p>
              <div className="mt-2.5 grid gap-2 sm:grid-cols-[1.35fr_0.65fr_1fr_auto]">
                <input
                  value={adjustUserId}
                  onChange={(event) => setAdjustUserId(event.target.value)}
                  placeholder="User UUID"
                  className="min-w-0 rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-xs text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-900/5"
                />
                <input
                  value={adjustAmount}
                  onChange={(event) => setAdjustAmount(event.target.value)}
                  placeholder="+100 / -50"
                  className="min-w-0 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs tabular-nums text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-900/5"
                />
                <input
                  value={adjustNote}
                  onChange={(event) => setAdjustNote(event.target.value)}
                  placeholder="Reason note"
                  className="min-w-0 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-900/5"
                />
                <AppButton disabled={saving} className="w-full sm:w-auto">
                  {saving ? "Saving..." : "Save"}
                </AppButton>
              </div>
            </form>
          </div>

          {/* Payment Gateways Compact Status Bar */}
          <div className="mt-3 rounded-xl border border-slate-200/90 bg-slate-50/70 p-3.5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-xs font-semibold text-slate-800">Credit pack payments</p>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-semibold ${
                      payload?.runtimeConfig?.paypalCreditCheckoutConfigured
                        ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                        : "bg-amber-50 text-amber-700 ring-1 ring-amber-200"
                    }`}
                  >
                    {payload?.runtimeConfig?.paypalCreditCheckoutConfigured ? "Ready" : "Not configured"}
                  </span>
                  <span className="rounded-full bg-white px-2 py-0.5 text-[10.5px] font-medium text-slate-600 ring-1 ring-slate-200">
                    Dodo: {payload?.runtimeConfig?.dodoCreditCheckoutConfigured ? payload.runtimeConfig.dodoEnvironment : "off"}
                  </span>
                  <span className="rounded-full bg-white px-2 py-0.5 text-[10.5px] font-medium text-slate-600 ring-1 ring-slate-200">
                    PayPal: {payload?.runtimeConfig?.paypalConfigured ? "ready" : "off"}
                  </span>
                </div>
                <p className="mt-1.5 text-[11.5px] leading-5 text-slate-500">
                  One-time credit packs use hosted checkout and verified payment confirmation. Stripe legacy compatibility:{" "}
                  {payload?.runtimeConfig?.stripeConfigured ? "ready" : "off"}.
                </p>
              </div>
              <button
                type="button"
                disabled={reconcilingPayPal || !payload?.runtimeConfig?.paypalConfigured}
                onClick={reconcilePayPal}
                className="inline-flex min-h-9 w-full shrink-0 items-center justify-center rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
              >
                {reconcilingPayPal ? "Reconciling..." : "Reconcile PayPal"}
              </button>
            </div>
          </div>

          {message ? (
            <div role="status" className="mt-3 rounded-xl border border-slate-200 bg-slate-900 px-3.5 py-2.5 text-xs font-medium text-white">
              {message}
            </div>
          ) : null}
        </section>

        {/* Selected User Drilldown */}
        {filterUserId.trim() ? (
          <section id="user-detail" className="mt-4 scroll-mt-14 rounded-2xl border border-sky-200/90 bg-white p-4 shadow-xs sm:p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-sky-600">User detail</p>
                <h2 className="mt-0.5 truncate text-lg font-semibold tracking-tight text-slate-900 sm:text-xl">
                  {selectedUser?.email || "Selected user"}
                </h2>
                <p className="mt-1 break-all font-mono text-[11px] text-slate-500">{filterUserId.trim()}</p>
                {selectedUser ? (
                  <div className="mt-2.5 flex flex-wrap gap-1.5 text-[11px] text-slate-600">
                    <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1">Country: {countryLabel(selectedUser)}</span>
                    <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1">Created: {formatDate(selectedUser.createdAt)}</span>
                    <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1">Last sign-in: {formatDate(selectedUser.lastSignInAt)}</span>
                    <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-semibold text-emerald-700">
                      Balance: {selectedUser.balance.toLocaleString()} credits
                    </span>
                  </div>
                ) : (
                  <p className="mt-2 text-xs text-slate-500">{loading ? "Loading selected user..." : "No auth user was found for this id."}</p>
                )}
              </div>
              <AppButton
                variant="secondary"
                onClick={() => {
                  setFilterUserId("");
                  setAdjustUserId("");
                  if (token) loadOps(token, "");
                }}
                disabled={loading}
                className="w-full shrink-0 sm:w-auto"
              >
                Clear user
              </AppButton>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {[
                ["Creations", tasks.length.toLocaleString()],
                ["Completed", selectedUserStats.completed.toLocaleString()],
                ["Running", selectedUserStats.running.toLocaleString()],
                ["Failed", selectedUserStats.failed.toLocaleString()],
                ["Credits spent", selectedUserStats.creditsSpent.toLocaleString()],
                ["Credits refunded", selectedUserStats.creditsRefunded.toLocaleString()],
                ["Credits purchased", selectedUserStats.creditsPurchased.toLocaleString()],
                ["Revenue", formatUsd(selectedUserStats.revenueCents, selectedCompletedPurchases[0]?.currency || "usd")]
              ].map(([label, value]) => (
                <div key={label} className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3">
                  <p className="text-[10.5px] font-medium uppercase tracking-[0.06em] text-slate-500">{label}</p>
                  <p className="mt-1 text-lg font-semibold tabular-nums text-slate-900">{value}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 grid gap-3 lg:grid-cols-3">
              <AnalyticsBreakdown title="Creation type" values={selectedUserStats.byMode} />
              <AnalyticsBreakdown title="Model usage" values={selectedUserStats.byProvider} />
              <AnalyticsBreakdown title="Task status" values={selectedUserStats.byStatus} />
            </div>

            <div className="mt-4 rounded-xl border border-slate-200/80 bg-slate-50/50 p-3.5">
              <div className="mb-2.5 flex items-center justify-between gap-3">
                <p className="text-xs font-semibold text-slate-800">Recent creations</p>
                <span className="text-[11px] tabular-nums text-slate-500">Latest {Math.min(tasks.length, 8)} of {tasks.length}</span>
              </div>
              <TaskList tasks={tasks.slice(0, 8)} loading={loading} />
            </div>
          </section>
        ) : null}

        {/* Analytics & Conversion Funnel */}
        <section id="analytics" className="mt-4 scroll-mt-14 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs sm:p-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">Conversion funnel · 7d</p>
              <h2 className="mt-0.5 text-lg font-semibold tracking-tight text-slate-900">GTM + GA4 event mirror</h2>
              <p className="mt-1 max-w-2xl text-xs leading-5 text-slate-500">
                Events mirrored from dataLayer for operational reporting across sessions, models, and countries.
              </p>
              {analytics?.storageWarning ? (
                <p className="mt-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800">
                  Analytics storage warning: {analytics.storageWarning}
                </p>
              ) : null}
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {[
                ["Events", analyticsSummary?.totalEvents ?? 0],
                ["Today", analyticsSummary?.todayEvents ?? 0],
                ["Sessions", analyticsSummary?.uniqueSessions ?? 0],
                ["Users", analyticsSummary?.uniqueUsers ?? 0]
              ].map(([label, value]) => (
                <div key={label} className="rounded-xl border border-slate-200/80 bg-slate-50/70 px-3 py-2">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-slate-400">{label}</p>
                  <p className="mt-0.5 text-base font-semibold tabular-nums text-slate-900">{Number(value).toLocaleString()}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {funnel.map((step, index) => {
              const barPct = step.conversionFromPrevious === null ? 100 : Math.max(4, Math.min(100, step.conversionFromPrevious));
              return (
                <div key={step.event} className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-xs font-semibold text-slate-800">{step.label}</p>
                    <span className="shrink-0 rounded-md bg-white px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-500 ring-1 ring-slate-200">
                      0{index + 1}
                    </span>
                  </div>
                  <p className="mt-2 text-2xl font-semibold tabular-nums text-slate-900">{step.count.toLocaleString()}</p>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80">
                    <div className="h-full rounded-full bg-slate-900 transition-all" style={{ width: `${barPct}%` }} />
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-2 text-[11px] text-slate-500">
                    <span>{step.uniqueSessions} sess / {step.uniqueUsers} usr</span>
                    <span className="font-semibold tabular-nums text-slate-700">
                      {step.conversionFromPrevious === null ? "Base" : `${step.conversionFromPrevious}%`}
                    </span>
                  </div>
                </div>
              );
            })}
            {!funnel.length ? <Empty loading={loading} /> : null}
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <AnalyticsBreakdown title="Top events" values={analyticsSummary?.byEvent || {}} />
            <AnalyticsBreakdown title="Model interest" values={analyticsSummary?.byModel || {}} />
            <AnalyticsBreakdown title="Mode interest" values={analyticsSummary?.byMode || {}} />
            <AnalyticsBreakdown title="Country events" values={analyticsSummary?.byCountry || {}} />
          </div>
        </section>

        {/* Health & Generation Safety Side-by-Side on XL */}
        <div className="mt-4 grid gap-4 xl:grid-cols-2">
          <section id="health" className="scroll-mt-14 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs sm:p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">Production health</p>
                <h2 className="mt-0.5 text-lg font-semibold tracking-tight text-slate-900">System readiness</h2>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${
                    health?.ok
                      ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
                      : "bg-rose-50 text-rose-700 ring-rose-200"
                  }`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${health?.ok ? "bg-emerald-500" : "bg-rose-500"}`} />
                  {health ? (health.ok ? "All Healthy" : `${health.critical} critical · ${health.warnings} warn`) : "Loading"}
                </span>
                <a
                  href="/api/health/network"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  Probe ↗
                </a>
                <button
                  type="button"
                  onClick={() => loadOps()}
                  disabled={loading}
                  className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 disabled:opacity-50"
                >
                  Refresh health
                </button>
              </div>
            </div>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {(health?.checks || []).map((check) => (
                <div key={check.key} className={`rounded-xl border border-l-[3px] p-3 ${healthCardClass(check.status)}`}>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2">
                      <span className={`h-2 w-2 shrink-0 rounded-full ${healthDotClass(check.status)}`} />
                      <p className="truncate text-xs font-semibold text-slate-900">{check.label}</p>
                    </div>
                    <span className="shrink-0 rounded bg-white/90 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-slate-600 ring-1 ring-slate-200/80">
                      {check.status}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[11.5px] leading-5 text-slate-600">{check.detail}</p>
                </div>
              ))}
              {!health?.checks?.length ? <Empty loading={loading} /> : null}
            </div>
          </section>

          <section id="generation-safety" className="scroll-mt-14 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs sm:p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">Generation safety</p>
                <h2 className="mt-0.5 text-lg font-semibold tracking-tight text-slate-900">Recovery findings</h2>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Idempotent refund & timeout recovery for failed or orphaned tasks.
                </p>
              </div>
              <AppButton onClick={repairGenerationSafety} disabled={repairing || loading} className="w-full shrink-0 sm:w-auto">
                {repairing ? "Repairing..." : filterUserId.trim() ? "Repair filtered user" : "Repair safety"}
              </AppButton>
            </div>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {findings.map((finding) => (
                <div
                  key={finding.kind}
                  className={`rounded-xl border border-l-[3px] p-3 ${
                    finding.severity === "critical"
                      ? "border-rose-200/90 border-l-rose-500 bg-rose-50/40"
                      : "border-amber-200/90 border-l-amber-500 bg-amber-50/40"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs font-semibold text-slate-900">{finding.label}</p>
                    <span className="shrink-0 rounded-full bg-white px-2 py-0.5 text-xs font-bold tabular-nums text-slate-900 ring-1 ring-slate-200">
                      {finding.count}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[11.5px] leading-5 text-slate-600">{finding.description}</p>
                  {finding.taskIds.length ? (
                    <p className="mt-1.5 truncate font-mono text-[10.5px] text-slate-500">{finding.taskIds.slice(0, 3).join(", ")}</p>
                  ) : null}
                </div>
              ))}
              {!findings.length ? <Empty loading={loading} /> : null}
            </div>
          </section>
        </div>

        {/* Operational Record Panels */}
        <section className="mt-4 grid min-w-0 grid-cols-1 gap-4 xl:grid-cols-2">
          <Panel id="users" title="Users" count={users.length} className="xl:col-span-2">
            {(limit) => (
              <>
                <div className="mb-3 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs leading-5 text-slate-500">
                    {!filterUserId.trim() && summary.authUsers != null && summary.authUsers > users.length
                      ? `Showing the latest ${users.length.toLocaleString("en-US")} of ${summary.authUsers.toLocaleString("en-US")} registered users.`
                      : "Latest registrations first."}{" "}
                    Expand to browse {USERS_PER_PAGE} users per page.
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {limit >= USERS_PER_PAGE ? (
                      <span className="mr-1 text-xs font-semibold tabular-nums text-slate-500">
                        Page {userPage} / {userPageCount}
                      </span>
                    ) : null}
                    <AppButton variant="secondary" onClick={() => downloadUsersCsv(users)} disabled={!users.length}>
                      Export CSV
                    </AppButton>
                    <AppButton
                      variant="secondary"
                      onClick={() => setUserPage((page) => Math.max(1, page - 1))}
                      disabled={limit < USERS_PER_PAGE || userPage <= 1}
                    >
                      Previous
                    </AppButton>
                    <AppButton
                      variant="secondary"
                      onClick={() => setUserPage((page) => Math.min(userPageCount, page + 1))}
                      disabled={limit < USERS_PER_PAGE || userPage >= userPageCount}
                    >
                      Next
                    </AppButton>
                  </div>
                </div>

                {users.length ? (
                  <div className="min-w-0 overflow-x-auto rounded-xl border border-slate-200/90">
                    <div className="md:min-w-[1060px]">
                      <div className="hidden grid-cols-[1.5fr_0.8fr_0.95fr_0.65fr_0.8fr_0.85fr_0.75fr] gap-3 border-b border-slate-200/90 bg-slate-50 px-3.5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-500 md:grid">
                        <span>User</span>
                        <span>Country</span>
                        <span>Dates</span>
                        <span>Balance</span>
                        <span>Credits</span>
                        <span>Tasks</span>
                        <span>Paid</span>
                      </div>
                      <div className="divide-y divide-slate-200/80">
                        {(limit < USERS_PER_PAGE ? users.slice(0, limit) : visibleUsers).map((user) => {
                          const isSelected = filterUserId.trim() === user.id;
                          return (
                            <button
                              key={user.id}
                              type="button"
                              onClick={() => {
                                setFilterUserId(user.id);
                                setAdjustUserId(user.id);
                                if (token) loadOps(token, user.id);
                              }}
                              className={`block w-full min-w-0 px-3.5 py-3.5 text-left text-xs transition hover:bg-slate-50/90 md:grid md:grid-cols-[1.5fr_0.8fr_0.95fr_0.65fr_0.8fr_0.85fr_0.75fr] md:items-center md:gap-3 md:py-3 ${
                                isSelected ? "bg-sky-50/60" : "bg-white"
                              }`}
                            >
                              {/* Mobile-first header + Desktop col 1 */}
                              <span className="flex min-w-0 items-start justify-between gap-2 md:block">
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-sm font-semibold text-slate-900">
                                    {user.email || "No email"}
                                  </span>
                                  <span className="mt-0.5 block break-all font-mono text-[10.5px] text-slate-400">
                                    {user.id}
                                  </span>
                                </span>
                                <span className="inline-flex shrink-0 items-center rounded-full bg-slate-900 px-2.5 py-0.5 text-[11px] font-semibold tabular-nums text-white md:hidden">
                                  {user.balance.toLocaleString()} cr
                                </span>
                              </span>

                              {/* Mobile compact metadata row */}
                              <span className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-500 md:hidden">
                                <span className="font-medium text-slate-700">{countryLabel(user)}</span>
                                <span>Reg {formatDate(user.createdAt)}</span>
                                <span>Login {formatDate(user.lastSignInAt)}</span>
                              </span>

                              {/* Mobile 3-cell structured stats strip */}
                              <span className="mt-2.5 grid grid-cols-3 gap-1.5 rounded-lg bg-slate-50 p-2 md:hidden">
                                <span className="min-w-0">
                                  <span className="block text-[9.5px] font-semibold uppercase tracking-wider text-slate-400">Spent</span>
                                  <span className="block truncate font-semibold tabular-nums text-slate-800">
                                    {user.creditsSpent.toLocaleString()}
                                  </span>
                                  <span className="block text-[10px] text-slate-400">Ref {user.creditsRefunded}</span>
                                </span>
                                <span className="min-w-0 border-l border-slate-200/80 pl-2">
                                  <span className="block text-[9.5px] font-semibold uppercase tracking-wider text-slate-400">Tasks</span>
                                  <span className="block truncate font-semibold tabular-nums text-slate-800">
                                    {user.generationTasks} total
                                  </span>
                                  <span className="block text-[10px] text-slate-400">
                                    {user.completedTasks}✓ / {user.failedTasks}✕
                                  </span>
                                </span>
                                <span className="min-w-0 border-l border-slate-200/80 pl-2">
                                  <span className="block text-[9.5px] font-semibold uppercase tracking-wider text-slate-400">Paid</span>
                                  <span className="block truncate font-semibold tabular-nums text-emerald-700">
                                    {formatUsd(user.purchaseRevenueCents)}
                                  </span>
                                  <span className="block text-[10px] text-slate-400">
                                    {user.creditsPurchased.toLocaleString()} cr
                                  </span>
                                </span>
                              </span>

                              {/* Desktop columns 2..7 */}
                              <span className="hidden min-w-0 md:block">
                                <span className="block truncate font-medium text-slate-700">{countryLabel(user)}</span>
                                <span className="block text-[11px] tabular-nums text-slate-400">{user.countryEventCount || 0} events</span>
                              </span>
                              <span className="hidden text-[11px] text-slate-600 md:block">
                                <span className="block">Reg {formatDate(user.createdAt)}</span>
                                <span className="block text-slate-400">Login {formatDate(user.lastSignInAt)}</span>
                              </span>
                              <span className="hidden font-semibold tabular-nums text-slate-900 md:block">
                                {user.balance.toLocaleString()}
                              </span>
                              <span className="hidden text-[11px] text-slate-600 md:block">
                                <span className="block tabular-nums">Spent {user.creditsSpent.toLocaleString()}</span>
                                <span className="block tabular-nums text-slate-400">
                                  Refund {user.creditsRefunded.toLocaleString()} · {user.hasSpentCredits ? "Active" : "Idle"}
                                </span>
                              </span>
                              <span className="hidden text-[11px] text-slate-600 md:block">
                                <span className="block font-medium tabular-nums">{user.generationTasks.toLocaleString()} total</span>
                                <span className="block tabular-nums text-slate-400">
                                  {user.completedTasks} ok / {user.failedTasks} fail{user.runningTasks ? ` / ${user.runningTasks} run` : ""}
                                </span>
                              </span>
                              <span className="hidden text-[11px] md:block">
                                <span className="block font-semibold tabular-nums text-emerald-700">
                                  {formatUsd(user.purchaseRevenueCents)}
                                </span>
                                <span className="block tabular-nums text-slate-400">
                                  {user.creditsPurchased.toLocaleString()} cr
                                </span>
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                ) : (
                  <Empty loading={loading} />
                )}
              </>
            )}
          </Panel>

          <Panel id="countries" title="User Countries" count={countries.length}>
            <Table
              headers={["Country", "Code", "Users", "Events"]}
              rows={countries.map((country) => [
                country.countryName,
                country.countryCode,
                country.users.toLocaleString(),
                country.events.toLocaleString()
              ])}
              loading={loading}
            />
          </Panel>

          <Panel id="credit-ledger" title="Credit Ledger" count={ledger.length}>
            {(limit) => (
              <div className="divide-y divide-slate-200/80">
                {ledger.slice(0, limit).map((entry) => (
                  <div key={entry.id} className="flex flex-col gap-1.5 py-3">
                    <div className="flex items-center justify-between gap-2">
                      <p className={`text-sm font-semibold tabular-nums ${amountClass(entry.amount)}`}>
                        {entry.amount > 0 ? "+" : ""}{entry.amount} credits
                      </p>
                      <p className="shrink-0 text-[11px] tabular-nums text-slate-400">{formatDate(entry.created_at)}</p>
                    </div>
                    <p className="truncate text-xs font-medium text-slate-700">{entry.reason}</p>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10.5px] text-slate-400">
                      <span className="break-all">usr: {entry.user_id}</span>
                      {entry.reference_id ? <span className="break-all">ref: {shortId(entry.reference_id)}</span> : null}
                    </div>
                  </div>
                ))}
                {!ledger.length ? <Empty loading={loading} /> : null}
              </div>
            )}
          </Panel>

          <Panel id="purchases" title="Purchases" count={purchases.length}>
            {(limit) => (
              <div className="divide-y divide-slate-200/80">
                {purchases.slice(0, limit).map((purchase) => (
                  <div key={purchase.id} className="flex flex-col gap-1.5 py-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2">
                        <span className={`inline-flex shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ${statusClass(purchase.status)}`}>
                          {purchase.status}
                        </span>
                        <span className="truncate text-sm font-semibold text-slate-900">{purchase.pack_id}</span>
                      </div>
                      <span className="shrink-0 text-sm font-semibold tabular-nums text-slate-900">
                        {formatUsd(purchase.amount_cents, purchase.currency)}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                      <span className="tabular-nums">
                        {purchase.credits.toLocaleString()} credits ·{" "}
                        <span className="font-medium capitalize text-slate-800">{purchase.payment_provider}</span>
                      </span>
                      <span className="text-[11px] tabular-nums text-slate-400">{formatDate(purchase.created_at)}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10.5px] text-slate-400">
                      <span className="break-all">{purchase.user_id}</span>
                      <span className="break-all">{purchase.provider_transaction_id || purchase.stripe_checkout_id || "No transaction id"}</span>
                    </div>
                  </div>
                ))}
                {!purchases.length ? <Empty loading={loading} /> : null}
              </div>
            )}
          </Panel>

          <Panel id="payment-incidents" title="Payment Incidents" count={paymentIncidents.length}>
            <div className="divide-y divide-slate-200/80">
              {paymentIncidents.slice(0, 50).map((incident) => (
                <div key={incident.id} className="flex flex-col gap-2 py-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ${statusClass(incident.status)}`}>
                        {incident.status.replaceAll("_", " ")}
                      </span>
                      <span className="text-xs font-semibold text-slate-900">{incident.event_type}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {incident.amount_cents != null ? (
                        <span className="text-xs font-semibold tabular-nums text-slate-900">
                          {formatUsd(incident.amount_cents, incident.currency || "usd")}
                        </span>
                      ) : null}
                      <span className="text-[11px] tabular-nums text-slate-400">{formatDate(incident.created_at)}</span>
                    </div>
                  </div>
                  <p className="text-xs leading-5 text-slate-600">{incident.reason}</p>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="min-w-0 space-y-0.5 font-mono text-[10.5px] text-slate-400">
                      <p className="break-all">User: {incident.user_id || "Not matched"}</p>
                      <p className="break-all">Tx: {incident.provider_transaction_id || "Not matched"}</p>
                      {incident.resolution_note ? <p className="font-sans text-xs font-medium text-emerald-700">Resolution: {incident.resolution_note}</p> : null}
                    </div>
                    {incident.status === "review_required" ? (
                      <button
                        type="button"
                        disabled={resolvingIncidentId != null}
                        onClick={() => resolvePaymentIncident(incident.id)}
                        className="inline-flex min-h-9 shrink-0 items-center rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-900 transition hover:bg-slate-50 disabled:opacity-40"
                      >
                        {resolvingIncidentId === incident.id ? "Saving..." : "Mark resolved"}
                      </button>
                    ) : null}
                  </div>
                </div>
              ))}
              {!paymentIncidents.length ? <Empty loading={loading} /> : null}
            </div>
          </Panel>

          <Panel id="tasks" title="Generation Tasks" count={tasks.length}>
            {(limit) => <TaskList tasks={tasks.slice(0, limit)} loading={loading} />}
          </Panel>

          <Panel id="failed-tasks" title="Failed Tasks" count={failedTasks.length}>
            {(limit) => <TaskList tasks={failedTasks.slice(0, limit)} loading={loading} failures />}
          </Panel>

          <Panel id="events" title="Recent Analytics Events" count={analytics?.recentEvents?.length || 0} className="xl:col-span-2">
            {(limit) => (
              <div className="divide-y divide-slate-200/80">
                {(analytics?.recentEvents || []).slice(0, limit).map((event, index) => (
                  <div key={`${event.event_name}-${event.created_at}-${index}`} className="grid gap-1.5 py-3 md:grid-cols-[0.75fr_0.9fr_1.35fr] md:items-center md:gap-3">
                    <div className="flex items-center justify-between gap-2 md:block">
                      <p className="truncate text-xs font-semibold text-slate-900">{event.event_name}</p>
                      <p className="shrink-0 text-[11px] tabular-nums text-slate-400">{formatDate(event.created_at)}</p>
                    </div>
                    <p className="break-all font-mono text-[10.5px] text-slate-500">
                      {event.user_id || event.anonymous_id || "Anonymous"}
                    </p>
                    <p className="line-clamp-2 rounded-lg bg-slate-50 px-2.5 py-1.5 font-mono text-[10.5px] leading-4 text-slate-600">
                      {event.properties ? JSON.stringify(event.properties) : "{}"}
                    </p>
                  </div>
                ))}
                {!analytics?.recentEvents?.length ? <Empty loading={loading} /> : null}
              </div>
            )}
          </Panel>
        </section>
      </div>
    </main>
  );
}

function AnalyticsBreakdown({ title, values }: { title: string; values: Record<string, number> }) {
  const entries = Object.entries(values).slice(0, 8);
  const max = entries.reduce((best, [, value]) => Math.max(best, value), 0) || 1;
  return (
    <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-3.5">
      <p className="text-xs font-semibold text-slate-800">{title}</p>
      <div className="mt-2.5 space-y-2">
        {entries.length ? (
          entries.map(([label, value]) => (
            <div key={label} className="space-y-1">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="truncate text-slate-600">{label}</span>
                <span className="shrink-0 font-semibold tabular-nums text-slate-900">{value.toLocaleString()}</span>
              </div>
              <div className="h-1 w-full overflow-hidden rounded-full bg-slate-200/70">
                <div
                  className="h-full rounded-full bg-slate-800/75"
                  style={{ width: `${Math.max(4, Math.round((value / max) * 100))}%` }}
                />
              </div>
            </div>
          ))
        ) : (
          <p className="text-xs text-slate-400">No events yet.</p>
        )}
      </div>
    </div>
  );
}

function Panel({
  id,
  title,
  count,
  className = "",
  children
}: {
  id?: string;
  title: string;
  count: number;
  className?: string;
  children: ReactNode | ((limit: number) => ReactNode);
}) {
  const [expanded, setExpanded] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);
  const collapsible = typeof children === "function";
  const canExpand = collapsible && count > 3;
  const limit = expanded ? USERS_PER_PAGE : 3;
  function collapse() {
    // Keep this panel in view when collapsing from the bottom of a long list.
    headerRef.current?.scrollIntoView({ block: "nearest", behavior: "instant" });
    setExpanded(false);
  }
  return (
    <article
      id={id}
      className={`min-w-0 scroll-mt-14 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs sm:p-5 ${className}`}
    >
      <div ref={headerRef} className="mb-3.5 flex items-center justify-between gap-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <h2 className="truncate text-base font-semibold tracking-tight text-slate-900 sm:text-lg">{title}</h2>
          <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-slate-600">
            {count.toLocaleString()}
          </span>
        </div>
        {canExpand ? (
          <button
            type="button"
            data-panel-toggle
            aria-expanded={expanded}
            aria-controls={id ? `${id}-records` : undefined}
            onClick={() => (expanded ? collapse() : setExpanded(true))}
            className="inline-flex min-h-9 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
          >
            {expanded ? "Show fewer" : `Show ${Math.min(count, USERS_PER_PAGE)}`}
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              className={`h-3.5 w-3.5 transition-transform ${expanded ? "rotate-180" : ""}`}
            >
              <path d="m5 7.5 5 5 5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        ) : null}
      </div>
      <div id={id ? `${id}-records` : undefined} className="min-w-0">
        {typeof children === "function" ? children(limit) : children}
      </div>
      {canExpand ? (
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-200/80 pt-3">
          <span role="status" aria-live="polite" className="text-[11.5px] tabular-nums text-slate-400">
            Showing up to {Math.min(count, limit)} of {count} records
          </span>
          {expanded ? (
            <button
              type="button"
              data-panel-collapse
              aria-expanded="true"
              aria-controls={id ? `${id}-records` : undefined}
              onClick={collapse}
              className="inline-flex min-h-9 items-center justify-center rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
            >
              Collapse to 3
            </button>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}

function Empty({ loading }: { loading: boolean }) {
  return (
    <p className="rounded-xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-4 text-center text-xs text-slate-500">
      {loading ? "Loading..." : "No records found."}
    </p>
  );
}

function Table({ headers, rows, loading }: { headers: string[]; rows: string[][]; loading: boolean }) {
  if (!rows.length) return <Empty loading={loading} />;
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200/90">
      <div className="min-w-[280px]">
        <div className="grid grid-cols-[1.5fr_0.6fr_0.75fr_0.75fr] gap-2 border-b border-slate-200/80 bg-slate-50 px-3 py-2 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-slate-500">
          {headers.map((header, idx) => (
            <span key={header} className={idx >= 2 ? "text-right" : ""}>
              {header}
            </span>
          ))}
        </div>
        <div className="divide-y divide-slate-200/80">
          {rows.map((row, index) => (
            <div key={index} className="grid grid-cols-[1.5fr_0.6fr_0.75fr_0.75fr] items-center gap-2 px-3 py-2.5 text-xs">
              {row.map((cell, cellIndex) => (
                <span
                  key={cellIndex}
                  className={`min-w-0 truncate ${
                    cellIndex === 0
                      ? "font-medium text-slate-800"
                      : cellIndex === 1
                        ? "font-mono text-[11px] text-slate-500"
                        : "text-right font-semibold tabular-nums text-slate-700"
                  }`}
                >
                  {cell}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TaskList({ tasks, loading, failures = false }: { tasks: Task[]; loading: boolean; failures?: boolean }) {
  if (!tasks.length) return <Empty loading={loading} />;
  return (
    <div className="divide-y divide-slate-200/80">
      {tasks.map((task) => (
        <div key={task.id} className="flex flex-col gap-1.5 py-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <span className={`inline-flex shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ${statusClass(task.status)}`}>
                {task.status}
              </span>
              <span className="truncate text-xs font-semibold text-slate-900">
                {task.provider} · {task.mode}
              </span>
            </div>
            <span className="shrink-0 text-[11px] tabular-nums text-slate-400">{formatDate(task.created_at)}</span>
          </div>
          <p className={`line-clamp-2 text-xs leading-5 ${failures ? "text-rose-700" : "text-slate-600"}`}>
            {failures ? task.failure_reason || task.prompt : task.prompt}
          </p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] text-slate-500">
            <span className="font-semibold tabular-nums text-slate-700">{task.estimated_credits} cr</span>
            <span>{task.failure_code || task.transport}</span>
            <span className="break-all font-mono text-[10.5px] text-slate-400">id: {shortId(task.id)}</span>
            <span className="break-all font-mono text-[10.5px] text-slate-400">usr: {shortId(task.user_id)}</span>
            {task.provider_request_id ? (
              <span className="break-all font-mono text-[10.5px] text-slate-400">req: {shortId(task.provider_request_id)}</span>
            ) : null}
          </div>
        </div>
      ))}
    </div>
  );
}
