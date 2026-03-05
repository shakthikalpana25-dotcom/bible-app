import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { useNavigate } from "@tanstack/react-router";
import {
  ChevronDown,
  ChevronRight,
  PanelLeft,
  PanelLeftClose,
} from "lucide-react";
import { useState } from "react";
import { ALL_BOOKS } from "../bibleData";
import { useReader } from "../context/ReaderContext";

interface BookItemProps {
  name: string;
  chapterCount: number;
  index: number;
}

function BookItem({ name, chapterCount, index }: BookItemProps) {
  const { book: currentBook, chapter: currentChapter, navigate } = useReader();
  const router = useNavigate();
  const [expanded, setExpanded] = useState(name === currentBook);
  const isActive = currentBook === name;

  const ocid = `sidebar.book.item.${index + 1}`;

  return (
    <div>
      <button
        type="button"
        className={cn(
          "w-full flex items-center justify-between px-3 py-1.5 text-sm font-body text-left rounded-sm transition-colors",
          "hover:bg-accent hover:text-accent-foreground",
          isActive && "bg-accent text-accent-foreground font-semibold",
        )}
        onClick={() => setExpanded((e) => !e)}
        data-ocid={ocid}
        aria-expanded={expanded}
      >
        <span className="truncate">{name}</span>
        {expanded ? (
          <ChevronDown className="h-3 w-3 flex-shrink-0 text-muted-foreground" />
        ) : (
          <ChevronRight className="h-3 w-3 flex-shrink-0 text-muted-foreground" />
        )}
      </button>

      {expanded && (
        <div className="pl-3 pb-1">
          <div className="flex flex-wrap gap-1 py-1">
            {Array.from({ length: chapterCount }, (_, i) => i + 1).map((c) => (
              <button
                type="button"
                key={c}
                className={cn(
                  "w-7 h-7 text-xs rounded font-body transition-colors",
                  "hover:bg-primary hover:text-primary-foreground",
                  isActive && currentChapter === c
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground",
                )}
                onClick={() => {
                  navigate(name, c);
                  router({ to: "/" });
                }}
                aria-label={`${name} chapter ${c}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  const oldTestament = ALL_BOOKS.filter((b) => b.testament === "old");
  const newTestament = ALL_BOOKS.filter((b) => b.testament === "new");

  if (collapsed) {
    return (
      <aside className="border-r border-border bg-sidebar flex flex-col items-center py-3 w-10 flex-shrink-0">
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 text-muted-foreground hover:text-foreground"
          onClick={() => setCollapsed(false)}
          aria-label="Open sidebar"
        >
          <PanelLeft className="h-4 w-4" />
        </Button>
      </aside>
    );
  }

  return (
    <aside className="border-r border-border bg-sidebar flex flex-col w-56 flex-shrink-0 hidden sm:flex">
      <div className="flex items-center justify-between px-3 py-2.5 border-b border-border">
        <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground font-body">
          Books
        </span>
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 text-muted-foreground hover:text-foreground"
          onClick={() => setCollapsed(true)}
          aria-label="Collapse sidebar"
        >
          <PanelLeftClose className="h-3.5 w-3.5" />
        </Button>
      </div>

      <ScrollArea
        className="flex-1 sidebar-scrollbar"
        data-ocid="sidebar.book_list"
      >
        <div className="p-2 space-y-4">
          {/* Old Testament */}
          <div>
            <div className="px-2 py-1 mb-1">
              <span className="text-[10px] font-display font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                Old Testament
              </span>
            </div>
            <div className="space-y-0.5">
              {oldTestament.map((book, i) => (
                <BookItem
                  key={book.name}
                  name={book.name}
                  chapterCount={book.chapterCount}
                  index={i}
                />
              ))}
            </div>
          </div>

          {/* New Testament */}
          <div>
            <div className="px-2 py-1 mb-1">
              <span className="text-[10px] font-display font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                New Testament
              </span>
            </div>
            <div className="space-y-0.5">
              {newTestament.map((book, i) => (
                <BookItem
                  key={book.name}
                  name={book.name}
                  chapterCount={book.chapterCount}
                  index={oldTestament.length + i}
                />
              ))}
            </div>
          </div>
        </div>
      </ScrollArea>
    </aside>
  );
}
