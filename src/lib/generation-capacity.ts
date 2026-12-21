import type { PoolConnection, RowDataPacket } from "mysql2/promise";
import { MAX_ACTIVE_GENERATIONS, MAX_ACTIVE_GENERATIONS_FREE } from "./api-limits";
import { REMOVED_PROVIDER_IDS } from "./retired-providers";

export class GenerationCapacityError extends Error {
  readonly limit: number;
  constructor(limit = MAX_ACTIVE_GENERATIONS) {
    super(
      limit <= MAX_ACTIVE_GENERATIONS_FREE
        ? "Free accounts can run 1 generation at a time. Wait for your current task to finish or purchase credits for parallel generations."
        : `You already have ${limit} generations in progress. Wait for one to finish or review pending tasks.`
    );
    this.name = "GenerationCapacityError";
    this.limit = limit;
  }
}

async function hasPaidCreditHistory(connection: PoolConnection, userId: string): Promise<boolean> {
  const [purchases] = await connection.execute<RowDataPacket[]>(
    "select id from credit_purchases where user_id = ? and status = 'completed' limit 1",
    [userId]
  );
  if (purchases.length > 0) return true;
  const [subs] = await connection.execute<RowDataPacket[]>(
    "select id from user_subscriptions where user_id = ? and status in ('active','trialing','past_due','canceled','cancelled') limit 1",
    [userId]
  );
  if (subs.length > 0) return true;
  const [paidLedger] = await connection.execute<RowDataPacket[]>(
    "select id from credit_ledger where user_id = ? and amount > 0 and reason not in ('signup_bonus','generation_refund','referral_reward','admin_abuse_reclaim') limit 1",
    [userId]
  );
  return paidLedger.length > 0;
}

/** Caller must hold the user's credit-account row lock until task insertion commits.
 * Pending provider work counts even when hidden or older than a timeout: it can still cost money.
 * Do not lock task rows here (settlement locks task then account).
 */
export async function assertGenerationCapacity(
  connection: PoolConnection,
  userId: string,
  options: { freeGranted?: boolean } = {}
) {
  const [rows] = await connection.execute<RowDataPacket[]>(
    `select id from generation_tasks where user_id = ? and status in ('queued','running') and provider not in (${REMOVED_PROVIDER_IDS.map(() => "?").join(",")}) limit ${MAX_ACTIVE_GENERATIONS}`,
    [userId, ...REMOVED_PROVIDER_IDS]
  );
  if (rows.length >= MAX_ACTIVE_GENERATIONS) throw new GenerationCapacityError(MAX_ACTIVE_GENERATIONS);
  if (options.freeGranted && rows.length >= MAX_ACTIVE_GENERATIONS_FREE) {
    const isPaid = await hasPaidCreditHistory(connection, userId);
    if (!isPaid) throw new GenerationCapacityError(MAX_ACTIVE_GENERATIONS_FREE);
  }
}

type TaskInput = { id: string; user_id: string; mode: string; provider: string; prompt: string; estimated_credits: number; transport: string; request_settings: Record<string, unknown> };
type Storage = { rpc: (name: string, params: Record<string, unknown>) => Promise<{ data: any; error: any }> };
export async function reserveGenerationTask(admin: Storage, task: TaskInput) {
  const { data, error } = await admin.rpc("reserve_generation_task", { p_task: task });
  if (error) {
    if (error.code === "generation_concurrency_limit") throw new GenerationCapacityError();
    throw error;
  }
  return data as { allowed: boolean; duplicate: boolean; balance: number; task: Record<string, any> | null };
}
