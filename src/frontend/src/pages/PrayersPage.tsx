import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

interface Prayer {
  title: string;
  text: string;
}

interface PrayerCategory {
  name: string;
  symbol: string; // SVG path or simple shape description
  description: string;
  prayers: Prayer[];
}

const PRAYER_CATEGORIES: PrayerCategory[] = [
  {
    name: "Praise",
    symbol: "praise",
    description: "Lifting up hearts in adoration to the Most High",
    prayers: [
      {
        title: "A Morning Song of Praise",
        text: `O Lord, our Lord, how excellent is Thy name in all the earth. As the dawn breaketh upon the hills and the dew yet resteth upon the tender grass, so my soul riseth early to magnify Thee.

Thou art the Author of all glory, the Sustainer of all breath, the eternal Fountain from which all goodness floweth. I stand in awe of Thee, not as a stranger before a gate, but as a child before a loving Father whose face is full of light.

Great is Thy faithfulness, O God my Father. Morning by morning new mercies I behold. Let the heavens declare Thy righteousness, and let my lips be the instrument wherewith Thy praises are carried upon the wind.

I praise Thee for Thy power that shapeth the mountains, for Thy gentleness that tendeth the sparrow, for Thy wisdom that ordereth the stars in their courses. There is none like Thee. There shall be none like Thee.

Receive, O Lord, this imperfect offering of my praise, and let it ascend before Thy throne as incense, fragrant and holy. In the name of Thy Son, who taught me to pray. Amen.`,
      },
      {
        title: "In Awe of Thy Majesty",
        text: `Holy, holy, holy art Thou, Lord God Almighty, which wast, and art, and art to come. The seraphim veil their faces in Thy presence, and the foundations of heaven trembleth at Thy voice, yet Thou dost stoop to hear the prayer of dust and ashes.

I praise Thee that Thou art sovereign over every shadow, every sorrow, every stone. No circumstance lieth beyond the reach of Thy right hand. No night is too dark for Thy light to pierce.

Thou art worthy, O Lord, to receive glory and honour and power: for Thou hast created all things, and for Thy pleasure they are and were created.

Let this moment be consecrated wholly to Thy praise. Let the meditation of my heart be acceptable in Thy sight, O Lord, my Strength and my Redeemer. Amen.`,
      },
    ],
  },
  {
    name: "Forgiveness",
    symbol: "forgive",
    description: "Seeking mercy and cleansing from the Father of grace",
    prayers: [
      {
        title: "A Penitent's Plea",
        text: `Have mercy upon me, O God, according to Thy lovingkindness: according unto the multitude of Thy tender mercies blot out my transgressions. Wash me throughly from mine iniquity, and cleanse me from my sin.

I come before Thee not with excuses fashioned to preserve my pride, but stripped of all pretense, acknowledging the weight of that which I have done and that which I have left undone. Against Thee, Thee only, have I sinned, and done this evil in Thy sight.

Yet I remember that Thy mercy endureth for ever, that the blood of Thy Son speaketh better things than the blood of Abel, that there is therefore now no condemnation to them which are in Christ Jesus.

Restore unto me the joy of Thy salvation; and uphold me with Thy free spirit. Let me not carry the burden of yesterday into tomorrow, for Thou hast cast my sins into the depths of the sea. Grant me the grace to believe what Thou hast declared: that I am forgiven, washed, and beloved.

Create in me a clean heart, O God; and renew a right spirit within me. Amen.`,
      },
      {
        title: "For Grace to Forgive Others",
        text: `Lord, as Thou hast forgiven me a debt I could never repay, so teach me to forgive those who have trespassed against me. This is not easy for flesh and blood to do; it is a work that only Thy Spirit can accomplish in the chambers of a wounded heart.

I bring before Thee now those who have injured me. I release my claim upon justice and lay it at Thy feet, knowing that vengeance belongeth unto Thee, and that Thou art a righteous Judge who shall make all things right.

Dissolve the bitterness that hath taken root, lest it defile many. Replace it with the fruit of compassion, the oil of understanding, the patience that thinketh no evil.

May I walk in the freedom that forgiveness bringeth, unshackled from the prison of resentment. For Thy mercies sake, make me merciful. Amen.`,
      },
      {
        title: "Returning from Far Countries",
        text: `Father, I have wandered from Thy paths. Like the prodigal, I have spent the inheritance of Thy grace in riotous living of the soul — in pride, in neglect, in the worship of lesser things.

Yet even now I arise and come to Thee, not as a son deserving a son's welcome, but hoping only for the smallest measure of Thy mercy. And I find, as always, that Thou hast been watching the road, and Thou runnest to meet me, and Thy love is not diminished by my distance.

Clothe me again in the righteousness of Thy Son. Restore me to the table of fellowship. Let the music of Thy presence fill the rooms of my soul once more. I am home, O Lord. I am home. Amen.`,
      },
    ],
  },
  {
    name: "Healing",
    symbol: "healing",
    description: "Trusting the Great Physician with body, mind, and spirit",
    prayers: [
      {
        title: "When the Body Is Broken",
        text: `O Lord, Thou who didst go about doing good and healing all manner of sickness and all manner of disease among the people, I come to Thee in my weakness. My body beareth the marks of this fallen world, and I am weary.

Thou art Jehovah-Rapha, the Lord who healeth. I believe this with all my heart, though the evidence of my senses saith otherwise. Let my faith stand, not upon what I feel, but upon what Thou hast declared.

If it be Thy will, stretch forth Thy hand and make me whole. If the path of healing lieth through suffering awhile, grant me the grace of Job, who said: Though He slay me, yet will I trust in Him.

Touch this body fashioned by Thy hands. Let health and vitality return. Let every medicine and every physician be blessed of Thee and made an instrument of Thy restoring work. And through all things, let me emerge with a deeper knowledge of the One who was wounded for our transgressions and bruised for our iniquities. Amen.`,
      },
      {
        title: "For Healing of the Soul",
        text: `Thou knowest, O Lord, that the deepest wounds are not always those the eye can see. There are chambers of the soul that groan with old griefs, with memories that will not lie still, with fears that rise in the watches of the night.

I bring to Thee the hidden places. I open the doors I have long kept shut, and I ask Thee to enter in and dwell there. Bring Thy healing light into every corner where darkness hath crept.

Let not these wounds define me. Let them instead become the very places where Thy strength is made perfect in weakness. Make of my scars a testimony, that others might see what the Lord hath done and take courage.

Bind up my broken heart, O Lord. Release me from captivity. Anoint me with the oil of joy instead of mourning. Amen.`,
      },
    ],
  },
  {
    name: "Protection",
    symbol: "protection",
    description: "Sheltering under the wings of the Almighty",
    prayers: [
      {
        title: "He That Dwelleth in the Secret Place",
        text: `He that dwelleth in the secret place of the most High shall abide under the shadow of the Almighty. This is my dwelling place, O Lord. This is where I take my stand.

I put on the whole armour of Thee my God: truth like a girdle about my loins, righteousness as a breastplate, my feet shod with the preparation of the gospel of peace, the shield of faith, the helmet of salvation, the sword of the Spirit.

I plead the blood of the Lamb over my going out and my coming in. Let no weapon formed against me prosper. Let no snare of the enemy find footing in my life. Set Thy angels charge over me, to keep me in all my ways.

I am not ignorant of the adversary's devices, but neither am I afraid, for greater is He that is in me than he that is in the world. I rest secure in Thy shadow. Lead me safely home. Amen.`,
      },
      {
        title: "For My Family and Loved Ones",
        text: `Father, I lift before Thy throne those whom Thou hast given me to love. Guard them as the apple of Thine eye; hide them under the shadow of Thy wings.

Keep them from the snares of the world, the seductions of the flesh, the wiles of the wicked one. Surround them with Thy goodness as a shield. Let Thy peace stand sentinel at the gates of their hearts and minds.

Where they are unaware of the dangers about them, let Thine eyes watch over them. Where they wander, draw them back. Where they are afraid, let Thy perfect love cast out fear.

Bring them home to Thee, O Lord, and let not one of those whom Thou hast given me be lost. For Thy name's sake. Amen.`,
      },
    ],
  },
  {
    name: "Guidance",
    symbol: "guidance",
    description: "Seeking the lamp of wisdom on the path ahead",
    prayers: [
      {
        title: "A Prayer for the Way Forward",
        text: `Lord, I know not what this day holdeth, nor what the months to come shall bring. The path before me is obscured, and I am sorely in need of a lantern.

Thou art the Way, the Truth, and the Life. Not a way among many ways, but the Way. I ask Thee to be my compass, my North Star, the pattern by which I cut the cloth of my decisions.

Where two paths lie before me, grant me discernment. Where counsel is needed, send it to me by Thy providential hand. Let me not lean upon my own understanding, which is but a candle in a vast night, but in all my ways acknowledge Thee, that Thou mightest direct my steps.

Make my ear attentive to Thy voice, that when I turn to the right hand or to the left, I might hear a word behind me saying: This is the way, walk ye in it. Amen.`,
      },
      {
        title: "For Wisdom in Daily Life",
        text: `If any of us lacketh wisdom, let him ask of God, who giveth to all men liberally and upbraideth not. Lord, I ask. I ask with all the earnestness of a man who knoweth that he hath seen the limits of his own counsel.

Grant me the wisdom of Solomon for the decisions that lie before me this day. Not the cleverness of this world, which cometh to nought, but the wisdom that is from above, which is first pure, then peaceable, gentle, and easy to be intreated, full of mercy and good fruits.

Let me think before I speak. Let me listen before I act. Let me consider the other before I consider myself. Let every choice be made in the light of eternity.

Thy word is a lamp unto my feet and a light unto my path. Let me walk in it. Amen.`,
      },
    ],
  },
  {
    name: "Gratitude",
    symbol: "gratitude",
    description: "Counting the innumerable mercies of the Lord",
    prayers: [
      {
        title: "For Mercies Without Number",
        text: `O Lord, were I to count Thy blessings, they would outnumber the sand of the sea. Yet how often do I pass through this day without pausing at the altar of gratitude.

I thank Thee for life itself, that strange and wondrous gift I did nothing to earn. I thank Thee for the light that comes through windows, for the bread that sustains the body, for the voice of a friend, for the laughter of children, for the quiet of the night.

I thank Thee for the mercies that are new every morning — that yesterday's failures need not define today, that Thy compassions fail not, that Thy faithfulness is great.

I thank Thee for the gift that comprehendeth all gifts: Thy Son, given for us, in whom every spiritual blessing in heavenly places is ours. May I never take this lightly.

Bless the Lord, O my soul, and forget not all His benefits. Amen.`,
      },
      {
        title: "Thanksgiving After Difficulty",
        text: `Lord, I have passed through the valley, and I stand now on the other side. What I could not see in the darkness was that Thou wast there, working in ways invisible to mortal sight.

I thank Thee for the trial that taught me to trust. I thank Thee for the absence of what I prayed for, which proved in time to be mercy. I thank Thee for the unanswered prayers that were answered differently, and better.

Thou hast turned my mourning into dancing. Thou hast put off my sackcloth and girded me with gladness. Let not my heart grow forgetful of what the Lord hath done lest I return to taking His goodness for granted.

I am Thy grateful servant, a debtor to grace, an heir of mercy. Let my life be a continual song of thanks. Amen.`,
      },
    ],
  },
  {
    name: "Strength",
    symbol: "strength",
    description: "Drawing from the inexhaustible wellspring of divine power",
    prayers: [
      {
        title: "In the Hour of Weakness",
        text: `Lord, I confess that I am weary. The burden of this season hath bowed me low, and I come to Thee in the full disclosure of my frailty, hiding nothing.

Yet I have heard Thy promise: they that wait upon the Lord shall renew their strength; they shall mount up with wings as eagles; they shall run and not be weary; they shall walk and not faint. I stand upon this word.

Do in me what I cannot do for myself. Let the strength that raised Thy Son from the dead work mightily in this earthen vessel. I am weak, but Thou art strong.

I will not look to my own resources, which are spent. I will look to Thee, the inexhaustible Fountain. Uphold me with Thy righteous right hand and let me find in this very weakness the glory of Thy grace. Amen.`,
      },
      {
        title: "Courage for the Hard Days",
        text: `Have I not commanded thee? Be strong and courageous. These are Thy words, O Lord, and I cling to them as a man in the current clingeth to a rock.

I will not be afraid, for Thou art with me. I will not be dismayed, for Thou art my God. Thou wilt strengthen me; yea, Thou wilt help me; yea, Thou wilt uphold me with the right hand of Thy righteousness.

Give me the courage to face what lies before me this day — the difficult conversation, the fearful prognosis, the uncertain future. Let me not shrink back, but having done all, to stand.

The eternal God is my refuge, and underneath are the everlasting arms. I lean upon them now. Amen.`,
      },
    ],
  },
  {
    name: "Peace",
    symbol: "peace",
    description: "Resting in the peace that passeth all understanding",
    prayers: [
      {
        title: "When the Heart Is Troubled",
        text: `Peace I leave with thee, my peace I give unto thee: not as the world giveth, give I unto thee. Let not your heart be troubled, neither let it be afraid. These are Thy own words, Lord Jesus, and I speak them back to Thee as a child speaks a promise returned.

The world rages. The news giveth no comfort. Uncertainty circleth overhead like a bird of prey. And yet — Thou art the Lord of every storm, and Thou canst say to the sea of my soul: Peace, be still.

I do not ask that the storm be taken away. I ask only for Thy presence within it. Let the peace that passeth all understanding garrison my heart and mind through Christ Jesus.

Still the tempest. Still my hands that tremble. Still my thoughts that race. Let me rest in the knowledge that Thou art in the boat with me, and Thou sleepest only to show me that there is nothing to fear. Amen.`,
      },
      {
        title: "For Stillness in a Noisy World",
        text: `Be still, and know that I am God. O Lord, in a world of perpetual clamour, teach me the holy discipline of stillness.

Silence my anxious thoughts. Quiet the voices that shout for attention. Let me hear, beneath the noise of this hurried age, the still small voice that speaketh truth.

I need not strive. I need not perform. I need not earn what Thou hast already freely given. Let me lay down my striving and receive the rest that Thou hast promised to the heavy laden.

Let Thy shalom — that deep, full, unbroken peace — permeate every part of me: spirit, soul, and body. For Thou art the Prince of Peace, and where Thou reignest, there is rest. Amen.`,
      },
    ],
  },
  {
    name: "Family",
    symbol: "family",
    description: "Lifting the bonds of home and love before the Lord",
    prayers: [
      {
        title: "A Prayer for the Home",
        text: `Lord, let this house be more than timber and stone. Let it be a place where Thy presence is welcome, where grace is practised daily, where love is the language spoken most fluently.

Bless the bonds of this family. Where they have frayed through thoughtlessness or hurt, mend them with the thread of forgiveness. Where they are strong, let them grow stronger still.

Give parents the wisdom of Solomon and the patience of Job. Give children hearts inclined toward truth and feet that run from folly. Let the generations gathered under this roof see in each other the image of Thee.

As for me and my house, we will serve the Lord. Let this be more than a declaration; let it be the pattern of our days, the rhythm of our meals, the foundation of our rest. Amen.`,
      },
      {
        title: "For a Prodigal",
        text: `Father, Thou who didst run to meet the returning son, I pray now for one I love who is far from home. Not in distance of miles, but in distance of the soul — wandering in the far country, spending that which was precious on that which perishes.

I will not stop watching the road. I will not stop praying. I will not believe that any soul is beyond the reach of Thy pursuing love.

Let the hunger of the far country do its work. Let the emptiness of that which they have sought in place of Thee reveal itself as the hollow vanity it is. And when they arise and come to themselves, let their first thought be of home.

Be Thou already running toward them. Be Thou already preparing the feast. Let not one whom I love be lost. Amen.`,
      },
    ],
  },
  {
    name: "Salvation",
    symbol: "salvation",
    description: "The deepest prayer of the redeemed soul",
    prayers: [
      {
        title: "For One Who Does Not Yet Know",
        text: `Lord God, who is not willing that any should perish but that all should come to repentance, I bring before Thee one who hath not yet tasted of Thy saving grace.

Open their eyes to the light that shineth in the darkness. Let the emptiness within them become an appetite for Thee. Remove the veil that the god of this world hath placed over their understanding.

Send labourers into their path — a word spoken in season, a life lived faithfully before them, a sorrow that strips away the illusion of self-sufficiency. Let the kindness of God lead them to repentance.

For the Lord shall be the hope of his people. Let this one become Thy people. Let this one know the love that will not let them go. For the sake of the blood that was shed for every name written in the Lamb's book. Amen.`,
      },
      {
        title: "The Prayer of the Returning Soul",
        text: `Lord Jesus, I believe that Thou art the Son of God, that Thou didst die for my sins and rise again the third day. I confess with my mouth and believe in my heart that Thou art Lord.

I am not worthy of this grace. I bring no merit, no righteousness of my own. I come as I am — broken, seeking, desperate — and I receive what Thou hast offered freely: forgiveness of every sin, the gift of the Holy Spirit, and the hope of eternal life.

Write my name in Thy book. Call me Thine own. Let this moment be the first day of a life lived no longer for myself but for Thee who died for me and rose again.

All that I am I surrender. All that I shall be I place in Thy hands. Do with me as Thou wilt; only let me never be separated from Thy love. Amen.`,
      },
      {
        title: "A Song of the Redeemed",
        text: `I once was lost, but now am found; was blind, but now I see. This is the song of every soul whom Thou hast touched, and I lift it up to Thee today.

I was in darkness and Thou saidst: Let there be light. I was bound and Thou didst break every chain. I was an orphan and Thou didst say: I will be a Father to thee. I was condemned and Thou didst declare: There is therefore now no condemnation.

I am Thine, O Lord. I have been bought with a price. Let my life proclaim the praises of Him who hath called me out of darkness into His marvellous light.

Let me never lose the wonder of what Thou hast done. Let me never grow cold toward the cross. And let the story of Thy salvation work in me continue until the day I see Thee face to face. Amen.`,
      },
    ],
  },
];

function PrayerSymbol({ symbol }: { symbol: string }) {
  const symbols: Record<string, React.ReactNode> = {
    praise: (
      <svg aria-hidden="true" viewBox="0 0 32 32" width="22" height="22">
        <path
          d="M16 4 L17.5 12 L26 12 L19.5 17 L22 25 L16 20 L10 25 L12.5 17 L6 12 L14.5 12 Z"
          fill="currentColor"
          opacity="0.9"
        />
      </svg>
    ),
    forgive: (
      <svg aria-hidden="true" viewBox="0 0 32 32" width="22" height="22">
        <path
          d="M16 6 Q22 8 24 14 Q26 20 22 24 Q18 28 12 26 Q6 24 6 18 Q6 12 12 8 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M12 16 L15 19 L21 13"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    ),
    healing: (
      <svg aria-hidden="true" viewBox="0 0 32 32" width="22" height="22">
        <rect
          x="13"
          y="6"
          width="6"
          height="20"
          rx="2"
          fill="currentColor"
          opacity="0.9"
        />
        <rect
          x="6"
          y="13"
          width="20"
          height="6"
          rx="2"
          fill="currentColor"
          opacity="0.9"
        />
      </svg>
    ),
    protection: (
      <svg aria-hidden="true" viewBox="0 0 32 32" width="22" height="22">
        <path
          d="M16 4 L28 9 L28 17 Q28 25 16 30 Q4 25 4 17 L4 9 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
        />
        <path
          d="M11 16 L14.5 19.5 L21 13"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    ),
    guidance: (
      <svg aria-hidden="true" viewBox="0 0 32 32" width="22" height="22">
        <circle
          cx="16"
          cy="10"
          r="5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M16 15 L16 28"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M10 22 L16 28 L22 22"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    ),
    gratitude: (
      <svg aria-hidden="true" viewBox="0 0 32 32" width="22" height="22">
        <path
          d="M16 28 L8 20 Q4 16 4 12 Q4 7 8 6 Q12 5 16 10 Q20 5 24 6 Q28 7 28 12 Q28 16 24 20 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>
    ),
    strength: (
      <svg aria-hidden="true" viewBox="0 0 32 32" width="22" height="22">
        <path
          d="M8 24 Q8 16 16 12 Q24 8 24 8 Q24 16 16 20 Z"
          fill="currentColor"
          opacity="0.7"
        />
        <path
          d="M16 12 L16 28"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    ),
    peace: (
      <svg aria-hidden="true" viewBox="0 0 32 32" width="22" height="22">
        <circle
          cx="16"
          cy="16"
          r="10"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <line
          x1="16"
          y1="6"
          x2="16"
          y2="26"
          stroke="currentColor"
          strokeWidth="2"
        />
        <line
          x1="16"
          y1="16"
          x2="8"
          y2="22"
          stroke="currentColor"
          strokeWidth="2"
        />
        <line
          x1="16"
          y1="16"
          x2="24"
          y2="22"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>
    ),
    family: (
      <svg aria-hidden="true" viewBox="0 0 32 32" width="22" height="22">
        <circle
          cx="12"
          cy="9"
          r="3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle
          cx="20"
          cy="9"
          r="3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M5 26 Q5 20 12 20 Q19 20 19 26"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M15 26 Q15 22 20 22 Q25 22 25 26"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
    salvation: (
      <svg aria-hidden="true" viewBox="0 0 32 32" width="22" height="22">
        <rect
          x="13"
          y="4"
          width="6"
          height="24"
          rx="2"
          fill="currentColor"
          opacity="0.9"
        />
        <rect
          x="6"
          y="9"
          width="20"
          height="6"
          rx="2"
          fill="currentColor"
          opacity="0.9"
        />
      </svg>
    ),
  };
  return <>{symbols[symbol] || null}</>;
}

function PrayerCard({
  prayer,
  index,
  categoryColor,
}: {
  prayer: Prayer;
  index: number;
  categoryColor: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      data-ocid={`prayer.item.${index + 1}`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.06 }}
      className="border border-border/70 rounded-lg overflow-hidden"
      style={{
        background: "oklch(var(--card))",
        borderLeft: `3px solid ${categoryColor}`,
      }}
    >
      <button
        type="button"
        className="w-full text-left px-5 py-4 flex items-center justify-between gap-3"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <span className="font-display font-semibold text-base text-foreground leading-snug">
          {prayer.title}
        </span>
        <ChevronDown
          className={cn(
            "h-4 w-4 text-muted-foreground flex-shrink-0 transition-transform duration-200",
            open && "rotate-180",
          )}
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 pt-1 border-t border-border/40">
              {prayer.text.split("\n\n").map((para, i) => (
                <p
                  // biome-ignore lint/suspicious/noArrayIndexKey: static prayer paragraphs
                  key={`p-${i}`}
                  className="font-body text-[1.05rem] leading-[1.9] text-foreground/90 italic mb-4 last:mb-0"
                >
                  {para}
                </p>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

const CATEGORY_COLORS = [
  "#C9A84C",
  "#7B5B3A",
  "#4A7FA5",
  "#6A9E5A",
  "#8B5E3C",
  "#9E5A2E",
  "#5A5A9E",
  "#2E6E5A",
  "#9E3A5A",
  "#5A8E2E",
];

export default function PrayersPage() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const displayed = activeCategory
    ? PRAYER_CATEGORIES.filter((c) => c.name === activeCategory)
    : PRAYER_CATEGORIES;

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 sm:px-8 sm:py-10">
      {/* Page header */}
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
              <path d="M12 2 L12 22" strokeLinecap="round" />
              <path
                d="M5 8 L12 2 L19 8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M8 22 L12 18 L16 22"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M2 15 Q12 11 22 15" fill="none" />
            </svg>
          </div>
          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground leading-tight">
              Sacred Prayers
            </h1>
            <p className="font-body text-muted-foreground mt-1 italic">
              Deep, heartfelt prayers for every season of the soul
            </p>
          </div>
        </div>

        {/* Ornate divider */}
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

      {/* Category filter pills */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.3 }}
        className="flex flex-wrap gap-2 mb-8"
      >
        <button
          type="button"
          data-ocid="prayer.filter.tab"
          onClick={() => setActiveCategory(null)}
          className={cn(
            "px-3 py-1.5 rounded-full font-body text-xs font-semibold border transition-all duration-150",
            activeCategory === null
              ? "bg-primary text-primary-foreground border-transparent shadow-sm"
              : "border-border/60 text-muted-foreground hover:border-border hover:text-foreground",
          )}
        >
          All Prayers
        </button>
        {PRAYER_CATEGORIES.map((cat, i) => (
          <button
            key={cat.name}
            type="button"
            data-ocid="prayer.filter.tab"
            onClick={() =>
              setActiveCategory((prev) => (prev === cat.name ? null : cat.name))
            }
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-full font-body text-xs font-semibold border transition-all duration-150",
              activeCategory === cat.name
                ? "text-white border-transparent shadow-sm"
                : "border-border/60 text-muted-foreground hover:border-border hover:text-foreground",
            )}
            style={
              activeCategory === cat.name
                ? {
                    backgroundColor:
                      CATEGORY_COLORS[i % CATEGORY_COLORS.length],
                  }
                : {}
            }
          >
            <span
              className="flex-shrink-0"
              style={
                activeCategory === cat.name
                  ? { color: "white" }
                  : { color: CATEGORY_COLORS[i % CATEGORY_COLORS.length] }
              }
            >
              <PrayerSymbol symbol={cat.symbol} />
            </span>
            {cat.name}
          </button>
        ))}
      </motion.div>

      {/* Categories and prayers */}
      <div className="space-y-10">
        {displayed.map((category, catIdx) => {
          const color =
            CATEGORY_COLORS[
              PRAYER_CATEGORIES.indexOf(category) % CATEGORY_COLORS.length
            ];
          return (
            <motion.section
              key={category.name}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: catIdx * 0.05 }}
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: `${color}22`, color }}
                >
                  <PrayerSymbol symbol={category.symbol} />
                </div>
                <div>
                  <h2
                    className="font-display text-xl font-bold"
                    style={{ color }}
                  >
                    {category.name}
                  </h2>
                  <p className="font-body text-xs text-muted-foreground italic">
                    {category.description}
                  </p>
                </div>
                <div
                  className="flex-1 h-px ml-2"
                  style={{
                    background: `linear-gradient(to right, ${color}40, transparent)`,
                  }}
                />
              </div>

              {/* Prayer cards */}
              <div className="space-y-3 pl-0 sm:pl-4">
                {category.prayers.map((prayer, pIdx) => (
                  <PrayerCard
                    key={prayer.title}
                    prayer={prayer}
                    index={pIdx}
                    categoryColor={color}
                  />
                ))}
              </div>
            </motion.section>
          );
        })}
      </div>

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
