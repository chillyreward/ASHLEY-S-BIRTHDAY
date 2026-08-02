export interface TimelineItem {
  id: string;
  stage: string;
  title: string;
  date?: string;
  location?: string;
  description: string;
  image?: string;
  quote?: string;
  tag?: string;
}

export interface NoticeItem {
  id: string;
  title: string;
  detail: string;
  iconName?: string;
}

export interface NineteenThing {
  id: number;
  title: string;
  description: string;
  category?: string;
  image?: string;
}

export interface MemoryScrapbookItem {
  id: string;
  caption: string;
  date?: string;
  image: string;
  rotation?: number;
  note?: string;
  prompt?: string;
  tapeColor?: string;
}

export interface EnvelopeSurprise {
  id: string;
  type: "envelope" | "gift" | "card" | "photo" | "letter";
  sender: string;
  instruction: string;
  title: string;
  content: string;
  image?: string;
  stamp?: string;
  color?: string;
}

export interface BirthdayLetter {
  salutation: string;
  opening: string;
  paragraphs: string[];
  closing: string;
  signOff: string;
}

export interface BirthdayWish {
  id: string;
  wish: string;
  author?: string;
}

export interface FinalSectionData {
  openingWait: string;
  openingNotice: string;
  finalImage: string;
  line1: string;
  line2: string;
  line3: string;
  line4: string;
  footerText: string;
}

export interface BirthdayData {
  name: string;
  age: number;
  birthDate: string;
  formattedDate: string;
  heroImages: string[];
  audio: {
    src: string;
    title: string;
    artist: string;
  };
  openingPhrases: {
    subtleGreeting: string;
    preludeText: string;
    curiosityPrompt: string;
  };
  relationshipTimeline: TimelineItem[];
  thingsINoticed: NoticeItem[];
  nineteenThings: NineteenThing[];
  memories: MemoryScrapbookItem[];
  surprises: EnvelopeSurprise[];
  letter: BirthdayLetter;
  wishes: BirthdayWish[];
  finalSection: FinalSectionData;
}

export const birthdayData: BirthdayData = {
  name: "Ashley",
  age: 19,
  birthDate: "2026-08-03",
  formattedDate: "August 3, 2026",
  heroImages: [
    "/images/ashley-01.jpg",
    "/images/ashley-02.jpg",
    "/images/ashley-03.jpg",
    "/images/ashley-04.jpg",
  ],
  audio: {
    src: "/audio/birthday-song.mp3",
    title: "Happy Birthday Ashley",
    artist: "A Special Song For You",
  },
  openingPhrases: {
    subtleGreeting: "Remember this?",
    preludeText: "Before you turn 19...",
    curiosityPrompt: "Open this.",
  },
  relationshipTimeline: [
    {
      id: "stage-1",
      stage: "1. The Spark",
      title: "When We First Met",
      date: "The Beginning",
      location: "Where It All Started",
      description: "From the very first conversation, there was something undeniably magnetic about you. A smile that lit up the whole space and made everything else quiet down.",
      image: "/images/ashley-01.jpg",
      quote: "Some people enter your life and instantly change the frequency of everything.",
      tag: "First Sight",
    },
    {
      id: "stage-2",
      stage: "2. The Connection",
      title: "First Meaningful Moments",
      date: "Early Days",
      location: "Late Night Conversations",
      description: "Hours felt like minutes whenever we spoke. We talked about everything and nothing, discovering how naturally our thoughts synced together.",
      image: "/images/ashley-02.jpg",
      quote: "Talking to you felt like coming home to a place I had known forever.",
      tag: "Unforgettable",
    },
    {
      id: "stage-3",
      stage: "3. The Warmth",
      title: "Early Memories",
      date: "Shared Laughs",
      location: "Our Favorite Spots",
      description: "Every small outing turned into an adventure. Your contagious laughter, your spontaneous energy, and those soft look-away smiles.",
      image: "/images/ashley-03.jpg",
      quote: "Happiness became so simple: just being wherever you were.",
      tag: "Pure Joy",
    },
    {
      id: "stage-4",
      stage: "4. The Dates",
      title: "Special Days & Adventures",
      date: "Memorable Dates",
      location: "Everywhere With You",
      description: "From quiet coffee runs to long walks where we lost track of time. Every single date brought out a new side of your gentle, hilarious, and thoughtful spirit.",
      image: "/images/ashley-04.jpg",
      quote: "The best place in the world is right beside you.",
      tag: "Adventures",
    },
    {
      id: "stage-5",
      stage: "5. The Little Details",
      title: "Things We Discovered",
      date: "Growing Closer",
      location: "Deep Discussions",
      description: "Learning all your little quirks, your passion, the music that makes you sing along, and the way you care so deeply about the people in your life.",
      image: "/images/ashley-01.jpg",
      quote: "The more I learned about you, the more incredible you became to me.",
      tag: "Discovery",
    },
    {
      id: "stage-6",
      stage: "6. The Bond",
      title: "Moments We Became Closer",
      date: "Deepening Love",
      location: "Quiet Moments",
      description: "Through every high and every quiet day, standing by each other showed us what real trust and warmth feel like. You became my safest space.",
      image: "/images/ashley-02.jpg",
      quote: "You are my favorite thought every morning and my peace every night.",
      tag: "Closer Than Ever",
    },
    {
      id: "stage-7",
      stage: "7. The Favorites",
      title: "Favorite Shared Memories",
      date: "Treasured Moments",
      location: "In Our Hearts",
      description: "Looking back at the snapshots of our journey together—each picture holds a story, a joke, a warm hug, and a memory we'll treasure forever.",
      image: "/images/ashley-03.jpg",
      quote: "My favorite memories are all written with you.",
      tag: "Treasures",
    },
    {
      id: "stage-8",
      stage: "8. Today",
      title: "Where We Are Now",
      date: "Present Day",
      location: "Right Here, Right Now",
      description: "Stronger, happier, and more in love with who you are every day. You've grown into such a radiant, intelligent, and breathtaking woman.",
      image: "/images/ashley-04.jpg",
      quote: "I love who we were, who we are, and everything we're yet to become.",
      tag: "Forever Growing",
    },
    {
      id: "stage-9",
      stage: "9. Milestone 19",
      title: "Her 19th Birthday",
      date: "August 3, 2026",
      location: "19 Years Of Ashley",
      description: "Today is all about celebrating YOU! 19 years of elegance, beauty, kindness, and light. Here's to making this year your most magical one yet.",
      image: "/images/ashley-01.jpg",
      quote: "Happy 19th Birthday to the girl who holds my heart!",
      tag: "August 3, 2026",
    },
  ],
  thingsINoticed: [
    {
      id: "n-1",
      title: "The Way Your Eyes Light Up",
      detail: "Whenever you talk about something you truly love, your eyes sparkle with this infectious energy that makes it impossible not to smile with you.",
      iconName: "Sparkles",
    },
    {
      id: "n-2",
      title: "Your Subtle Laugh",
      detail: "That genuine, soft laugh when something catches you off guard—it's hands down my absolute favorite sound.",
      iconName: "Heart",
    },
    {
      id: "n-3",
      title: "Your Incomparable Kindness",
      detail: "How deeply you care for people around you, noticing small things others miss, and making everyone feel valued.",
      iconName: "Sun",
    },
    {
      id: "n-4",
      title: "Your Breathtaking Grace",
      detail: "The effortlessly gorgeous way you carry yourself through every room and every moment.",
      iconName: "Crown",
    },
  ],
  nineteenThings: [
    {
      id: 1,
      title: "Your Contagious Laughter",
      category: "Joy",
      description: "The way your entire face lights up whenever something genuinely amuses you.",
    },
    {
      id: 2,
      title: "Your Kind Heart",
      category: "Character",
      description: "How deeply you care for others, always spreading gentleness wherever you go.",
    },
    {
      id: 3,
      title: "Your Radiant Smile",
      category: "Beauty",
      description: "It has the power to turn any gloomy day into an absolute masterpiece.",
    },
    {
      id: 4,
      title: "Your Quiet Strength",
      category: "Inner Beauty",
      description: "The grace and resilience you show when navigating life's challenges.",
    },
    {
      id: 5,
      title: "The Way You Listen",
      category: "Connection",
      description: "You listen with your whole heart, making everyone feel truly understood.",
    },
    {
      id: 6,
      title: "Your Playful Spirit",
      category: "Fun",
      description: "Those spontaneous goofy moments that always catch me off guard in the best way.",
    },
    {
      id: 7,
      title: "Your Unmatched Elegance",
      category: "Grace",
      description: "You move through the world with an effortless poise that commands quiet admiration.",
    },
    {
      id: 8,
      title: "Your Thoughtfulness",
      category: "Care",
      description: "Remembering the smallest details about people and making them feel loved.",
    },
    {
      id: 9,
      title: "Your Passionate Energy",
      category: "Drive",
      description: "When you set your mind on something you love, your enthusiasm is inspiring.",
    },
    {
      id: 10,
      title: "Your Sense of Humor",
      category: "Laughter",
      description: "Those inside jokes only we understand that can make us laugh for hours.",
    },
    {
      id: 11,
      title: "Your Soft Warmth",
      category: "Comfort",
      description: "Being near you feels like stepping into warm sunlight on a chilly day.",
    },
    {
      id: 12,
      title: "Your Loyalty",
      category: "Trust",
      description: "You stand by the people you love with unwavering devotion and honesty.",
    },
    {
      id: 13,
      title: "Your Sharp Mind",
      category: "Intellect",
      description: "The clever way you think, analyze, and bring unique perspectives to everything.",
    },
    {
      id: 14,
      title: "Your Gentle Touch",
      category: "Tenderness",
      description: "The comfort in a simple squeeze of the hand or a warm hug.",
    },
    {
      id: 15,
      title: "Your Genuine Authenticity",
      category: "Truth",
      description: "You are unapologetically yourself, and that honesty is breathtaking.",
    },
    {
      id: 16,
      title: "Your Expressive Eyes",
      category: "Gaze",
      description: "They tell whole stories before you even speak a single word.",
    },
    {
      id: 17,
      title: "Your Generous Soul",
      category: "Giving",
      description: "Always offering warmth, time, and affection to those around you.",
    },
    {
      id: 18,
      title: "Your Calming Presence",
      category: "Peace",
      description: "In a world of noise, being next to you brings an instant sense of peace.",
    },
    {
      id: 19,
      title: "Everything You Are",
      category: "Forever",
      description: "Every nuance, every laugh, every detail that makes Ashley uniquely you.",
    },
  ],
  memories: [
    {
      id: "m-1",
      caption: "Golden hour memories with you",
      date: "Summer 2026",
      image: "/images/ashley-01.jpg",
      rotation: -3.5,
      note: "One of my absolute favorite photos of you.",
      prompt: "Remember this?",
      tapeColor: "bg-pink-300/40",
    },
    {
      id: "m-2",
      caption: "That unforgettable smile",
      date: "Recent Moments",
      image: "/images/ashley-02.jpg",
      rotation: 2.5,
      note: "You look so naturally gorgeous here.",
      prompt: "Open this.",
      tapeColor: "bg-rose-300/40",
    },
    {
      id: "m-3",
      caption: "Soft laughter & quiet joy",
      date: "Special Times",
      image: "/images/ashley-03.jpg",
      rotation: -2.0,
      note: "A core memory frozen in time.",
      prompt: "One of my favorites.",
      tapeColor: "bg-amber-200/40",
    },
    {
      id: "m-4",
      caption: "Celebrating 19 amazing years",
      date: "August 3, 2026",
      image: "/images/ashley-04.jpg",
      rotation: 4.0,
      note: "Here's to your best chapter yet!",
      prompt: "There's another one.",
      tapeColor: "bg-pink-400/40",
    },
    {
      id: "m-5",
      caption: "Serene & breathtaking moments",
      date: "Precious Snapshots",
      image: "/images/ashley-01.jpg",
      rotation: -4.0,
      note: "Every angle of your smile captures a story.",
      prompt: "Remember this?",
      tapeColor: "bg-rose-200/40",
    },
    {
      id: "m-6",
      caption: "Radiant warmth & beauty",
      date: "Unforgettable Days",
      image: "/images/ashley-03.jpg",
      rotation: 3.0,
      note: "A memory that always brings an instant smile.",
      prompt: "One of my favorites.",
      tapeColor: "bg-pink-300/40",
    },
  ],
  surprises: [
    {
      id: "surp-1",
      type: "envelope",
      sender: "To My Favorite Person",
      instruction: "Open this.",
      title: "A Gentle Reminder",
      content: "Ashley, you bring so much warmth and light into my world. Never forget how deeply loved, admired, and cherished you are every single day.",
      stamp: "💖",
      color: "from-pink-500/20 to-rose-600/30",
    },
    {
      id: "surp-2",
      type: "gift",
      sender: "A Birthday Gift",
      instruction: "Don't skip this.",
      title: "My Favorite View",
      content: "Out of every gorgeous sight in the world, getting to see you smile is hands down my absolute favorite.",
      image: "/images/ashley-02.jpg",
      stamp: "🎁",
      color: "from-rose-500/20 to-pink-600/30",
    },
    {
      id: "surp-3",
      type: "card",
      sender: "Unfold Me",
      instruction: "There's something here.",
      title: "The Quiet Moments",
      content: "No matter how busy or chaotic life gets, talking to you instantly turns any day into peace.",
      stamp: "💌",
      color: "from-amber-500/20 to-pink-500/20",
    },
    {
      id: "surp-4",
      type: "photo",
      sender: "Frozen Moment",
      instruction: "Open this.",
      title: "19 Years Of Brilliance",
      content: "19 years of beauty, elegance, intelligence, and kindness. Celebrating everything you are today!",
      image: "/images/ashley-04.jpg",
      stamp: "📷",
      color: "from-pink-600/20 to-purple-600/20",
    },
    {
      id: "surp-5",
      type: "letter",
      sender: "One Last Note",
      instruction: "One more...",
      title: "Welcome to 19!",
      content: "May your 19th year be full of unforgettable adventures, endless giggles, big achievements, and all the happiness you deserve!",
      stamp: "✨",
      color: "from-rose-600/20 to-amber-500/20",
    },
  ],
  letter: {
    salutation: "Dearest Ashley,",
    opening: "As you turn 19 today, I wanted to take a moment to write down what words sometimes fail to capture in person.",
    paragraphs: [
      "Watching you grow, laugh, and navigate life has been one of the greatest joys. You have a heart of gold and a spirit that brightens up even the dimmest rooms.",
      "Thank you for all the shared memories, the late-night talks, the silly inside jokes, and the quiet comfort of just being together. Every chapter with you is better than the last.",
      "As you step into 19, I hope you chase every dream with confidence, knowing that I'm right here cheering for you, supporting you, and admiring everything you do.",
    ],
    closing: "Always and forever,",
    signOff: "Happy 19th Birthday, my love! ❤️",
  },
  wishes: [
    { id: "w-1", wish: "A year filled with endless laughter, peace, and love!" },
    { id: "w-2", wish: "May all your biggest dreams and goals come true." },
    { id: "w-3", wish: "Health, happiness, and unforgettable new adventures." },
  ],
  finalSection: {
    openingWait: "Wait...",
    openingNotice: "One last thing.",
    finalImage: "/images/ashley-01.jpg",
    line1: "Out of all the people in the world...",
    line2: "I'm really glad I get to know you.",
    line3: "Happy Birthday, Ashley.",
    line4: "Welcome to 19. ♡",
    footerText: "Made especially for Ashley · August 3, 2026",
  },
};
