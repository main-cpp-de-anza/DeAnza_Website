// Single source of truth for page URLs, page section anchors and the menu.
//
// - ROUTE_PATHS: the URL of every page. AppRoutes, the header, the footer and
//   the home cards all read it, so a URL is changed here only.
// - SECTION_IDS: the HTML id of each section a menu item can scroll to. Pages
//   put these ids on their <section> tags; the header links to them.
//   siteNavigation.test.jsx fails if a page loses an id listed here.
// - NAVIGATION_ITEMS: what the header menu and footer "Quick Links" show. A
//   section's `hint` is the short line under it in the menu; keep it true to
//   what the page says. Its `detail` says what is inside, for the trail under the
//   page title (PageIntro). Pages with one section get no dropdown.
//
// To add a page: add its path to ROUTE_PATHS, its section ids to SECTION_IDS,
// an entry to NAVIGATION_ITEMS, and a <Route> in src/AppRoutes.jsx.

export const ROUTE_PATHS = {
  home: '/',
  registration: '/registration',
  transferring: '/transferring',
  studentResources: '/student-resources',
  vtaCard: '/vta-card',
  campusMap: '/campus-map',
  studentJobs: '/student-jobs',
  about: '/about',
}

export const SECTION_IDS = {
  registration: {
    priorityRegistration: 'priority-registration',
    pickingAProfessor: 'picking-a-professor',
    registrationSteps: 'registration-steps',
    geRequirements: 'ge-requirements',
  },
  transferring: {
    assist: 'assist',
    transferAdmissionGuarantee: 'tag',
    honorsProgram: 'honors',
  },
  studentResources: {
    canvas: 'canvas',
    onlineClasses: 'online-classes',
    academicTech: 'academic-tech',
    campusSupport: 'campus-support',
  },
  vtaCard: {
    howToApply: 'how-to-apply',
  },
  studentJobs: {
    overview: 'overview',
    sscCdc: 'ssc-cdc',
    villages: 'villages',
    oclPolice: 'ocl-police',
    handshake: 'handshake',
  },
  about: {
    ourGoal: 'our-goal',
    activities: 'activities',
    contactInformation: 'contact-info',
    contributors: 'contributors',
  },
}

export const NAVIGATION_ITEMS = [
  {
    path: ROUTE_PATHS.registration,
    label: 'Registration',
    sections: [
      { id: SECTION_IDS.registration.priorityRegistration, label: 'Priority Registration', hint: 'Get an earlier time to pick classes', detail: '4 steps when you apply' },
      { id: SECTION_IDS.registration.pickingAProfessor, label: 'Picking a Good Professor', hint: 'Student reviews and past grades', detail: '3 student sources' },
      { id: SECTION_IDS.registration.registrationSteps, label: 'Registration Steps', hint: 'Add your classes in MyPortal, step by step', detail: '8 steps in MyPortal' },
      { id: SECTION_IDS.registration.geRequirements, label: 'GE Requirements', hint: 'See which general education classes you need', detail: '2 steps in Degree Works' },
    ],
  },
  {
    path: ROUTE_PATHS.transferring,
    label: 'Transferring',
    sections: [
      { id: SECTION_IDS.transferring.assist, label: 'ASSIST', hint: 'See which classes transfer to a UC or CSU', detail: '4 steps on ASSIST' },
      { id: SECTION_IDS.transferring.transferAdmissionGuarantee, label: 'Transfer Admission Guarantee', hint: 'Guaranteed spot at 6 UCs if you qualify', detail: '4 steps + 6 UC campuses' },
      { id: SECTION_IDS.transferring.honorsProgram, label: 'Honors Program', hint: 'Get honors recognition on your transcripts', detail: 'Eligibility and perks' },
    ],
  },
  {
    path: ROUTE_PATHS.studentResources,
    label: 'Student Resources',
    sections: [
      { id: SECTION_IDS.studentResources.canvas, label: 'Canvas & Getting Started', hint: 'Log in, sample course and who to contact', detail: '4 steps + 3 help paths' },
      { id: SECTION_IDS.studentResources.onlineClasses, label: 'Online Classes & Zoom', hint: 'Join Zoom, stay organized and browse syllabi', detail: 'Zoom steps + study habits' },
      { id: SECTION_IDS.studentResources.academicTech, label: 'Academic & Tech Support', hint: 'Free tutoring, library, counseling and loaner laptops', detail: '4 campus support areas' },
      { id: SECTION_IDS.studentResources.campusSupport, label: 'Basic Needs, Aid & Health', hint: 'Financial aid, food pantry, health and support centers', detail: '4 essential services' },
    ],
  },
  {
    path: ROUTE_PATHS.vtaCard,
    label: 'VTA Card',
    sections: [{ id: SECTION_IDS.vtaCard.howToApply, label: 'How to Apply', hint: 'Get your VTA bus card' }],
  },
  {
    path: ROUTE_PATHS.campusMap,
    label: 'Campus Map',
    sections: [],
  },
  {
    path: ROUTE_PATHS.studentJobs,
    label: 'Student Jobs',
    sections: [
      {
        id: SECTION_IDS.studentJobs.overview,
        label: 'Overview',
        hint: 'Compare pay, GPA, F-1 status and hiring rules',
        detail: '10 roles + rules',
      },
      {
        id: SECTION_IDS.studentJobs.sscCdc,
        label: 'SSC & CDC',
        hint: 'Peer tutoring centers and childcare roles',
        detail: 'Tutoring & childcare',
      },
      {
        id: SECTION_IDS.studentJobs.villages,
        label: 'Villages',
        hint: 'Guided Pathways Student Ambassador and VAST Coach',
        detail: 'Ambassador & VAST',
      },
      {
        id: SECTION_IDS.studentJobs.oclPolice,
        label: 'OCL & Police',
        hint: 'Office of College Life and Police Student Aide roles',
        detail: '5 campus roles',
      },
      {
        id: SECTION_IDS.studentJobs.handshake,
        label: 'Handshake',
        hint: 'Campus jobs, off-campus jobs and internships',
        detail: 'Jobs & internships',
      },
    ],
  },
  {
    path: ROUTE_PATHS.about,
    label: 'About Us',
    sections: [
      { id: SECTION_IDS.about.ourGoal, label: 'Our Goal', hint: 'Why students built this guide' },
      { id: SECTION_IDS.about.activities, label: 'Activities', hint: 'Coding projects and competitions' },
      { id: SECTION_IDS.about.contactInformation, label: 'Contact Information', hint: 'Instagram, email and Discord' },
      { id: SECTION_IDS.about.contributors, label: 'Project Contributors', hint: 'Students who made this site' },
    ],
  },
]
