export interface Prophecy {
  id: string;
  title: string;
  description: string;
  propheticRef: string;
  propheticText: string;
  fulfillmentRef?: string;
  fulfillmentText?: string;
  fulfillmentNote?: string;
  status: "fulfilled" | "awaiting";
  category: "Messianic" | "End Times" | "Israel" | "Judgment" | "Salvation";
}

export const prophecies: Prophecy[] = [
  // ─── FULFILLED ─────────────────────────────────────────────────────────────
  {
    id: "virgin-birth",
    title: "The Virgin Birth",
    description:
      "Isaiah prophesied that a virgin would conceive and bear a son named Immanuel, meaning 'God with us.' This was fulfilled when Mary, a virgin, conceived Jesus by the Holy Spirit. Matthew's Gospel explicitly quotes this prophecy and declares its fulfillment.",
    propheticRef: "Isaiah 7:14",
    propheticText:
      "Therefore the Lord himself shall give you a sign; Behold, a virgin shall conceive, and bear a son, and shall call his name Immanuel.",
    fulfillmentRef: "Matthew 1:22-23",
    fulfillmentText:
      "Now all this was done, that it might be fulfilled which was spoken of the Lord by the prophet, saying, Behold, a virgin shall be with child, and shall bring forth a son, and they shall call his name Emmanuel, which being interpreted is, God with us.",
    fulfillmentNote:
      "Fulfilled in the birth of Jesus Christ to Mary, a virgin, approximately 700 years after Isaiah's prophecy.",
    status: "fulfilled",
    category: "Messianic",
  },
  {
    id: "born-bethlehem",
    title: "Born in Bethlehem",
    description:
      "The prophet Micah named the precise birthplace of the coming Messiah — Bethlehem of Judah — more than 700 years before Christ's birth. He described this ruler as one whose goings forth were from everlasting, pointing to the eternal nature of the coming King.",
    propheticRef: "Micah 5:2",
    propheticText:
      "But thou, Bethlehem Ephratah, though thou be little among the thousands of Judah, yet out of thee shall he come forth unto me that is to be ruler in Israel; whose goings forth have been from of old, from everlasting.",
    fulfillmentRef: "Matthew 2:1-6",
    fulfillmentText:
      "Now when Jesus was born in Bethlehem of Judaea in the days of Herod the king, behold, there came wise men from the east to Jerusalem, Saying, Where is he that is born King of the Jews? for we have seen his star in the east, and are come to worship him.",
    fulfillmentNote:
      "Jesus was born in Bethlehem of Judea during the reign of Herod the Great, exactly as Micah foretold.",
    status: "fulfilled",
    category: "Messianic",
  },
  {
    id: "flight-egypt",
    title: "Flight to Egypt",
    description:
      "Hosea's account of Israel being called out of Egypt was also a prophetic type pointing to the Messiah. When Herod sought to kill the infant Jesus, Joseph fled with Mary and Jesus to Egypt — and they returned when Herod died, fulfilling this ancient word.",
    propheticRef: "Hosea 11:1",
    propheticText:
      "When Israel was a child, then I loved him, and called my son out of Egypt.",
    fulfillmentRef: "Matthew 2:14-15",
    fulfillmentText:
      "When he arose, he took the young child and his mother by night, and departed into Egypt: And was there until the death of Herod: that it might be fulfilled which was spoken of the Lord by the prophet, saying, Out of Egypt have I called my son.",
    fulfillmentNote:
      "Joseph, Mary, and Jesus fled to Egypt to escape Herod's massacre. They returned after Herod's death, fulfilling the prophecy.",
    status: "fulfilled",
    category: "Messianic",
  },
  {
    id: "galilee-ministry",
    title: "Ministry in Galilee",
    description:
      "Isaiah foresaw that the land of Zebulon and Naphtali — the region of Galilee — would one day see a great light amid its darkness. Jesus began His public ministry and called His first disciples in this very region, illuminating it with the light of the Gospel.",
    propheticRef: "Isaiah 9:1-2",
    propheticText:
      "Nevertheless the dimness shall not be such as was in her vexation, when at the first he lightly afflicted the land of Zebulun and the land of Naphtali, and afterward did more grievously afflict her by the way of the sea, beyond Jordan, in Galilee of the nations. The people that walked in darkness have seen a great light: they that dwell in the land of the shadow of death, upon them hath the light shined.",
    fulfillmentRef: "Matthew 4:13-16",
    fulfillmentText:
      "And leaving Nazareth, he came and dwelt in Capernaum, which is upon the sea coast, in the borders of Zabulon and Nephthalim: That it might be fulfilled which was spoken by Esaias the prophet, saying, The land of Zabulon, and the land of Nephthalim, by the way of the sea, beyond Jordan, Galilee of the Gentiles; The people which sat in darkness saw great light; and to them which sat in the region and shadow of death light is sprung up.",
    fulfillmentNote:
      "Jesus settled in Capernaum in the region of Galilee and began preaching, fulfilling Isaiah's ancient word about a great light in that land.",
    status: "fulfilled",
    category: "Messianic",
  },
  {
    id: "triumphal-entry",
    title: "Triumphal Entry on a Donkey",
    description:
      "Zechariah described the Messiah's arrival in Jerusalem — humble, riding on a donkey's colt. On Palm Sunday, Jesus deliberately fulfilled this prophecy as crowds spread their cloaks and palm branches before Him, crying 'Hosanna!'",
    propheticRef: "Zechariah 9:9",
    propheticText:
      "Rejoice greatly, O daughter of Zion; shout, O daughter of Jerusalem: behold, thy King cometh unto thee: he is just, and having salvation; lowly, and riding upon an ass, and upon a colt the foal of an ass.",
    fulfillmentRef: "Matthew 21:4-9",
    fulfillmentText:
      "All this was done, that it might be fulfilled which was spoken by the prophet, saying, Tell ye the daughter of Sion, Behold, thy King cometh unto thee, meek, and sitting upon an ass, and a colt the foal of an ass. And the disciples went, and did as Jesus commanded them, And brought the ass, and the colt, and put on them their clothes, and they set him thereon. And a very great multitude spread their garments in the way; others cut down branches from the trees, and strawed them in the way; And the multitudes that went before, and that followed, cried, saying, Hosanna to the Son of David: Blessed is he that cometh in the name of the Lord; Hosanna in the highest.",
    fulfillmentNote:
      "Jesus entered Jerusalem riding a donkey on the first Palm Sunday, fulfilling Zechariah's prophecy to the letter.",
    status: "fulfilled",
    category: "Messianic",
  },
  {
    id: "betrayal-silver",
    title: "Betrayed for 30 Pieces of Silver",
    description:
      "Zechariah precisely named the price — thirty pieces of silver — at which the Shepherd would be valued and rejected. Judas Iscariot betrayed Jesus for exactly this amount, and the money was ultimately thrown back into the temple and used to buy a potter's field.",
    propheticRef: "Zechariah 11:12-13",
    propheticText:
      "And I said unto them, If ye think good, give me my price; and if not, forbear. So they weighed for my price thirty pieces of silver. And the LORD said unto me, Cast it unto the potter: a goodly price that I was prised at of them. And I took the thirty pieces of silver, and cast them to the potter in the house of the LORD.",
    fulfillmentRef: "Matthew 26:14-15; 27:3-10",
    fulfillmentText:
      "Then one of the twelve, called Judas Iscariot, went unto the chief priests, And said unto them, What will ye give me, and I will deliver him unto you? And they covenanted with him for thirty pieces of silver. Then Judas, which had betrayed him, when he saw that he was condemned, repented himself, and brought again the thirty pieces of silver to the chief priests and elders... And he cast down the pieces of silver in the temple, and departed, and went and hanged himself. And the chief priests took the silver pieces, and said, It is not lawful for to put them into the treasury, because it is the price of blood. And they took counsel, and bought with them the potter's field, to bury strangers in.",
    fulfillmentNote:
      "Judas agreed to betray Jesus for exactly 30 pieces of silver. He later threw the money into the temple, and it was used to buy a potter's field.",
    status: "fulfilled",
    category: "Messianic",
  },
  {
    id: "crucifixion-pierced",
    title: "Hands and Feet Pierced at Crucifixion",
    description:
      "Psalm 22, written a thousand years before Roman crucifixion was even invented, describes in vivid detail the suffering of a man whose hands and feet are pierced, surrounded by mockers. Every detail aligns precisely with the crucifixion of Jesus.",
    propheticRef: "Psalm 22:16",
    propheticText:
      "For dogs have compassed me: the assembly of the wicked have inclosed me: they pierced my hands and my feet.",
    fulfillmentRef: "John 20:25-27",
    fulfillmentText:
      "The other disciples therefore said unto him, We have seen the Lord. But he said unto them, Except I shall see in his hands the print of the nails, and put my finger into the print of the nails, and thrust my hand into his side, I will not believe. And after eight days again his disciples were within, and Thomas with them: then came Jesus, the doors being shut, and stood in the midst, and said, Peace be unto you. Then saith he to Thomas, Reach hither thy finger, and behold my hands; and reach hither thy hand, and thrust it into my side: and be not faithless, but believing.",
    fulfillmentNote:
      "Jesus was crucified — nails driven through His hands and feet — and the risen Christ showed Thomas the nail marks as proof of His resurrection.",
    status: "fulfilled",
    category: "Messianic",
  },
  {
    id: "lots-garments",
    title: "Soldiers Cast Lots for His Garments",
    description:
      "Psalm 22 contains a remarkable detail — that the sufferer's clothing would be divided and lots cast for his garment. At the cross, Roman soldiers literally divided Jesus' clothing and cast lots for His seamless tunic, exactly as the Psalm foretold.",
    propheticRef: "Psalm 22:18",
    propheticText:
      "They part my garments among them, and cast lots upon my vesture.",
    fulfillmentRef: "John 19:23-24",
    fulfillmentText:
      "Then the soldiers, when they had crucified Jesus, took his garments, and made four parts, to every soldier a part; and also his coat: now the coat was without seam, woven from the top throughout. They said therefore among themselves, Let us not rend it, but cast lots for it, whose it shall be: that the scripture might be fulfilled, which saith, They parted my raiment among them, and for my vesture they did cast lots. These things therefore the soldiers did.",
    fulfillmentNote:
      "Roman soldiers divided Jesus' outer garments among themselves and cast lots for His seamless tunic rather than tear it, fulfilling the Psalm precisely.",
    status: "fulfilled",
    category: "Messianic",
  },
  {
    id: "no-bone-broken",
    title: "Not a Bone Shall Be Broken",
    description:
      "The Passover lamb was to be eaten without breaking any of its bones — a type pointing forward to the Lamb of God. Psalm 34 also promised that God preserves His righteous servant from broken bones. When soldiers came to hasten Jesus' death, they found He had already died and broke no bones.",
    propheticRef: "Psalm 34:20",
    propheticText: "He keepeth all his bones: not one of them is broken.",
    fulfillmentRef: "John 19:33-36",
    fulfillmentText:
      "But when they came to Jesus, and saw that he was dead already, they brake not his legs: But one of the soldiers with a spear pierced his side, and forthwith came there out blood and water. And he that saw it bare record, and his record is true: and he knoweth that he saith true, that ye might believe. For these things were done, that the scripture should be fulfilled, A bone of him shall not be broken.",
    fulfillmentNote:
      "The soldiers broke the legs of the two criminals crucified with Jesus, but when they came to Jesus they saw He was already dead and did not break His legs.",
    status: "fulfilled",
    category: "Messianic",
  },
  {
    id: "resurrection",
    title: "The Resurrection of Christ",
    description:
      "David wrote in Psalm 16 that God would not allow His Holy One to see corruption — pointing to a resurrection before bodily decay. Peter preached at Pentecost that David himself died and was buried, so this could only refer to the risen Messiah, Jesus Christ.",
    propheticRef: "Psalm 16:10",
    propheticText:
      "For thou wilt not leave my soul in hell; neither wilt thou suffer thine Holy One to see corruption.",
    fulfillmentRef: "Acts 2:30-32",
    fulfillmentText:
      "Therefore being a prophet, and knowing that God had sworn with an oath to him, that of the fruit of his loins, according to the flesh, he would raise up Christ to sit on his throne; He seeing this before spake of the resurrection of Christ, that his soul was not left in hell, neither his flesh did see corruption. This Jesus hath God raised up, whereof we all are witnesses.",
    fulfillmentNote:
      "Jesus rose from the dead on the third day, before His body could see corruption, fulfilling David's prophetic Psalm 500 years before the event.",
    status: "fulfilled",
    category: "Messianic",
  },
  {
    id: "jerusalem-destroyed",
    title: "Destruction of Jerusalem (70 AD)",
    description:
      "As Jesus left the temple, He declared that not one stone would be left on another — a stunning prediction about the grandest building of the ancient world. In 70 AD, Roman general Titus completely destroyed Jerusalem and the temple, fulfilling this prophecy to the letter.",
    propheticRef: "Matthew 24:1-2",
    propheticText:
      "And Jesus went out, and departed from the temple: and his disciples came to him for to shew him the buildings of the temple. And Jesus said unto them, See ye not all these things? verily I say unto you, There shall not be left here one stone upon another, that shall not be thrown down.",
    fulfillmentRef: "Historical fulfillment — 70 AD",
    fulfillmentNote:
      "In 70 AD, the Roman army under Titus laid siege to Jerusalem, destroyed the city, and demolished the temple. The Romans even plowed over the temple mount.",
    status: "fulfilled",
    category: "Israel",
  },
  {
    id: "israel-scattered",
    title: "Scattering of Israel Among the Nations",
    description:
      "Moses warned the children of Israel that disobedience would lead to their exile and scattering among all nations of the earth. This was fulfilled through the Assyrian, Babylonian, and Roman dispersions, and culminated in the great Diaspora following the destruction of Jerusalem in 70 AD.",
    propheticRef: "Deuteronomy 28:64",
    propheticText:
      "And the LORD shall scatter thee among all people, from the one end of the earth even unto the other; and there thou shalt serve other gods, which neither thou nor thy fathers have known, even wood and stone.",
    fulfillmentRef: "Historical fulfillment — 70–1948 AD",
    fulfillmentNote:
      "The Jewish people were scattered throughout the world following the Roman conquest of Jerusalem, living in exile among the nations for nearly 1,900 years.",
    status: "fulfilled",
    category: "Israel",
  },
  {
    id: "israel-restored",
    title: "Return of Israel to the Land (1948)",
    description:
      "Ezekiel saw a vision of dry bones coming to life — a picture of the nation of Israel being restored to their land after centuries of exile. In May 1948, the modern State of Israel was declared, a miracle of history that fulfilled what many prophets foretold about the regathering of the Jewish people.",
    propheticRef: "Ezekiel 37:21-22",
    propheticText:
      "And say unto them, Thus saith the Lord GOD; Behold, I will take the children of Israel from among the heathen, whither they be gone, and will gather them on every side, and bring them into their own land: And I will make them one nation in the land upon the mountains of Israel; and one king shall be king to them all: and they shall be no more two nations, neither shall they be divided into two kingdoms any more at all.",
    fulfillmentRef: "Historical fulfillment — May 14, 1948",
    fulfillmentNote:
      "On May 14, 1948, the State of Israel was declared, gathering Jews from across the nations back to their ancestral homeland after nearly 1,900 years of Diaspora.",
    status: "fulfilled",
    category: "Israel",
  },

  // ─── AWAITING FULFILLMENT ───────────────────────────────────────────────────
  {
    id: "the-rapture",
    title: "The Rapture",
    description:
      "Paul describes a sudden, miraculous event in which living and resurrected believers are caught up together to meet the Lord in the air. This 'catching away' is the blessed hope of the Church — the moment when Christ's own are taken to be with Him before the final judgments of the age.",
    propheticRef: "1 Thessalonians 4:16-17",
    propheticText:
      "For the Lord himself shall descend from heaven with a shout, with the voice of the archangel, and with the trump of God: and the dead in Christ shall rise first: Then we which are alive and remain shall be caught up together with them in the clouds, to meet the Lord in the air: and so shall we ever be with the Lord.",
    status: "awaiting",
    category: "End Times",
  },
  {
    id: "second-coming",
    title: "The Second Coming of Christ",
    description:
      "Unlike His first coming in humility, Christ's second coming will be in glory, power, and majesty — visible to every eye. He will return as the King of kings and Lord of lords, riding on a white horse, to judge the nations and establish His eternal kingdom on earth.",
    propheticRef: "Revelation 19:11-16",
    propheticText:
      "And I saw heaven opened, and behold a white horse; and he that sat upon him was called Faithful and True, and in righteousness he doth judge and make war. His eyes were as a flame of fire, and on his head were many crowns; and he had a name written, that no man knew, but he himself. And he was clothed with a vesture dipped in blood: and his name is called The Word of God. And the armies which were in heaven followed him upon white horses, clothed in fine linen, white and clean. And out of his mouth goeth a sharp sword, that with it he should smite the nations: and he shall rule them with a rod of iron: and he treadeth the winepress of the fierceness and wrath of Almighty God. And he hath on his vesture and on his thigh a name written, KING OF KINGS, AND LORD OF LORDS.",
    status: "awaiting",
    category: "End Times",
  },
  {
    id: "great-tribulation",
    title: "The Great Tribulation",
    description:
      "Jesus described a coming period of tribulation greater than anything the world has ever seen or will see again — a time of unprecedented suffering and judgment. John's Revelation calls those who endure it 'the ones who came out of the great tribulation, having washed their robes in the blood of the Lamb.'",
    propheticRef: "Matthew 24:21",
    propheticText:
      "For then shall be great tribulation, such as was not since the beginning of the world to this time, no, nor ever shall be.",
    status: "awaiting",
    category: "Judgment",
  },
  {
    id: "battle-armageddon",
    title: "The Battle of Armageddon",
    description:
      "The final great battle of history will be fought at Armageddon — the valley of Megiddo in Israel. The kings of the earth will gather their armies against Jerusalem, and it is at this moment that Christ returns in glory to deliver Israel and destroy the armies of the nations.",
    propheticRef: "Revelation 16:14-16",
    propheticText:
      "For they are the spirits of devils, working miracles, which go forth unto the kings of the earth and of the whole world, to gather them to the battle of that great day of God Almighty. Behold, I come as a thief. Blessed is he that watcheth, and keepeth his garments, lest he walk naked, and they see his shame. And he gathered them together into a place called in the Hebrew tongue Armageddon.",
    status: "awaiting",
    category: "End Times",
  },
  {
    id: "antichrist",
    title: "The Antichrist Revealed",
    description:
      "Paul describes a 'man of lawlessness' who will arise in the last days, exalting himself above all that is called God, and seating himself in the temple of God as though he were God. This figure — the Antichrist — will deceive many with false signs and wonders before being destroyed by Christ's return.",
    propheticRef: "2 Thessalonians 2:3-4",
    propheticText:
      "Let no man deceive you by any means: for that day shall not come, except there come a falling away first, and that man of sin be revealed, the son of perdition; Who opposeth and exalteth himself above all that is called God, or that is worshipped; so that he as God sitteth in the temple of God, shewing himself that he is God.",
    status: "awaiting",
    category: "End Times",
  },
  {
    id: "mark-of-beast",
    title: "The Mark of the Beast",
    description:
      "John saw a vision of a global economic system in which no one could buy or sell without receiving a mark on their right hand or forehead — the number of the beast. This system will enforce allegiance to the Antichrist and represent the ultimate test of faithfulness during the Tribulation.",
    propheticRef: "Revelation 13:16-18",
    propheticText:
      "And he causeth all, both small and great, rich and poor, free and bond, to receive a mark in their right hand, or in their foreheads: And that no man might buy or sell, save he that had the mark, or the name of the beast, or the number of his name. Here is wisdom. Let him that hath understanding count the number of the beast: for it is the number of a man; and his number is Six hundred threescore and six.",
    status: "awaiting",
    category: "End Times",
  },
  {
    id: "third-temple",
    title: "Third Temple Rebuilt in Jerusalem",
    description:
      "Paul's prophecy about the Antichrist sitting in the temple of God implies that a Third Temple will be built in Jerusalem before or during the Tribulation. This expectation is central to Jewish and prophetic eschatology, and movements to rebuild the temple in Jerusalem continue to this day.",
    propheticRef: "2 Thessalonians 2:4",
    propheticText:
      "Who opposeth and exalteth himself above all that is called God, or that is worshipped; so that he as God sitteth in the temple of God, shewing himself that he is God.",
    status: "awaiting",
    category: "Israel",
  },
  {
    id: "millennium",
    title: "The 1,000-Year Reign of Christ",
    description:
      "After His return, Christ will reign on the earth for a thousand years — a period of unparalleled peace, justice, and blessing. Satan will be bound during this time, and the resurrected saints will reign with Christ. This golden age will fulfill the ancient promises made to David about his kingdom's eternal extent.",
    propheticRef: "Revelation 20:4-6",
    propheticText:
      "And I saw thrones, and they sat upon them, and judgment was given unto them: and I saw the souls of them that were beheaded for the witness of Jesus, and for the word of God, and which had not worshipped the beast, neither his image, neither had received his mark upon their foreheads, or in their hands; and they lived and reigned with Christ a thousand years. But the rest of the dead lived not again until the thousand years were finished. This is the first resurrection. Blessed and holy is he that hath part in the first resurrection: on such the second death hath no power, but they shall be priests of God and of Christ, and shall reign with him a thousand years.",
    status: "awaiting",
    category: "Salvation",
  },
  {
    id: "final-judgment",
    title: "The Final Judgment — Great White Throne",
    description:
      "After the Millennium, all the dead who were not part of the first resurrection will stand before God's Great White Throne to be judged according to their works. The books will be opened, including the Book of Life, and all whose names are not written there will face the second death — the lake of fire.",
    propheticRef: "Revelation 20:11-15",
    propheticText:
      "And I saw a great white throne, and him that sat on it, from whose face the earth and the heaven fled away; and there was found no place for them. And I saw the dead, small and great, stand before God; and the books were opened: and another book was opened, which is the book of life: and the dead were judged out of those things which were written in the books, according to their works. And the sea gave up the dead which were in it; and death and hell delivered up the dead which were in them: and they were judged every man according to their works. And death and hell were cast into the lake of fire. This is the second death. And whosoever was not found written in the book of life was cast into the lake of fire.",
    status: "awaiting",
    category: "Judgment",
  },
  {
    id: "new-heaven-earth",
    title: "New Heaven and New Earth",
    description:
      "After all judgment is complete, God will renew all of creation — the old heaven and earth passing away to be replaced by something entirely new and glorious. This is the ultimate fulfillment of God's redemptive plan: creation restored, sin and death destroyed forever, and God dwelling with His people.",
    propheticRef: "Revelation 21:1",
    propheticText:
      "And I saw a new heaven and a new earth: for the first heaven and the first earth were passed away; and there was no more sea.",
    status: "awaiting",
    category: "Salvation",
  },
  {
    id: "new-jerusalem",
    title: "The New Jerusalem",
    description:
      "John saw the Holy City — the New Jerusalem — descending from heaven like a bride adorned for her husband. God Himself will dwell with His people in this city. There will be no more death, mourning, crying, or pain. The glory of God will be its light and the Lamb its lamp.",
    propheticRef: "Revelation 21:2-4",
    propheticText:
      "And I John saw the holy city, new Jerusalem, coming down from God out of heaven, prepared as a bride adorned for her husband. And I heard a great voice out of heaven saying, Behold, the tabernacle of God is with men, and he will dwell with them, and they shall be his people, and God himself shall be with them, and be their God. And God shall wipe away all tears from their eyes; and there shall be no more death, neither sorrow, nor crying, neither shall there be any more pain: for the former things are passed away.",
    status: "awaiting",
    category: "Salvation",
  },
  {
    id: "israel-salvation",
    title: "All Israel Turns to Christ",
    description:
      "Zechariah prophesied that at the moment of Christ's return, the house of David and the inhabitants of Jerusalem will look upon Him whom they pierced, and mourn for Him. Paul confirms this in Romans — a day is coming when all Israel will be saved as God removes the veil from their hearts.",
    propheticRef: "Zechariah 12:10",
    propheticText:
      "And I will pour upon the house of David, and upon the inhabitants of Jerusalem, the spirit of grace and of supplications: and they shall look upon me whom they have pierced, and they shall mourn for him, as one mourneth for his only son, and shall be in bitterness for him, as one that is in bitterness for his firstborn.",
    status: "awaiting",
    category: "Israel",
  },
];

export const categories = [
  "All Categories",
  "Messianic",
  "End Times",
  "Israel",
  "Judgment",
  "Salvation",
] as const;

export type CategoryFilter = (typeof categories)[number];
