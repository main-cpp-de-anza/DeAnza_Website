// Single source of truth for page URLs, page section anchors and the menu.
//
// - ROUTE_PATHS: the URL of every page. AppRoutes, the header, the footer and
//   the home cards all read it, so a URL is changed here only.
// - SECTION_IDS: the HTML id of each section a menu item can scroll to. Pages
//   put these ids on their <section> tags; the header links to them.
//   siteNavigation.test.jsx fails if a page loses an id listed here.
// - NAVIGATION_ITEMS: what the header menu and footer "Quick Links" show.
//
// To add a page: add its path to ROUTE_PATHS, its section ids to SECTION_IDS,
// an entry to NAVIGATION_ITEMS, and a <Route> in src/AppRoutes.jsx.

export const ROUTE_PATHS = {
  home: '/',
  registration: '/registration',
  transferring: '/transferring',
  vtaCard: '/vta-card',
  campusMap: '/campus-map',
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
  vtaCard: {
    howToApply: 'how-to-apply',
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
    label: 'Student Registration',
    sections: [
      { id: SECTION_IDS.registration.priorityRegistration, label: 'Priority Registration' },
      { id: SECTION_IDS.registration.pickingAProfessor, label: 'Picking a Good Professor' },
      { id: SECTION_IDS.registration.registrationSteps, label: 'Registration Steps' },
      { id: SECTION_IDS.registration.geRequirements, label: 'General Education (GE)' },
    ],
  },
  {
    path: ROUTE_PATHS.transferring,
    label: 'Transferring',
    sections: [
      { id: SECTION_IDS.transferring.assist, label: 'ASSIST' },
      { id: SECTION_IDS.transferring.transferAdmissionGuarantee, label: 'Transfer Admission Guarantee' },
      { id: SECTION_IDS.transferring.honorsProgram, label: 'Honors Program' },
    ],
  },
  {
    path: ROUTE_PATHS.vtaCard,
    label: 'VTA Card',
    sections: [{ id: SECTION_IDS.vtaCard.howToApply, label: 'How to Apply' }],
  },
  {
    path: ROUTE_PATHS.campusMap,
    label: 'Campus Map',
    sections: [],
  },
  {
    path: ROUTE_PATHS.about,
    label: 'About Us',
    sections: [
      { id: SECTION_IDS.about.ourGoal, label: 'Our Goal' },
      { id: SECTION_IDS.about.activities, label: 'Activities' },
      { id: SECTION_IDS.about.contactInformation, label: 'Contact Information' },
      { id: SECTION_IDS.about.contributors, label: 'Project Contributors' },
    ],
  },
]
