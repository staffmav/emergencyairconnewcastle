export interface Faq {
  question: string;
  /** Plain-text answer (also used to build FAQPage JSON-LD). */
  answer: string;
}

export const faqs: Faq[] = [
  {
    question: 'What counts as an emergency aircon call-out?',
    answer:
      'Anything that has stopped your system working properly and can’t wait. Common examples are a unit blowing warm air, a complete shutdown, water leaking from an indoor unit, error codes on the display, loud grinding or buzzing, an overheating server room or a suspected refrigerant leak. If your cooling has failed and it’s causing real disruption, call us — we’ll triage it on the phone first.',
  },
  {
    question: 'How quickly can you get to me?',
    answer:
      'We aim for a rapid response and reach many call-outs the same day, but we don’t make promises we can’t keep about exact arrival times. When you call, we’ll give you an honest estimate based on where you are across Newcastle and the North East and how busy the day is. Genuine emergencies such as overheating server rooms are prioritised.',
  },
  {
    question: 'Do you charge a fixed call-out fee?',
    answer:
      'Yes. Our call-out is £100 plus VAT during normal working hours (Monday to Friday, 9 AM to 4 PM) and £150 for emergency call-outs outside those hours. You’ll always know the call-out price before we travel, with no hidden surprises.',
  },
  {
    question: 'What’s the difference between the £100 + VAT and £150 rate?',
    answer:
      'The £100 plus VAT rate applies to call-outs booked during normal working hours — Monday to Friday, 9 AM to 4 PM. The £150 rate is for emergency call-outs outside those hours: evenings, nights, weekends and bank holidays, when we turn out specially to get your system back online.',
  },
  {
    question: 'Which brands do you service?',
    answer:
      'Our engineers work on all the major air conditioning brands, including Midea, Mitsubishi Heavy Industries, Daikin, LG, Samsung, Toshiba, Panasonic, Fujitsu, Haier and Mitsubishi Electric. Whatever is fitted in your home or premises, there’s a strong chance we can diagnose and repair it.',
  },
  {
    question: 'Do you cover commercial premises (offices, retail, server rooms, restaurants)?',
    answer:
      'Absolutely. A large part of our emergency work is commercial — offices, shops, restaurants and kitchens, and especially server and comms rooms where overheating risks equipment and downtime. We understand how costly a cooling failure is for a business and prioritise these call-outs accordingly.',
  },
  {
    question: 'What areas do you cover?',
    answer:
      'We cover Newcastle upon Tyne and the wider North East, including Gateshead, Sunderland, Durham, North Tyneside, South Tyneside and across Northumberland and Teesside — from the coast to the Tyne valley. If you’re not sure whether you’re in our patch, just call and ask.',
  },
  {
    question: 'What happens if you can’t fix it on the first visit?',
    answer:
      'We carry common parts in the van and resolve most faults on the first visit. If a specialist or less common part is needed, we’ll explain exactly what’s required, source it quickly and arrange a return as soon as possible. You’ll always know what’s happening and what it will cost before any further work goes ahead.',
  },
  {
    question: 'Do you carry common parts in the van?',
    answer:
      'Yes. Our vans are stocked with the parts that most often fail — capacitors, fan motors, contactors, common sensors and refrigerant — so a high proportion of emergencies are fixed there and then rather than needing a second visit.',
  },
  {
    question: 'Is the engineer F-Gas certified?',
    answer:
      'Yes. All our engineers are F-Gas certified, which is a legal requirement for anyone handling refrigerant. We’re also REFCOM registered and City & Guilds qualified, with full insurance, so any work on your system is carried out correctly and to standard.',
  },
];

/** The eight strongest questions for the home page (a subset of the full list). */
export const homeFaqs: Faq[] = faqs.slice(0, 8);
