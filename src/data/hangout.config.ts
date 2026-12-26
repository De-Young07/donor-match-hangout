export type EventStage = 'pre' | 'live' | 'archive';

export type NigeriaStateId =
  | 'abia' | 'adamawa' | 'akwa-ibom' | 'anambra' | 'bauchi' | 'bayelsa' | 'benue'
  | 'borno' | 'cross-river' | 'delta' | 'ebonyi' | 'edo' | 'ekiti' | 'enugu'
  | 'fct' | 'gombe' | 'imo' | 'jigawa' | 'kaduna' | 'kano' | 'katsina' | 'kebbi'
  | 'kogi' | 'kwara' | 'lagos' | 'nasarawa' | 'niger' | 'ogun' | 'ondo' | 'osun'
  | 'oyo' | 'plateau' | 'rivers' | 'sokoto' | 'taraba' | 'yobe' | 'zamfara';

export interface AchievementPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  categoryTag: 'National Grant' | 'Awareness Walk' | 'Community Drive' | 'Ecosystem & Tech';
  locationLabel: string;
  caption: string;
}

export interface AwardCategory {
  id: string;
  title: string;
  subtitle: string;
  iconName: 'star' | 'heart' | 'shield' | 'award' | 'users' | 'building';
  // SPOILER GUARD: Keep winner undefined in public builds until after Monday's ceremony concludes!
  winner?: {
    name: string;
    roleOrOrg: string;
    state?: NigeriaStateId;
    quote?: string;
    avatarSrc?: string;
  };
}

export interface HangoutConfig {
  eventTitle: string;
  eventSubtitle: string;
  eventTagline: string;
  forceStage?: EventStage;
  liveWindowStartUtc: string;
  eventStartUtc: string;
  eventEndUtc: string;
  liveWindowEndUtc: string;
  googleMeetUrl: string;
  rsvpWebhookUrl: string;
  canonicalPageUrl: string;
  mainWebsiteUrl: string;
  requestBloodUrl: string;
  contactEmail: string;
  socials: Array<{
    platform: 'instagram' | 'x' | 'linkedin';
    handleLabel: string;
    url: string;
  }>;
  verifiedMetrics: Array<{
    value: string;
    label: string;
    detail: string;
  }>;
  realStories: Array<{
    id: string;
    tag: string;
    location: string;
    stateId: NigeriaStateId;
    headline: string;
    quote: string;
    attribution: string;
    turnaroundBadge: string;
  }>;
  partners: Array<{
    name: string;
    role: string;
  }>;
  chapters: Array<{
    id: string;
    badge: string;
    title: string;
    body: string;
    statValue: string;
    statLabel: string;
    highlightStates: NigeriaStateId[];
  }>;
  photos: AchievementPhoto[];
  awards: AwardCategory[];
  badgeRoles: string[];
}

export const HANGOUT_CONFIG: HangoutConfig = {
  eventTitle: 'Virtual Community Hangout & Awards Ceremony',
  eventSubtitle: 'Honoring the Voluntary Donors, Healthcare Heroes, Ambassadors & Partners Saving Lives Across Nigeria',
  eventTagline: 'Right Donor. Right Place. Right Time. Save Lives.',
  liveWindowStartUtc: '2026-12-28T15:45:00Z', // Monday Dec 28, 2026 • 4:45 PM WAT (Doors Open)
  eventStartUtc: '2026-12-28T16:00:00Z',      // Monday Dec 28, 2026 • 5:00 PM WAT (Ceremony Starts)
  eventEndUtc: '2026-12-28T17:30:00Z',        // Monday Dec 28, 2026 • 6:30 PM WAT (Calendar End)
  liveWindowEndUtc: '2026-12-28T18:30:00Z',   // Monday Dec 28, 2026 • 7:30 PM WAT (Overrun Buffer -> Archive)
  googleMeetUrl: 'https://meet.google.com/jyj-shwc-ftb',
  rsvpWebhookUrl: '',
  canonicalPageUrl: 'https://donor-match-hangout.vercel.app',
  mainWebsiteUrl: 'https://www.donormatch.ng',
  requestBloodUrl: 'https://www.donormatch.ng/request-blood',
  contactEmail: 'team.donormatch@gmail.com',
  socials: [
    {
      platform: 'instagram',
      handleLabel: '@DonorMatchNG',
      url: 'https://www.instagram.com/donormatchng',
    },
    {
      platform: 'x',
      handleLabel: '@DonorMatchNG',
      url: 'https://x.com/DonorMatchNG',
    },
    {
      platform: 'linkedin',
      handleLabel: 'DonorMatch.ng',
      url: 'https://www.linkedin.com/company/donormatch',
    },
  ],
  verifiedMetrics: [
    {
      value: '2,500+',
      label: 'Registered Donors',
      detail: 'Voluntary lifesavers ready across Nigeria',
    },
    {
      value: '50+',
      label: 'Hospitals Reached',
      detail: 'UITH Haematology, ABUTH & partner clinical centers',
    },
    {
      value: '66 / 79',
      label: 'Emergency Matches Fulfilled',
      detail: '83.5% real-world blood request fulfillment rate',
    },
    {
      value: '10+ States',
      label: 'Active Facility Footprint',
      detail: 'Expanding rapidly across all 36 States + FCT',
    },
    {
      value: '10+',
      label: 'Blood Drives & Walks',
      detail: 'UITH Ilorin, Ibadan & campus community mobilizations',
    },
    {
      value: '158',
      label: '2026 Survey Voices',
      detail: '76.6% committed to voluntary digital blood coordination',
    },
  ],
  realStories: [
    {
      id: 'abuth-zaria-oneg',
      tag: 'Emergency O-Negative Rescue',
      location: 'ABUTH Zaria, Kaduna State',
      stateId: 'kaduna',
      headline: 'Rare O-Negative Donor Matched & Transfused the Same Day',
      quote:
        'We were able to get a donor through the platform within a few hours, and the donation has been successfully done. The patient is stable now. You are really making a difference.',
      attribution: 'Abdussalam A. • Family Requester at Ahmadu Bello University Teaching Hospital (Aug 19, 2026)',
      turnaroundBadge: 'Matched in Hours',
    },
    {
      id: 'uith-ilorin-gratitude',
      tag: 'The Donor Gratitude Loop',
      location: 'UITH Ilorin, Kwara State',
      stateId: 'kwara',
      headline: 'Closing the Loop from Vein to New Chance at Life',
      quote:
        'Dear Aishat, your donated blood has been received by a 26-year-old female patient at University of Ilorin Teaching Hospital, Ilorin, Kwara State. From your vein to a new chance at life. Thank You!',
      attribution: 'Verified DonorMatch Impact SMS Notification • Ilorin, Kwara State',
      turnaroundBadge: 'Verified Transfusion',
    },
  ],
  partners: [
    { name: 'Federal Ministry of Education (S-VCG)', role: 'Student Venture Capital Grant • Cohort 2' },
    { name: 'CYTOBIZ Group Solutions Lab', role: 'Venture Incubation & Digital Health Ecosystem' },
    { name: 'Nigerian Red Cross Society', role: 'Blood Access Symposium Stakeholder' },
    { name: 'The BloodDrive Network', role: 'Voluntary Donor Ecosystem Partner' },
    { name: 'Smart Donor Network & SPAN Donor', role: 'Blood Coordination Coalition' },
    { name: 'UITH Haematology & 50+ Hospitals', role: 'Clinical & Emergency Transfusion Partners' },
  ],
  chapters: [
    {
      id: 'pulse-problem',
      badge: 'Chapter 01 • The Signal',
      title: 'Replacing Panicked Hospital Phone Trees with Sub-Minute Geo-Matching',
      body: 'In our 2026 Blood Access Survey of 158 Nigerians, 70.9% named finding suitable donors and 60.1% named fatal delays as the top barriers to emergency blood. DonorMatch replaced manual guesswork with AI-assisted donor ranking, geofencing, app notifications, SMS, and USSD alerts.',
      statValue: '70.9%',
      statLabel: 'Cited donor discovery as #1 crisis barrier before DonorMatch',
      highlightStates: ['kwara', 'oyo', 'lagos', 'fct'],
    },
    {
      id: 'pulse-rescues',
      badge: 'Chapter 02 • Real Lives Saved',
      title: '66 Successful Emergency Donations & Clinical Haematology Integration',
      body: 'From an urgent O-negative plea at Ahmadu Bello University Teaching Hospital (Zaria) fulfilled within hours, to direct engagements with the Haematology Department at University of Ilorin Teaching Hospital (UITH), every donor receives a Gratitude Loop message when their donation helps save a patient.',
      statValue: '66 Lives',
      statLabel: 'Verified donations completed across 79 logged emergency requests',
      highlightStates: ['kwara', 'kaduna', 'oyo', 'ogun', 'osun', 'niger'],
    },
    {
      id: 'pulse-movement',
      badge: 'Chapter 03 • Boots on the Ground',
      title: '10+ Blood Drives, Campus Walks & Kwara AI Summit 2.0 Exhibition',
      body: 'Across UITH Ilorin, University of Ibadan, and the Kwara AI Summit 2.0 Exhibition booth, our ambassadors and clinical advocates led street awareness walks, live AI blood-matching demonstrations, and hospital onboarding across 10+ states.',
      statValue: '2,500+',
      statLabel: 'Registered voluntary donors & healthcare advocates nationwide',
      highlightStates: ['kwara', 'oyo', 'lagos', 'fct', 'kaduna', 'kano', 'rivers', 'edo', 'enugu', 'bauchi'],
    },
    {
      id: 'pulse-national',
      badge: 'Chapter 04 • National Stage',
      title: 'The State of Blood Access Report, Top-20 Pitchathon & S-VCG Cohort 2',
      body: 'Following the September 2026 Blood Access Symposium, DonorMatch published "The State of Blood Access in Nigeria" report and the 2026-2030 Action Framework, earned Top-20 honors at the Muslimah Tech Pitchathon, and represented campus innovation in Cohort 2 of the Federal Ministry of Education Student Venture Capital Grant (S-VCG).',
      statValue: '2026-2030',
      statLabel: 'Published Blood Access Report & S-VCG Cohort 2 Milestone',
      highlightStates: ['fct', 'oyo', 'kwara', 'lagos', 'kaduna', 'rivers', 'kano', 'plateau', 'bauchi', 'sokoto'],
    },
  ],
  photos: [
    {
      id: 'blood-access-report-2026',
      src: '/photos/blood-access-symposium-report.webp',
      alt: 'Printed 2026 Report: The State of Blood Access in Nigeria — Insights from The Blood Access Symposium 2026 by DonorMatch.ng',
      title: 'Report 2026: The State of Blood Access in Nigeria',
      categoryTag: 'Ecosystem & Tech',
      locationLabel: 'The Blood Access Symposium 2026',
      caption: 'Publishing landmark national insights on voluntary blood donation, emergency access, and the 2026-2030 future of blood coordination.',
    },
    {
      id: 'kwara-ai-summit-booth',
      src: '/photos/kwara-ai-summit-booth.webp',
      alt: 'DonorMatch.ng exhibition booth at Kwara AI Summit 2.0 demonstrating AI blood donor matching to visitors',
      title: 'Exhibiting at Kwara AI Summit 2.0',
      categoryTag: 'Ecosystem & Tech',
      locationLabel: 'Ilorin • Kwara AI Summit 2.0',
      caption: 'Demonstrating live how DonorMatch uses AI and geofencing to match nearby compatible blood donors and cut emergency delays.',
    },
    {
      id: 'haematology-uith-team',
      src: '/photos/haematology-uith-team.webp',
      alt: 'DonorMatch clinical advocates in white coats holding Stand in the Gap, Donate Blood, and The State of Blood Access report beside UITH NEMSAS emergency vehicle',
      title: 'Haematology & Emergency Response Outreach at UITH',
      categoryTag: 'Community Drive',
      locationLabel: 'Haematology Dept, UITH Ilorin',
      caption: 'Bridging emergency medical services, clinical haematology, and voluntary donors at University of Ilorin Teaching Hospital.',
    },
    {
      id: 'svcg-cohort2',
      src: '/photos/svcg-cohort2-banner.webp',
      alt: 'DonorMatch representative wearing Official DonorMatch Cohort 2 shirt at Federal Ministry of Education S-VCG National Event',
      title: 'Federal Ministry of Education S-VCG Cohort 2',
      categoryTag: 'National Grant',
      locationLabel: 'Abuja • National S-VCG Event',
      caption: 'Representing DonorMatch in Cohort 2 of the Federal Ministry of Education Student Venture Capital Grant.',
    },
    {
      id: 'haematology-uith-clinical-demo',
      src: '/photos/haematology-uith-clinical-demo.webp',
      alt: 'DonorMatch team presenting the DonorMatch.ng platform on a laptop inside the Haematology Department laboratory at UITH',
      title: 'Clinical Workflow Demo • UITH Haematology Dept',
      categoryTag: 'Ecosystem & Tech',
      locationLabel: 'Haematology Laboratory, UITH',
      caption: 'Working directly inside the Haematology Department at UITH to align digital blood requests with real hospital lab workflows.',
    },
    {
      id: 'kwara-ai-summit-exhibition',
      src: '/photos/kwara-ai-summit-exhibition.webp',
      alt: 'Attendees engaging with DonorMatch.ng interactive booth and blood transfusion display at Kwara AI Summit 2.0',
      title: 'Interactive Transfusion & AI Matching Demo',
      categoryTag: 'Ecosystem & Tech',
      locationLabel: 'Kwara AI Summit 2.0 Pavilion',
      caption: 'Engaging healthcare leaders, technologists, and prospective donors at the DonorMatch.ng exhibition stand.',
    },
    {
      id: 'uith-walk',
      src: '/photos/awareness-walk-uith.webp',
      alt: 'Healthcare professional in scrubs holding DonorMatch Together We Save Lives placard at UITH',
      title: 'Frontline Clinical Solidarity at UITH',
      categoryTag: 'Awareness Walk',
      locationLabel: 'UITH Ilorin, Kwara State',
      caption: 'Healthcare professionals standing with DonorMatch during our hospital and community awareness campaign.',
    },
    {
      id: 'community-drive',
      src: '/photos/community-blood-drive.webp',
      alt: 'Medical team screening and attending to a voluntary blood donor during a DonorMatch blood drive',
      title: 'Community Voluntary Blood Drive',
      categoryTag: 'Community Drive',
      locationLabel: 'Field Blood Drive Outreach',
      caption: 'Certified clinical partners conducting on-site blood grouping, screening, and safe voluntary donor onboarding.',
    },
    {
      id: 'ibadan-endorsement',
      src: '/photos/awareness-walk-ibadan.webp',
      alt: 'Two advocates holding I Am Endorsing DonorMatch and Healthcare Heroes Partnering To Save Lives placards',
      title: 'Ibadan Awareness Walk & Healthcare Heroes',
      categoryTag: 'Awareness Walk',
      locationLabel: 'Ibadan, Oyo State',
      caption: 'Community advocates and healthcare heroes rallying voluntary donors across Ibadan.',
    },
    {
      id: 'svcg-delegate-pass',
      src: '/photos/svcg-ui-delegate-pass.webp',
      alt: 'Official Federal Ministry of Education S-VCG delegate badge for Shuaib Halimah, University of Ibadan',
      title: 'From Campus to Commercialization',
      categoryTag: 'National Grant',
      locationLabel: 'University of Ibadan Representation',
      caption: 'Official S-VCG delegate credential representing University of Ibadan and DonorMatch on the national innovation stage.',
    },
    {
      id: 'drive-outreach',
      src: '/photos/drive-outreach-session.webp',
      alt: 'DonorMatch banner and community blood donation outreach tent filled with attendees',
      title: 'Grassroots Donor Education & Mobilization',
      categoryTag: 'Community Drive',
      locationLabel: 'Community Outreach Pavilion',
      caption: 'Educating communities on regular voluntary blood donation across our 10+ blood drive initiatives.',
    },
    {
      id: 'symposium-endorsement',
      src: '/photos/symposium-endorsement.webp',
      alt: 'Supporter smiling while holding I Am Endorsing DonorMatch placard',
      title: 'Post-Symposium Community Endorsements',
      categoryTag: 'Awareness Walk',
      locationLabel: 'September 2026 Advocacy Wave',
      caption: 'Growing nationwide trust following the September 10, 2026 Blood Access Symposium.',
    },
    {
      id: 'tech-pitchathon',
      src: '/photos/tech-bootcamp-journey.webp',
      alt: 'Muslimah Tech Pitchathon Top 20 Teams announcement featuring DonorMatch logo',
      title: 'Top 20 Finalist • Muslimah Tech Pitchathon 2.0',
      categoryTag: 'Ecosystem & Tech',
      locationLabel: 'Muslimah Tech Summit 2.0',
      caption: 'DonorMatch selected among the Top 20 health-tech and innovation teams at the Muslimah Tech Pitchathon.',
    },
    {
      id: 'svcg-keynote',
      src: '/photos/svcg-ministerial-keynote.webp',
      alt: 'Main auditorium during Keynote Address by Honourable Minister of Education Dr. Maruf Tunji Alausa, CON at S-VCG event',
      title: 'Ministerial Keynote at S-VCG 2026',
      categoryTag: 'National Grant',
      locationLabel: 'S-VCG National Auditorium',
      caption: 'Inside the keynote session with the Honourable Minister of Education celebrating top student-led ventures.',
    },
    {
      id: 'svcg-founders',
      src: '/photos/svcg-founders-networking.webp',
      alt: 'Two S-VCG student innovators smiling and giving thumbs up beside campus commercialization backdrop',
      title: 'Building Alongside Fellow Innovators',
      categoryTag: 'National Grant',
      locationLabel: 'S-VCG Cohort 2',
      caption: 'Connecting with fellow STEMM builders and ecosystem leaders driving homegrown solutions across Nigeria.',
    },
  ],
  awards: [
    {
      id: 'voluntary-lifesaver',
      title: 'Voluntary Lifesaver of the Year',
      subtitle: 'Honoring an extraordinary donor whose rapid emergency response gave patients a second chance at life.',
      iconName: 'heart',
    },
    {
      id: 'campus-ambassador',
      title: 'Outstanding Campus & State Ambassador',
      subtitle: 'Recognizing fearless grassroots leadership in awareness walks, donor onboarding, and campus drives.',
      iconName: 'star',
    },
    {
      id: 'hospital-partner',
      title: 'Clinical & Hospital Partner Spotlight',
      subtitle: 'Celebrating a healthcare facility championing fast digital blood verification and safe transfusion workflows.',
      iconName: 'building',
    },
    {
      id: 'blood-drive-champion',
      title: 'Community Blood Drive Champion',
      subtitle: 'Awarded for mobilizing communities and turning fear around blood donation into regular voluntary action.',
      iconName: 'users',
    },
    {
      id: 'ecosystem-ally',
      title: 'Blood Access Ecosystem & Advocacy Honor',
      subtitle: 'Recognizing institutional and NGO partnership advancing the 2026-2030 Blood Access Action Framework.',
      iconName: 'shield',
    },
    {
      id: 'builder-excellence',
      title: 'DonorMatch Pioneer & Trailblazer Award',
      subtitle: 'Celebrating relentless dedication behind the scenes from early prototypes to national S-VCG recognition.',
      iconName: 'award',
    },
  ],
  badgeRoles: [
    'Voluntary Lifesaver',
    'O+ Lifesaver',
    'O- Universal Lifesaver',
    'A+ Lifesaver',
    'B+ Lifesaver',
    'AB+ Lifesaver',
    'Campus Ambassador',
    'Healthcare Hero',
    'Partner Organization',
    'Community Advocate',
  ],
};
