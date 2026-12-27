// Campus locations, categories, and room-code search helpers for CampusMapPage.

export const CAMPUS_CATEGORIES = [
  { id: 'student-resources', label: 'Student Resources', shortLabel: 'Resources' },
  { id: 'classrooms', label: 'Classroom Quads & Buildings', shortLabel: 'Classrooms' },
  { id: 'parking-transit', label: 'Parking & VTA Transit', shortLabel: 'Parking & VTA' },
  { id: 'athletics', label: 'Athletics & Fields', shortLabel: 'Athletics' },
]

export const DEFAULT_LOCATION_ID = 'hinson-center'
export const DEFAULT_OPEN_CATEGORIES = ['student-resources']

const gmapsSearch = (query) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`

export const CAMPUS_LOCATIONS = [
  // Student Resources (6)
  {
    id: 'hinson-center',
    categoryId: 'student-resources',
    code: 'HCC',
    name: 'Hinson Campus Center',
    description: 'Office of College Life (VTA SmartPass), Bookstore, Dining, Student Lounge',
    mapUrl: gmapsSearch('Hinson Campus Center, De Anza College, Cupertino CA'),
    keywords: ['vta', 'smartpass', 'bookstore', 'dining', 'food', 'college life', 'id card', 'hcc'],
  },
  {
    id: 'student-services',
    categoryId: 'student-resources',
    code: 'SCS',
    name: 'Registration & Student Services',
    description: 'Admissions, Financial Aid, Counseling, Cashier',
    mapUrl: 'https://maps.app.goo.gl/ohuxoV8d51iN2Y3z5',
    keywords: ['rss', 'scs', 'admissions', 'financial aid', 'counseling', 'cashier', 'registration'],
  },
  {
    id: 'library',
    categoryId: 'student-resources',
    code: 'LIB',
    name: 'De Anza College Library',
    description: 'Quiet study, textbook reserves, printing, tutoring',
    mapUrl: 'https://maps.app.goo.gl/Cf9hZWBzmzc1DUnU8',
    keywords: ['study', 'books', 'printing', 'tutoring', 'lib'],
  },
  {
    id: 'mlc',
    categoryId: 'student-resources',
    code: 'MLC',
    name: 'Multicultural Center',
    description: 'Equity office, study lounge, rooms MLC101-125',
    mapUrl: gmapsSearch('Multicultural Center, De Anza College, Cupertino CA'),
    keywords: ['mlc', 'mcc', 'equity', 'lounge'],
    roomPrefix: 'MLC',
  },
  {
    id: 'admin',
    categoryId: 'student-resources',
    code: 'ADM',
    name: 'Administration & Forum',
    description: 'Campus administration and Forum lecture hall',
    mapUrl: gmapsSearch('De Anza College Administration Building, Cupertino CA'),
    keywords: ['adm', 'forum', 'office'],
  },
  {
    id: 'planetarium',
    categoryId: 'student-resources',
    code: 'PLAN',
    name: 'De Anza Planetarium',
    description: 'Astronomy shows and science lectures',
    mapUrl: gmapsSearch('Fujitsu Planetarium at De Anza College, Cupertino CA'),
    keywords: ['astronomy', 'planetarium'],
  },

  // Classroom Quads & Buildings (8)
  {
    id: 'atc',
    categoryId: 'classrooms',
    code: 'ATC',
    name: 'Advanced Technology Center',
    description: 'Computer labs and classrooms AT101-AT312',
    mapUrl: gmapsSearch('Advanced Technology Center, De Anza College, Cupertino CA'),
    keywords: ['at', 'atc', 'cs', 'computer', 'tech'],
    roomPrefix: 'AT',
  },
  {
    id: 's-quad',
    categoryId: 'classrooms',
    code: 'S',
    name: 'S Quad Building',
    description: 'Science and Math classrooms S11-S89',
    mapUrl: 'https://maps.app.goo.gl/PoSAxyVELiUc8mja9',
    keywords: ['s', 'science', 'math', 'bio', 'chem'],
    roomPrefix: 'S',
  },
  {
    id: 'l-quad',
    categoryId: 'classrooms',
    code: 'L',
    name: 'L Quad',
    description: 'Language Arts and Humanities rooms L1-L8',
    mapUrl: gmapsSearch('L Quad, De Anza College, Cupertino CA'),
    keywords: ['l', 'english', 'ewrt', 'language', 'humanities'],
    roomPrefix: 'L',
  },
  {
    id: 'f-quad',
    categoryId: 'classrooms',
    code: 'F',
    name: 'F Quad',
    description: 'Faculty offices and classrooms F2-F6',
    mapUrl: gmapsSearch('F Quad, De Anza College, Cupertino CA'),
    keywords: ['f', 'faculty'],
    roomPrefix: 'F',
  },
  {
    id: 'g-building',
    categoryId: 'classrooms',
    code: 'G',
    name: 'Building G',
    description: 'Classrooms G1-G10 on the south side',
    mapUrl: 'https://maps.app.goo.gl/2EYn78NTJcdLWqVNA',
    keywords: ['g', 'bldg'],
    roomPrefix: 'G',
  },
  {
    id: 'a-quad',
    categoryId: 'classrooms',
    code: 'A',
    name: 'A Quad',
    description: 'Arts and classrooms A1-A9 near Flint Garage',
    mapUrl: gmapsSearch('A Quad, De Anza College, Cupertino CA'),
    keywords: ['a', 'art'],
    roomPrefix: 'A',
  },
  {
    id: 'e-quad',
    categoryId: 'classrooms',
    code: 'E',
    name: 'E Quad & Science Center',
    description: 'Classrooms E1-E3 and De Anza Science Center',
    mapUrl: gmapsSearch('De Anza Science Center, Cupertino CA'),
    keywords: ['e', 'sc', 'science center'],
    roomPrefix: 'E',
  },
  {
    id: 'vpac',
    categoryId: 'classrooms',
    code: 'VPAC',
    name: 'Visual & Performing Arts Center',
    description: 'Art gallery, theater, and music classrooms',
    mapUrl: gmapsSearch('Visual and Performing Arts Center, De Anza College, Cupertino CA'),
    keywords: ['vpac', 'art', 'music', 'theater'],
  },

  // Parking & VTA Transit (5)
  {
    id: 'flint-garage',
    categoryId: 'parking-transit',
    code: 'LOT A',
    name: 'Flint Center Parking Structure',
    description: 'Main multi-level garage off Stevens Creek Blvd',
    mapUrl: 'https://maps.app.goo.gl/RzvPFVJiEi3btyXdA',
    keywords: ['parking', 'garage', 'flint', 'lot a', 'lot b'],
  },
  {
    id: 'lot-e',
    categoryId: 'parking-transit',
    code: 'LOT E',
    name: 'De Anza Parking Lot E',
    description: 'Southwest student lot near S Quad and Science Center',
    mapUrl: 'https://maps.app.goo.gl/3KncBRJAdW6KTKe8',
    keywords: ['parking', 'lot e'],
  },
  {
    id: 'lot-c',
    categoryId: 'parking-transit',
    code: 'LOT C',
    name: 'College Soccer Field Parking Lot C',
    description: 'East parking lot near Tennis Courts and Soccer Field',
    mapUrl: 'https://maps.app.goo.gl/Fjo5wB8THDSRk9DD8',
    keywords: ['parking', 'lot c'],
  },
  {
    id: 'vta-transit',
    categoryId: 'parking-transit',
    code: 'VTA',
    name: 'VTA Bus Stop (De Anza Transit)',
    description: 'Bus lines 23, 51, 523 along Stelling Rd and Stevens Creek',
    mapUrl: gmapsSearch('De Anza College Transit Center, Cupertino CA'),
    keywords: ['vta', 'bus', 'transit', 'smartpass', '23', '51', '523'],
  },
  {
    id: 'de-anza-college',
    categoryId: 'parking-transit',
    code: 'MAIN',
    name: 'De Anza College (Main Entrance)',
    description: '21250 Stevens Creek Blvd, Cupertino, CA 95014',
    mapUrl: 'https://maps.app.goo.gl/7CAygqfMiLQjEXkP8',
    keywords: ['main', 'address', 'campus'],
  },

  // Athletics & Fields (4)
  {
    id: 'pe-fitness',
    categoryId: 'athletics',
    code: 'PE',
    name: 'PE & Fitness Center',
    description: 'Gymnasium, Fitness & Wellness Center, PE classes',
    mapUrl: gmapsSearch('De Anza College Fitness and Wellness Center, Cupertino CA'),
    keywords: ['pe', 'gym', 'fitness', 'wellness'],
    roomPrefix: 'PE',
  },
  {
    id: 'soccer-field',
    categoryId: 'athletics',
    code: 'SOCCER',
    name: 'Soccer Field',
    description: 'Southeast campus field near Lot C',
    mapUrl: 'https://maps.app.goo.gl/s3zuCcKLBQHNKqVNA',
    keywords: ['soccer', 'field', 'athletics'],
  },
  {
    id: 'tennis-court',
    categoryId: 'athletics',
    code: 'TENNIS',
    name: 'Tennis Court',
    description: 'East campus courts next to Lot C',
    mapUrl: 'https://maps.app.goo.gl/DhHkRStSGSjnJjvm6',
    keywords: ['tennis', 'court', 'athletics'],
  },
  {
    id: 'baseball-field',
    categoryId: 'athletics',
    code: 'BASEBALL',
    name: 'Baseball Field',
    description: 'South athletic field near Lot E',
    mapUrl: 'https://maps.app.goo.gl/irsWJUBviFrtDhfm7',
    keywords: ['baseball', 'field', 'athletics'],
  },
]

export function matchesLocationQuery(location, rawQuery) {
  const query = rawQuery.trim().toLowerCase()
  if (!query) return true

  const roomMatch = query.match(/^([a-z]{1,3})\s*\d/i)
  if (roomMatch && location.roomPrefix) {
    if (location.roomPrefix.toLowerCase() === roomMatch[1].toLowerCase()) {
      return true
    }
  }

  if (location.name.toLowerCase().includes(query)) return true
  if (location.code.toLowerCase().includes(query)) return true
  if (location.description.toLowerCase().includes(query)) return true
  return location.keywords.some((kw) => kw.toLowerCase().includes(query))
}
