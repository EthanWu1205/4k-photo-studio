import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { useQuery } from "@tanstack/react-query";
import { SafeAreaTopScrim } from "@hatch/space-sdk/client";
import { api } from "./api";
const ethanBefore = new URL("./assets/placeholder.svg", import.meta.url).href;
const ethanAfter = new URL("./assets/placeholder.svg", import.meta.url).href;
const refBefore = new URL("./assets/placeholder.svg", import.meta.url).href;
const refAfter = new URL("./assets/placeholder.svg", import.meta.url).href;

const PROMPT = "Ultra-high-resolution 4K enhancement based strictly on the provided reference image. Absolute fidelity to original facial anatomy, proportions, and identity. Preserve expression, gaze, pose, camera angle, framing, and perspective with zero deviation. Clothing, hair, skin, and background elements must remain unchanged in structure, placement, and design. Recover fine-grain detail with natural realism. Enhance pores, fine lines, hair strands, eyelashes, fabric weave, seams, and material edges without introducing stylization. Maintain original color science, white balance, and tonal relationships exactly as captured. Lighting direction, intensity, contrast, and shadow behavior must match the source image precisely, with only improved clarity and expanded dynamic range. No relighting, no reshaping. Remove any grain, apply controlled sharpening with high-frequency detail reconstruction. Remove compression artifacts and noise while retaining authentic texture. No smoothing, no plastic skin, no artificial gloss. Facial features must remain consistent across the entire image with coherent anatomy and clean, stable edges. Negative constraints: no warping, no facial drift, no added or missing anatomy, no altered hands, no distortions, no perspective shift, no text or graphics, no hallucinated detail, no stylized rendering. Output must read as a true-to-life, photorealistic upscale that matches the reference exactly, only clearer, sharper, and higher resolution.";

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const els = root.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return ref;
}

function Compare({ before, after, beforeAlt, afterAlt, tall }: {
  before: string; after: string; beforeAlt: string; afterAlt: string; tall?: boolean;
}) {
  const [pos, setPos] = useState(50);
  return (
    <div className={`relative w-full overflow-hidden rounded-[var(--radius)] bg-[#222] select-none ${tall ? "aspect-[3/4] sm:aspect-[4/5]" : "aspect-square"}`}>
      <img src={after} alt={afterAlt} className="absolute inset-0 h-full w-full object-cover" draggable={false} />
      <img src={before} alt={beforeAlt} draggable={false}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} />
      <span className="absolute left-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-xs font-medium text-white">Before</span>
      <span className="absolute right-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-xs font-medium text-white">After</span>
      <div aria-hidden className="absolute inset-y-0 w-[2px] bg-white/90 shadow-[0_0_12px_rgba(0,0,0,.45)]" style={{ left: `calc(${pos}% - 1px)` }} />
      <div aria-hidden className="absolute top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-base font-bold text-[#222] shadow-lg"
        style={{ left: `${pos}%`, background: "var(--shoe)" }}>⇔</div>
      <input type="range" min={0} max={100} value={pos} aria-label="Compare before and after — drag to reveal"
        onChange={(e) => setPos(Number(e.target.value))}
        className="compare absolute inset-0 h-full w-full cursor-ew-resize" />
    </div>
  );
}

function CopyPrompt({ label }: { label: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  async function copy() {
    try { await navigator.clipboard.writeText(PROMPT); }
    catch {
      const ta = document.createElement("textarea");
      ta.value = PROMPT; document.body.appendChild(ta); ta.select();
      document.execCommand("copy"); ta.remove();
    }
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1500);
  }
  return (
    <button type="button" onClick={copy} aria-live="polite"
      className="min-h-11 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--on-accent)] active:scale-[.98] transition-transform">
      {copied ? "Copied ✓" : label}
    </button>
  );
}

export function App() {
  const rootRef = useReveal();
  const gallery = useQuery({ queryKey: ["gallery"], queryFn: () => api.listGallery({}) });
  const [preview, setPreview] = useState<string | null>(null);
  const [previewName, setPreviewName] = useState("");

  function onPick(e: ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    if (preview) URL.revokeObjectURL(preview);
    setPreview(URL.createObjectURL(f));
    setPreviewName(f.name);
  }

  const extra = gallery.data?.entries ?? [];

  return (
    <div ref={rootRef} className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <SafeAreaTopScrim backgroundColor="var(--bg)" />
      <main className="mx-auto w-full max-w-3xl px-4 pb-16 sm:px-6">
        <header className="pt-8 pb-5 reveal in">
          <p className="serif text-2xl leading-snug sm:text-3xl">
            Upload a photo in the side chat, get the same photo back in 4K.
          </p>
          <p className="mt-2 text-sm text-[var(--dim)]">
            Same face, same pose, same framing — just clearer. Drag the line on your photo to see it.
          </p>
        </header>

        <section aria-label="Your photo, before and after" className="reveal in">
          <Compare tall before={ethanBefore} after={ethanAfter}
            beforeAlt="Your original campus photo: white puffer jacket and yellow shoes under a bare winter tree"
            afterAlt="The same photo after the 4K effect: sharper bark, bricks and jacket, everything else unchanged" />
          <p className="mt-3 text-sm text-[var(--dim)]">
            Your campus photo, Dec 23. Your verdict: <span className="text-[var(--text)]">“it's a very useful tool and you did a very well.”</span>
          </p>
        </section>

        <section aria-label="How it works" className="reveal mt-12">
          <h2 className="serif text-lg">How it works</h2>
          <ol className="mt-4 space-y-4">
            {[
              ["1", "Upload in the 4K Photo Studio side chat", "Drop any photo there. That's where the enhancement actually runs — this page doesn't process photos."],
              ["2", "Muse runs the original prompt, word for word", "No rewriting, no extra style. The exact prompt below, every time."],
              ["3", "You get the 4K version back there", "Check it against the list at the bottom. Good ones land in the gallery here."],
            ].map(([n, t, d]) => (
              <li key={n} className="flex gap-4">
                <span className="serif text-xl leading-none text-[var(--brick)]">{n}</span>
                <div>
                  <p className="font-medium">{t}</p>
                  <p className="mt-0.5 text-sm text-[var(--dim)]">{d}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-8 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4">
            <p className="font-medium">Preview a photo here first</p>
            <p className="mt-1 text-sm text-[var(--dim)]">
              This only previews it and lets you copy the prompt — nothing is enhanced on this page.
              Send the photo in the side chat for the real 4K run.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <input type="file" accept="image/*" aria-label="Choose a photo to preview" onChange={onPick}
                className="max-w-full text-sm file:mr-3 file:min-h-11 file:cursor-pointer file:rounded-full file:border file:border-[var(--accent)] file:bg-transparent file:px-5 file:py-2.5 file:text-sm file:font-semibold file:text-[var(--accent)]" />
              <CopyPrompt label="Copy the prompt" />
            </div>
            {preview && (
              <figure className="mt-4">
                <img src={preview} alt={`Preview of ${previewName}`} className="max-h-80 w-full rounded-[var(--radius)] object-contain bg-black/5" />
                <figcaption className="mt-2 text-xs text-[var(--dim)]">{previewName} — preview only. Upload this in the side chat to get it in 4K.</figcaption>
              </figure>
            )}
          </div>
        </section>

        <section aria-label="The original prompt" className="reveal mt-12">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="serif text-lg">The original prompt</h2>
            <CopyPrompt label="Copy prompt" />
          </div>
          <p className="mt-1 text-sm text-[var(--dim)]">Word for word, the one from your screenshot. This is what runs on every upload.</p>
          <pre className="mt-4 whitespace-pre-wrap break-words rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4 font-mono text-[13px] leading-relaxed">{PROMPT}</pre>
        </section>

        <section aria-label="Gallery" className="reveal mt-12">
          <h2 className="serif text-lg">Gallery</h2>
          <div className="mt-5 space-y-10">
            <article>
              <Compare tall before={ethanBefore} after={ethanAfter}
                beforeAlt="Your original campus photo before enhancement"
                afterAlt="Your campus photo after the 4K effect" />
              <p className="mt-3 font-medium">Your campus photo</p>
              <p className="text-sm text-[var(--dim)]">Dec 23, 2026 · “it's a very useful tool and you did a very well”</p>
            </article>
            <article>
              <Compare before={refBefore} after={refAfter}
                beforeAlt="Reference test photo before: blurry full-body suit photo"
                afterAlt="Reference test photo after the 4K effect: sharp suit, same pose and framing" />
              <p className="mt-3 font-medium">Reference test — the blurry suit photo</p>
              <p className="text-sm text-[var(--dim)]">Dec 23, 2026 · First proof run, cropped from your screenshot. Honest flaw: the tie reads a bit navy.</p>
            </article>
            {extra.map((e) => (
              <article key={e.id}>
                {e.beforeUrl && e.afterUrl ? (
                  <Compare tall before={e.beforeUrl} after={e.afterUrl}
                    beforeAlt={`${e.title} before enhancement`} afterAlt={`${e.title} after the 4K effect`} />
                ) : e.afterUrl ? (
                  <img src={e.afterUrl} alt={`${e.title} after the 4K effect`} className="w-full rounded-[var(--radius)] object-cover" />
                ) : null}
                <p className="mt-3 font-medium">{e.title}</p>
                {(e.date || e.note) && <p className="text-sm text-[var(--dim)]">{[e.date, e.note].filter(Boolean).join(" · ")}</p>}
              </article>
            ))}
          </div>
          {gallery.isError && <p className="mt-4 text-sm text-[var(--brick)]">Couldn't load newer gallery entries just now — the two samples above are still here.</p>}
        </section>

        <section aria-label="Check the result" className="reveal mt-12">
          <h2 className="serif text-lg">Check every result</h2>
          <ul className="mt-4 space-y-2.5 text-[15px]">
            {["Same face, same expression — no drift", "Same pose and framing, nothing moved", "Skin looks like skin — no plastic smoothing", "Colors unchanged, just clearer", "No text, no graphics, nothing added"].map((t) => (
              <li key={t} className="flex gap-3">
                <span aria-hidden className="mt-0.5 text-[var(--accent)]">✓</span><span>{t}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-[var(--dim)]">If one of these fails, say so in the side chat and it gets re-run — that's the bar.</p>
        </section>
      </main>
    </div>
  );
}
