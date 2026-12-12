"use client";

import {
  Languages,
  LoaderCircle,
  LogOut,
  Moon,
  Pencil,
  Plus,
  Search,
  StickyNote,
  Sun,
  Trash2,
  X,
} from "lucide-react";
import { signOut } from "next-auth/react";
import { FormEvent, useEffect, useMemo, useState } from "react";

import { Locale, translate, TranslationKey } from "@/lib/i18n";

type Note = {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
};

type EditorState = {
  note?: Note;
  title: string;
  content: string;
};

function getStoredLocale(): Locale {
  if (typeof window === "undefined") return "en";
  const value = window.localStorage.getItem("paperly-locale");
  return value === "zh" || value === "es" ? value : "en";
}

export function NotesApp({ name }: { name: string }) {
  const [notes, setNotes] = useState<Note[]>([]);
  const [query, setQuery] = useState("");
  const [locale, setLocale] = useState<Locale>("en");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [loading, setLoading] = useState(true);
  const [editor, setEditor] = useState<EditorState | null>(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState("");

  const t = (key: TranslationKey) => translate(locale, key);

  useEffect(() => {
    setLocale(getStoredLocale());
    setTheme(
      document.documentElement.dataset.theme === "dark" ? "dark" : "light",
    );
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    window.localStorage.setItem("paperly-locale", locale);
  }, [locale]);

  useEffect(() => {
    const timer = window.setTimeout(async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `/api/notes${query ? `?q=${encodeURIComponent(query)}` : ""}`,
          { cache: "no-store" },
        );
        if (!response.ok) throw new Error("Failed to load notes");
        setNotes((await response.json()) as Note[]);
      } catch {
        setToast(translate(locale, "error"));
      } finally {
        setLoading(false);
      }
    }, query ? 250 : 0);

    return () => window.clearTimeout(timer);
  }, [locale, query]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 2200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const formattedNotes = useMemo(
    () =>
      notes.map((note) => ({
        ...note,
        date: new Intl.DateTimeFormat(
          locale === "zh" ? "zh-CN" : locale === "es" ? "es-ES" : "en-US",
          { month: "short", day: "numeric", year: "numeric" },
        ).format(new Date(note.updatedAt)),
      })),
    [locale, notes],
  );

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    window.localStorage.setItem("paperly-theme", next);
  }

  function openNew() {
    setEditor({ title: "", content: "" });
  }

  function openEdit(note: Note) {
    setEditor({ note, title: note.title, content: note.content });
  }

  async function saveNote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editor) return;
    setSaving(true);

    const isUpdate = Boolean(editor.note);
    try {
      const url = isUpdate ? `/api/notes/${editor.note?.id}` : "/api/notes";
      const response = await fetch(url, {
        method: isUpdate ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: editor.title,
          content: editor.content,
        }),
      });

      if (!response.ok) {
        setToast(t("error"));
        return;
      }

      const saved = (await response.json()) as Note;
      setNotes((current) =>
        isUpdate
          ? current.map((note) => (note.id === saved.id ? saved : note))
          : [saved, ...current],
      );
      setEditor(null);
      setToast(t("saved"));
    } catch {
      setToast(t("error"));
    } finally {
      setSaving(false);
    }
  }

  async function deleteNote(note: Note) {
    if (!window.confirm(t("deleteConfirm"))) return;
    try {
      const response = await fetch(`/api/notes/${note.id}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        setToast(t("error"));
        return;
      }
      setNotes((current) => current.filter((item) => item.id !== note.id));
      setToast(t("deleted"));
    } catch {
      setToast(t("error"));
    }
  }

  return (
    <main className="notes-shell">
      <header className="app-header">
        <a className="brand" href="/notes" aria-label={t("appName")}>
          <span className="brand-mark">
            <StickyNote size={19} />
          </span>
          <span>{t("appName")}</span>
        </a>
        <div className="header-actions">
          <label className="icon-select" title={t("language")}>
            <Languages size={18} />
            <select
              aria-label={t("language")}
              value={locale}
              onChange={(event) => setLocale(event.target.value as Locale)}
            >
              <option value="en">EN</option>
              <option value="zh">中文</option>
              <option value="es">ES</option>
            </select>
          </label>
          <button
            className="icon-button"
            onClick={toggleTheme}
            title={theme === "dark" ? t("light") : t("dark")}
            type="button"
          >
            {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          <button
            className="logout"
            onClick={() => signOut({ callbackUrl: "/" })}
            type="button"
          >
            <LogOut size={17} />
            <span>{t("logout")}</span>
          </button>
        </div>
      </header>

      <section className="notes-content">
        <div className="notes-heading">
          <div>
            <p className="eyebrow">{name}</p>
            <h1>{t("notes")}</h1>
          </div>
          <button className="button primary new-note" onClick={openNew} type="button">
            <Plus size={18} />
            {t("newNote")}
          </button>
        </div>

        <div className="search-wrap">
          <Search size={19} />
          <input
            aria-label={t("search")}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("search")}
            value={query}
          />
          {query && (
            <button
              aria-label={t("close")}
              onClick={() => setQuery("")}
              type="button"
            >
              <X size={17} />
            </button>
          )}
        </div>

        {loading ? (
          <div className="loading">
            <LoaderCircle className="spin" size={24} />
          </div>
        ) : formattedNotes.length === 0 ? (
          <div className="empty-state">
            <span>
              <StickyNote size={28} />
            </span>
            <h2>{query ? t("noResults") : t("emptyTitle")}</h2>
            <p>{query ? t("noResultsText") : t("emptyText")}</p>
            {!query && (
              <button className="button secondary" onClick={openNew} type="button">
                <Plus size={18} />
                {t("newNote")}
              </button>
            )}
          </div>
        ) : (
          <div className="notes-grid">
            {formattedNotes.map((note) => (
              <article className="note-card" key={note.id}>
                <button
                  className="note-card-main"
                  onClick={() => openEdit(note)}
                  type="button"
                >
                  <h2>{note.title || t("untitled")}</h2>
                  <p>{note.content || t("content")}</p>
                  <time dateTime={note.updatedAt}>{note.date}</time>
                </button>
                <div className="note-card-actions">
                  <button
                    aria-label={t("edit")}
                    onClick={() => openEdit(note)}
                    type="button"
                  >
                    <Pencil size={16} />
                  </button>
                  <button
                    aria-label={t("delete")}
                    onClick={() => deleteNote(note)}
                    type="button"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {editor && (
        <div className="modal-backdrop" role="presentation">
          <section aria-modal="true" className="editor-modal" role="dialog">
            <form onSubmit={saveNote}>
              <div className="modal-header">
                <h2>{editor.note ? t("edit") : t("newNote")}</h2>
                <button
                  aria-label={t("close")}
                  onClick={() => setEditor(null)}
                  type="button"
                >
                  <X size={20} />
                </button>
              </div>
              <input
                aria-label={t("title")}
                autoFocus
                maxLength={200}
                onChange={(event) =>
                  setEditor({ ...editor, title: event.target.value })
                }
                placeholder={t("title")}
                value={editor.title}
              />
              <textarea
                aria-label={t("content")}
                maxLength={50_000}
                onChange={(event) =>
                  setEditor({ ...editor, content: event.target.value })
                }
                placeholder={t("content")}
                value={editor.content}
              />
              <div className="modal-actions">
                <button
                  className="button secondary"
                  onClick={() => setEditor(null)}
                  type="button"
                >
                  {t("cancel")}
                </button>
                <button className="button primary" disabled={saving} type="submit">
                  {saving ? <LoaderCircle className="spin" size={18} /> : t("save")}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </main>
  );
}
