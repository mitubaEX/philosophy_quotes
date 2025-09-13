import React, { useEffect, useRef, useState } from 'react';
import DEFAULT_QUOTES from './quotes';

type Quote = { text: string; author: string };

export default function App() {
  const lastIndexRef = useRef<number>(-1);
  const [quotes, setQuotes] = useState<Quote[]>(DEFAULT_QUOTES);

  const randomIndexExcept = (except: number, len: number): number => {
    if (len <= 1) return 0;
    let idx = Math.floor(Math.random() * len);
    if (idx === except) {
      idx = (idx + 1 + Math.floor(Math.random() * (len - 1))) % len;
    }
    return idx;
  };

  const [index, setIndex] = useState<number>(() => {
    const hash = window.location.hash.slice(1);
    const idx = Number(hash);
    const len = DEFAULT_QUOTES.length;
    if (!Number.isNaN(idx) && idx >= 0 && idx < len) {
      lastIndexRef.current = idx;
      return idx;
    }
    const i = randomIndexExcept(-1, len);
    lastIndexRef.current = i;
    return i;
  });

  const [shownCount, setShownCount] = useState<number>(1);
  const [toastMsg, setToastMsg] = useState<string>("");
  const [toastVisible, setToastVisible] = useState<boolean>(false);
  const toastTimer = useRef<number | null>(null);

  useEffect(() => {
    try {
      history.replaceState({}, "", `#${index}`);
    } catch (_) {
      // ignore
    }
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, [index]);

  // 外部の quotes.json があれば読み込んで上書き
  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch('/quotes.json', { cache: 'no-cache' });
        if (!res.ok) return; // ない場合はデフォルトのまま
        const data = await res.json();
        if (Array.isArray(data)) {
          const normalized: Quote[] = data
            .map((q) => ({ text: q.text ?? q.quote ?? '', author: q.author ?? '' }))
            .filter((q) => typeof q.text === 'string' && q.text && typeof q.author === 'string' && q.author);
          if (normalized.length > 0) {
            setQuotes(normalized);
            // 現在の index が範囲外にならないよう補正
            setIndex((prev) => (prev >= normalized.length ? 0 : prev));
          }
        }
      } catch {
        // ignore: 外部ファイルなし/パース失敗など
      }
    };
    void load();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === "Space") {
        e.preventDefault();
        showNext();
      } else if (e.key && e.key.toLowerCase() === "c") {
        void copyCurrent();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const showNext = () => {
    const next = randomIndexExcept(lastIndexRef.current, quotes.length);
    lastIndexRef.current = next;
    setIndex(next);
    setShownCount((c) => c + 1);
  };

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setToastVisible(true);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToastVisible(false), 1600);
  };

  const copyCurrent = async () => {
    const text = quotes[index]?.text;
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      showToast("コピーしました");
    } catch (_) {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        showToast("コピーしました");
      } catch {
        showToast("コピーできませんでした");
      }
    }
  };

  return (
    <main className="container">
      <header className="header">
        <h1>philosophy quotes</h1>
        <p className="subtitle">実在の哲学者の名言をランダム表示</p>
      </header>

      <section className="card" aria-live="polite" aria-atomic="true">
        <div className="word">{quotes[index]?.text ?? ''}</div>
        <div className="meta">
          <span className="author">— {quotes[index]?.author ?? ''}</span>
        </div>
        <div className="meta"><span className="counter" title="表示回数">#{shownCount}</span></div>
      </section>

      <div className="actions">
        <button className="btn primary" aria-label="次の言葉" onClick={showNext}>
          次の言葉
        </button>
        <button className="btn" aria-label="コピー" onClick={copyCurrent}>
          コピー
        </button>
      </div>

      <footer className="footer">
        <small>キーボード: [Space] 次の言葉 / [c] コピー</small>
      </footer>

      <div className={`toast${toastVisible ? " show" : ""}`} role="status" aria-live="polite">
        {toastMsg}
      </div>
    </main>
  );
}
