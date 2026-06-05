import { TimelineEntry, CommunityStory, CommunityInitiative, StatsItem } from './types';

export const TIMELINE_DATA: TimelineEntry[] = [
  {
    year: '2012',
    title: 'A Life-Changing Visit to Hingalganj',
    description: 'Satarupa Majumder first visited the remote island of Hingalganj in the Sundarbans while delivering a sewing machine donation. There, she witnessed children growing up without access to quality education and felt compelled to make a difference.',
    milestone: 'The dream of bringing quality education to Sundarbans was born.',
    period: 'early'
  },
  {
    year: '2013',
    title: 'The First Weekend Classes Begin',
    description: 'Despite having a full-time teaching career and family responsibilities in Kolkata, Satarupa began travelling every Saturday to Hingalganj.',
    bullets: [
      '3.5-hour journey every weekend',
      'English lessons for local children',
      'Parent counselling and community engagement'
    ],
    impact: 'The foundation of trust within the community was established.',
    period: 'early'
  },
  {
    year: '2014',
    title: 'Building Community Support',
    description: 'A crucial partnership began when local educator Aamir Hussain joined the mission.',
    bullets: [
      'Helped connect with villagers',
      'Supported teacher recruitment',
      'Encouraged families to embrace education'
    ],
    milestone: 'Swapnopuron gained its first strong local support system.',
    period: 'early'
  },
  {
    year: '2015',
    title: 'The First Learning Centre',
    description: 'Using her personal salary, Satarupa rented land and established a small makeshift school.',
    bullets: [
      'Nursery, LKG and UKG classes launched',
      'First batch of 25 students enrolled',
      'Focus on English-medium education'
    ],
    impact: 'A dream became a functioning school.',
    period: 'early'
  },
  {
    year: '2016',
    title: 'Expanding Beyond Early Education',
    description: 'Swapnopuron grew steadily and reached Grade 4. At the same time, the team faced a critical challenge: "What happens after Grade 4?" Children returning to under-resourced schools risked losing years of progress.',
    milestone: 'Decision made to build a complete educational pathway.',
    period: 'growth'
  },
  {
    year: '2018',
    title: 'A Bold Leap of Faith',
    description: 'Satarupa resigned from her secure teaching career to dedicate herself entirely to Swapnopuron.',
    bullets: [
      'Invested her Provident Fund savings',
      'Leased new land',
      'Built a 10-room structure for Classes 5–8'
    ],
    impact: 'Swapnopuron transformed from a passion project into a full-time mission.',
    period: 'growth'
  },
  {
    year: '2019',
    title: 'Rapid Growth & Recognition',
    description: 'The school witnessed remarkable growth.',
    bullets: [
      'Student count increased from 100 to 182+',
      'Additional teachers recruited',
      'Support from donors and changemakers increased'
    ],
    milestone: 'The organisation began attracting wider attention and support.',
    period: 'growth'
  },
  {
    year: '2020',
    title: 'Resilience During COVID-19',
    description: 'When schools across the country struggled, Swapnopuron ensured learning continued.',
    bullets: [
      'Online classes for students with smartphones',
      'Home-delivered worksheets for others',
      'Mothers trained as learning partners',
      '13,550 ration kits distributed'
    ],
    impact: 'Education never stopped despite the pandemic.',
    period: 'today'
  },
  {
    year: '2020',
    title: 'Standing Strong Through Cyclone Amphan',
    description: 'Just as the pandemic unfolded, Cyclone Amphan devastated the Sundarbans. Swapnopuron responded immediately:',
    bullets: [
      '6 community kitchens established',
      '76,100 meals served',
      'Relief and rehabilitation efforts launched',
      'Temporary education centres reopened quickly'
    ],
    milestone: 'Education expanded into humanitarian leadership.',
    period: 'today'
  },
  {
    year: '2021',
    title: 'Secondary Education Arrives',
    description: 'Swapnopuron expanded to Class 9, ensuring students could continue their educational journey without interruption.',
    impact: 'Students no longer needed to leave the ecosystem that nurtured them.',
    period: 'today'
  },
  {
    year: '2022–2023',
    title: 'Education Beyond Classrooms',
    description: 'The organisation broadened its mission.',
    bullets: [
      'Child protection programmes',
      'Women empowerment workshops',
      'Community development initiatives',
      'Teacher training and capacity building'
    ],
    milestone: 'Education became a tool for community transformation.',
    period: 'today'
  },
  {
    year: 'Today',
    title: 'Five Centres. Thousands of Lives Changed.',
    description: 'Achievements:',
    bullets: [
      '5 learning centres across connected islands',
      '1,700+ children impacted',
      '16 dedicated teachers',
      'Affordable education for underserved families',
      'Holistic learning through arts, storytelling, sports and life skills'
    ],
    milestone: 'Vision: Every child in the Sundarbans deserves access to quality education, opportunity and hope.',
    period: 'today'
  }
];

export const STORIES_DATA: CommunityStory[] = [
  {
    name: 'Moumita',
    role: 'student',
    roleDisplay: '12-Year-Old Student',
    tagline: 'Speaking up for girls’ education against high dropouts.',
    quote: 'Many girls in our virtual islands have to stop studying early because families cannot afford high school travels or early marriages take over. I want to continue my studies to Class 12, go to college, and become a teacher to lead other girls to their dreams.',
    fullStory: 'Moumita is an inspiring, clear-voiced 12-year-old student from Hingalganj. In the Sunderbans, school dropouts are high and many girls face early marriages. Representing Swapnopuron, she travelled to Kolkata to address an audience, describing the daily hardships of river blockages and natural disasters while pleading for continued support so Sunderban girls do not lose access to learning.',
    location: 'Hingalganj Island, Sundarbans',
    imgSeed: 'f_student_1'
  },
  {
    name: 'Masoom Birla',
    role: 'student',
    roleDisplay: 'Secondary Student',
    tagline: 'Aspiring for technology and overcoming extreme geographical isolation.',
    quote: 'At Swapnopuron, we do not just read from textbooks. We learn logic, English speech, arts, and play sports. I want to become a computer professional and bring modern systems to our remote islands.',
    fullStory: 'Masoom is a stellar student at Swapnopuron Shiksha Niketan. Growing up on remote islands made high-quality English-medium schooling nearly impossible. His father, a daily cultivator, never imagined Masoom would converse fluently in English. Swapnopuron’s local learning ecosystem has expanded Masoom’s future horizons, giving him access to digital tools, life skills, and holistic mentorship.',
    location: 'Hingalganj, Sundarbans',
    imgSeed: 'm_student_1'
  },
  {
    name: 'Ruma Das',
    role: 'parent',
    roleDisplay: 'Mother & Learning Partner',
    tagline: 'Empowering mothers to guide the next generation.',
    quote: 'We didn’t go to English schools, so we were afraid we couldn’t support our children’s progress. Satarupa-di and teachers trained us to be learning partners at home. Now, my daughter and I study together every evening.',
    fullStory: 'Ruma Das is a local homemaker from Hingalganj. When Swapnopuron launched, she was hesitant because of language and economic barriers. SWS’s unique Parent Counselling & Mother Education Programme transformed her perspective, training local mothers to participate actively in early learning, build child protection habits, and advocate for gender equity inside households.',
    location: 'Hingalganj, Sundarbans',
    imgSeed: 'f_parent_1'
  },
  {
    name: 'Bikash Biswas',
    role: 'community',
    roleDisplay: 'Village Volunteer & Guardian',
    tagline: 'Leading disaster relief and building community resilience.',
    quote: 'Whether it is a pandemic lockdown or cyclone tidal waves, Swapnopuron is always the first to arrive. Regular school, relief distribution, community kitchens—they have transformed our children’s safety nets.',
    fullStory: 'Bikash Biswas is a community worker and leader from Hingalganj. He has witnessed how children were historically pushed into early child labour or beedi-making to assist family incomes. He collaborated closely with Swapnopuron in establishing local village education circles, operating six community kitchens during Cyclone Amphan, and distributing 13,550 ration kits during the pandemic.',
    location: 'Sundarbans border islands',
    imgSeed: 'm_community_1'
  },
  {
    name: 'Anupa Dutta',
    role: 'teacher',
    roleDisplay: 'Dedicated SWS Teacher',
    tagline: 'Bridging pedagogical excellence and hazardous river transits.',
    quote: 'Every day is a new challenge. We cross rivers, navigate mud paths, and rebuild centers after storms. But witnessing Sunderban children recite poems, draw, and gain confidence in English makes every single journey worth it.',
    fullStory: 'Anupa Dutta is one of the 16 dedicated educators of SWS. She has committed her career to bringing modern English-medium and creative child-centric pedagogy to Hingalganj. Through teacher training modules, she has updated her capacity to instruct children on child rights, environmental sustainability, and life skills while creating a warm, responsive classroom atmosphere.',
    location: 'Sundarbans learning centers',
    imgSeed: 'f_teacher_1'
  }
];

export const INITIATIVES_DATA: CommunityInitiative[] = [
  {
    title: 'Child Protection & Rights Awareness',
    description: 'Actively fighting early child marriage, child labour, and trafficking in vulnerable border sectors through regular youth circles and parent training sessions.',
    iconName: 'ShieldAlert'
  },
  {
    title: 'Women Empowerment Programmes',
    description: 'Providing vocational workshops, financial literacy, and livelihood tools like sewing machines and gardening modules to help Sundarban mothers achieve financial safety.',
    iconName: 'Sparkles'
  },
  {
    title: 'Teacher Training & Capacity Building',
    description: 'Continuous pedagogical training for local youth recruited as educators, ensuring standard English teaching and modern interactive teaching methodologies.',
    iconName: 'Users'
  },
  {
    title: 'Disaster Relief & Rehabilitation',
    description: 'Immediate humanitarian action during cyclones, including rebuilding homes, cleaning salty farm soil, distributing solar lights, and reopening temporary education centers rapidly.',
    iconName: 'HeartHandshake'
  },
  {
    title: 'Community Kitchens During Emergencies',
    description: 'Running physical kitchens during crises like Cyclone Amphan to server fresh hot meals to displaced villagers who lost their homes and crop fields.',
    iconName: 'Soup'
  },
  {
    title: 'Livelihood Support Projects',
    description: 'Empowering marginalized Sundarban families through farming training, sustainable fishing protocols, and alternative livelihood networks.',
    iconName: 'Sprout'
  },
  {
    title: 'Parent Counselling & Community Engagement',
    description: 'Fostering long-term community relationships to build deep structural trust, ensuring parents willingly keep both boys and girls in school long-term.',
    iconName: 'MessagesSquare'
  }
];

export const STATS_DATA: StatsItem[] = [
  {
    value: '1,700+',
    label: 'Children Impacted',
    sublabel: 'Countless Dreams Empowered Through Education',
    category: 'direct'
  },
  {
    value: '5',
    label: 'Learning Centres',
    sublabel: 'Set up across connected remote island territories',
    category: 'direct'
  },
  {
    value: '16+',
    label: 'Dedicated Educators',
    sublabel: 'Local, highly trained teachers and change agents',
    category: 'direct'
  },
  {
    value: '9+',
    label: 'Years of Service',
    sublabel: 'Continuous educational commitment in Hingalganj',
    category: 'direct'
  },
  {
    value: '76,100+',
    label: 'Cyclone Relief Meals',
    sublabel: 'Served across 6 community kitchens during Amphan',
    category: 'relief'
  },
  {
    value: '13,550+',
    label: 'COVID-19 Ration Kits',
    sublabel: 'Distributed with worksheets directly to doorsteps',
    category: 'relief'
  }
];
