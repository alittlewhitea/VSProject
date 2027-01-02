"use client";
import {useEffect,useState} from "react";
import {mergeTasks,pickMediaUrl,pickImageOutputUrls,readSessionTasks,safeRemoveLocalStorage,sessionTasksKey,writeSessionTasksCache,type TaskItem} from "./studio-storage";
type Translate=(key:string,values?:Record<string,string|number|null|undefined>)=>string;
export function useStudioTaskHistory(accessToken:string|null,userId:string|null,st:Translate){
const [tasks,setTasks]=useState<TaskItem[]>([]),[tasksLoaded,setTasksLoaded]=useState(false),[taskHistoryNote,setTaskHistoryNote]=useState("");
useEffect(() => {
    setTasksLoaded(false);
    if (!accessToken || !userId) return;
    let cancelled = false;
    async function loadHistory(skipSync = false) {
      try {
        const response = await fetch("/api/tasks", {
          headers: {
            Authorization: `Bearer ${accessToken}`
          }
        });
        if (!response.ok) {
          throw new Error("Task history could not be loaded.");
        }
        const payload = (await response.json()) as {
          tasks: Array<{
            id: string;
            mode: "image" | "video" | "audio";
            provider?: string;
            prompt?: string;
            status: "queued" | "running" | "completed" | "failed";
            estimated_credits: number;
            transport?: "real" | "mock";
            created_at?: string;
            status_url?: string | null;
            response_url?: string | null;
            output_url?: string | null;
            output_urls?: string[];
            raw_result?: unknown;
            title?: string | null;
            is_favorite?: boolean;
            request_settings?: Record<string, unknown> | null;
            charged_credits?: number;
            refunded_credits?: number;
            refund_status?: "refunded" | "not_refunded" | "not_applicable";
            failure_reason?: string | null;
            updated_at?: string | null;
            draft_available?: boolean;
            draft_expires_at?: number | null;
            draft_upgrade_credits?: number | null;
          }>;
          storageWarning?: string;
        };
        const remoteTasks: TaskItem[] = payload.tasks.map((t) => {
          const imageUrls = t.mode === "image"
            ? (Array.isArray(t.output_urls) && t.output_urls.length > 0 ? t.output_urls : pickImageOutputUrls(t.raw_result))
            : [];
          return {
          id: t.id,
          type: t.mode === "image" ? "Image" : t.mode === "audio" ? "Audio" : "Video",
          status:
            t.status === "queued"
              ? "Queued"
              : t.status === "running"
                ? "Running"
                : t.status === "completed"
                  ? "Completed"
                  : "Failed",
          cost: t.estimated_credits,
          title: t.title || null,
          isFavorite: Boolean(t.is_favorite),
          provider: t.provider,
          prompt: t.prompt,
          transport: t.transport,
          createdAt: t.created_at,
          statusUrl: t.status_url || null,
          responseUrl: t.response_url || null,
          mediaUrl: t.output_url || imageUrls[0] || pickMediaUrl(t.raw_result) || null,
          mediaUrls: imageUrls.length > 1 ? imageUrls : undefined,
          updatedAt: t.updated_at || null,
          settings: t.request_settings || null,
          chargedCredits: t.charged_credits,
          refundedCredits: t.refunded_credits,
          refundStatus: t.refund_status,
          failureReason: t.failure_reason || null,
          draftAvailable: Boolean(t.draft_available),
          draftExpiresAt: typeof t.draft_expires_at === "number" ? t.draft_expires_at : null,
          draftUpgradeCredits: typeof t.draft_upgrade_credits === "number" ? t.draft_upgrade_credits : null
        };
        });
        if (cancelled) return;
        const sessionTasks = readSessionTasks(userId);
        if (payload.storageWarning) {
          setTasks((currentTasks) => mergeTasks(currentTasks, sessionTasks));
          setTaskHistoryNote(
            sessionTasks.length
              ? st("studio.projects.historyBrowserFallback")
              : payload.storageWarning
          );
          return;
        }
        if (cancelled) return;
        setTasks(mergeTasks(remoteTasks, sessionTasks.filter(task => task.createdAt && Date.now() - new Date(task.createdAt).getTime() < 10 * 60 * 1000)));
        setTasksLoaded(true);
        setTaskHistoryNote("");
        if (!skipSync && remoteTasks.some(task => task.status === "Queued" || task.status === "Running")) {
          void fetch("/api/tasks", { method: "POST", headers: { Authorization: `Bearer ${accessToken}` } })
            .then(response => { if (response.ok && !cancelled) return loadHistory(true); })
            .catch(() => undefined);
        }
      } catch (error) {
        if (cancelled) return;
        const sessionTasks = readSessionTasks(userId);
        setTasks(sessionTasks);
        setTaskHistoryNote(
          sessionTasks.length
            ? st("studio.projects.historyBrowserFallback")
            : error instanceof Error
              ? error.message
              : st("studio.projects.historyUnavailable")
        );
      }
    }
    void loadHistory();
    return () => { cancelled = true; };
  }, [accessToken, userId]);

useEffect(() => {
    const tasksKey = sessionTasksKey(userId);
    if (typeof window === "undefined" || !tasksKey) {
      return;
    }

    if (tasks.length) {
      writeSessionTasksCache(tasksKey, tasks);
    } else {
      safeRemoveLocalStorage(tasksKey);
    }
  }, [tasks, userId]);
return {tasks,setTasks,tasksLoaded,taskHistoryNote,setTaskHistoryNote};
}
