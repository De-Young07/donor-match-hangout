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
  /**
   * Paste the live Google Meet link here anytime (e.g. 'https://meet.google.com/xxx-xxxx-xxx')
   * and run `npm run build`. When empty (''), the site presents a seamless, official
   * Gala Stage Broadcast Pass modal locking attendees into Calendar Reminders & VIP Passes.
   */
  googleMeetUrl: string;
  /**
   * Optional Google Apps Script / Formspree endpoint. When empty (''), the contact input
   * stays hidden completely so visitors never see unused fields.
   */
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
  googleMeetUrl: '',
  rsvpWebhookUrl: '',
  canonicalPageUrl: 'https://hangout.donormatch.ng',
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
      detail: 'Teaching hospitals, clinics & care centers connected',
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
    { name: '50+ Partner Hospitals & NGOs', role: 'UITH, ABUTH & Regional Clinical Facilities' },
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
      title: '66 Successful Emergency Donations & The Gratitude Loop',
      body: 'From an urgent O-negative plea at Ahmadu Bello University Teaching Hospital (Zaria) fulfilled within hours, to verified transfusions at University of Ilorin Teaching Hospital, every donor receives an anonymised Gratitude Loop message the moment their blood helps save a patient.',
      statValue: '66 Lives',
      statLabel: 'Verified donations completed across 79 logged emergency requests',
      highlightStates: ['kwara', 'kaduna', 'oyo', 'ogun', 'osun', 'niger'],
    },
    {
      id: 'pulse-movement',
      badge: 'Chapter 03 • Boots on the Ground',
      title: '10+ Blood Drives, Campus Walks & 2,500+ Registered Lifesavers',
      body: 'Technology alone does not donate blood; people do. Across UITH Ilorin, University of Ibadan, and 10+ NGO partnerships, our ambassadors and healthcare heroes led street awareness walks, community blood drives, and hospital onboarding across 10+ states.',
      statValue: '2,500+',
      statLabel: 'Registered voluntary donors & healthcare advocates nationwide',
      highlightStates: ['kwara', 'oyo', 'lagos', 'fct', 'kaduna', 'kano', 'rivers', 'edo', 'enugu', 'bauchi'],
    },
    {
      id: 'pulse-national',
      badge: 'Chapter 04 • National Stage',
      title: 'Blood Access Symposium, Top-20 Pitchathon & S-VCG Cohort 2 Recognition',
      body: 'In September 2026, DonorMatch convened the Blood Access Symposium and launched the 2026-2030 Five-Pillar Action Framework. By November, DonorMatch earned Top-20 recognition at the Muslimah Tech Pitchathon and represented campus innovation in Cohort 2 of the Federal Ministry of Education Student Venture Capital Grant (S-VCG).',
      statValue: '2026-2030',
      statLabel: 'National Blood Access Action Framework & S-VCG Cohort 2 Milestone',
      highlightStates: ['fct', 'oyo', 'kwara', 'lagos', 'kaduna', 'rivers', 'kano', 'plateau', 'bauchi', 'sokoto'],
    },
  ],
  photos: [
    {
      id: 'svcg-cohort2',
      src: '/photos/svcg-cohort2-banner.webp',
      alt: 'DonorMatch representative wearing Official DonorMatch Cohort 2 shirt at Federal Ministry of Education S-VCG National Event',
      title: 'Federal Ministry of Education S-VCG Cohort 2',
      categoryTag: 'National Grant',
      locationLabel: 'Abuja • National Showcase',
      caption: 'Representing DonorMatch in Cohort 2 of the Federal Ministry of Education Student Venture Capital Grant (Renewed Hope in Education).',
    },
    {
      id: 'uith-walk',
      src: '/photos/awareness-walk-uith.webp',
      alt: 'Healthcare professional in scrubs holding DonorMatch Together We Save Lives placard at UITH',
      title: 'Clinical Partnership at UITH Ilorin',
      categoryTag: 'Awareness Walk',
      locationLabel: 'UITH Ilorin, Kwara State',
      caption: 'Frontline healthcare professionals standing with DonorMatch during our hospital & community awareness campaign at UITH.',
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
      categoryTag: 'Ecosystem & Tech',
      locationLabel: 'September 2026 Advocacy Wave',
      caption: 'Growing nationwide trust following the September 10, 2026 Blood Access Symposium.',
    },
    {
      id: 'svcg-keynote',
      src: '/photos/svcg-ministerial-keynote.webp',
      alt: 'Main auditorium during Keynote Address by Honourable Minister of Education Dr. Maruf Tunji Alausa, CON at S-VCG event',
      title: 'Ministerial Keynote at S-VCG 2026',
      categoryTag: 'National Grant',
      locationLabel: 'S-VCG National Auditorium',
      caption: 'Inside the keynote session with the Honourable Minister of Education celebrating Nigeria’s top student-led ventures.',
    },
    {
      id: 'svcg-unicorn-walkway',
      src: '/photos/svcg-campus-unicorn.webp',
      alt: 'Thumbs-up selfie in front of Nigeria Next Unicorn Starts on Campus S-VCG backdrop',
      title: 'Nigeria’s Next Impact Unicorn Starts on Campus',
      categoryTag: 'National Grant',
      locationLabel: 'S-VCG Summit Grounds',
      caption: 'Bringing life-saving public health infrastructure to the forefront of Nigerian student venture innovation.',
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
      id: 'svcg-stage',
      src: '/photos/svcg-campus-commercialization.webp',
      alt: 'Celebrating in front of Renewed Hope in Education From Campus to Commercialization banner',
      title: 'Renewed Hope: Scaling Safe Blood Access',
      categoryTag: 'National Grant',
      locationLabel: 'National S-VCG Showcase',
      caption: 'Translating campus research and grassroots blood drives into nationwide emergency healthcare infrastructure.',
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
