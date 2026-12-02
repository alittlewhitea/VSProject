/** Mandatory server policy. H3 and Grok Lite use fixed false; other providers
 * keep the server safety checker enabled regardless of browser input. */
export function applyGenerationSafety<T extends { provider: string; enableSafetyChecker?: boolean; safetyTolerance?: string }>(body: T): T {
  body.enableSafetyChecker = !["minimax-h3-max-video", "minimax-h3-max-turbo-video", "grok-video"].includes(body.provider);
  body.safetyTolerance = "4";
  return body;
}
