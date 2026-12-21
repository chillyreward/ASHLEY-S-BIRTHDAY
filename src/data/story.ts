/** Everything Ashley reads lives here. Edit the words freely.
 * TODO(Lenny): the captions below are draft wording based on the photos. Replace any line with your real memory of the day. */

export interface Media {
  photos: string[]; // filenames in /public/media
  video?: { src: string; poster: string };
}

export interface Chapter {
  id: string;
  date: string; // short label, e.g. "Aug 26"
  month: string;
  title: string;
  text: string;
  media?: Media;
  kind?: "start" | "photos";
}

export const SITE = {
  name: "Ashley",
  from: "Lenny",
  title: "This is us, down the line",
  subtitle: "From the first of July to the last night of the year, with all my love.",
  newYear: "2026-12-31T21:00:00Z", // midnight in Nairobi (EAT, UTC+3)
};

const p = (t: string) => `/media/p-${t}.jpg`;
const v = (t: string) => ({ src: `/media/v-${t}.mp4`, poster: `/media/v-${t}.jpg` });

export const CHAPTERS: Chapter[] = [
  {
    id: "jul-1",
    date: "Jul 1",
    month: "July",
    title: "Where it started",
    text: "The first of July. Nothing grand, nothing planned, and yet it was the day my whole year quietly turned toward you.",
    kind: "start",
  },
  {
    id: "aug-26",
    date: "Aug 26",
    month: "August",
    title: "Lunch, and a mirror selfie",
    text: "A long, lazy lunch, matching jerseys, and a mirror selfie where you made even the mirror look lucky. I remember thinking: I could do every ordinary day like this.",
    media: {
      photos: [p("0826_1219"), p("0826_1320"), p("0826_1402")],
      video: v("20260826_122202"),
    },
  },
  {
    id: "sep-9",
    date: "Sep 9",
    month: "September",
    title: "An evening under a big sky",
    text: "A soft grey sky, a quiet evening, and you giving the camera that look. I never needed the sun when I had you in the frame.",
    media: { photos: [p("0909_1742")], video: v("20260909_174251") },
  },
  {
    id: "sep-18",
    date: "Sep 18",
    month: "September",
    title: "Face masks and slow afternoons",
    text: "A day of doing nothing important, and it was one of my favourites. Face masks, giggles, sun on your face. Home feels like wherever you are.",
    media: {
      photos: [p("0918_1435"), p("0918_0934"), p("0918_1512")],
      video: v("20260918_093502"),
    },
  },
  {
    id: "oct-9",
    date: "Oct 9",
    month: "October",
    title: "A good day in October",
    text: "Sunglasses on, smiling for no reason at all. That smile is my favourite thing in October, and in every other month too.",
    media: { photos: [p("1009_1326")], video: v("20261009_140235") },
  },
  {
    id: "nov-20",
    date: "Nov 20",
    month: "November",
    title: "The Giraffe Centre",
    text: "We fed giraffes, and you glowed like it was the best thing in the world. I was supposed to be watching the giraffes. I watched you.",
    media: {
      photos: [p("1120_1311"), p("1120_1412"), p("1120_1341"), p("1120_1317")],
      video: v("20261120_131348"),
    },
  },
  {
    id: "dec-18",
    date: "Dec 18",
    month: "December",
    title: "A day away",
    text: "Pool water, warm sun, and laughing until it hurt. The best way I know to begin the holidays is next to you.",
    media: {
      photos: [p("1218_1316"), p("1218_1626"), p("1218_1629"), p("1218_1528"), p("1218_1522")],
      video: v("20261218_152655"),
    },
  },
];

export const WISHES = [
  { id: "w1", title: "More days like these", body: "Giraffes, long lunches, slow afternoons. I want a whole lifetime of ordinary days with you in them." },
  { id: "w2", title: "A year of your wins", body: "Your classes, your code, everything you are quietly building. I will be your loudest cheerleader, always." },
  { id: "w3", title: "Rest, properly", body: "Long sleeps, good food, and no rush. You work so hard, my love. You deserve to be soft with yourself." },
  { id: "w4", title: "More of us", body: "More trips, more photos, more of us. Here's to 2027, and to me holding your hand through all of it." },
];

export const LETTER = {
  salutation: "My dearest Ashley,",
  paragraphs: [
    "Since the first of July, every month has had you in it, and every month has been better because of it. Lunches, giraffes, face masks, sunshine and so much laughing.",
    "I am not good at big speeches, so here is the simple truth: you make my life warmer, calmer and brighter. Thank you for choosing me, and for being exactly who you are.",
    "Merry Christmas, my love. As the year closes, I only want one thing for the next: more of you, more of us. Happy New Year.",
  ],
  signOff: "Forever yours, Lenny",
};
