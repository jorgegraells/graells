"use client";

import { useCallback, useEffect, useState } from "react";
import Markdown from "@/components/blog/Markdown";

/** Panel de administración de contenido. Fase 1: artículos del blog.
 *  En dev guarda directo a disco; en producción publica haciendo un commit
 *  al repo vía GitHub, y Vercel despliega solo. */

type LocaleData = {
  slug: string;
  title: string;
  description: string;
  seoDescription?: string;
  tags: string[];
  body: string;
};

type ArticleFile = {
  date: string;
  updated?: string;
  draft?: boolean;
  published?: string;
  type?: "news";
  /** Aviso urgente (solo noticias): se manda al momento a quien pidió avisos urgentes. */
  alert?: boolean;
  /** Temas (páginas de tema y boletín). Si falta, la web lo trata como ciberseguridad. */
  topics?: string[];
  es: LocaleData;
  en: LocaleData;
};
type Entry = { file: string; data: ArticleFile };

const EMPTY_LOCALE: LocaleData = {
  slug: "",
  title: "",
  description: "",
  tags: [],
  body: "",
};

// Temas de src/content/topics.ts, con su nombre en castellano (el panel solo es en castellano)
const ADMIN_TOPICS: [string, string][] = [
  ["ciber", "Ciberseguridad"],
  ["ia", "IA"],
  ["novedades", "Novedades de IA"],
  ["iot", "IoT"],
];

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export default function AdminPage() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [password, setPassword] = useState("");
  const [entries, setEntries] = useState<Entry[] | null>(null);
  const [editing, setEditing] = useState<Entry | null>(null);
  const [tab, setTab] = useState<"es" | "en">("es");
  const [preview, setPreview] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const loadArticles = useCallback(async () => {
    const res = await fetch("/api/admin/articles");
    if (res.ok) {
      const list: Entry[] = (await res.json()).articles;
      list.sort(
        (a, b) =>
          Number(!!b.data.draft) - Number(!!a.data.draft) ||
          b.data.date.localeCompare(a.data.date),
      );
      setEntries(list);
    }
    else setMsg({ ok: false, text: (await res.json()).error || "Error al cargar" });
  }, []);

  useEffect(() => {
    fetch("/api/admin/login")
      .then((r) => r.json())
      .then((j) => setAuthed(j.authenticated));
  }, []);

  useEffect(() => {
    if (authed) loadArticles();
  }, [authed, loadArticles]);

  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    setBusy(false);
    if (res.ok) {
      setAuthed(true);
      setMsg(null);
    } else {
      setMsg({ ok: false, text: "Contraseña incorrecta" });
    }
  };

  const newArticle = () => {
    setEditing({
      file: "",
      data: {
        date: new Date().toISOString().slice(0, 10),
        topics: ["ciber"],
        es: { ...EMPTY_LOCALE },
        en: { ...EMPTY_LOCALE },
      },
    });
    setTab("es");
    setPreview(false);
    setMsg(null);
  };

  const save = async (asDraft: boolean) => {
    if (!editing) return;
    setBusy(true);
    setMsg(null);
    // Un borrador que se publica sale con la fecha del día en que se publica
    const data =
      !asDraft && editing.data.draft
        ? { ...editing.data, date: new Date().toISOString().slice(0, 10) }
        : editing.data;
    const res = await fetch("/api/admin/articles", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        file: editing.file || undefined,
        data,
        publish: !asDraft,
      }),
    });
    const j = await res.json();
    setBusy(false);
    if (res.ok) {
      setMsg({
        ok: true,
        text: asDraft
          ? "Borrador guardado. No sale en la web hasta que lo publiques."
          : j.committed
            ? "Publicado: commit hecho. Esperando a que Vercel despliegue (~2 min) para avisar a Bing… no cierres esta pestaña"
            : "Guardado en local: recarga el blog del dev server para verlo",
      });
      setEditing((prev) =>
        prev
          ? {
              ...prev,
              file: j.file,
              data: { ...data, updated: j.updated, draft: asDraft || undefined },
            }
          : prev,
      );
      loadArticles();
      if (!asDraft && j.committed) notifyWhenLive(j.urls, j.updated);
    } else {
      setMsg({ ok: false, text: j.error || "Error al guardar" });
    }
  };

  const discardDraft = async () => {
    if (!editing?.file || !editing.data.draft) return;
    if (!window.confirm(`¿Descartar el borrador "${editing.data.es.title}"? No se puede deshacer.`))
      return;
    setBusy(true);
    const res = await fetch("/api/admin/articles", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ file: editing.file }),
    });
    const j = await res.json();
    setBusy(false);
    if (res.ok) {
      setEditing(null);
      setMsg(null);
      loadArticles();
    } else {
      setMsg({ ok: false, text: j.error || "Error al descartar" });
    }
  };

  /** Espera a que el despliegue sirva la versión recién guardada (su
   *  `updated` aparece en el HTML como dateModified) y entonces avisa a
   *  Bing vía IndexNow. Avisar antes haría que rastrease la versión vieja. */
  const notifyWhenLive = async (urls: string[], updated: string) => {
    const deadline = Date.now() + 8 * 60_000;
    while (Date.now() < deadline) {
      await new Promise((r) => setTimeout(r, 15_000));
      try {
        const page = await fetch(`${new URL(urls[0]).pathname}?v=${Date.now()}`, {
          cache: "no-store",
        });
        if (!page.ok || !(await page.text()).includes(updated)) continue;
        const ping = await fetch("/api/admin/indexnow", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ urls }),
        });
        setMsg(
          ping.ok
            ? {
                ok: true,
                text: "Desplegado y avisado a Bing (IndexNow). Para Google, pide la indexación de la URL en Search Console.",
              }
            : {
                ok: false,
                text: "Desplegado, pero el aviso a Bing (IndexNow) ha fallado. El artículo está publicado igualmente.",
              },
        );
        return;
      } catch {
        // red caída puntual: se reintenta en la siguiente vuelta
      }
    }
    setMsg({
      ok: false,
      text: "El despliegue está tardando más de lo normal: revisa Vercel. Bing no ha sido avisado.",
    });
  };

  const setLocaleField = (
    locale: "es" | "en",
    field: keyof LocaleData,
    value: string,
  ) => {
    setEditing((prev) => {
      if (!prev) return prev;
      const current = prev.data[locale];
      const next: LocaleData = {
        ...current,
        [field]: field === "tags" ? value.split(",").map((s) => s.trim()).filter(Boolean) : value,
      };
      // En artículos nuevos, el slug se propone solo a partir del título
      if (field === "title" && !prev.file) next.slug = slugify(value);
      return { ...prev, data: { ...prev.data, [locale]: next } };
    });
  };

  // ---- Pantalla de login -------------------------------------------------
  if (authed === null) {
    return <p className="p-10 font-mono text-sm text-muted">Cargando…</p>;
  }
  if (!authed) {
    return (
      <main className="flex min-h-screen items-center justify-center px-6">
        <form onSubmit={login} className="glass clip-corner w-full max-w-sm p-8">
          <h1 className="font-mono text-sm font-black uppercase tracking-widest">
            <span className="text-gradient">jorge</span>
            <span className="text-muted">graells</span>
            <span className="text-neon-pink">.admin</span>
          </h1>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Contraseña"
            autoFocus
            className="mt-6 w-full rounded-md border border-white/15 bg-black/30 px-4 py-3 text-sm outline-none focus:border-neon-cyan/60"
          />
          {msg && !msg.ok && (
            <p className="mt-3 text-sm text-neon-pink">{msg.text}</p>
          )}
          <button
            type="submit"
            disabled={busy}
            className="btn-neon clip-corner mt-5 w-full px-6 py-3 text-sm font-black uppercase tracking-wide disabled:opacity-50"
          >
            Entrar
          </button>
        </form>
      </main>
    );
  }

  // ---- Editor ------------------------------------------------------------
  if (editing) {
    const d = editing.data[tab];
    return (
      <main className="mx-auto w-full max-w-5xl px-6 py-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setEditing(null)}
            className="font-mono text-xs uppercase tracking-widest text-muted hover:text-neon-cyan"
          >
            ← Volver a la lista
          </button>
          <div className="flex items-center gap-3">
            <label className="font-mono text-xs uppercase text-muted">
              Fecha{" "}
              <input
                type="date"
                value={editing.data.date}
                onChange={(e) =>
                  setEditing((p) =>
                    p ? { ...p, data: { ...p.data, date: e.target.value } } : p,
                  )
                }
                className="ml-1 rounded-md border border-white/15 bg-black/30 px-2 py-1 text-xs text-foreground"
              />
            </label>
            <label
              className="flex items-center gap-1.5 font-mono text-xs uppercase text-muted"
              title="Noticia de actualidad: se marca como NewsArticle y entra en el sitemap de Google Noticias"
            >
              <input
                type="checkbox"
                checked={editing.data.type === "news"}
                onChange={(e) =>
                  setEditing((p) =>
                    p
                      ? {
                          ...p,
                          // Sin noticia no hay aviso urgente
                          data: {
                            ...p.data,
                            type: e.target.checked ? "news" : undefined,
                            ...(e.target.checked ? {} : { alert: undefined }),
                          },
                        }
                      : p,
                  )
                }
              />
              Noticia
            </label>
            {editing.data.type === "news" && (
              <label
                className="flex items-center gap-1.5 font-mono text-xs uppercase text-muted"
                title="Aviso urgente: fallo explotado en algo muy usado con parche urgente, o ataque grave en el que el lector tiene que actuar ya. Se manda al momento a quien pidió avisos urgentes de sus temas."
              >
                <input
                  type="checkbox"
                  checked={editing.data.alert === true}
                  onChange={(e) =>
                    setEditing((p) =>
                      p
                        ? { ...p, data: { ...p.data, alert: e.target.checked ? true : undefined } }
                        : p,
                    )
                  }
                />
                Aviso urgente
              </label>
            )}
            <span
              className="flex items-center gap-2 font-mono text-xs uppercase text-muted"
              title="Temas: deciden en qué página de tema sale y a qué suscriptores del boletín les llega"
            >
              Temas
              {ADMIN_TOPICS.map(([id, name]) => {
                const current = editing.data.topics ?? ["ciber"];
                return (
                  <label key={id} className="flex items-center gap-1">
                    <input
                      type="checkbox"
                      checked={current.includes(id)}
                      onChange={(e) =>
                        setEditing((p) => {
                          if (!p) return p;
                          const was = p.data.topics ?? ["ciber"];
                          const next = e.target.checked
                            ? ADMIN_TOPICS.map(([t]) => t).filter((t) => t === id || was.includes(t))
                            : was.filter((t) => t !== id);
                          return { ...p, data: { ...p.data, topics: next } };
                        })
                      }
                    />
                    {name}
                  </label>
                );
              })}
            </span>
            {editing.file && editing.data.draft && (
              <button
                type="button"
                onClick={discardDraft}
                disabled={busy}
                className="font-mono text-xs uppercase tracking-widest text-muted hover:text-neon-pink disabled:opacity-50"
              >
                Descartar
              </button>
            )}
            {editing.file && !editing.data.draft && (
              <button
                type="button"
                onClick={() => {
                  if (
                    window.confirm(
                      `¿Despublicar "${editing.data.es.title}"? Dejará de verse en la web y volverá a ser un borrador.`,
                    )
                  )
                    save(true);
                }}
                disabled={busy}
                className="font-mono text-xs uppercase tracking-widest text-muted hover:text-neon-pink disabled:opacity-50"
              >
                Despublicar
              </button>
            )}
            {(!editing.file || editing.data.draft) && (
              <button
                type="button"
                onClick={() => save(true)}
                disabled={busy}
                className="clip-corner border border-white/20 px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-widest text-muted hover:text-foreground disabled:opacity-50"
              >
                Guardar borrador
              </button>
            )}
            <button
              type="button"
              onClick={() => save(false)}
              disabled={busy}
              className="btn-neon clip-corner px-6 py-2.5 text-sm font-black uppercase tracking-wide disabled:opacity-50"
            >
              {busy ? "Guardando…" : "▶ Publicar"}
            </button>
          </div>
        </div>

        {msg && (
          <p
            className={`mt-4 rounded-md border px-4 py-2.5 text-sm ${
              msg.ok
                ? "border-neon-lime/40 text-neon-lime"
                : "border-neon-pink/40 text-neon-pink"
            }`}
          >
            {msg.text}
          </p>
        )}

        {/* Pestañas de idioma + vista previa */}
        <div className="mt-6 flex items-center gap-2 font-mono text-xs uppercase tracking-widest">
          {(["es", "en"] as const).map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setTab(l)}
              className={`clip-corner px-4 py-2 font-bold ${
                tab === l
                  ? "bg-neon-cyan/15 text-neon-cyan"
                  : "text-muted hover:text-foreground"
              }`}
            >
              {l.toUpperCase()}
            </button>
          ))}
          <span className="mx-2 text-white/20">|</span>
          <button
            type="button"
            onClick={() => setPreview((p) => !p)}
            className={`clip-corner px-4 py-2 font-bold ${
              preview ? "bg-neon-violet/15 text-neon-violet" : "text-muted hover:text-foreground"
            }`}
          >
            {preview ? "Editar" : "Vista previa"}
          </button>
        </div>

        {preview ? (
          <div className="hud-panel clip-corner mt-4 p-8">
            <h1 className="text-gradient text-3xl font-black uppercase leading-tight tracking-tight">
              {d.title || "(sin título)"}
            </h1>
            <p className="mt-4 border-l-2 border-neon-cyan/50 pl-4 text-lg text-foreground/90">
              {d.description}
            </p>
            <div className="mt-6">
              <Markdown>{d.body}</Markdown>
            </div>
          </div>
        ) : (
          <div className="mt-4 grid gap-4">
            <input
              value={d.title}
              onChange={(e) => setLocaleField(tab, "title", e.target.value)}
              placeholder={tab === "es" ? "Título" : "Title"}
              className="w-full rounded-md border border-white/15 bg-black/30 px-4 py-3 text-lg font-bold outline-none focus:border-neon-cyan/60"
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                value={d.slug}
                onChange={(e) => setLocaleField(tab, "slug", e.target.value)}
                placeholder="slug-del-articulo"
                className="w-full rounded-md border border-white/15 bg-black/30 px-4 py-2.5 font-mono text-sm outline-none focus:border-neon-cyan/60"
              />
              <input
                value={d.tags.join(", ")}
                onChange={(e) => setLocaleField(tab, "tags", e.target.value)}
                placeholder="Tags separados por comas"
                className="w-full rounded-md border border-white/15 bg-black/30 px-4 py-2.5 font-mono text-sm outline-none focus:border-neon-cyan/60"
              />
            </div>
            <textarea
              value={d.description}
              onChange={(e) => setLocaleField(tab, "description", e.target.value)}
              placeholder={
                tab === "es"
                  ? "Descripción: respuesta directa que hace de entradilla y meta description"
                  : "Description: direct answer used as lead and meta description"
              }
              rows={3}
              className="w-full resize-y rounded-md border border-white/15 bg-black/30 px-4 py-3 text-sm leading-relaxed outline-none focus:border-neon-cyan/60"
            />
            <label className="block">
              <span className="mb-1 flex justify-between font-mono text-[11px] uppercase tracking-widest text-muted">
                <span>
                  {tab === "es"
                    ? "Descripción para Google (opcional)"
                    : "Description for Google (optional)"}
                </span>
                <span
                  className={
                    (d.seoDescription ?? "").length > 155 ? "text-neon-pink" : ""
                  }
                >
                  {(d.seoDescription ?? "").length}/155
                </span>
              </span>
              <input
                value={d.seoDescription ?? ""}
                onChange={(e) => setLocaleField(tab, "seoDescription", e.target.value)}
                maxLength={170}
                placeholder={
                  tab === "es"
                    ? "Versión corta con gancho para el resultado de Google. Si la dejas vacía se usa la descripción."
                    : "Short, catchy version for the Google result. If empty, the description is used."
                }
                className="w-full rounded-md border border-white/15 bg-black/30 px-4 py-2.5 text-sm outline-none focus:border-neon-cyan/60"
              />
            </label>
            <textarea
              value={d.body}
              onChange={(e) => setLocaleField(tab, "body", e.target.value)}
              placeholder={
                tab === "es"
                  ? "Cuerpo en Markdown (## para secciones, **negrita**, listas con -)"
                  : "Body in Markdown"
              }
              rows={24}
              className="w-full resize-y rounded-md border border-white/15 bg-black/30 px-4 py-3 font-mono text-sm leading-relaxed outline-none focus:border-neon-cyan/60"
            />
          </div>
        )}
      </main>
    );
  }

  // ---- Lista -------------------------------------------------------------
  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-mono text-sm font-black uppercase tracking-widest">
          <span className="text-gradient">jorge</span>
          <span className="text-muted">graells</span>
          <span className="text-neon-pink">.admin</span>
          <span className="ml-3 text-muted">/ artículos</span>
        </h1>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={newArticle}
            className="btn-neon clip-corner px-5 py-2.5 text-sm font-black uppercase tracking-wide"
          >
            + Nuevo artículo
          </button>
          <button
            type="button"
            onClick={async () => {
              await fetch("/api/admin/login", { method: "DELETE" });
              setAuthed(false);
            }}
            className="font-mono text-xs uppercase tracking-widest text-muted hover:text-neon-pink"
          >
            Salir
          </button>
        </div>
      </div>

      {msg && !msg.ok && (
        <p className="mt-4 rounded-md border border-neon-pink/40 px-4 py-2.5 text-sm text-neon-pink">
          {msg.text}
        </p>
      )}

      <div className="mt-8 grid gap-4">
        {entries === null && (
          <p className="font-mono text-sm text-muted">Cargando artículos…</p>
        )}
        {entries?.map((e) => (
          <button
            key={e.file}
            type="button"
            onClick={() => {
              setEditing(e);
              setTab("es");
              setPreview(false);
              setMsg(null);
            }}
            className="hud-panel clip-corner flex flex-wrap items-baseline justify-between gap-3 p-5 text-left transition-transform hover:-translate-y-0.5"
          >
            <span className="font-bold text-foreground/90">
              {e.data.draft && (
                <span className="mr-3 rounded-full border border-neon-lime/60 px-2 py-0.5 align-middle font-mono text-[10px] uppercase tracking-wider text-neon-lime">
                  Borrador
                </span>
              )}
              {e.data.es.title}
            </span>
            <span className="font-mono text-xs text-muted">
              {e.data.date} · {e.file}
            </span>
          </button>
        ))}
        {entries?.length === 0 && (
          <p className="text-sm text-muted">No hay artículos todavía.</p>
        )}
      </div>
    </main>
  );
}
