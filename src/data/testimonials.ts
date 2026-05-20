export interface Testimonial {
  quote: string;
  /** First name + initial only — no full names. */
  name: string;
  location: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      'Our office aircon packed in during a heatwave and the server room was climbing fast. Called first thing, an engineer was with us that afternoon and had it cooling again before the end of the day. Knew the price up front too.',
    name: 'James R.',
    location: 'Newcastle upon Tyne',
  },
  {
    quote:
      'Water was pouring out of the unit above our restaurant pass on a Saturday night. They came out within hours, sorted the blocked drain and checked the whole system. Genuine lifesavers — no fuss, fair price.',
    name: 'Priya S.',
    location: 'Gateshead',
  },
  {
    quote:
      'Our coastal holiday let lost its cooling between guests. Engineer turned up, found the corroded part, had a replacement in the van and we were ready for the next changeover. Friendly and clearly knew their stuff.',
    name: 'Mark T.',
    location: 'Whitley Bay',
  },
];
