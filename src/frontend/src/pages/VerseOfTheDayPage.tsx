import { Button } from "@/components/ui/button";
import { Check, Copy } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { VOTD_VERSES } from "../data/votdVerses";

function getDayOfYear(): number {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now.getTime() - start.getTime();
  const oneDay = 86400000;
  return Math.floor(diff / oneDay);
}

function getVerseForDay(dayOfYear: number) {
  const idx =
    (((dayOfYear - 1) % VOTD_VERSES.length) + VOTD_VERSES.length) %
    VOTD_VERSES.length;
  return VOTD_VERSES[idx];
}

function getTodayDate(): string {
  return new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function VerseOfTheDayPage() {
  const dayOfYear = getDayOfYear();
  const verse = getVerseForDay(dayOfYear);
  const [copied, setCopied] = useState(false);

  function handleShare() {
    const shareText = `"${verse.text}" — ${verse.ref}`;
    navigator.clipboard.writeText(shareText).then(() => {
      setCopied(true);
      toast.success("Verse copied to clipboard");
      setTimeout(() => setCopied(false), 2500);
    });
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 sm:px-8 sm:py-10">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="mb-8"
      >
        <div className="flex items-start gap-3 mb-2">
          <div className="flex-shrink-0 mt-1 w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path
                d="M12 2 L14 9 L21 9 L16 14 L18 21 L12 17 L6 21 L8 14 L3 9 L10 9 Z"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground leading-tight">
              Verse of the Day
            </h1>
            <p className="font-body text-muted-foreground mt-1 italic">
              {getTodayDate()}
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-5 flex items-center gap-3">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            width="14"
            height="14"
            fill="oklch(var(--primary))"
          >
            <path d="M12 2 L13.5 9 L21 9 L15 13.5 L17 21 L12 16.5 L7 21 L9 13.5 L3 9 L10.5 9 Z" />
          </svg>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        </div>
      </motion.div>

      {/* Main verse card */}
      <motion.div
        data-ocid="votd.card"
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: "relative",
          borderRadius: 16,
          overflow: "hidden",
          background: "oklch(var(--card))",
          boxShadow: "0 4px 32px rgba(0,0,0,0.08), 0 1px 4px rgba(0,0,0,0.05)",
        }}
      >
        {/* Gold border frame — ornate top bar */}
        <div
          style={{
            height: 4,
            background:
              "linear-gradient(to right, transparent, oklch(var(--primary)), #C9A84C, oklch(var(--primary)), transparent)",
          }}
        />

        {/* Corner ornaments */}
        <div
          style={{
            position: "absolute",
            top: 10,
            left: 10,
            color: "oklch(var(--primary))",
            opacity: 0.35,
          }}
        >
          <svg aria-hidden="true" viewBox="0 0 20 20" width="20" height="20">
            <path d="M2 2 L10 2 L2 10 Z" fill="currentColor" />
            <path
              d="M2 2 L2 8 M2 2 L8 2"
              stroke="currentColor"
              strokeWidth="1"
              fill="none"
            />
          </svg>
        </div>
        <div
          style={{
            position: "absolute",
            top: 10,
            right: 10,
            color: "oklch(var(--primary))",
            opacity: 0.35,
            transform: "scaleX(-1)",
          }}
        >
          <svg aria-hidden="true" viewBox="0 0 20 20" width="20" height="20">
            <path d="M2 2 L10 2 L2 10 Z" fill="currentColor" />
            <path
              d="M2 2 L2 8 M2 2 L8 2"
              stroke="currentColor"
              strokeWidth="1"
              fill="none"
            />
          </svg>
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 10,
            left: 10,
            color: "oklch(var(--primary))",
            opacity: 0.35,
            transform: "scaleY(-1)",
          }}
        >
          <svg aria-hidden="true" viewBox="0 0 20 20" width="20" height="20">
            <path d="M2 2 L10 2 L2 10 Z" fill="currentColor" />
            <path
              d="M2 2 L2 8 M2 2 L8 2"
              stroke="currentColor"
              strokeWidth="1"
              fill="none"
            />
          </svg>
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 10,
            right: 10,
            color: "oklch(var(--primary))",
            opacity: 0.35,
            transform: "scale(-1)",
          }}
        >
          <svg aria-hidden="true" viewBox="0 0 20 20" width="20" height="20">
            <path d="M2 2 L10 2 L2 10 Z" fill="currentColor" />
            <path
              d="M2 2 L2 8 M2 2 L8 2"
              stroke="currentColor"
              strokeWidth="1"
              fill="none"
            />
          </svg>
        </div>

        {/* Content */}
        <div className="px-8 sm:px-12 py-10 sm:py-14 text-center">
          {/* Day indicator */}
          <p className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground mb-6">
            Day {dayOfYear} of {VOTD_VERSES.length}
          </p>

          {/* Opening quote mark */}
          <div
            className="font-display text-7xl text-primary/20 leading-none select-none"
            aria-hidden
            style={{ marginBottom: -24, marginTop: -8 }}
          >
            "
          </div>

          {/* Verse text */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.5 }}
            className="font-display italic text-xl sm:text-2xl leading-relaxed text-foreground relative z-10 px-4"
            style={{ letterSpacing: "0.01em" }}
          >
            {verse.text}
          </motion.p>

          {/* Closing quote mark */}
          <div
            className="font-display text-7xl text-primary/20 leading-none select-none mt-[-8px]"
            aria-hidden
            style={{ textAlign: "right" }}
          >
            "
          </div>

          {/* Decorative line */}
          <div className="flex items-center gap-4 my-6 px-8">
            <div className="flex-1 h-px bg-border/60" />
            <svg
              aria-hidden="true"
              viewBox="0 0 20 8"
              width="30"
              height="12"
              fill="none"
            >
              <path
                d="M0 4 Q5 0 10 4 Q15 8 20 4"
                stroke="oklch(var(--primary))"
                strokeWidth="1.5"
                fill="none"
                opacity="0.5"
              />
            </svg>
            <div className="flex-1 h-px bg-border/60" />
          </div>

          {/* Reference */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.4 }}
            className="font-body font-semibold text-base tracking-wide"
            style={{ color: "oklch(var(--primary))" }}
          >
            — {verse.ref}
          </motion.p>
          <p className="font-body text-xs text-muted-foreground mt-1 tracking-widest uppercase">
            King James Version
          </p>
        </div>

        {/* Bottom gold bar */}
        <div
          style={{
            height: 4,
            background:
              "linear-gradient(to right, transparent, oklch(var(--primary)), #C9A84C, oklch(var(--primary)), transparent)",
          }}
        />
      </motion.div>

      {/* Share button */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.3 }}
        className="flex justify-center mt-6"
      >
        <Button
          onClick={handleShare}
          data-ocid="votd.share.button"
          className="gap-2 font-body"
          variant="outline"
          size="lg"
        >
          {copied ? (
            <Check className="h-4 w-4 text-green-600" />
          ) : (
            <Copy className="h-4 w-4" />
          )}
          {copied ? "Copied!" : "Copy to Clipboard"}
        </Button>
      </motion.div>

      {/* Calendar strip — show adjacent days */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.55, duration: 0.4 }}
        className="mt-12"
      >
        <p className="font-body text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground mb-4 text-center">
          Other Recent Verses
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[-2, -1, 1].map((offset) => {
            const d = dayOfYear + offset;
            const v = getVerseForDay(d);
            const label =
              offset === -2
                ? "2 days ago"
                : offset === -1
                  ? "Yesterday"
                  : "Tomorrow";
            return (
              <div
                key={offset}
                className="rounded-lg border border-border/60 p-4 bg-card/50"
              >
                <p className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-2">
                  {label}
                </p>
                <p className="font-body text-xs font-semibold text-primary mb-1">
                  {v.ref}
                </p>
                <p className="font-body text-sm text-foreground/80 italic leading-relaxed line-clamp-3">
                  "{v.text}"
                </p>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Footer */}
      <footer className="mt-16 pt-6 border-t border-border/50 text-center">
        <p className="font-body text-xs text-muted-foreground/60">
          © {new Date().getFullYear()}.{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-muted-foreground transition-colors"
          >
            Built with love using caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
