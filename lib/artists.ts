export type Artist = {
  slug: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  highlights: string[];
};

export const artists: Artist[] = [
  {
    slug: 'udit-narayan-jha',
    name: 'Udit Narayan Jha',
    role: 'Chief Guest',
    image: '/images/artists/udit-narayan.jpg',
    bio: 'Legendary playback singer and pride of Mithila. As Chief Guest of Mithila Idol, he inspires rising voices from the region to dream bigger.',
    highlights: [
      'Chief Guest at Mithila Idol',
      'Icon of Indian playback singing',
      'Inspiration for Mithila musical heritage',
    ],
  },
  {
    slug: 'govinda-ahuja',
    name: 'Govinda Ahuja',
    role: 'Special Guest',
    image: '/images/artists/govinda.jpg',
    bio: 'Popular film star and entertainer joining Mithila Idol as Special Guest, adding star energy to the celebration of regional talent.',
    highlights: [
      'Special Guest at Mithila Idol',
      'Bollywood superstar and performer',
      'Supports platform for young artists',
    ],
  },
  {
    slug: 'maithili-thakur',
    name: 'Maithili Thakur',
    role: 'Featured Artist',
    image: '/images/artists/maithili-thakur.jpg',
    bio: 'Celebrated classical and folk singer from Madhubani, known for carrying Maithili music to a wider audience. Featured artist at Mithila Idol.',
    highlights: [
      'Featured Artist at Mithila Idol',
      'Voice of Maithili folk & classical music',
      'Pride of Madhubani, Bihar',
    ],
  },
  {
    slug: 'kunj-bihari',
    name: 'Kunj Bihari',
    role: 'Judge',
    image: '/images/artists/kunj-bihari.jpg',
    bio: 'Judge on Mithila Idol, guiding participants with constructive feedback on voice, performance, and stage confidence.',
    highlights: [
      'Judge – Mithila Idol',
      'Focus on voice quality & expression',
      'Supports fair digital audition process',
    ],
  },
  {
    slug: 'madhav-rai',
    name: 'Madhav Rai',
    role: 'Judge',
    image: '/images/artists/madhav-rai.jpg',
    bio: 'Popular Maithili singer and judge at Mithila Idol, helping discover authentic voices rooted in Mithila’s musical culture.',
    highlights: [
      'Judge – Mithila Idol',
      'Known Maithili music artist',
      'Mentors regional singing talent',
    ],
  },
  {
    slug: 'rambabu-jha',
    name: 'Rambabu Jha',
    role: 'Judge',
    image: '/images/artists/rambabu-jha.jpg',
    bio: 'Judge on the Mithila Idol panel, evaluating audition videos and live rounds with a focus on clarity, emotion, and originality.',
    highlights: [
      'Judge – Mithila Idol',
      'Fair and transparent selection',
      'Encourages emerging singers',
    ],
  },
  {
    slug: 'pushkar-bharati-jha',
    name: 'Pushkar Bharati Jha',
    role: 'Mentor',
    image: '/images/artists/pushkar-bharati.jpg',
    bio: 'Mentor for Mithila Idol participants, helping artists prepare better performances and build confidence for the next stage.',
    highlights: [
      'Mentor – Mithila Idol',
      'Performance & confidence coaching',
      'Supports growth of new artists',
    ],
  },
  {
    slug: 'dhaniklal-mandal',
    name: 'Dhaniklal Mandal',
    role: 'Guest',
    image: '/images/artists/dhaniklal-mandal.jpg',
    bio: 'Honoured guest at Mithila Idol, supporting the platform’s mission to promote culture, music, and confidence across Mithila.',
    highlights: [
      'Guest – Mithila Idol',
      'Supporter of cultural programs',
      'Encourages local talent discovery',
    ],
  },
  {
    slug: 'ranjana-jha',
    name: 'Ranjana Jha',
    role: 'Guest',
    image: '/images/artists/ranjana-jha.jpg',
    bio: 'Guest associated with Mithila Idol, celebrating artists and the journey of young singers from Mithila and beyond.',
    highlights: [
      'Guest – Mithila Idol',
      'Celebrates Mithila’s art & music',
      'Stands with upcoming performers',
    ],
  },
];

export function getArtistBySlug(slug: string) {
  return artists.find((artist) => artist.slug === slug);
}
