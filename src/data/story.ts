/** Everything Ashley reads lives here. Edit the words freely. */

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
  subtitle: "From July 1st to the last night of the year.",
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
    text: "The first of July. Nothing grand, just the day our story began.",
    kind: "start",
  },
  {
    id: "aug-26",
    date: "Aug 26",
    month: "August",
    title: "Lunch, and a mirror selfie",
    text: "A long lunch, two jerseys, one very patient waiter, and a selfie in the biggest mirror we could find.",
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
    text: "Cloudy sky, quiet evening, you giving the camera that look.",
    media: { photos: [p("0909_1742")], video: v("20260909_174251") },
  },
  {
    id: "sep-18",
    date: "Sep 18",
    month: "September",
    title: "Face masks and slow afternoons",
    text: "A day of doing nothing important. Face masks, mirror selfies and lying about in the sun.",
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
    text: "Sunglasses on, jersey on, smiling for no reason. My favourite kind of day.",
    media: { photos: [p("1009_1326")], video: v("20261009_140235") },
  },
  {
    id: "nov-20",
    date: "Nov 20",
    month: "November",
    title: "The Giraffe Centre",
    text: "We fed giraffes. You posed like you had done this a hundred times. I was mostly holding the camera.",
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
    text: "Pool, sun, mirror selfies and a lot of laughing. The best way I know to start the holidays.",
    media: {
      photos: [p("1218_1316"), p("1218_1626"), p("1218_1629"), p("1218_1528"), p("1218_1522")],
      video: v("20261218_152655"),
    },
  },
];

export const WISHES = [
  { id: "w1", title: "More days like these", body: "Giraffes, lunches, slow afternoons. Let's keep making them." },
  { id: "w2", title: "A year of your wins", body: "School, your work, everything you are building. I'll be cheering loudly." },
  { id: "w3", title: "Rest, properly", body: "Long sleeps, good food, no rush. You deserve it." },
  { id: "w4", title: "More of us", body: "More trips, more photos, more of this. Here's to 2027." },
];

export const LETTER = {
  salutation: "Dear Ashley,",
  paragraphs: [
    "Since July 1st it has been one good day after another. Lunches, giraffes, face masks and a lot of laughing.",
    "I'm not great at big speeches, so here is the simple version: thank you for this year, and for being you.",
    "Merry Christmas, and happy New Year. I'm looking forward to the next one with you.",
  ],
  signOff: "Yours, Lenny",
};
