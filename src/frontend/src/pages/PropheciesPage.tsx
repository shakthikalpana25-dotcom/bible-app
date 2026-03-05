import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  CheckCircle2,
  ChevronDown,
  Clock,
  ScrollText,
  Star,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import {
  type CategoryFilter,
  type Prophecy,
  categories,
  prophecies,
} from "../data/propheciesData";

// ─── Status Tabs ──────────────────────────────────────────────────────────────
type StatusFilter = "all" | "fulfilled" | "awaiting";

// ─── Prophecy Card ────────────────────────────────────────────────────────────
function ProphecyCard({
  prophecy,
  index,
}: {
  prophecy: Prophecy;
  index: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const isFulfilled = prophecy.status === "fulfilled";

  return (
    <motion.article
      data-ocid={`prophecies.item.${index + 1}`}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.28, delay: index * 0.04 }}
      className={cn(
        "group rounded-xl border overflow-hidden transition-shadow duration-200",
        "hover:shadow-md",
        isFulfilled
          ? "border-emerald-200/70 bg-emerald-50/40 dark:border-emerald-900/40 dark:bg-emerald-950/20"
          : "border-amber-200/70 bg-amber-50/40 dark:border-amber-900/40 dark:bg-amber-950/20",
      )}
    >
      {/* Card header — always visible */}
      <button
        type="button"
        className="w-full text-left p-5 pb-4"
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
      >
        <div className="flex items-start gap-3">
          {/* Status icon */}
          <div
            className={cn(
              "flex-shrink-0 mt-0.5 w-8 h-8 rounded-full flex items-center justify-center",
              isFulfilled
                ? "bg-emerald-100 dark:bg-emerald-900/50"
                : "bg-amber-100 dark:bg-amber-900/50",
            )}
          >
            {isFulfilled ? (
              <CheckCircle2
                className="h-4 w-4 text-emerald-600 dark:text-emerald-400"
                strokeWidth={2}
              />
            ) : (
              <Clock
                className="h-4 w-4 text-amber-600 dark:text-amber-400"
                strokeWidth={2}
              />
            )}
          </div>

          {/* Main content */}
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              {/* Status badge */}
              <span
                className={cn(
                  "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold font-body",
                  isFulfilled
                    ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-300"
                    : "bg-amber-100 text-amber-700 dark:bg-amber-900/60 dark:text-amber-300",
                )}
              >
                {isFulfilled ? (
                  <CheckCircle2 className="h-3 w-3" />
                ) : (
                  <Star className="h-3 w-3" />
                )}
                {isFulfilled ? "Fulfilled" : "Awaiting"}
              </span>

              {/* Category badge */}
              <Badge
                variant="outline"
                className="text-xs font-body px-2 py-0.5 border-border/60 text-muted-foreground"
              >
                {prophecy.category}
              </Badge>
            </div>

            {/* Title */}
            <h3 className="font-display font-bold text-lg text-foreground leading-snug pr-6">
              {prophecy.title}
            </h3>

            {/* Prophetic ref preview */}
            <p className="font-body text-sm text-muted-foreground mt-0.5">
              {prophecy.propheticRef}
            </p>
          </div>

          {/* Chevron */}
          <ChevronDown
            className={cn(
              "flex-shrink-0 h-4 w-4 text-muted-foreground transition-transform duration-200 mt-1",
              expanded && "rotate-180",
            )}
          />
        </div>
      </button>

      {/* Expandable details */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            key="details"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div
              className={cn(
                "px-5 pb-5 pt-1 space-y-4 border-t",
                isFulfilled
                  ? "border-emerald-200/50 dark:border-emerald-900/30"
                  : "border-amber-200/50 dark:border-amber-900/30",
              )}
            >
              {/* Description */}
              <p className="font-body text-base text-foreground/85 leading-relaxed">
                {prophecy.description}
              </p>

              {/* Prophetic scripture */}
              <div
                className={cn(
                  "rounded-lg p-4 space-y-1.5",
                  isFulfilled
                    ? "bg-emerald-100/60 dark:bg-emerald-900/25"
                    : "bg-amber-100/60 dark:bg-amber-900/25",
                )}
              >
                <p className="font-body text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  The Prophecy
                </p>
                <blockquote className="font-body italic text-base text-foreground/90 leading-relaxed border-l-2 border-current pl-3 ml-1">
                  "{prophecy.propheticText}"
                </blockquote>
                <p
                  className={cn(
                    "font-body text-sm font-semibold",
                    isFulfilled
                      ? "text-emerald-700 dark:text-emerald-400"
                      : "text-amber-700 dark:text-amber-400",
                  )}
                >
                  — {prophecy.propheticRef}
                </p>
              </div>

              {/* Fulfillment (for fulfilled only) */}
              {isFulfilled &&
                (prophecy.fulfillmentRef || prophecy.fulfillmentNote) && (
                  <div className="rounded-lg p-4 space-y-3 bg-white/60 dark:bg-foreground/5 border border-emerald-200/50 dark:border-emerald-900/30">
                    {/* Fulfillment Scripture block — shown when fulfillmentText is present */}
                    {prophecy.fulfillmentText && (
                      <div className="space-y-1.5">
                        <p className="font-body text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          Fulfillment Scripture
                        </p>
                        <blockquote className="font-body italic text-base text-foreground/90 leading-relaxed border-l-2 border-emerald-400 dark:border-emerald-600 pl-3 ml-1">
                          "{prophecy.fulfillmentText}"
                        </blockquote>
                        {prophecy.fulfillmentRef && (
                          <p className="font-body text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                            — {prophecy.fulfillmentRef}
                          </p>
                        )}
                      </div>
                    )}

                    {/* Fulfillment note — historical context / commentary */}
                    {prophecy.fulfillmentNote && (
                      <div
                        className={cn(
                          "space-y-1",
                          prophecy.fulfillmentText &&
                            "pt-2 border-t border-emerald-200/40 dark:border-emerald-900/30",
                        )}
                      >
                        <p className="font-body text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          Fulfillment
                        </p>
                        <p className="font-body text-base text-foreground/85 leading-relaxed">
                          {prophecy.fulfillmentNote}
                        </p>
                        {/* Show fulfillmentRef here only if no fulfillmentText (avoid duplicate citation) */}
                        {!prophecy.fulfillmentText &&
                          prophecy.fulfillmentRef && (
                            <p className="font-body text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                              {prophecy.fulfillmentRef}
                            </p>
                          )}
                      </div>
                    )}
                  </div>
                )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}

// ─── Status Segmented Control ─────────────────────────────────────────────────
function StatusSegmentedControl({
  value,
  onChange,
  fulfilledCount,
  awaitingCount,
  totalCount,
}: {
  value: StatusFilter;
  onChange: (v: StatusFilter) => void;
  fulfilledCount: number;
  awaitingCount: number;
  totalCount: number;
}) {
  const options: {
    id: StatusFilter;
    label: string;
    count: number;
    activeClass: string;
    countClass: string;
  }[] = [
    {
      id: "all",
      label: "All",
      count: totalCount,
      activeClass: "bg-foreground text-background shadow-md",
      countClass: "bg-background/20 text-background",
    },
    {
      id: "fulfilled",
      label: "Fulfilled",
      count: fulfilledCount,
      activeClass: "bg-emerald-600 text-white shadow-md dark:bg-emerald-500",
      countClass: "bg-white/25 text-white",
    },
    {
      id: "awaiting",
      label: "Yet to be Fulfilled",
      count: awaitingCount,
      activeClass:
        "bg-amber-500 text-white shadow-md dark:bg-amber-400 dark:text-amber-950",
      countClass: "bg-white/25 text-white dark:text-amber-950/80",
    },
  ];

  return (
    <fieldset
      aria-label="Filter prophecies by fulfillment status"
      className="flex flex-col sm:flex-row gap-2 w-full border-none p-0 m-0"
    >
      {options.map((opt) => {
        const isActive = value === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            aria-pressed={isActive}
            data-ocid="prophecies.filter.tab"
            onClick={() => onChange(opt.id)}
            className={cn(
              "flex-1 flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl",
              "font-body font-semibold text-sm sm:text-base",
              "transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
              "border-2",
              isActive
                ? cn(opt.activeClass, "border-transparent scale-[1.02]")
                : cn(
                    "bg-muted/40 text-muted-foreground border-border/50",
                    "hover:bg-muted hover:text-foreground hover:border-border",
                    opt.id === "fulfilled" &&
                      "hover:border-emerald-300 hover:text-emerald-700 dark:hover:border-emerald-700 dark:hover:text-emerald-400",
                    opt.id === "awaiting" &&
                      "hover:border-amber-300 hover:text-amber-700 dark:hover:border-amber-700 dark:hover:text-amber-400",
                  ),
            )}
          >
            {/* Icon */}
            {opt.id === "fulfilled" && (
              <CheckCircle2
                className={cn(
                  "h-4 w-4 flex-shrink-0",
                  isActive
                    ? "text-white"
                    : "text-emerald-500 dark:text-emerald-500",
                )}
                strokeWidth={2}
              />
            )}
            {opt.id === "awaiting" && (
              <Clock
                className={cn(
                  "h-4 w-4 flex-shrink-0",
                  isActive
                    ? "text-white dark:text-amber-950"
                    : "text-amber-500 dark:text-amber-400",
                )}
                strokeWidth={2}
              />
            )}
            {opt.id === "all" && (
              <ScrollText
                className={cn(
                  "h-4 w-4 flex-shrink-0",
                  isActive ? "text-background" : "text-muted-foreground",
                )}
                strokeWidth={2}
              />
            )}

            {/* Label */}
            <span>{opt.label}</span>

            {/* Count badge */}
            <span
              className={cn(
                "inline-flex items-center justify-center min-w-[1.5rem] h-6 px-1.5 rounded-full text-xs font-bold",
                isActive
                  ? opt.countClass
                  : cn(
                      "bg-muted text-muted-foreground",
                      opt.id === "fulfilled" &&
                        "group-hover:bg-emerald-100 group-hover:text-emerald-700",
                      opt.id === "awaiting" &&
                        "group-hover:bg-amber-100 group-hover:text-amber-700",
                    ),
              )}
            >
              {opt.count}
            </span>
          </button>
        );
      })}
    </fieldset>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function PropheciesPage() {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [categoryFilter, setCategoryFilter] =
    useState<CategoryFilter>("All Categories");

  const fulfilledCount = prophecies.filter(
    (p) => p.status === "fulfilled",
  ).length;
  const awaitingCount = prophecies.filter(
    (p) => p.status === "awaiting",
  ).length;

  const filtered = prophecies.filter((p) => {
    const matchesStatus = statusFilter === "all" || p.status === statusFilter;
    const matchesCategory =
      categoryFilter === "All Categories" || p.category === categoryFilter;
    return matchesStatus && matchesCategory;
  });

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 sm:px-8 sm:py-10">
      {/* ── Page Header ── */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="mb-8"
      >
        <div className="flex items-start gap-3 mb-2">
          <div className="flex-shrink-0 mt-1 w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <ScrollText className="h-5 w-5 text-primary" strokeWidth={1.5} />
          </div>
          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground leading-tight">
              Biblical Prophecies
            </h1>
            <p className="font-body text-muted-foreground mt-1 italic">
              Prophecies foretold in Scripture — fulfilled and yet to come
            </p>
          </div>
        </div>

        {/* ── Stats Bar ── */}
        <div className="mt-6 grid grid-cols-3 gap-3">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.25 }}
            data-ocid="prophecies.fulfilled_count"
            className="rounded-xl border border-emerald-200/70 bg-emerald-50/60 dark:border-emerald-900/40 dark:bg-emerald-950/25 p-4 text-center"
          >
            <p className="font-display text-2xl sm:text-3xl font-bold text-emerald-700 dark:text-emerald-400">
              {fulfilledCount}
            </p>
            <p className="font-body text-xs sm:text-sm text-emerald-600/80 dark:text-emerald-500 mt-0.5">
              Fulfilled
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15, duration: 0.25 }}
            data-ocid="prophecies.awaiting_count"
            className="rounded-xl border border-amber-200/70 bg-amber-50/60 dark:border-amber-900/40 dark:bg-amber-950/25 p-4 text-center"
          >
            <p className="font-display text-2xl sm:text-3xl font-bold text-amber-700 dark:text-amber-400">
              {awaitingCount}
            </p>
            <p className="font-body text-xs sm:text-sm text-amber-600/80 dark:text-amber-500 mt-0.5">
              Awaiting
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.25 }}
            className="rounded-xl border border-border bg-muted/30 p-4 text-center"
          >
            <p className="font-display text-2xl sm:text-3xl font-bold text-foreground">
              {prophecies.length}
            </p>
            <p className="font-body text-xs sm:text-sm text-muted-foreground mt-0.5">
              Total
            </p>
          </motion.div>
        </div>

        <div className="mt-6 h-px bg-border" />
      </motion.div>

      {/* ── Primary Status Filter — Large Segmented Control ── */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.25 }}
        className="mb-5"
      >
        <p className="font-body text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2.5">
          Filter by Status
        </p>
        <StatusSegmentedControl
          value={statusFilter}
          onChange={setStatusFilter}
          fulfilledCount={fulfilledCount}
          awaitingCount={awaitingCount}
          totalCount={prophecies.length}
        />
      </motion.div>

      {/* ── Category Filter Pills ── */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.25 }}
        className="flex flex-wrap gap-2 mb-6"
      >
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            data-ocid="prophecies.category.tab"
            onClick={() => setCategoryFilter(cat)}
            className={cn(
              "px-3 py-1 rounded-full font-body text-xs font-medium border transition-all duration-150",
              categoryFilter === cat
                ? "bg-accent text-accent-foreground border-accent/50 shadow-sm"
                : "border-border/60 text-muted-foreground hover:border-border hover:text-foreground bg-transparent",
            )}
          >
            {cat}
          </button>
        ))}
      </motion.div>

      {/* ── Results count ── */}
      <p className="font-body text-xs text-muted-foreground mb-4">
        Showing {filtered.length} of {prophecies.length} prophecies
      </p>

      {/* ── Card List ── */}
      <AnimatePresence mode="popLayout">
        {filtered.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-20 text-center gap-4"
            data-ocid="prophecies.empty_state"
          >
            <ScrollText
              className="h-12 w-12 text-muted-foreground/25"
              strokeWidth={1}
            />
            <p className="font-display text-xl text-muted-foreground">
              No prophecies match this filter
            </p>
            <button
              type="button"
              className="font-body text-sm text-primary hover:underline"
              onClick={() => {
                setStatusFilter("all");
                setCategoryFilter("All Categories");
              }}
            >
              Clear filters
            </button>
          </motion.div>
        ) : (
          <div className="space-y-3">
            {filtered.map((prophecy, idx) => (
              <ProphecyCard key={prophecy.id} prophecy={prophecy} index={idx} />
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* ── Footer ── */}
      <footer className="mt-16 py-6 border-t border-border text-center">
        <p className="font-body text-xs text-muted-foreground">
          © {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline text-primary/70"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
