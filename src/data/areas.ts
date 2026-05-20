export interface Area {
  slug: string;
  name: string;
  /** County / sub-region label used in copy and breadcrumbs. */
  region: string;
  /** One or two sentence intro — unique per area, used in hero + meta. */
  intro: string;
  /** Body paragraphs with genuine local flavour (200–300 unique words total). */
  paragraphs: string[];
  /** Slugs of 5–8 nearby areas for contextual internal linking. */
  neighbours: string[];
}

export const areas: Area[] = [
  {
    slug: 'alnwick',
    name: 'Alnwick',
    region: 'Northumberland',
    intro:
      'When the air conditioning fails in Alnwick, our F-Gas certified engineers cover the town and the surrounding Coquetdale and Aln valley villages.',
    paragraphs: [
      'Alnwick is a busy Northumberland market town, and a broken-down system here is rarely just an inconvenience. The hospitality venues around Bondgate, the shops feeding visitors to Alnwick Castle and The Alnwick Garden, and the offices on the edge of town all depend on cooling that simply has to keep working through the summer trade. When a unit trips out, blows warm air or starts leaking onto a shop floor, we aim to be on site the same day wherever we can.',
      'We service every major brand fitted across Alnwick homes and businesses, from compact wall splits in town-centre flats to multi-head systems and server-room cooling in the commercial units off Willowburn. Being inland and a little exposed, condenser units here pick up plenty of grit and pollen, and clogged coils are a common cause of the high-pressure faults we are called out to. Whatever the symptom, one call to 0191 743 9144 gets a clear diagnosis and a fixed call-out price before we travel.',
    ],
    neighbours: ['amble', 'rothbury', 'morpeth', 'seahouses', 'berwick-upon-tweed'],
  },
  {
    slug: 'amble',
    name: 'Amble',
    region: 'Northumberland',
    intro:
      'Amble sits right on the coast at the mouth of the River Coquet, so we know how hard salt-laden air is on air conditioning here — and we respond fast when it fails.',
    paragraphs: [
      'From the harbour village shops and eateries near Amble Marina to the holiday lets and homes spread back from the seafront, cooling that packs up in the middle of a warm spell needs sorting quickly. Our engineers cover Amble and the wider Coquet estuary for genuine emergencies: complete shutdowns, error codes on the display, water pouring from an indoor unit, or that tell-tale grinding from a struggling fan.',
      'The constant salt spray off the North Sea is brutal on outdoor condensers, corroding fins and seizing fan bearings far quicker than at inland sites. We carry the common parts that fail on coastal installs and can usually get a system back online on the first visit. We work on all the major brands found in Amble properties, and every job starts with a transparent price — £100 plus VAT during the working day, £150 out of hours. Call 0191 743 9144 and we will talk you through it.',
    ],
    neighbours: ['alnwick', 'rothbury', 'morpeth', 'seahouses', 'blyth'],
  },
  {
    slug: 'beadnell',
    name: 'Beadnell',
    region: 'Northumberland',
    intro:
      'Beadnell is one of Northumberland’s most popular coastal villages, and we keep its homes, holiday cottages and harbourside businesses cool when systems break down.',
    paragraphs: [
      'With Beadnell Bay drawing visitors all summer, the village is packed with holiday lets and second homes that rely on air conditioning for comfortable changeovers. A failed unit between bookings is lost revenue, so we prioritise rapid call-outs across Beadnell and neighbouring Seahouses. Whether it is a heat pump struggling to cool, a frozen coil or a noisy outdoor unit by the harbour, we will diagnose it quickly and quote a fixed price up front.',
      'Being feet from the sea, Beadnell installations take a real battering from salt and wind-blown sand, which is why corroded condensers and blocked drains are such frequent culprits here. Our F-Gas certified engineers service every leading brand, refill refrigerant correctly under the regulations, and protect coastal systems against the worst of the elements. For an emergency repair anywhere in Beadnell, ring 0191 743 9144 — daytime call-outs are £100 plus VAT and out-of-hours visits £150.',
    ],
    neighbours: ['seahouses', 'alnwick', 'amble', 'berwick-upon-tweed', 'rothbury'],
  },
  {
    slug: 'berwick-upon-tweed',
    name: 'Berwick-upon-Tweed',
    region: 'Northumberland',
    intro:
      'As England’s northernmost town, Berwick-upon-Tweed is a fair distance from most engineers — but emergency air conditioning cover here is exactly what we do.',
    paragraphs: [
      'Berwick’s Elizabethan walls, the three bridges over the Tweed and the busy town-centre trade make this a place where reliable cooling matters to shops, cafés and offices alike. When a system shuts down or starts throwing fault codes, distance should not mean a long wait, so we plan our Northumberland coast runs to reach Berwick and the surrounding villages as quickly as possible.',
      'The town’s exposed riverside and coastal position means outdoor units here cop strong winds and salt air straight off the North Sea, accelerating corrosion and fan failures. We carry commonly needed spares to cut down on repeat visits, and we service every major brand found in Berwick homes and businesses. Each emergency call-out is priced clearly before we set off — £100 plus VAT in normal working hours, £150 evenings, nights, weekends and bank holidays. Call 0191 743 9144 to get an engineer moving.',
    ],
    neighbours: ['seahouses', 'beadnell', 'alnwick', 'amble', 'rothbury'],
  },
  {
    slug: 'blyth',
    name: 'Blyth',
    region: 'Northumberland',
    intro:
      'Blyth’s mix of seafront homes, the port and the town’s growing business base all rely on air conditioning — and we cover the lot for emergency repairs.',
    paragraphs: [
      'From properties looking out over Blyth beach to the commercial units and offices inland, a cooling failure on a warm day brings everything to a halt. Our engineers respond fast across Blyth and south-east Northumberland to complete shutdowns, leaks, error codes and units stuck blowing warm air. Tell us the symptom on the phone and we will usually have a strong idea of the fault before we arrive.',
      'Sitting on the coast, Blyth installations face salt-laden air that corrodes condenser coils and shortens the life of outdoor units, while the hard water common across the area can scale up drainage and humidifier components. We stock the parts that typically fail and work on all the major brands, so first-visit fixes are the norm rather than the exception. Pricing is fixed and honest — £100 plus VAT during the working day and £150 out of hours. Ring 0191 743 9144 for an emergency call-out.',
    ],
    neighbours: ['cramlington', 'whitley-bay', 'morpeth', 'amble', 'newcastle-upon-tyne'],
  },
  {
    slug: 'chester-le-street',
    name: 'Chester-le-Street',
    region: 'County Durham',
    intro:
      'Sitting between Durham and Gateshead, Chester-le-Street is well within our patch for fast emergency air conditioning repairs.',
    paragraphs: [
      'Chester-le-Street’s busy Front Street shops, the offices and the venues around the Riverside cricket ground all depend on cooling that keeps going through the summer. When a unit fails — tripping the power, leaking water or grinding loudly — we move quickly across the town and the surrounding Wear valley villages to get it diagnosed and back online. Server rooms and retail floors get top priority because overheating there means real losses.',
      'Many local systems run hard during match days and warm spells, and the hard water in this part of County Durham can scale up condensate drains and cause the leaks we are frequently called to. We carry the common spares, service every leading brand, and finish every job with the system tested and working. Each call-out is fixed-price and explained before we travel — £100 plus VAT in normal hours, £150 out of hours. Call 0191 743 9144 now.',
    ],
    neighbours: ['durham', 'gateshead', 'sunderland', 'newcastle-upon-tyne', 'south-tyneside'],
  },
  {
    slug: 'cramlington',
    name: 'Cramlington',
    region: 'Northumberland',
    intro:
      'Cramlington’s shopping centre, business parks and large residential estates keep our engineers busy with emergency air conditioning call-outs across the town.',
    paragraphs: [
      'As one of the North East’s biggest new towns, Cramlington has plenty of cooling to look after — from the shops around Manor Walks to the industrial and office units on the surrounding business parks and the modern homes throughout. A breakdown in a busy retail unit or a warm server room can’t wait, so we respond fast to shutdowns, error codes, refrigerant leaks and water escaping from indoor units.',
      'The mix of high-use commercial systems here means we see a lot of worn fan motors, failed capacitors and blocked drains, and the hard water across the area only adds to the scaling problems. Our F-Gas certified engineers carry the parts that commonly fail and service every major brand fitted across Cramlington. We quote a fixed price before setting off — £100 plus VAT during the working day, £150 evenings, weekends and bank holidays. Call 0191 743 9144 to book an emergency visit.',
    ],
    neighbours: ['blyth', 'morpeth', 'newcastle-upon-tyne', 'gosforth', 'ponteland'],
  },
  {
    slug: 'darlington',
    name: 'Darlington',
    region: 'County Durham',
    intro:
      'Darlington marks the southern edge of our coverage, and we reach the market town and the surrounding Tees valley for genuine air conditioning emergencies.',
    paragraphs: [
      'The birthplace of the modern railway is now a busy commercial centre, and the offices, shops and food venues around the town centre and the out-of-town retail parks all depend on cooling through the summer. When a system fails — blowing warm, shutting down or showing fault codes — we plan our southern runs to reach Darlington promptly and get an engineer on site the same day where possible.',
      'Plenty of Darlington’s commercial systems run long hours, so worn compressors, failed fan motors and refrigerant leaks are common reasons for the call-outs we attend, while hard water scales up condensate drains and causes leaks. We carry frequently needed spares, work on every leading brand, and leave each system fully tested. Pricing is transparent and agreed before we travel — £100 plus VAT in working hours, £150 out of hours. Ring 0191 743 9144 for an emergency repair in Darlington.',
    ],
    neighbours: ['middlesbrough', 'hartlepool', 'durham', 'sunderland', 'chester-le-street'],
  },
  {
    slug: 'darras-hall',
    name: 'Darras Hall',
    region: 'Northumberland',
    intro:
      'Darras Hall’s large family homes often run sophisticated multi-room cooling, and we provide discreet, rapid emergency repairs across the estate.',
    paragraphs: [
      'This sought-after estate on the edge of Ponteland is home to some of the North East’s most substantial properties, many fitted with multi-head split systems, ducted cooling or whole-home climate control. When something fails in a setup like that, you want an engineer who understands complex installations rather than just a single wall unit — and that is exactly what we bring to every Darras Hall call-out.',
      'Common emergencies here include one room running warm while others are fine, error codes on a main controller, condensate leaks staining ceilings, and outdoor units tripping out. Sitting close to Newcastle Airport and open countryside, condensers here pull in plenty of pollen and debris that clogs coils. Our F-Gas certified engineers service every premium brand, carry the parts that typically fail, and quote clearly before travelling — £100 plus VAT during the day, £150 out of hours. Call 0191 743 9144 for prompt, professional help.',
    ],
    neighbours: ['ponteland', 'stamfordham', 'gosforth', 'newcastle-upon-tyne', 'heddon'],
  },
  {
    slug: 'durham',
    name: 'Durham',
    region: 'County Durham',
    intro:
      'From the historic peninsula to the science and business parks on the edge of the city, we cover Durham for fast emergency air conditioning repairs.',
    paragraphs: [
      'Durham’s UNESCO-listed cathedral and castle sit at the heart of a busy university city, and cooling failures hit hard across its hotels, restaurants, college buildings and the offices out at Belmont and the science park. When a system shuts down or starts leaking, we respond quickly across the city and the surrounding Wear valley, prioritising server rooms and customer-facing spaces that can’t afford to overheat.',
      'Many city-centre systems are squeezed into listed and converted buildings where access is tight and faults can be awkward to trace — exactly the kind of work our experienced engineers handle every week. Hard water across the area scales up drains and causes the leaks we are often called to. We carry common spares, service every major brand, and price each job clearly before travelling: £100 plus VAT in working hours, £150 out of hours. Call 0191 743 9144 for an emergency call-out in Durham.',
    ],
    neighbours: ['chester-le-street', 'sunderland', 'gateshead', 'darlington', 'hartlepool'],
  },
  {
    slug: 'gateshead',
    name: 'Gateshead',
    region: 'Tyne & Wear',
    intro:
      'From the Team Valley Trading Estate to the MetroCentre and the homes across the borough, Gateshead is core to our emergency air conditioning coverage.',
    paragraphs: [
      'Gateshead is one of the North East’s busiest commercial hubs, and a cooling breakdown on the Team Valley Trading Estate, in a MetroCentre unit or in a quayside office near The Glasshouse and BALTIC can grind a business to a halt. We respond fast to complete shutdowns, refrigerant leaks, error codes and water escaping from indoor units, putting overheating server rooms and packed retail floors at the top of the list.',
      'With so many high-use commercial systems across the borough, we regularly replace worn fan motors, failed capacitors and clogged filters, and the hard water locally adds scaling and drainage problems on top. Our F-Gas certified engineers carry the parts that commonly fail and work on every leading brand fitted across Gateshead. Every call-out is fixed-price and confirmed before we set off — £100 plus VAT during the working day, £150 out of hours. Call 0191 743 9144 now.',
    ],
    neighbours: ['newcastle-upon-tyne', 'chester-le-street', 'south-tyneside', 'sunderland', 'durham'],
  },
  {
    slug: 'gosforth',
    name: 'Gosforth',
    region: 'Tyne & Wear',
    intro:
      'Gosforth’s shops, offices and smart residential streets keep us busy with emergency air conditioning repairs just north of Newcastle city centre.',
    paragraphs: [
      'From the bars and restaurants along Gosforth High Street to the business parks near Gosforth Park and the racecourse, and the period and modern homes throughout the suburb, there is plenty of cooling here that simply has to keep working. When a unit fails — tripping out, leaking or blowing warm air — we respond quickly, and being so close to Newcastle we can often reach Gosforth the same day.',
      'The suburb’s mix of older converted buildings and newer fit-outs throws up everything from awkward concealed faults to straightforward part failures, and the area’s hard water scales up condensate drains and causes leaks. Our F-Gas certified engineers carry the common spares, service every leading brand, and test each system fully before leaving. Pricing is honest and fixed before we travel — £100 plus VAT in working hours, £150 out of hours. Call 0191 743 9144 for an emergency repair in Gosforth.',
    ],
    neighbours: ['jesmond', 'newcastle-upon-tyne', 'ponteland', 'cramlington', 'wallsend'],
  },
  {
    slug: 'hartlepool',
    name: 'Hartlepool',
    region: 'County Durham',
    intro:
      'Hartlepool’s coastal position is tough on air conditioning, and we cover the town and Headland for rapid emergency repairs.',
    paragraphs: [
      'From the businesses around Hartlepool Marina and the Historic Quay to the homes on the Headland and the retail and office units inland, cooling that fails in summer needs sorting fast. Our engineers cover Hartlepool for genuine emergencies — complete shutdowns, error codes, leaking indoor units and outdoor units that have seized or grown noisy. Tell us what is happening and we will usually pinpoint the fault before we arrive.',
      'Right on the North Sea, Hartlepool installations take a constant battering from salt air that corrodes condenser fins and shortens the life of outdoor fans, which is why coastal corrosion features in so many of our call-outs here. We carry the spares that typically fail on seaside systems and work on every major brand. Each emergency visit is fixed-price and agreed up front — £100 plus VAT during the working day, £150 out of hours. Ring 0191 743 9144 for help in Hartlepool.',
    ],
    neighbours: ['middlesbrough', 'darlington', 'sunderland', 'durham', 'south-tyneside'],
  },
  {
    slug: 'heddon',
    name: 'Heddon-on-the-Wall',
    region: 'Northumberland',
    intro:
      'Heddon-on-the-Wall sits where Hadrian’s Wall meets the Tyne valley, and we cover the village and surrounding area for emergency air conditioning repairs.',
    paragraphs: [
      'This historic village west of Newcastle is home to a mix of period properties, modern houses and small businesses, plenty of which rely on air conditioning through the warmer months. When a system fails — leaking, throwing fault codes or blowing warm air — we respond quickly across Heddon and the neighbouring Tyne valley communities, getting a clear diagnosis and a fixed price to you before we travel.',
      'Set among open countryside near the western edge of the conurbation, condenser units here draw in pollen, leaves and farmland dust that clog coils and trigger high-pressure faults, while the hard water common across rural Northumberland scales up drains. Our F-Gas certified engineers carry the parts that commonly fail and service every leading brand fitted in local homes and offices. Pricing stays simple — £100 plus VAT in working hours, £150 out of hours. Call 0191 743 9144 for an emergency call-out in Heddon.',
    ],
    neighbours: ['ponteland', 'stamfordham', 'newcastle-upon-tyne', 'hexham', 'riding-mill'],
  },
  {
    slug: 'hexham',
    name: 'Hexham',
    region: 'Northumberland',
    intro:
      'Set in the Tyne valley with Hexham Abbey at its centre, Hexham is firmly within our reach for emergency air conditioning repairs.',
    paragraphs: [
      'Hexham is a thriving Northumberland market town, and its shops, professional offices, hospitality venues and the homes spread across the valley all rely on cooling that has to keep going through summer. When a unit shuts down, leaks or starts showing error codes, we plan our Tyne valley runs to reach Hexham promptly and get an engineer on site the same day wherever we can.',
      'Many systems here are fitted into older stone buildings and conversions where faults can be tricky to trace and access is tight — the sort of work our experienced engineers handle routinely. Surrounded by farmland, local condensers also pull in plenty of pollen and debris that clogs coils, while hard water scales up drainage. We carry common spares, service every leading brand, and quote clearly before travelling: £100 plus VAT during the working day, £150 out of hours. Call 0191 743 9144 for an emergency repair in Hexham.',
    ],
    neighbours: ['riding-mill', 'stamfordham', 'heddon', 'ponteland', 'morpeth'],
  },
  {
    slug: 'jesmond',
    name: 'Jesmond',
    region: 'Tyne & Wear',
    intro:
      'Jesmond’s busy bars, restaurants, offices and apartments make it one of our most frequent areas for emergency air conditioning call-outs.',
    paragraphs: [
      'A short hop from Newcastle city centre, Jesmond packs a lot of cooling into a small area — the venues along Osborne Road, the professional offices, the student and rental apartments, and the period homes near Jesmond Dene. When a system fails in a busy bar or a server room, every minute counts, so we respond fast to shutdowns, leaks, error codes and units stuck blowing warm air.',
      'The suburb’s many converted Victorian and Edwardian buildings mean concealed pipework and awkward access are common, and faults here often need an experienced eye to trace quickly. Hard water across the area scales up condensate drains and causes the leaks we are regularly called to. Our F-Gas certified engineers carry the common spares and service every leading brand. Pricing is fixed before we travel — £100 plus VAT in working hours, £150 out of hours. Call 0191 743 9144 for an emergency call-out in Jesmond.',
    ],
    neighbours: ['gosforth', 'newcastle-upon-tyne', 'wallsend', 'north-shields', 'gateshead'],
  },
  {
    slug: 'middlesbrough',
    name: 'Middlesbrough',
    region: 'Teesside',
    intro:
      'Middlesbrough anchors our Teesside coverage, and we reach the town and the wider Tees valley for emergency air conditioning repairs.',
    paragraphs: [
      'From the offices and retail around the town centre to the industrial units near the Riverside Stadium and the iconic Transporter Bridge, Middlesbrough has a lot of hard-working cooling that can’t afford to fail in summer. We respond quickly to complete shutdowns, refrigerant leaks, error codes and water escaping from indoor units, putting overheating server rooms and busy shop floors first.',
      'With so many high-use commercial systems across Teesside, worn compressors, failed fan motors and blocked drains are frequent reasons for the call-outs we attend, and the area’s industrial air can clog condenser coils faster than usual. Our F-Gas certified engineers carry commonly needed spares and service every leading brand fitted across Middlesbrough. Every job is fixed-price and confirmed before we set off — £100 plus VAT in working hours, £150 out of hours. Call 0191 743 9144 for an emergency repair.',
    ],
    neighbours: ['darlington', 'hartlepool', 'durham', 'sunderland', 'chester-le-street'],
  },
  {
    slug: 'monkseaton',
    name: 'Monkseaton',
    region: 'Tyne & Wear',
    intro:
      'Monkseaton sits just back from the coast in North Tyneside, and we cover its homes and businesses for fast emergency air conditioning repairs.',
    paragraphs: [
      'Close to Whitley Bay and the seafront, Monkseaton is a settled residential area with a good spread of shops, surgeries and small offices, plenty of which rely on air conditioning through the summer. When a unit fails — leaking, tripping out or showing fault codes — we respond quickly across Monkseaton and the surrounding North Tyneside coast, with a clear diagnosis and fixed price before we travel.',
      'Being near the coast, outdoor units here pick up salt-laden air that corrodes fins and seizes fan bearings sooner than at inland sites, while hard water scales up condensate drains and causes leaks. Our F-Gas certified engineers carry the parts that commonly fail on coastal systems and service every leading brand. Pricing stays simple and honest — £100 plus VAT during the working day, £150 evenings, weekends and bank holidays. Call 0191 743 9144 for an emergency call-out in Monkseaton.',
    ],
    neighbours: ['whitley-bay', 'tynemouth', 'north-shields', 'wallsend', 'north-tyneside'],
  },
  {
    slug: 'morpeth',
    name: 'Morpeth',
    region: 'Northumberland',
    intro:
      'As Northumberland’s county town, Morpeth is central to our coverage, and we reach it and the surrounding Wansbeck valley quickly for emergencies.',
    paragraphs: [
      'Morpeth’s market-town centre, the shops and offices near Carlisle Park and the River Wansbeck, and the homes spread across the town all rely on cooling that keeps going through summer. When a system shuts down, leaks or starts showing error codes, we respond promptly across Morpeth and the surrounding villages, prioritising server rooms and customer-facing spaces that can’t overheat.',
      'The town has flooded in the past, and damp from past water events combined with the area’s hard water means we see plenty of drainage and corrosion-related faults here. Surrounded by farmland, local condensers also pull in pollen and debris that clogs coils. Our F-Gas certified engineers carry common spares, service every leading brand, and test each system fully before leaving. Pricing is fixed before we travel — £100 plus VAT in working hours, £150 out of hours. Call 0191 743 9144 for an emergency repair in Morpeth.',
    ],
    neighbours: ['cramlington', 'ponteland', 'alnwick', 'blyth', 'rothbury'],
  },
  {
    slug: 'newcastle-upon-tyne',
    name: 'Newcastle upon Tyne',
    region: 'Tyne & Wear',
    intro:
      'Newcastle upon Tyne is the heart of everything we do — from the Quayside to the city’s offices, bars and homes, we are on call for air conditioning emergencies.',
    paragraphs: [
      'The city centre packs in offices, hotels, restaurants and retail that all depend on cooling, from the historic frontages along Grey Street to the modern blocks by the Tyne Bridge and the Quayside. A breakdown in a busy venue or an overheating server room means real disruption, so we respond fast to complete shutdowns, refrigerant leaks, error codes and water escaping from indoor units, day or night.',
      'Newcastle’s mix of listed buildings, converted warehouses and new fit-outs means faults are often concealed and access is tight — exactly the work our experienced engineers do every week. The area’s hard water scales up condensate drains and is behind many of the leaks we attend. We carry common spares, service every leading brand, and confirm a fixed price before travelling: £100 plus VAT in working hours, £150 out of hours. Call 0191 743 9144 for an emergency call-out anywhere in Newcastle.',
    ],
    neighbours: ['gateshead', 'jesmond', 'gosforth', 'wallsend', 'north-shields'],
  },
  {
    slug: 'north-shields',
    name: 'North Shields',
    region: 'Tyne & Wear',
    intro:
      'From the Fish Quay to the town centre and the homes above the river, North Shields is well covered for emergency air conditioning repairs.',
    paragraphs: [
      'North Shields blends a working Fish Quay, busy hospitality and retail, and a large residential area, all of which rely on cooling that has to keep working through summer. When a system fails — blowing warm, leaking or showing error codes — we respond quickly across the town and the wider North Tyneside coast, with overheating kitchens, server rooms and shop floors at the top of the list.',
      'Sitting on the Tyne close to the sea, local outdoor units take on salt-laden air that corrodes coils and seizes fans, while the busy commercial kitchens along the quay put cooling under constant strain. Our F-Gas certified engineers carry the spares that commonly fail and service every leading brand fitted across North Shields. Pricing is fixed and explained before we travel — £100 plus VAT during the working day, £150 out of hours. Call 0191 743 9144 for an emergency repair.',
    ],
    neighbours: ['tynemouth', 'wallsend', 'whitley-bay', 'monkseaton', 'newcastle-upon-tyne'],
  },
  {
    slug: 'north-tyneside',
    name: 'North Tyneside',
    region: 'Tyne & Wear',
    intro:
      'We cover the whole North Tyneside borough — Whitley Bay, Wallsend, North Shields and everywhere between — for emergency air conditioning repairs.',
    paragraphs: [
      'North Tyneside stretches from the coast at Whitley Bay and Tynemouth across to Wallsend and the business parks at Cobalt and Silverlink, taking in thousands of homes and a huge spread of offices, shops and light industry. Wherever you are in the borough, a cooling failure in summer needs a fast response, and we attend complete shutdowns, leaks, error codes and noisy outdoor units right across the area.',
      'The borough’s coastal edge means salt corrosion is a recurring problem on outdoor units, while the large office parks inland run high-use systems that wear through fans and capacitors. The area’s hard water adds scaling and drainage faults on top. Our F-Gas certified engineers carry common spares and service every leading brand. Every call-out is fixed-price before we travel — £100 plus VAT in working hours, £150 out of hours. Call 0191 743 9144 for emergency cover anywhere in North Tyneside.',
    ],
    neighbours: ['whitley-bay', 'wallsend', 'north-shields', 'tynemouth', 'monkseaton'],
  },
  {
    slug: 'ponteland',
    name: 'Ponteland',
    region: 'Northumberland',
    intro:
      'Ponteland and the smart estates around it, including Darras Hall, often run sophisticated cooling — and we provide fast, professional emergency repairs.',
    paragraphs: [
      'A prosperous town just north of Newcastle Airport, Ponteland is home to substantial properties, busy local shops and offices, many fitted with multi-room split systems or ducted cooling. When something fails in a more complex setup, you want an engineer comfortable with the whole system, and that is what every Ponteland call-out gets — whether it is one zone running warm, a leaking indoor unit or a controller showing error codes.',
      'Close to the airport and surrounded by open farmland, condensers here draw in plenty of pollen and debris that clogs coils and trips high-pressure faults, while the area’s hard water scales up drains. Our F-Gas certified engineers carry the parts that commonly fail and service every premium brand fitted locally. Pricing is clear and agreed before we travel — £100 plus VAT during the working day, £150 out of hours. Call 0191 743 9144 for an emergency repair in Ponteland.',
    ],
    neighbours: ['darras-hall', 'stamfordham', 'gosforth', 'morpeth', 'heddon'],
  },
  {
    slug: 'riding-mill',
    name: 'Riding Mill',
    region: 'Northumberland',
    intro:
      'Riding Mill is a sought-after Tyne valley village, and we cover it and the surrounding area for emergency air conditioning repairs.',
    paragraphs: [
      'Set among the countryside between Hexham and Corbridge, Riding Mill is home to characterful properties and small businesses, many running air conditioning for comfort through the warmer months. When a system fails — leaking, blowing warm air or showing fault codes — we respond quickly across the village and the wider Tyne valley, with a clear diagnosis and a fixed price before we set off.',
      'Surrounded by fields and woodland, condenser units here pull in pollen, leaves and farmland dust that clog coils and trigger high-pressure faults, while the hard water common across rural Northumberland scales up condensate drains. Many local installations sit in older stone buildings where faults can be tricky to trace — routine work for our experienced engineers. We carry common spares and service every leading brand. Pricing stays simple — £100 plus VAT in working hours, £150 out of hours. Call 0191 743 9144 for an emergency call-out in Riding Mill.',
    ],
    neighbours: ['hexham', 'heddon', 'stamfordham', 'ponteland', 'morpeth'],
  },
  {
    slug: 'rothbury',
    name: 'Rothbury',
    region: 'Northumberland',
    intro:
      'Tucked into Coquetdale beneath the Simonside Hills, Rothbury is a fair way out — but emergency air conditioning cover here is part of what we do.',
    paragraphs: [
      'Rothbury is the heart of Coquetdale, with a busy village centre serving residents, holidaymakers and visitors to nearby Cragside. Its homes, holiday lets, shops and small businesses rely on cooling that has to keep working in summer, so when a system shuts down, leaks or shows error codes we plan our Northumberland runs to reach Rothbury as quickly as we can.',
      'Set among hills and woodland, condensers here take on plenty of pollen, leaves and dust that clog coils and trip high-pressure faults, and the soft-to-moderate upland water still leaves drainage and humidity issues to manage. Our F-Gas certified engineers carry the spares that commonly fail and service every leading brand fitted in local properties. Each call-out is fixed-price and confirmed before we travel — £100 plus VAT during the working day, £150 out of hours. Call 0191 743 9144 for an emergency repair in Rothbury.',
    ],
    neighbours: ['morpeth', 'alnwick', 'amble', 'cramlington', 'hexham'],
  },
  {
    slug: 'seahouses',
    name: 'Seahouses',
    region: 'Northumberland',
    intro:
      'Seahouses is the gateway to the Farne Islands, and we keep its harbourside businesses and holiday properties cool when systems break down.',
    paragraphs: [
      'A bustling coastal village, Seahouses fills with visitors all summer, and its pubs, cafés, shops and the many holiday lets around the harbour depend on air conditioning that simply has to keep working through the season. A failed unit between guest changeovers means lost bookings, so we prioritise rapid call-outs across Seahouses and neighbouring Beadnell for shutdowns, leaks, error codes and noisy outdoor units.',
      'Right on the North Sea, installations here take a relentless battering from salt spray and wind-blown sand that corrode condensers and block drains far quicker than inland, which is why coastal corrosion is behind so many of our local call-outs. Our F-Gas certified engineers carry the parts that fail on seaside systems and service every leading brand. Pricing is fixed before we travel — £100 plus VAT in working hours, £150 out of hours. Call 0191 743 9144 for an emergency repair in Seahouses.',
    ],
    neighbours: ['beadnell', 'berwick-upon-tweed', 'alnwick', 'amble', 'rothbury'],
  },
  {
    slug: 'south-tyneside',
    name: 'South Tyneside',
    region: 'Tyne & Wear',
    intro:
      'We cover the South Tyneside borough — South Shields, Jarrow, Hebburn and the coast — for fast emergency air conditioning repairs.',
    paragraphs: [
      'South Tyneside runs from the seafront at South Shields along the south bank of the Tyne through Jarrow and Hebburn, taking in a busy mix of homes, retail, hospitality and riverside industry. Wherever you are in the borough, a cooling failure in summer needs sorting fast, so we attend complete shutdowns, refrigerant leaks, error codes and water escaping from indoor units across the whole area.',
      'The coastal stretch means salt air corrodes outdoor units sooner than inland, while the seafront food and hospitality venues run cooling hard through the season. Hard water across the area adds scaling and drainage faults on top. Our F-Gas certified engineers carry the spares that commonly fail and service every leading brand fitted across South Tyneside. Every call-out is fixed-price before we travel — £100 plus VAT in working hours, £150 out of hours. Call 0191 743 9144 for an emergency repair.',
    ],
    neighbours: ['gateshead', 'sunderland', 'newcastle-upon-tyne', 'north-shields', 'durham'],
  },
  {
    slug: 'stamfordham',
    name: 'Stamfordham',
    region: 'Northumberland',
    intro:
      'Stamfordham is a quiet rural village west of Newcastle, and we cover it and the surrounding countryside for emergency air conditioning repairs.',
    paragraphs: [
      'Set around its long village green, Stamfordham and the scattered farms and homes nearby sit some way from the city, but a cooling breakdown in summer still needs a prompt response. When a system fails — leaking, blowing warm or showing fault codes — we plan our western Northumberland runs to reach Stamfordham quickly, with a clear diagnosis and a fixed price before we travel.',
      'Surrounded by open farmland, condenser units here draw in heavy amounts of pollen, crop dust and debris that clog coils and trip high-pressure faults far more than at urban sites, while the hard water common across rural Northumberland scales up condensate drains. Our F-Gas certified engineers carry the parts that commonly fail and service every leading brand fitted in local homes and businesses. Pricing stays simple — £100 plus VAT during the working day, £150 out of hours. Call 0191 743 9144 for an emergency call-out in Stamfordham.',
    ],
    neighbours: ['ponteland', 'heddon', 'hexham', 'riding-mill', 'darras-hall'],
  },
  {
    slug: 'sunderland',
    name: 'Sunderland',
    region: 'Tyne & Wear',
    intro:
      'From the city centre and the Stadium of Light to the seafront at Roker and Seaburn, Sunderland is firmly within our emergency air conditioning coverage.',
    paragraphs: [
      'Sunderland is a major city with plenty of cooling to look after — the offices and retail around the centre, the venues near the Stadium of Light, the business parks, and the seafront hospitality at Roker and Seaburn. When a system fails on a warm day, we respond quickly to complete shutdowns, refrigerant leaks, error codes and water escaping indoors, prioritising overheating server rooms and busy customer spaces.',
      'The coastal edge means salt corrosion is a recurring problem on seafront outdoor units, while the city’s many high-use commercial systems wear through fans and capacitors. Hard water across the area adds scaling and the drainage leaks we are often called to. Our F-Gas certified engineers carry common spares and service every leading brand fitted across Sunderland. Every call-out is fixed-price before we travel — £100 plus VAT in working hours, £150 out of hours. Call 0191 743 9144 for an emergency repair.',
    ],
    neighbours: ['durham', 'chester-le-street', 'south-tyneside', 'gateshead', 'hartlepool'],
  },
  {
    slug: 'tynemouth',
    name: 'Tynemouth',
    region: 'Tyne & Wear',
    intro:
      'Tynemouth’s priory, Longsands and busy seafront sit right on the coast, where salt air is hard on cooling — and we respond fast when it fails.',
    paragraphs: [
      'Tynemouth blends popular hospitality and retail with sought-after coastal homes, from the cafés and bars near Front Street to the properties overlooking Longsands and King Edward’s Bay. When a system fails in a busy seaside venue or a home in summer, we respond quickly across Tynemouth and the surrounding North Tyneside coast for shutdowns, leaks, error codes and noisy outdoor units.',
      'Few places are tougher on air conditioning than this exposed headland — salt spray and sea winds corrode condenser fins and seize fan bearings far quicker than inland, so coastal corrosion is behind much of the work we do here. Our F-Gas certified engineers carry the spares that fail on seaside systems and service every leading brand. Pricing is fixed and explained before we travel — £100 plus VAT during the working day, £150 out of hours. Call 0191 743 9144 for an emergency repair in Tynemouth.',
    ],
    neighbours: ['north-shields', 'whitley-bay', 'monkseaton', 'wallsend', 'north-tyneside'],
  },
  {
    slug: 'wallsend',
    name: 'Wallsend',
    region: 'Tyne & Wear',
    intro:
      'Wallsend, where Hadrian’s Wall met the Tyne at Segedunum, is close to base and well covered for emergency air conditioning repairs.',
    paragraphs: [
      'With its shipbuilding heritage and modern business parks, Wallsend has a busy mix of homes, retail, offices and light industry, much of it relying on cooling through the summer. When a system fails — tripping out, leaking or showing fault codes — we respond quickly across the town and into the neighbouring riverside areas, getting a clear diagnosis and a fixed price to you before we travel.',
      'Sitting on the Tyne not far from the coast, local outdoor units take on salt-laden air that corrodes coils, while the high-use systems on the business parks wear through fans and capacitors. Hard water across the area scales up condensate drains and is behind many of the leaks we attend. Our F-Gas certified engineers carry common spares and service every leading brand fitted across Wallsend. Pricing stays simple — £100 plus VAT in working hours, £150 out of hours. Call 0191 743 9144 for an emergency call-out.',
    ],
    neighbours: ['newcastle-upon-tyne', 'north-shields', 'monkseaton', 'jesmond', 'tynemouth'],
  },
  {
    slug: 'whitley-bay',
    name: 'Whitley Bay',
    region: 'Tyne & Wear',
    intro:
      'From St Mary’s Lighthouse to the restored Spanish City, Whitley Bay’s seafront is exposed to salt air — and we respond fast when cooling fails.',
    paragraphs: [
      'Whitley Bay is a lively coastal town, and its seafront cafés, bars and the venues around the Spanish City, along with the homes spread back from the beach, all rely on air conditioning through the summer. When a system fails — blowing warm, leaking or showing error codes — we respond quickly across Whitley Bay and the North Tyneside coast, with overheating kitchens and busy customer spaces top of the list.',
      'Out on the coast near St Mary’s Lighthouse, outdoor units here take a constant battering from salt spray and sea winds that corrode condenser fins and seize fans far quicker than inland, making coastal corrosion a frequent cause of the call-outs we attend. The area’s hard water adds scaling and drainage leaks on top. Our F-Gas certified engineers carry the parts that fail on seaside systems and service every leading brand. Pricing is fixed before we travel — £100 plus VAT in working hours, £150 out of hours. Call 0191 743 9144 for an emergency repair in Whitley Bay.',
    ],
    neighbours: ['monkseaton', 'tynemouth', 'north-shields', 'wallsend', 'north-tyneside'],
  },
];

export const areaSlugs = areas.map((a) => a.slug);

export function getArea(slug: string): Area | undefined {
  return areas.find((a) => a.slug === slug);
}

export function getNeighbours(area: Area): Area[] {
  return area.neighbours
    .map((slug) => areas.find((a) => a.slug === slug))
    .filter((a): a is Area => Boolean(a));
}

/** All area names — handy for schema `areaServed`. */
export const areaNames = areas.map((a) => a.name);
