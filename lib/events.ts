export type EventItem = {
  slug: string;
  title: string;
  date: string;
  location: string;
  image: string;
  desc: string;
  details: string[];
};

export const events: EventItem[] = [
  {
    slug: 'darbhanga-auditions',
    title: 'Mithila Idol Auditions - Darbhanga',
    date: '15 Oct 2026',
    location: 'Darbhanga, Bihar',
    image: '/images/events/event1.jpg',
    desc: 'The first round of live digital auditions for talented singers from Darbhanga and nearby regions.',
    details: [
      'Open for registered participants from Darbhanga and nearby regions.',
      'Bring your registration confirmation and a valid ID proof.',
      'Performance slot: 90 seconds to 3 minutes.',
      'Selected artists will be contacted via phone / WhatsApp / email.',
    ],
  },
  {
    slug: 'madhubani-auditions',
    title: 'Mithila Idol Auditions - Madhubani',
    date: '22 Oct 2026',
    location: 'Madhubani, Bihar',
    image: '/images/events/event2.jpg',
    desc: 'Showcase your singing talent in Madhubani. Open for all registered participants.',
    details: [
      'Open for all registered Mithila Idol participants.',
      'Focus on clear vocals, stage presence, and original expression.',
      'Performance slot: 90 seconds to 3 minutes.',
      'Judges and mentors may be present for shortlisting.',
    ],
  },
  {
    slug: 'grand-finale-2026',
    title: 'Grand Finale 2026',
    date: 'To Be Announced',
    location: 'Main Stage',
    image: '/images/events/event3.jpg',
    desc: 'The spectacular grand finale featuring top finalists, chief guests, and live performances.',
    details: [
      'Top finalists perform live before guests and audience.',
      'Chief guests and featured artists join the celebration.',
      'Winners and standout performers get recognition and opportunities.',
      'Exact date and venue will be announced on this website.',
    ],
  },
];

export function getEventBySlug(slug: string) {
  return events.find((event) => event.slug === slug);
}
