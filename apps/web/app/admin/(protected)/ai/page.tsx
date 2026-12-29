"use client";

import { useEffect, useState } from "react";

// Private AI page — sirf admin login ke baad.
// Chat, draft (approval baaki), task list. Publish yahan se kabhi nahi hota.

type Draft = {
  id: string;
  type: string;
  topic: string;
  content: string;
  status: string;
  createdAt: string;
};

type Task = {
  id: string;
  title: string;
  reminderAt: string | null;
  done: number;
};

type Status = {
  enabled: boolean;
  geminiConfigured: boolean;
  workersAiConfigured: boolean;
  callsToday: number;
  dailyCap: number;
};

const inputClass =
  "w-full border border-white/15 bg-black px-4 py-3 text-sm text-white placeholder:text-gray-600 focus:border-white/40 focus:outline-none";
const buttonClass =
  "border border-white/20 px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:border-white/50 disabled:cursor-not-allowed disabled:opacity-40";

export default function AiAssistantPage() {
  const [status, setStatus] = useState<Status | null>(null);
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState<{ role: string; text: string }[]>([]);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");

  const [draftType, setDraftType] = useState("article");
  const [draftTopic, setDraftTopic] = useState("");
  const [drafts, setDrafts] = useState<Draft[]>([]);

  const [taskTitle, setTaskTitle] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);

  async function loadAll() {
    const [s, d, t] = await Promise.all([
      fetch("/admin/api/ai/status", { cache: "no-store" }).then((r) => r.json() as Promise<Status & { success: boolean }>).catch(() => null),
      fetch("/admin/api/ai/draft", { cache: "no-store" }).then((r) => r.json() as Promise<{ success: boolean; drafts: Draft[] }>).catch(() => null),
      fetch("/admin/api/ai/tasks", { cache: "no-store" }).then((r) => r.json() as Promise<{ success: boolean; tasks: Task[] }>).catch(() => null),
    ]);
    if (s?.success) setStatus(s);
    if (d?.success) setDrafts(d.drafts);
    if (t?.success) setTasks(t.tasks);
  }

  useEffect(() => {
    loadAll();
  }, []);

  async function sendChat() {
    if (!message.trim() || busy) return;
    setBusy("chat");
    setError("");
    const text = message.trim();
    setMessage("");
    setChat((old) => [...old, { role: "tum", text }]);
    try {
      const response = await fetch("/admin/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });
      const data = (await response.json()) as { success: boolean; error?: string; text: string };
      if (!response.ok || !data.success) throw new Error(data.error || "AI jawab nahi de paaya.");
      setChat((old) => [...old, { role: "ai", text: data.text }]);
      loadAll();
    } catch (err) {
      setError(err instanceof Error ? err.message : "AI fail ho gaya.");
    } finally {
      setBusy("");
    }
  }

  async function makeDraft() {
    if (!draftTopic.trim() || busy) return;
    setBusy("draft");
    setError("");
    try {
      const response = await fetch("/admin/api/ai/draft", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: draftType, topic: draftTopic.trim() }),
      });
      const data = (await response.json()) as { success: boolean; error?: string; text: string };
      if (!response.ok || !data.success) throw new Error(data.error || "Draft nahi bana.");
      setDraftTopic("");
      loadAll();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Draft nahi bana.");
    } finally {
      setBusy("");
    }
  }

  async function setDraftStatus(id: string, next: string) {
    await fetch("/admin/api/ai/draft", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status: next }),
    });
    loadAll();
  }

  async function addTask() {
    if (!taskTitle.trim()) return;
    await fetch("/admin/api/ai/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: taskTitle.trim() }),
    });
    setTaskTitle("");
    loadAll();
  }

  async function toggleTask(task: Task) {
    await fetch("/admin/api/ai/tasks", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: task.id, done: !task.done }),
    });
    loadAll();
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="mx-auto max-w-5xl px-6 py-12">
        <p className="text-sm uppercase tracking-[0.3em] text-gray-500">Frankyshots Admin</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight">AI Assistant</h1>
        <p className="mt-4 max-w-2xl text-gray-400">
          Chat, draft aur task — sab private hai. Draft approval ke liye rukta hai,
          publish tumhari haan ke bina kabhi nahi hota.
        </p>

        {status && (
          <p className="mt-4 text-sm text-gray-500">
            {status.enabled ? "AI chalu hai" : "AI band hai (kill switch)"}
            {" · "}
            {status.geminiConfigured ? "Gemini set hai" : "Gemini key set nahi hai"}
            {" · "}
            {status.workersAiConfigured ? "Cloudflare backup set hai" : "Cloudflare backup set nahi hai"}
            {" · "}Aaj {status.callsToday}/{status.dailyCap} call
          </p>
        )}
        {error && <p className="mt-4 border border-red-500/40 p-4 text-sm text-red-300">{error}</p>}

        <div className="mt-10 border border-white/10 bg-neutral-950 p-6">
          <h2 className="text-xl font-semibold">Chat</h2>
          <div className="mt-4 space-y-4">
            {chat.map((item, index) => (
              <div key={index} className={item.role === "tum" ? "text-right" : "text-left"}>
                <p className="inline-block max-w-3xl whitespace-pre-wrap border border-white/10 p-4 text-left text-sm leading-6 text-gray-200">
                  {item.text}
                </p>
              </div>
            ))}
            {chat.length === 0 && (
              <p className="text-sm text-gray-600">Kuch poochho — Hinglish mein bhi chalega.</p>
            )}
          </div>
          <div className="mt-4 flex gap-3">
            <input
              className={inputClass}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendChat()}
              placeholder="Message likho..."
            />
            <button className={buttonClass} onClick={sendChat} disabled={busy === "chat"}>
              {busy === "chat" ? "Soch raha hai..." : "Bhejo"}
            </button>
          </div>
        </div>

        <div className="mt-8 border border-white/10 bg-neutral-950 p-6">
          <h2 className="text-xl font-semibold">Draft banao</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <select
              className="border border-white/15 bg-black px-4 py-3 text-sm text-white"
              value={draftType}
              onChange={(e) => setDraftType(e.target.value)}
            >
              <option value="article">Article</option>
              <option value="caption">Caption</option>
              <option value="pitch">Pitch mail</option>
            </select>
            <input
              className={`${inputClass} min-w-64 flex-1`}
              value={draftTopic}
              onChange={(e) => setDraftTopic(e.target.value)}
              placeholder="Topic likho..."
            />
            <button className={buttonClass} onClick={makeDraft} disabled={busy === "draft"}>
              {busy === "draft" ? "Ban raha hai..." : "Draft banao"}
            </button>
          </div>
          <div className="mt-6 space-y-4">
            {drafts.map((draft) => (
              <article key={draft.id} className="border border-white/10 p-5">
                <p className="text-xs uppercase tracking-[0.2em] text-gray-500">
                  {draft.type} · {draft.topic} ·{" "}
                  {draft.status === "pending"
                    ? "approval baaki"
                    : draft.status === "approved"
                      ? "approve ho gaya"
                      : "reject ho gaya"}
                </p>
                <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-gray-200">
                  {draft.content}
                </p>
                {draft.status === "pending" && (
                  <div className="mt-4 flex gap-3">
                    <button className={buttonClass} onClick={() => setDraftStatus(draft.id, "approved")}>
                      Approve
                    </button>
                    <button className={buttonClass} onClick={() => setDraftStatus(draft.id, "rejected")}>
                      Reject
                    </button>
                  </div>
                )}
              </article>
            ))}
            {drafts.length === 0 && <p className="text-sm text-gray-600">Abhi koi draft nahi hai.</p>}
          </div>
        </div>

        <div className="mt-8 border border-white/10 bg-neutral-950 p-6">
          <h2 className="text-xl font-semibold">Task list</h2>
          <div className="mt-4 flex gap-3">
            <input
              className={inputClass}
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addTask()}
              placeholder="Naya task likho..."
            />
            <button className={buttonClass} onClick={addTask}>
              Jodo
            </button>
          </div>
          <ul className="mt-4 space-y-2">
            {tasks.map((task) => (
              <li key={task.id} className="flex items-center gap-3 text-sm">
                <input
                  type="checkbox"
                  checked={Boolean(task.done)}
                  onChange={() => toggleTask(task)}
                />
                <span className={task.done ? "text-gray-600 line-through" : "text-gray-200"}>
                  {task.title}
                  {task.reminderAt ? ` · ${task.reminderAt}` : ""}
                </span>
              </li>
            ))}
            {tasks.length === 0 && <li className="text-sm text-gray-600">Abhi koi task nahi hai.</li>}
          </ul>
        </div>
      </section>
    </main>
  );
}
