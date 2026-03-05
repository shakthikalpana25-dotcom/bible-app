import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { X } from "lucide-react";
import { useState } from "react";

const BLESSINGS = [
  {
    verse:
      "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.",
    ref: "John 3:16",
  },
  {
    verse: "I can do all things through Christ who strengthens me.",
    ref: "Philippians 4:13",
  },
  {
    verse: "The Lord is my shepherd; I shall not want.",
    ref: "Psalm 23:1",
  },
  {
    verse:
      "Trust in the Lord with all your heart and lean not on your own understanding; in all your ways submit to him, and he will make your paths straight.",
    ref: "Proverbs 3:5–6",
  },
  {
    verse:
      "For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future.",
    ref: "Jeremiah 29:11",
  },
  {
    verse: "Be still, and know that I am God.",
    ref: "Psalm 46:10",
  },
  {
    verse:
      "Come to me, all you who are weary and burdened, and I will give you rest.",
    ref: "Matthew 11:28",
  },
  {
    verse:
      "The Lord bless you and keep you; the Lord make his face shine on you and be gracious to you; the Lord turn his face toward you and give you peace.",
    ref: "Numbers 6:24–26",
  },
  {
    verse:
      "And we know that in all things God works for the good of those who love him, who have been called according to his purpose.",
    ref: "Romans 8:28",
  },
  {
    verse:
      "Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God.",
    ref: "Philippians 4:6",
  },
  {
    verse:
      "The Lord is close to the brokenhearted and saves those who are crushed in spirit.",
    ref: "Psalm 34:18",
  },
  {
    verse:
      "Have I not commanded you? Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.",
    ref: "Joshua 1:9",
  },
  {
    verse: "Cast all your anxiety on him because he cares for you.",
    ref: "1 Peter 5:7",
  },
  {
    verse:
      "But those who hope in the Lord will renew their strength. They will soar on wings like eagles; they will run and not grow weary, they will walk and not be faint.",
    ref: "Isaiah 40:31",
  },
  {
    verse:
      "The peace of God, which transcends all understanding, will guard your hearts and your minds in Christ Jesus.",
    ref: "Philippians 4:7",
  },
  {
    verse: "God is our refuge and strength, an ever-present help in trouble.",
    ref: "Psalm 46:1",
  },
  {
    verse:
      "Ask and it will be given to you; seek and you will find; knock and the door will be opened to you.",
    ref: "Matthew 7:7",
  },
  {
    verse:
      "Even though I walk through the darkest valley, I will fear no evil, for you are with me; your rod and your staff, they comfort me.",
    ref: "Psalm 23:4",
  },
  {
    verse:
      "Love is patient, love is kind. It does not envy, it does not boast, it is not proud.",
    ref: "1 Corinthians 13:4",
  },
  {
    verse: "Give thanks to the Lord, for he is good; his love endures forever.",
    ref: "Psalm 107:1",
  },
];

function randomIndex(exclude?: number): number {
  let idx = Math.floor(Math.random() * BLESSINGS.length);
  if (exclude !== undefined && BLESSINGS.length > 1) {
    while (idx === exclude) {
      idx = Math.floor(Math.random() * BLESSINGS.length);
    }
  }
  return idx;
}

interface BlessingPopupProps {
  open: boolean;
  onClose: () => void;
}

export default function BlessingPopup({ open, onClose }: BlessingPopupProps) {
  const [blessingIdx, setBlessingIdx] = useState(() => randomIndex());

  const blessing = BLESSINGS[blessingIdx];

  function handleAnother() {
    setBlessingIdx((prev) => randomIndex(prev));
  }

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        className="max-w-md blessing-dialog p-0 overflow-hidden border-blessing shadow-blessing"
        data-ocid="blessing.dialog"
      >
        {/* Decorative top band */}
        <div className="blessing-header-band flex flex-col items-center pt-6 pb-4 px-6 gap-1">
          <div className="text-3xl mb-1 select-none">✝</div>
          <DialogHeader>
            <DialogTitle className="text-center font-display text-xl text-blessing-title tracking-wide">
              A Blessing For You
            </DialogTitle>
          </DialogHeader>
        </div>

        {/* Verse area */}
        <div className="blessing-body px-7 py-5 flex flex-col items-center gap-4">
          <div className="w-12 h-px bg-blessing-divider" />
          <p className="font-display italic text-[1.15rem] leading-relaxed text-blessing-verse text-center transition-all duration-300">
            "{blessing.verse}"
          </p>
          <p className="font-body text-sm font-semibold text-blessing-ref tracking-wide mt-1">
            — {blessing.ref}
          </p>
          <div className="w-12 h-px bg-blessing-divider" />
        </div>

        {/* Actions */}
        <div className="blessing-footer px-6 pb-6 flex flex-col gap-2 items-center">
          <Button
            className="blessing-another-btn w-full font-body gap-2"
            onClick={handleAnother}
            data-ocid="blessing.another_button"
          >
            ✨ Another Blessing
          </Button>
          <Button
            variant="ghost"
            className="w-full font-body text-blessing-close gap-1.5 hover:text-blessing-close"
            onClick={onClose}
            data-ocid="blessing.close_button"
          >
            <X className="h-3.5 w-3.5" />
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
