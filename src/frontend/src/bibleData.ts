export type Verse = { verse: number; text: string };
export type Chapter = { chapter: number; verses: Verse[] };
export type Book = {
  name: string;
  testament: "old" | "new";
  chapters: Chapter[];
};

export const ALL_BOOKS: {
  name: string;
  testament: "old" | "new";
  chapterCount: number;
}[] = [
  // Old Testament
  { name: "Genesis", testament: "old", chapterCount: 50 },
  { name: "Exodus", testament: "old", chapterCount: 40 },
  { name: "Leviticus", testament: "old", chapterCount: 27 },
  { name: "Numbers", testament: "old", chapterCount: 36 },
  { name: "Deuteronomy", testament: "old", chapterCount: 34 },
  { name: "Joshua", testament: "old", chapterCount: 24 },
  { name: "Judges", testament: "old", chapterCount: 21 },
  { name: "Ruth", testament: "old", chapterCount: 4 },
  { name: "1 Samuel", testament: "old", chapterCount: 31 },
  { name: "2 Samuel", testament: "old", chapterCount: 24 },
  { name: "1 Kings", testament: "old", chapterCount: 22 },
  { name: "2 Kings", testament: "old", chapterCount: 25 },
  { name: "1 Chronicles", testament: "old", chapterCount: 29 },
  { name: "2 Chronicles", testament: "old", chapterCount: 36 },
  { name: "Ezra", testament: "old", chapterCount: 10 },
  { name: "Nehemiah", testament: "old", chapterCount: 13 },
  { name: "Esther", testament: "old", chapterCount: 10 },
  { name: "Job", testament: "old", chapterCount: 42 },
  { name: "Psalms", testament: "old", chapterCount: 150 },
  { name: "Proverbs", testament: "old", chapterCount: 31 },
  { name: "Ecclesiastes", testament: "old", chapterCount: 12 },
  { name: "Song of Solomon", testament: "old", chapterCount: 8 },
  { name: "Isaiah", testament: "old", chapterCount: 66 },
  { name: "Jeremiah", testament: "old", chapterCount: 52 },
  { name: "Lamentations", testament: "old", chapterCount: 5 },
  { name: "Ezekiel", testament: "old", chapterCount: 48 },
  { name: "Daniel", testament: "old", chapterCount: 12 },
  { name: "Hosea", testament: "old", chapterCount: 14 },
  { name: "Joel", testament: "old", chapterCount: 3 },
  { name: "Amos", testament: "old", chapterCount: 9 },
  { name: "Obadiah", testament: "old", chapterCount: 1 },
  { name: "Jonah", testament: "old", chapterCount: 4 },
  { name: "Micah", testament: "old", chapterCount: 7 },
  { name: "Nahum", testament: "old", chapterCount: 3 },
  { name: "Habakkuk", testament: "old", chapterCount: 3 },
  { name: "Zephaniah", testament: "old", chapterCount: 3 },
  { name: "Haggai", testament: "old", chapterCount: 2 },
  { name: "Zechariah", testament: "old", chapterCount: 14 },
  { name: "Malachi", testament: "old", chapterCount: 4 },
  // New Testament
  { name: "Matthew", testament: "new", chapterCount: 28 },
  { name: "Mark", testament: "new", chapterCount: 16 },
  { name: "Luke", testament: "new", chapterCount: 24 },
  { name: "John", testament: "new", chapterCount: 21 },
  { name: "Acts", testament: "new", chapterCount: 28 },
  { name: "Romans", testament: "new", chapterCount: 16 },
  { name: "1 Corinthians", testament: "new", chapterCount: 16 },
  { name: "2 Corinthians", testament: "new", chapterCount: 13 },
  { name: "Galatians", testament: "new", chapterCount: 6 },
  { name: "Ephesians", testament: "new", chapterCount: 6 },
  { name: "Philippians", testament: "new", chapterCount: 4 },
  { name: "Colossians", testament: "new", chapterCount: 4 },
  { name: "1 Thessalonians", testament: "new", chapterCount: 5 },
  { name: "2 Thessalonians", testament: "new", chapterCount: 3 },
  { name: "1 Timothy", testament: "new", chapterCount: 6 },
  { name: "2 Timothy", testament: "new", chapterCount: 4 },
  { name: "Titus", testament: "new", chapterCount: 3 },
  { name: "Philemon", testament: "new", chapterCount: 1 },
  { name: "Hebrews", testament: "new", chapterCount: 13 },
  { name: "James", testament: "new", chapterCount: 5 },
  { name: "1 Peter", testament: "new", chapterCount: 5 },
  { name: "2 Peter", testament: "new", chapterCount: 3 },
  { name: "1 John", testament: "new", chapterCount: 5 },
  { name: "2 John", testament: "new", chapterCount: 1 },
  { name: "3 John", testament: "new", chapterCount: 1 },
  { name: "Jude", testament: "new", chapterCount: 1 },
  { name: "Revelation", testament: "new", chapterCount: 22 },
];

// ─── Genesis ──────────────────────────────────────────────────────────────────
const genesis: Book = {
  name: "Genesis",
  testament: "old",
  chapters: [
    {
      chapter: 1,
      verses: [
        {
          verse: 1,
          text: "In the beginning God created the heaven and the earth.",
        },
        {
          verse: 2,
          text: "And the earth was without form, and void; and darkness was upon the face of the deep. And the Spirit of God moved upon the face of the waters.",
        },
        {
          verse: 3,
          text: "And God said, Let there be light: and there was light.",
        },
        {
          verse: 4,
          text: "And God saw the light, that it was good: and God divided the light from the darkness.",
        },
        {
          verse: 5,
          text: "And God called the light Day, and the darkness he called Night. And the evening and the morning were the first day.",
        },
        {
          verse: 6,
          text: "And God said, Let there be a firmament in the midst of the waters, and let it divide the waters from the waters.",
        },
        {
          verse: 7,
          text: "And God made the firmament, and divided the waters which were under the firmament from the waters which were above the firmament: and it was so.",
        },
        {
          verse: 8,
          text: "And God called the firmament Heaven. And the evening and the morning were the second day.",
        },
        {
          verse: 9,
          text: "And God said, Let the waters under the heaven be gathered together unto one place, and let the dry land appear: and it was so.",
        },
        {
          verse: 10,
          text: "And God called the dry land Earth; and the gathering together of the waters called he Seas: and God saw that it was good.",
        },
        {
          verse: 11,
          text: "And God said, Let the earth bring forth grass, the herb yielding seed, and the fruit tree yielding fruit after his kind, whose seed is in itself, upon the earth: and it was so.",
        },
        {
          verse: 12,
          text: "And the earth brought forth grass, and herb yielding seed after his kind, and the tree yielding fruit, whose seed was in itself, after his kind: and God saw that it was good.",
        },
        {
          verse: 13,
          text: "And the evening and the morning were the third day.",
        },
        {
          verse: 14,
          text: "And God said, Let there be lights in the firmament of the heaven to divide the day from the night; and let them be for signs, and for seasons, and for days, and years:",
        },
        {
          verse: 15,
          text: "And let them be for lights in the firmament of the heaven to give light upon the earth: and it was so.",
        },
        {
          verse: 16,
          text: "And God made two great lights; the greater light to rule the day, and the lesser light to rule the night: he made the stars also.",
        },
        {
          verse: 17,
          text: "And God set them in the firmament of the heaven to give light upon the earth,",
        },
        {
          verse: 18,
          text: "And to rule over the day and over the night, and to divide the light from the darkness: and God saw that it was good.",
        },
        {
          verse: 19,
          text: "And the evening and the morning were the fourth day.",
        },
        {
          verse: 20,
          text: "And God said, Let the waters bring forth abundantly the moving creature that hath life, and fowl that may fly above the earth in the open firmament of heaven.",
        },
        {
          verse: 21,
          text: "And God created great whales, and every living creature that moveth, which the waters brought forth abundantly, after their kind, and every winged fowl after his kind: and God saw that it was good.",
        },
        {
          verse: 22,
          text: "And God blessed them, saying, Be fruitful, and multiply, and fill the waters in the seas, and let fowl multiply in the earth.",
        },
        {
          verse: 23,
          text: "And the evening and the morning were the fifth day.",
        },
        {
          verse: 24,
          text: "And God said, Let the earth bring forth the living creature after his kind, cattle, and creeping thing, and beast of the earth after his kind: and it was so.",
        },
        {
          verse: 25,
          text: "And God made the beast of the earth after his kind, and cattle after their kind, and every thing that creepeth upon the earth after his kind: and God saw that it was good.",
        },
        {
          verse: 26,
          text: "And God said, Let us make man in our image, after our likeness: and let them have dominion over the fish of the sea, and over the fowl of the air, and over the cattle, and over all the earth, and over every creeping thing that creepeth upon the earth.",
        },
        {
          verse: 27,
          text: "So God created man in his own image, in the image of God created he him; male and female created he them.",
        },
        {
          verse: 28,
          text: "And God blessed them, and God said unto them, Be fruitful, and multiply, and replenish the earth, and subdue it: and have dominion over the fish of the sea, and over the fowl of the air, and over every living thing that moveth upon the earth.",
        },
        {
          verse: 29,
          text: "And God said, Behold, I have given you every herb bearing seed, which is upon the face of all the earth, and every tree, in the which is the fruit of a tree yielding seed; to you it shall be for meat.",
        },
        {
          verse: 30,
          text: "And to every beast of the earth, and to every fowl of the air, and to every thing that creepeth upon the earth, wherein there is life, I have given every green herb for meat: and it was so.",
        },
        {
          verse: 31,
          text: "And God saw every thing that he had made, and, behold, it was very good. And the evening and the morning were the sixth day.",
        },
      ],
    },
    {
      chapter: 2,
      verses: [
        {
          verse: 1,
          text: "Thus the heavens and the earth were finished, and all the host of them.",
        },
        {
          verse: 2,
          text: "And on the seventh day God ended his work which he had made; and he rested on the seventh day from all his work which he had made.",
        },
        {
          verse: 3,
          text: "And God blessed the seventh day, and sanctified it: because that in it he had rested from all his work which God created and made.",
        },
        {
          verse: 4,
          text: "These are the generations of the heavens and of the earth when they were created, in the day that the LORD God made the earth and the heavens,",
        },
        {
          verse: 5,
          text: "And every plant of the field before it was in the earth, and every herb of the field before it grew: for the LORD God had not caused it to rain upon the earth, and there was not a man to till the ground.",
        },
        {
          verse: 6,
          text: "But there went up a mist from the earth, and watered the whole face of the ground.",
        },
        {
          verse: 7,
          text: "And the LORD God formed man of the dust of the ground, and breathed into his nostrils the breath of life; and man became a living soul.",
        },
        {
          verse: 8,
          text: "And the LORD God planted a garden eastward in Eden; and there he put the man whom he had formed.",
        },
        {
          verse: 9,
          text: "And out of the ground made the LORD God to grow every tree that is pleasant to the sight, and good for food; the tree of life also in the midst of the garden, and the tree of knowledge of good and evil.",
        },
        {
          verse: 15,
          text: "And the LORD God took the man, and put him into the garden of Eden to dress it and to keep it.",
        },
        {
          verse: 16,
          text: "And the LORD God commanded the man, saying, Of every tree of the garden thou mayest freely eat:",
        },
        {
          verse: 17,
          text: "But of the tree of the knowledge of good and evil, thou shalt not eat of it: for in the day that thou eatest thereof thou shalt surely die.",
        },
        {
          verse: 18,
          text: "And the LORD God said, It is not good that the man should be alone; I will make him an help meet for him.",
        },
        {
          verse: 21,
          text: "And the LORD God caused a deep sleep to fall upon Adam, and he slept: and he took one of his ribs, and closed up the flesh instead thereof;",
        },
        {
          verse: 22,
          text: "And the rib, which the LORD God had taken from man, made he a woman, and brought her unto the man.",
        },
        {
          verse: 23,
          text: "And Adam said, This is now bone of my bones, and flesh of my flesh: she shall be called Woman, because she was taken out of Man.",
        },
        {
          verse: 24,
          text: "Therefore shall a man leave his father and his mother, and shall cleave unto his wife: and they shall be one flesh.",
        },
        {
          verse: 25,
          text: "And they were both naked, the man and his wife, and were not ashamed.",
        },
      ],
    },
    {
      chapter: 3,
      verses: [
        {
          verse: 1,
          text: "Now the serpent was more subtil than any beast of the field which the LORD God had made. And he said unto the woman, Yea, hath God said, Ye shall not eat of every tree of the garden?",
        },
        {
          verse: 2,
          text: "And the woman said unto the serpent, We may eat of the fruit of the trees of the garden:",
        },
        {
          verse: 3,
          text: "But of the fruit of the tree which is in the midst of the garden, God hath said, Ye shall not eat of it, neither shall ye touch it, lest ye die.",
        },
        {
          verse: 4,
          text: "And the serpent said unto the woman, Ye shall not surely die:",
        },
        {
          verse: 5,
          text: "For God doth know that in the day ye eat thereof, then your eyes shall be opened, and ye shall be as gods, knowing good and evil.",
        },
        {
          verse: 6,
          text: "And when the woman saw that the tree was good for food, and that it was pleasant to the eyes, and a tree to be desired to make one wise, she took of the fruit thereof, and did eat, and gave also unto her husband with her; and he did eat.",
        },
        {
          verse: 7,
          text: "And the eyes of them both were opened, and they knew that they were naked; and they sewed fig leaves together, and made themselves aprons.",
        },
        {
          verse: 8,
          text: "And they heard the voice of the LORD God walking in the garden in the cool of the day: and Adam and his wife hid themselves from the presence of the LORD God amongst the trees of the garden.",
        },
        {
          verse: 9,
          text: "And the LORD God called unto Adam, and said unto him, Where art thou?",
        },
        {
          verse: 10,
          text: "And he said, I heard thy voice in the garden, and I was afraid, because I was naked; and I hid myself.",
        },
        {
          verse: 15,
          text: "And I will put enmity between thee and the woman, and between thy seed and her seed; it shall bruise thy head, and thou shalt bruise his heel.",
        },
        {
          verse: 19,
          text: "In the sweat of thy face shalt thou eat bread, till thou return unto the ground; for out of it wast thou taken: for dust thou art, and unto dust shalt thou return.",
        },
        {
          verse: 24,
          text: "So he drove out the man; and he placed at the east of the garden of Eden Cherubims, and a flaming sword which turned every way, to keep the way of the tree of life.",
        },
      ],
    },
  ],
};

// Fill Genesis with stub chapters 4-50
for (let c = 4; c <= 50; c++) {
  genesis.chapters.push({
    chapter: c,
    verses: [
      {
        verse: 1,
        text: `[Genesis chapter ${c} — full text available in complete edition]`,
      },
    ],
  });
}

// Override a few notable Genesis chapters with real content
genesis.chapters[3] = {
  chapter: 4,
  verses: [
    {
      verse: 1,
      text: "And Adam knew Eve his wife; and she conceived, and bare Cain, and said, I have gotten a man from the LORD.",
    },
    {
      verse: 2,
      text: "And she again bare his brother Abel. And Abel was a keeper of sheep, but Cain was a tiller of the ground.",
    },
    {
      verse: 3,
      text: "And in process of time it came to pass, that Cain brought of the fruit of the ground an offering unto the LORD.",
    },
    {
      verse: 4,
      text: "And Abel, he also brought of the firstlings of his flock and of the fat thereof. And the LORD had respect unto Abel and to his offering:",
    },
    {
      verse: 5,
      text: "But unto Cain and to his offering he had not respect. And Cain was very wroth, and his countenance fell.",
    },
    {
      verse: 6,
      text: "And the LORD said unto Cain, Why art thou wroth? and why is thy countenance fallen?",
    },
    {
      verse: 7,
      text: "If thou doest well, shalt thou not be accepted? and if thou doest not well, sin lieth at the door. And unto thee shall be his desire, and thou shalt rule over him.",
    },
    {
      verse: 8,
      text: "And Cain talked with Abel his brother: and it came to pass, when they were in the field, that Cain rose up against Abel his brother, and slew him.",
    },
    {
      verse: 9,
      text: "And the LORD said unto Cain, Where is Abel thy brother? And he said, I know not: Am I my brother's keeper?",
    },
    {
      verse: 10,
      text: "And he said, What hast thou done? the voice of thy brother's blood crieth unto me from the ground.",
    },
  ],
};

// ─── Psalms ───────────────────────────────────────────────────────────────────
const psalmsChapters: Chapter[] = [];

// Psalm 1
psalmsChapters.push({
  chapter: 1,
  verses: [
    {
      verse: 1,
      text: "Blessed is the man that walketh not in the counsel of the ungodly, nor standeth in the way of sinners, nor sitteth in the seat of the scornful.",
    },
    {
      verse: 2,
      text: "But his delight is in the law of the LORD; and in his law doth he meditate day and night.",
    },
    {
      verse: 3,
      text: "And he shall be like a tree planted by the rivers of water, that bringeth forth his fruit in his season; his leaf also shall not wither; and whatsoever he doeth shall prosper.",
    },
    {
      verse: 4,
      text: "The ungodly are not so: but are like the chaff which the wind driveth away.",
    },
    {
      verse: 5,
      text: "Therefore the ungodly shall not stand in the judgment, nor sinners in the congregation of the righteous.",
    },
    {
      verse: 6,
      text: "For the LORD knoweth the way of the righteous: but the way of the ungodly shall perish.",
    },
  ],
});

// Psalm 22
psalmsChapters.push({
  chapter: 22,
  verses: [
    {
      verse: 1,
      text: "My God, my God, why hast thou forsaken me? why art thou so far from helping me, and from the words of my roaring?",
    },
    {
      verse: 2,
      text: "O my God, I cry in the daytime, but thou hearest not; and in the night season, and am not silent.",
    },
    {
      verse: 3,
      text: "But thou art holy, O thou that inhabitest the praises of Israel.",
    },
    {
      verse: 4,
      text: "Our fathers trusted in thee: they trusted, and thou didst deliver them.",
    },
    {
      verse: 5,
      text: "They cried unto thee, and were delivered: they trusted in thee, and were not confounded.",
    },
  ],
});

// Psalm 23
psalmsChapters.push({
  chapter: 23,
  verses: [
    { verse: 1, text: "The LORD is my shepherd; I shall not want." },
    {
      verse: 2,
      text: "He maketh me to lie down in green pastures: he leadeth me beside the still waters.",
    },
    {
      verse: 3,
      text: "He restoreth my soul: he leadeth me in the paths of righteousness for his name's sake.",
    },
    {
      verse: 4,
      text: "Yea, though I walk through the valley of the shadow of death, I will fear no evil: for thou art with me; thy rod and thy staff they comfort me.",
    },
    {
      verse: 5,
      text: "Thou preparest a table before me in the presence of mine enemies: thou anointest my head with oil; my cup runneth over.",
    },
    {
      verse: 6,
      text: "Surely goodness and mercy shall follow me all the days of my life: and I will dwell in the house of the LORD for ever.",
    },
  ],
});

// Psalm 91
psalmsChapters.push({
  chapter: 91,
  verses: [
    {
      verse: 1,
      text: "He that dwelleth in the secret place of the most High shall abide under the shadow of the Almighty.",
    },
    {
      verse: 2,
      text: "I will say of the LORD, He is my refuge and my fortress: my God; in him will I trust.",
    },
    {
      verse: 3,
      text: "Surely he shall deliver thee from the snare of the fowler, and from the noisome pestilence.",
    },
    {
      verse: 4,
      text: "He shall cover thee with his feathers, and under his wings shalt thou trust: his truth shall be thy shield and buckler.",
    },
    {
      verse: 5,
      text: "Thou shalt not be afraid for the terror by night; nor for the arrow that flieth by day;",
    },
    {
      verse: 6,
      text: "Nor for the pestilence that walketh in darkness; nor for the destruction that wasteth at noonday.",
    },
    {
      verse: 7,
      text: "A thousand shall fall at thy side, and ten thousand at thy right hand; but it shall not come nigh thee.",
    },
    {
      verse: 9,
      text: "Because thou hast made the LORD, which is my refuge, even the most High, thy habitation;",
    },
    {
      verse: 10,
      text: "There shall no evil befall thee, neither shall any plague come nigh thy dwelling.",
    },
    {
      verse: 11,
      text: "For he shall give his angels charge over thee, to keep thee in all thy ways.",
    },
    {
      verse: 12,
      text: "They shall bear thee up in their hands, lest thou dash thy foot against a stone.",
    },
  ],
});

// Psalm 119
psalmsChapters.push({
  chapter: 119,
  verses: [
    {
      verse: 1,
      text: "Blessed are the undefiled in the way, who walk in the law of the LORD.",
    },
    {
      verse: 2,
      text: "Blessed are they that keep his testimonies, and that seek him with the whole heart.",
    },
    { verse: 3, text: "They also do no iniquity: they walk in his ways." },
    {
      verse: 4,
      text: "Thou hast commanded us to keep thy precepts diligently.",
    },
    { verse: 5, text: "O that my ways were directed to keep thy statutes!" },
    {
      verse: 9,
      text: "Wherewithal shall a young man cleanse his way? by taking heed thereto according to thy word.",
    },
    {
      verse: 10,
      text: "With my whole heart have I sought thee: O let me not wander from thy commandments.",
    },
    {
      verse: 11,
      text: "Thy word have I hid in mine heart, that I might not sin against thee.",
    },
    {
      verse: 105,
      text: "Thy word is a lamp unto my feet, and a light unto my path.",
    },
    {
      verse: 130,
      text: "The entrance of thy words giveth light; it giveth understanding unto the simple.",
    },
    {
      verse: 165,
      text: "Great peace have they which love thy law: and nothing shall offend them.",
    },
  ],
});

// Psalm 139
psalmsChapters.push({
  chapter: 139,
  verses: [
    { verse: 1, text: "O LORD, thou hast searched me, and known me." },
    {
      verse: 2,
      text: "Thou knowest my downsitting and mine uprising, thou understandest my thought afar off.",
    },
    {
      verse: 3,
      text: "Thou compassest my path and my lying down, and art acquainted with all my ways.",
    },
    {
      verse: 4,
      text: "For there is not a word in my tongue, but, lo, O LORD, thou knowest it altogether.",
    },
    {
      verse: 5,
      text: "Thou hast beset me behind and before, and laid thine hand upon me.",
    },
    {
      verse: 7,
      text: "Whither shall I go from thy spirit? or whither shall I flee from thy presence?",
    },
    {
      verse: 8,
      text: "If I ascend up into heaven, thou art there: if I make my bed in hell, behold, thou art there.",
    },
    {
      verse: 13,
      text: "For thou hast possessed my reins: thou hast covered me in my mother's womb.",
    },
    {
      verse: 14,
      text: "I will praise thee; for I am fearfully and wonderfully made: marvellous are thy works; and that my soul knoweth right well.",
    },
    {
      verse: 23,
      text: "Search me, O God, and know my heart: try me, and know my thoughts:",
    },
    {
      verse: 24,
      text: "And see if there be any wicked way in me, and lead me in the way everlasting.",
    },
  ],
});

// Fill remaining Psalms with stubs
const psalmsIncluded = new Set([1, 22, 23, 91, 119, 139]);
for (let c = 2; c <= 150; c++) {
  if (!psalmsIncluded.has(c)) {
    psalmsChapters.push({
      chapter: c,
      verses: [
        {
          verse: 1,
          text: `[Psalm ${c} — full text available in complete edition]`,
        },
      ],
    });
  }
}

psalmsChapters.sort((a, b) => a.chapter - b.chapter);

const psalms: Book = {
  name: "Psalms",
  testament: "old",
  chapters: psalmsChapters,
};

// ─── Proverbs ─────────────────────────────────────────────────────────────────
const proverbsChapters: Chapter[] = [];

proverbsChapters.push({
  chapter: 1,
  verses: [
    {
      verse: 1,
      text: "The proverbs of Solomon the son of David, king of Israel;",
    },
    {
      verse: 2,
      text: "To know wisdom and instruction; to perceive the words of understanding;",
    },
    {
      verse: 3,
      text: "To receive the instruction of wisdom, justice, and judgment, and equity;",
    },
    {
      verse: 4,
      text: "To give subtilty to the simple, to the young man knowledge and discretion.",
    },
    {
      verse: 5,
      text: "A wise man will hear, and will increase learning; and a man of understanding shall attain unto wise counsels:",
    },
    {
      verse: 7,
      text: "The fear of the LORD is the beginning of knowledge: but fools despise wisdom and instruction.",
    },
    {
      verse: 8,
      text: "My son, hear the instruction of thy father, and forsake not the law of thy mother:",
    },
    {
      verse: 9,
      text: "For they shall be an ornament of grace unto thy head, and chains about thy neck.",
    },
  ],
});

proverbsChapters.push({
  chapter: 3,
  verses: [
    {
      verse: 1,
      text: "My son, forget not my law; but let thine heart keep my commandments:",
    },
    {
      verse: 2,
      text: "For length of days, and long life, and peace, shall they add to thee.",
    },
    {
      verse: 3,
      text: "Let not mercy and truth forsake thee: bind them about thy neck; write them upon the table of thine heart:",
    },
    {
      verse: 4,
      text: "So shalt thou find favour and good understanding in the sight of God and man.",
    },
    {
      verse: 5,
      text: "Trust in the LORD with all thine heart; and lean not unto thine own understanding.",
    },
    {
      verse: 6,
      text: "In all thy ways acknowledge him, and he shall direct thy paths.",
    },
    {
      verse: 7,
      text: "Be not wise in thine own eyes: fear the LORD, and depart from evil.",
    },
    {
      verse: 9,
      text: "Honour the LORD with thy substance, and with the firstfruits of all thine increase:",
    },
    {
      verse: 10,
      text: "So shall thy barns be filled with plenty, and thy presses shall burst out with new wine.",
    },
    {
      verse: 11,
      text: "My son, despise not the chastening of the LORD; neither be weary of his correction:",
    },
    {
      verse: 12,
      text: "For whom the LORD loveth he correcteth; even as a father the son in whom he delighteth.",
    },
  ],
});

proverbsChapters.push({
  chapter: 31,
  verses: [
    {
      verse: 10,
      text: "Who can find a virtuous woman? for her price is far above rubies.",
    },
    {
      verse: 11,
      text: "The heart of her husband doth safely trust in her, so that he shall have no need of spoil.",
    },
    {
      verse: 12,
      text: "She will do him good and not evil all the days of her life.",
    },
    {
      verse: 25,
      text: "Strength and honour are her clothing; and she shall rejoice in time to come.",
    },
    {
      verse: 26,
      text: "She openeth her mouth with wisdom; and in her tongue is the law of kindness.",
    },
    {
      verse: 27,
      text: "She looketh well to the ways of her household, and eateth not the bread of idleness.",
    },
    {
      verse: 30,
      text: "Favour is deceitful, and beauty is vain: but a woman that feareth the LORD, she shall be praised.",
    },
    {
      verse: 31,
      text: "Give her of the fruit of her hands; and let her own works praise her in the gates.",
    },
  ],
});

const proverbsIncluded = new Set([1, 3, 31]);
for (let c = 2; c <= 31; c++) {
  if (!proverbsIncluded.has(c)) {
    proverbsChapters.push({
      chapter: c,
      verses: [
        {
          verse: 1,
          text: `[Proverbs chapter ${c} — full text available in complete edition]`,
        },
      ],
    });
  }
}
proverbsChapters.sort((a, b) => a.chapter - b.chapter);
const proverbs: Book = {
  name: "Proverbs",
  testament: "old",
  chapters: proverbsChapters,
};

// ─── Matthew ──────────────────────────────────────────────────────────────────
const matthewChapters: Chapter[] = [];

matthewChapters.push({
  chapter: 1,
  verses: [
    {
      verse: 1,
      text: "The book of the generation of Jesus Christ, the son of David, the son of Abraham.",
    },
    {
      verse: 18,
      text: "Now the birth of Jesus Christ was on this wise: When as his mother Mary was espoused to Joseph, before they came together, she was found with child of the Holy Ghost.",
    },
    {
      verse: 19,
      text: "Then Joseph her husband, being a just man, and not willing to make her a publick example, was minded to put her away privily.",
    },
    {
      verse: 20,
      text: "But while he thought on these things, behold, the angel of the LORD appeared unto him in a dream, saying, Joseph, thou son of David, fear not to take unto thee Mary thy wife: for that which is conceived in her is of the Holy Ghost.",
    },
    {
      verse: 21,
      text: "And she shall bring forth a son, and thou shalt call his name JESUS: for he shall save his people from their sins.",
    },
    {
      verse: 22,
      text: "Now all this was done, that it might be fulfilled which was spoken of the Lord by the prophet, saying,",
    },
    {
      verse: 23,
      text: "Behold, a virgin shall be with child, and shall bring forth a son, and they shall call his name Emmanuel, which being interpreted is, God with us.",
    },
  ],
});

matthewChapters.push({
  chapter: 5,
  verses: [
    {
      verse: 1,
      text: "And seeing the multitudes, he went up into a mountain: and when he was set, his disciples came unto him:",
    },
    { verse: 2, text: "And he opened his mouth, and taught them, saying," },
    {
      verse: 3,
      text: "Blessed are the poor in spirit: for theirs is the kingdom of heaven.",
    },
    {
      verse: 4,
      text: "Blessed are they that mourn: for they shall be comforted.",
    },
    {
      verse: 5,
      text: "Blessed are the meek: for they shall inherit the earth.",
    },
    {
      verse: 6,
      text: "Blessed are they which do hunger and thirst after righteousness: for they shall be filled.",
    },
    {
      verse: 7,
      text: "Blessed are the merciful: for they shall obtain mercy.",
    },
    {
      verse: 8,
      text: "Blessed are the pure in heart: for they shall see God.",
    },
    {
      verse: 9,
      text: "Blessed are the peacemakers: for they shall be called the children of God.",
    },
    {
      verse: 10,
      text: "Blessed are they which are persecuted for righteousness' sake: for theirs is the kingdom of heaven.",
    },
    {
      verse: 11,
      text: "Blessed are ye, when men shall revile you, and persecute you, and shall say all manner of evil against you falsely, for my sake.",
    },
    {
      verse: 12,
      text: "Rejoice, and be exceeding glad: for great is your reward in heaven: for so persecuted they the prophets which were before you.",
    },
    {
      verse: 14,
      text: "Ye are the light of the world. A city that is set on an hill cannot be hid.",
    },
    {
      verse: 16,
      text: "Let your light so shine before men, that they may see your good works, and glorify your Father which is in heaven.",
    },
  ],
});

matthewChapters.push({
  chapter: 6,
  verses: [
    {
      verse: 9,
      text: "After this manner therefore pray ye: Our Father which art in heaven, Hallowed be thy name.",
    },
    {
      verse: 10,
      text: "Thy kingdom come. Thy will be done in earth, as it is in heaven.",
    },
    { verse: 11, text: "Give us this day our daily bread." },
    { verse: 12, text: "And forgive us our debts, as we forgive our debtors." },
    {
      verse: 13,
      text: "And lead us not into temptation, but deliver us from evil: For thine is the kingdom, and the power, and the glory, for ever. Amen.",
    },
    {
      verse: 14,
      text: "For if ye forgive men their trespasses, your heavenly Father will also forgive you:",
    },
    {
      verse: 19,
      text: "Lay not up for yourselves treasures upon earth, where moth and rust doth corrupt, and where thieves break through and steal:",
    },
    {
      verse: 20,
      text: "But lay up for yourselves treasures in heaven, where neither moth nor rust doth corrupt, and where thieves do not break through nor steal:",
    },
    {
      verse: 21,
      text: "For where your treasure is, there will your heart be also.",
    },
    {
      verse: 25,
      text: "Therefore I say unto you, Take no thought for your life, what ye shall eat, or what ye shall drink; nor yet for your body, what ye shall put on. Is not the life more than meat, and the body than raiment?",
    },
    {
      verse: 26,
      text: "Behold the fowls of the air: for they sow not, neither do they reap, nor gather into barns; yet your heavenly Father feedeth them. Are ye not much better than they?",
    },
    {
      verse: 33,
      text: "But seek ye first the kingdom of God, and his righteousness; and all these things shall be added unto you.",
    },
    {
      verse: 34,
      text: "Take therefore no thought for the morrow: for the morrow shall take thought for the things of itself. Sufficient unto the day is the evil thereof.",
    },
  ],
});

matthewChapters.push({
  chapter: 28,
  verses: [
    {
      verse: 1,
      text: "In the end of the sabbath, as it began to dawn toward the first day of the week, came Mary Magdalene and the other Mary to see the sepulchre.",
    },
    {
      verse: 2,
      text: "And, behold, there was a great earthquake: for the angel of the Lord descended from heaven, and came and rolled back the stone from the door, and sat upon it.",
    },
    {
      verse: 5,
      text: "And the angel answered and said unto the women, Fear not ye: for I know that ye seek Jesus, which was crucified.",
    },
    {
      verse: 6,
      text: "He is not here: for he is risen, as he said. Come, see the place where the Lord lay.",
    },
    {
      verse: 18,
      text: "And Jesus came and spake unto them, saying, All power is given unto me in heaven and in earth.",
    },
    {
      verse: 19,
      text: "Go ye therefore, and teach all nations, baptizing them in the name of the Father, and of the Son, and of the Holy Ghost:",
    },
    {
      verse: 20,
      text: "Teaching them to observe all things whatsoever I have commanded you: and, lo, I am with you alway, even unto the end of the world. Amen.",
    },
  ],
});

const matthewIncluded = new Set([1, 5, 6, 28]);
for (let c = 2; c <= 28; c++) {
  if (!matthewIncluded.has(c)) {
    matthewChapters.push({
      chapter: c,
      verses: [
        {
          verse: 1,
          text: `[Matthew chapter ${c} — full text available in complete edition]`,
        },
      ],
    });
  }
}
matthewChapters.sort((a, b) => a.chapter - b.chapter);
const matthew: Book = {
  name: "Matthew",
  testament: "new",
  chapters: matthewChapters,
};

// ─── John ─────────────────────────────────────────────────────────────────────
const johnChapters: Chapter[] = [];

johnChapters.push({
  chapter: 1,
  verses: [
    {
      verse: 1,
      text: "In the beginning was the Word, and the Word was with God, and the Word was God.",
    },
    { verse: 2, text: "The same was in the beginning with God." },
    {
      verse: 3,
      text: "All things were made by him; and without him was not any thing made that was made.",
    },
    { verse: 4, text: "In him was life; and the life was the light of men." },
    {
      verse: 5,
      text: "And the light shineth in darkness; and the darkness comprehended it not.",
    },
    { verse: 6, text: "There was a man sent from God, whose name was John." },
    {
      verse: 7,
      text: "The same came for a witness, to bear witness of the Light, that all men through him might believe.",
    },
    {
      verse: 9,
      text: "That was the true Light, which lighteth every man that cometh into the world.",
    },
    {
      verse: 10,
      text: "He was in the world, and the world was made by him, and the world knew him not.",
    },
    { verse: 11, text: "He came unto his own, and his own received him not." },
    {
      verse: 12,
      text: "But as many as received him, to them gave he power to become the sons of God, even to them that believe on his name:",
    },
    {
      verse: 14,
      text: "And the Word was made flesh, and dwelt among us, (and we beheld his glory, the glory as of the only begotten of the Father,) full of grace and truth.",
    },
  ],
});

johnChapters.push({
  chapter: 3,
  verses: [
    {
      verse: 1,
      text: "There was a man of the Pharisees, named Nicodemus, a ruler of the Jews:",
    },
    {
      verse: 2,
      text: "The same came to Jesus by night, and said unto him, Rabbi, we know that thou art a teacher come from God: for no man can do these miracles that thou doest, except God be with him.",
    },
    {
      verse: 3,
      text: "Jesus answered and said unto him, Verily, verily, I say unto thee, Except a man be born again, he cannot see the kingdom of God.",
    },
    {
      verse: 5,
      text: "Jesus answered, Verily, verily, I say unto thee, Except a man be born of water and of the Spirit, he cannot enter into the kingdom of God.",
    },
    {
      verse: 6,
      text: "That which is born of the flesh is flesh; and that which is born of the Spirit is spirit.",
    },
    {
      verse: 7,
      text: "Marvel not that I said unto thee, Ye must be born again.",
    },
    {
      verse: 14,
      text: "And as Moses lifted up the serpent in the wilderness, even so must the Son of man be lifted up:",
    },
    {
      verse: 15,
      text: "That whosoever believeth in him should not perish, but have eternal life.",
    },
    {
      verse: 16,
      text: "For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.",
    },
    {
      verse: 17,
      text: "For God sent not his Son into the world to condemn the world; but that the world through him might be saved.",
    },
    {
      verse: 18,
      text: "He that believeth on him is not condemned: but he that believeth not is condemned already, because he hath not believed in the name of the only begotten Son of God.",
    },
    {
      verse: 36,
      text: "He that believeth on the Son hath everlasting life: and he that believeth not the Son shall not see life; but the wrath of God abideth on him.",
    },
  ],
});

johnChapters.push({
  chapter: 11,
  verses: [
    {
      verse: 1,
      text: "Now a certain man was sick, named Lazarus, of Bethany, the town of Mary and her sister Martha.",
    },
    {
      verse: 21,
      text: "Then said Martha unto Jesus, Lord, if thou hadst been here, my brother had not died.",
    },
    {
      verse: 25,
      text: "Jesus said unto her, I am the resurrection, and the life: he that believeth in me, though he were dead, yet shall he live:",
    },
    {
      verse: 26,
      text: "And whosoever liveth and believeth in me shall never die. Believest thou this?",
    },
    { verse: 35, text: "Jesus wept." },
    {
      verse: 43,
      text: "And when he thus had spoken, he cried with a loud voice, Lazarus, come forth.",
    },
    {
      verse: 44,
      text: "And he that was dead came forth, bound hand and foot with graveclothes: and his face was bound about with a napkin. Jesus saith unto them, Loose him, and let him go.",
    },
  ],
});

johnChapters.push({
  chapter: 14,
  verses: [
    {
      verse: 1,
      text: "Let not your heart be troubled: ye believe in God, believe also in me.",
    },
    {
      verse: 2,
      text: "In my Father's house are many mansions: if it were not so, I would have told you. I go to prepare a place for you.",
    },
    {
      verse: 3,
      text: "And if I go and prepare a place for you, I will come again, and receive you unto myself; that where I am, there ye may be also.",
    },
    {
      verse: 6,
      text: "Jesus saith unto him, I am the way, the truth, and the life: no man cometh unto the Father, but by me.",
    },
    {
      verse: 13,
      text: "And whatsoever ye shall ask in my name, that will I do, that the Father may be glorified in the Son.",
    },
    { verse: 14, text: "If ye shall ask any thing in my name, I will do it." },
    { verse: 15, text: "If ye love me, keep my commandments." },
    {
      verse: 16,
      text: "And I will pray the Father, and he shall give you another Comforter, that he may abide with you for ever;",
    },
    {
      verse: 27,
      text: "Peace I leave with you, my peace I give unto you: not as the world giveth, give I unto you. Let not your heart be troubled, neither let it be afraid.",
    },
  ],
});

johnChapters.push({
  chapter: 15,
  verses: [
    { verse: 1, text: "I am the true vine, and my Father is the husbandman." },
    {
      verse: 4,
      text: "Abide in me, and I in you. As the branch cannot bear fruit of itself, except it abide in the vine; no more can ye, except ye abide in me.",
    },
    {
      verse: 5,
      text: "I am the vine, ye are the branches: He that abideth in me, and I in him, the same bringeth forth much fruit: for without me ye can do nothing.",
    },
    {
      verse: 7,
      text: "If ye abide in me, and my words abide in you, ye shall ask what ye will, and it shall be done unto you.",
    },
    {
      verse: 12,
      text: "This is my commandment, That ye love one another, as I have loved you.",
    },
    {
      verse: 13,
      text: "Greater love hath no man than this, that a man lay down his life for his friends.",
    },
    {
      verse: 16,
      text: "Ye have not chosen me, but I have chosen you, and ordained you, that ye should go and bring forth fruit, and that your fruit should remain: that whatsoever ye shall ask of the Father in my name, he may give it you.",
    },
  ],
});

johnChapters.push({
  chapter: 20,
  verses: [
    {
      verse: 1,
      text: "The first day of the week cometh Mary Magdalene early, when it was yet dark, unto the sepulchre, and seeth the stone taken away from the sepulchre.",
    },
    {
      verse: 11,
      text: "But Mary stood without at the sepulchre weeping: and as she wept, she stooped down, and looked into the sepulchre,",
    },
    {
      verse: 15,
      text: "Jesus saith unto her, Woman, why weepest thou? whom seekest thou? She, supposing him to be the gardener, saith unto him, Sir, if thou have borne him hence, tell me where thou hast laid him, and I will take him away.",
    },
    {
      verse: 16,
      text: "Jesus saith unto her, Mary. She turned herself, and saith unto him, Rabboni; which is to say, Master.",
    },
    {
      verse: 19,
      text: "Then the same day at evening, being the first day of the week, when the doors were shut where the disciples were assembled for fear of the Jews, came Jesus and stood in the midst, and saith unto them, Peace be unto you.",
    },
    {
      verse: 28,
      text: "And Thomas answered and said unto him, My Lord and my God.",
    },
    {
      verse: 29,
      text: "Jesus saith unto him, Thomas, because thou hast seen me, thou hast believed: blessed are they that have not seen, and yet have believed.",
    },
    {
      verse: 31,
      text: "But these are written, that ye might believe that Jesus is the Christ, the Son of God; and that believing ye might have life through his name.",
    },
  ],
});

const johnIncluded = new Set([1, 3, 11, 14, 15, 20]);
for (let c = 2; c <= 21; c++) {
  if (!johnIncluded.has(c)) {
    johnChapters.push({
      chapter: c,
      verses: [
        {
          verse: 1,
          text: `[John chapter ${c} — full text available in complete edition]`,
        },
      ],
    });
  }
}
johnChapters.sort((a, b) => a.chapter - b.chapter);
const john: Book = { name: "John", testament: "new", chapters: johnChapters };

// ─── Romans ───────────────────────────────────────────────────────────────────
const romansChapters: Chapter[] = [];

romansChapters.push({
  chapter: 1,
  verses: [
    {
      verse: 1,
      text: "Paul, a servant of Jesus Christ, called to be an apostle, separated unto the gospel of God,",
    },
    {
      verse: 2,
      text: "(Which he had promised afore by his prophets in the holy scriptures,)",
    },
    {
      verse: 3,
      text: "Concerning his Son Jesus Christ our Lord, which was made of the seed of David according to the flesh;",
    },
    {
      verse: 16,
      text: "For I am not ashamed of the gospel of Christ: for it is the power of God unto salvation to every one that believeth; to the Jew first, and also to the Greek.",
    },
    {
      verse: 17,
      text: "For therein is the righteousness of God revealed from faith to faith: as it is written, The just shall live by faith.",
    },
  ],
});

romansChapters.push({
  chapter: 3,
  verses: [
    {
      verse: 10,
      text: "As it is written, There is none righteous, no, not one:",
    },
    {
      verse: 20,
      text: "Therefore by the deeds of the law there shall no flesh be justified in his sight: for by the law is the knowledge of sin.",
    },
    {
      verse: 21,
      text: "But now the righteousness of God without the law is manifested, being witnessed by the law and the prophets;",
    },
    {
      verse: 22,
      text: "Even the righteousness of God which is by faith of Jesus Christ unto all and upon all them that believe: for there is no difference:",
    },
    {
      verse: 23,
      text: "For all have sinned, and come short of the glory of God;",
    },
    {
      verse: 24,
      text: "Being justified freely by his grace through the redemption that is in Christ Jesus:",
    },
    {
      verse: 28,
      text: "Therefore we conclude that a man is justified by faith without the deeds of the law.",
    },
  ],
});

romansChapters.push({
  chapter: 5,
  verses: [
    {
      verse: 1,
      text: "Therefore being justified by faith, we have peace with God through our Lord Jesus Christ:",
    },
    {
      verse: 3,
      text: "And not only so, but we glory in tribulations also: knowing that tribulation worketh patience;",
    },
    { verse: 4, text: "And patience, experience; and experience, hope:" },
    {
      verse: 5,
      text: "And hope maketh not ashamed; because the love of God is shed abroad in our hearts by the Holy Ghost which is given unto us.",
    },
    {
      verse: 8,
      text: "But God commendeth his love toward us, in that, while we were yet sinners, Christ died for us.",
    },
    {
      verse: 9,
      text: "Much more then, being now justified by his blood, we shall be saved from wrath through him.",
    },
    {
      verse: 10,
      text: "For if, when we were enemies, we were reconciled to God by the death of his Son, much more, being reconciled, we shall be saved by his life.",
    },
  ],
});

romansChapters.push({
  chapter: 8,
  verses: [
    {
      verse: 1,
      text: "There is therefore now no condemnation to them which are in Christ Jesus, who walk not after the flesh, but after the Spirit.",
    },
    {
      verse: 2,
      text: "For the law of the Spirit of life in Christ Jesus hath made me free from the law of sin and death.",
    },
    {
      verse: 14,
      text: "For as many as are led by the Spirit of God, they are the sons of God.",
    },
    {
      verse: 15,
      text: "For ye have not received the spirit of bondage again to fear; but ye have received the Spirit of adoption, whereby we cry, Abba, Father.",
    },
    {
      verse: 16,
      text: "The Spirit itself beareth witness with our spirit, that we are the children of God:",
    },
    {
      verse: 17,
      text: "And if children, then heirs; heirs of God, and joint-heirs with Christ; if so be that we suffer with him, that we may be also glorified together.",
    },
    {
      verse: 28,
      text: "And we know that all things work together for good to them that love God, to them who are the called according to his purpose.",
    },
    {
      verse: 31,
      text: "What shall we then say to these things? If God be for us, who can be against us?",
    },
    {
      verse: 35,
      text: "Who shall separate us from the love of Christ? shall tribulation, or distress, or persecution, or famine, or nakedness, or peril, or sword?",
    },
    {
      verse: 37,
      text: "Nay, in all these things we are more than conquerors through him that loved us.",
    },
    {
      verse: 38,
      text: "For I am persuaded, that neither death, nor life, nor angels, nor principalities, nor powers, nor things present, nor things to come,",
    },
    {
      verse: 39,
      text: "Nor height, nor depth, nor any other creature, shall be able to separate us from the love of God, which is in Christ Jesus our Lord.",
    },
  ],
});

romansChapters.push({
  chapter: 12,
  verses: [
    {
      verse: 1,
      text: "I beseech you therefore, brethren, by the mercies of God, that ye present your bodies a living sacrifice, holy, acceptable unto God, which is your reasonable service.",
    },
    {
      verse: 2,
      text: "And be not conformed to this world: but be ye transformed by the renewing of your mind, that ye may prove what is that good, and acceptable, and perfect, will of God.",
    },
    {
      verse: 9,
      text: "Let love be without dissimulation. Abhor that which is evil; cleave to that which is good.",
    },
    {
      verse: 10,
      text: "Be kindly affectioned one to another with brotherly love; in honour preferring one another;",
    },
    {
      verse: 12,
      text: "Rejoicing in hope; patient in tribulation; continuing instant in prayer;",
    },
    {
      verse: 16,
      text: "Be of the same mind one toward another. Mind not high things, but condescend to men of low estate. Be not wise in your own conceits.",
    },
    {
      verse: 18,
      text: "If it be possible, as much as lieth in you, live peaceably with all men.",
    },
    {
      verse: 21,
      text: "Be not overcome of evil, but overcome evil with good.",
    },
  ],
});

const romansIncluded = new Set([1, 3, 5, 8, 12]);
for (let c = 2; c <= 16; c++) {
  if (!romansIncluded.has(c)) {
    romansChapters.push({
      chapter: c,
      verses: [
        {
          verse: 1,
          text: `[Romans chapter ${c} — full text available in complete edition]`,
        },
      ],
    });
  }
}
romansChapters.sort((a, b) => a.chapter - b.chapter);
const romans: Book = {
  name: "Romans",
  testament: "new",
  chapters: romansChapters,
};

// ─── Revelation ───────────────────────────────────────────────────────────────
const revelationChapters: Chapter[] = [];

revelationChapters.push({
  chapter: 1,
  verses: [
    {
      verse: 1,
      text: "The Revelation of Jesus Christ, which God gave unto him, to shew unto his servants things which must shortly come to pass; and he sent and signified it by his angel unto his servant John:",
    },
    {
      verse: 3,
      text: "Blessed is he that readeth, and they that hear the words of this prophecy, and keep those things which are written therein: for the time is at hand.",
    },
    {
      verse: 7,
      text: "Behold, he cometh with clouds; and every eye shall see him, and they also which pierced him: and all kindreds of the earth shall wail because of him. Even so, Amen.",
    },
    {
      verse: 8,
      text: "I am Alpha and Omega, the beginning and the ending, saith the Lord, which is, and which was, and which is to come, the Almighty.",
    },
    {
      verse: 17,
      text: "And when I saw him, I fell at his feet as dead. And he laid his right hand upon me, saying unto me, Fear not; I am the first and the last:",
    },
    {
      verse: 18,
      text: "I am he that liveth, and was dead; and, behold, I am alive for evermore, Amen; and have the keys of hell and of death.",
    },
  ],
});

revelationChapters.push({
  chapter: 3,
  verses: [
    {
      verse: 20,
      text: "Behold, I stand at the door, and knock: if any man hear my voice, and open the door, I will come in to him, and will sup with him, and he with me.",
    },
    {
      verse: 21,
      text: "To him that overcometh will I grant to sit with me in my throne, even as I also overcame, and am set down with my Father in his throne.",
    },
  ],
});

revelationChapters.push({
  chapter: 21,
  verses: [
    {
      verse: 1,
      text: "And I saw a new heaven and a new earth: for the first heaven and the first earth were passed away; and there was no more sea.",
    },
    {
      verse: 2,
      text: "And I John saw the holy city, new Jerusalem, coming down from God out of heaven, prepared as a bride adorned for her husband.",
    },
    {
      verse: 3,
      text: "And I heard a great voice out of heaven saying, Behold, the tabernacle of God is with men, and he will dwell with them, and they shall be his people, and God himself shall be with them, and be their God.",
    },
    {
      verse: 4,
      text: "And God shall wipe away all tears from their eyes; and there shall be no more death, neither sorrow, nor crying, neither shall there be any more pain: for the former things are passed away.",
    },
    {
      verse: 5,
      text: "And he that sat upon the throne said, Behold, I make all things new. And he said unto me, Write: for these words are true and faithful.",
    },
    {
      verse: 6,
      text: "And he said unto me, It is done. I am Alpha and Omega, the beginning and the end. I will give unto him that is athirst of the fountain of the water of life freely.",
    },
  ],
});

revelationChapters.push({
  chapter: 22,
  verses: [
    {
      verse: 1,
      text: "And he shewed me a pure river of water of life, clear as crystal, proceeding out of the throne of God and of the Lamb.",
    },
    {
      verse: 2,
      text: "In the midst of the street of it, and on either side of the river, was there the tree of life, which bare twelve manner of fruits, and yielded her fruit every month: and the leaves of the tree were for the healing of the nations.",
    },
    {
      verse: 3,
      text: "And there shall be no more curse: but the throne of God and of the Lamb shall be in it; and his servants shall serve him:",
    },
    {
      verse: 4,
      text: "And they shall see his face; and his name shall be in their foreheads.",
    },
    {
      verse: 12,
      text: "And, behold, I come quickly; and my reward is with me, to give every man according as his work shall be.",
    },
    {
      verse: 13,
      text: "I am Alpha and Omega, the beginning and the end, the first and the last.",
    },
    {
      verse: 17,
      text: "And the Spirit and the bride say, Come. And let him that heareth say, Come. And let him that is athirst come. And whosoever will, let him take the water of life freely.",
    },
    {
      verse: 20,
      text: "He which testifieth these things saith, Surely I come quickly. Amen. Even so, come, Lord Jesus.",
    },
    {
      verse: 21,
      text: "The grace of our Lord Jesus Christ be with you all. Amen.",
    },
  ],
});

const revelationIncluded = new Set([1, 3, 21, 22]);
for (let c = 2; c <= 22; c++) {
  if (!revelationIncluded.has(c)) {
    revelationChapters.push({
      chapter: c,
      verses: [
        {
          verse: 1,
          text: `[Revelation chapter ${c} — full text available in complete edition]`,
        },
      ],
    });
  }
}
revelationChapters.sort((a, b) => a.chapter - b.chapter);
const revelation: Book = {
  name: "Revelation",
  testament: "new",
  chapters: revelationChapters,
};

// ─── Stub books ───────────────────────────────────────────────────────────────
function makeStubBook(
  name: string,
  testament: "old" | "new",
  chapterCount: number,
): Book {
  const chapters: Chapter[] = [];
  for (let c = 1; c <= chapterCount; c++) {
    chapters.push({
      chapter: c,
      verses: [
        {
          verse: 1,
          text: `[${name} chapter ${c} — full text available in complete edition]`,
        },
      ],
    });
  }
  return { name, testament, chapters };
}

const fullBooks = new Set([
  "Genesis",
  "Psalms",
  "Proverbs",
  "Matthew",
  "John",
  "Romans",
  "Revelation",
]);

export const BIBLE: Book[] = ALL_BOOKS.map((meta) => {
  if (meta.name === "Genesis") return genesis;
  if (meta.name === "Psalms") return psalms;
  if (meta.name === "Proverbs") return proverbs;
  if (meta.name === "Matthew") return matthew;
  if (meta.name === "John") return john;
  if (meta.name === "Romans") return romans;
  if (meta.name === "Revelation") return revelation;
  return makeStubBook(meta.name, meta.testament, meta.chapterCount);
});

export function hasFullText(bookName: string): boolean {
  return fullBooks.has(bookName);
}

export function getBook(bookName: string): Book | undefined {
  return BIBLE.find((b) => b.name === bookName);
}

export function getChapter(
  bookName: string,
  chapterNum: number,
): Chapter | undefined {
  const book = getBook(bookName);
  return book?.chapters.find((c) => c.chapter === chapterNum);
}
