// School leadership shown on /board-members/ (not in the main menu).
// Titles and responsibilities follow "School Governance" v0.1 (23 July 2026);
// only the public part is used here: no decision rules, no economics.
// Kati and Lyudmila also have a teacher page: `teacherUrl` links to it.
// Fabio and Georgia's photos come from the student profiles on
// /become-a-practice-client/ (downloaded at build time from the sheet).
module.exports = [
  {
    id: 'kati-wortelkamp',
    name: 'Kati Wortelkamp',
    title: 'Co-Head of School – Western Region',
    image: '/assets/images/People/teachers/kati-wortelkamp.jpg',
    teacherUrl: '/teachers/kati-wortelkamp/',
    summary: 'Leads the school together with Lyudmila and develops the training in Western Europe. She guides the Holotropic and transpersonal work, oversees teaching quality and safety, and brings decades of experience in Holotropic Breathwork® and transpersonal psychotherapy.',
  },
  {
    id: 'lyudmila-skartsesku',
    name: 'Lyudmila Skartsesku',
    title: 'Co-Head of School – Eastern Region',
    image: '/assets/images/People/teachers/lyudmila-skartsesku.jpg',
    teacherUrl: '/teachers/lyudmila-skartsesku/',
    summary: 'Leads the school together with Kati and develops the training in Eastern Europe. She guides the transpersonal and clinical work and oversees teaching quality and safety. She is a board member of EUROTAS and coordinator of its Ethics Committee.',
  },
  {
    id: 'georgia-pownall',
    name: 'Georgia Pownall',
    title: 'Head of Marketing, Enrolment and Recruitment',
    image: '/assets/images/people/students/georgia-pownall.jpg',
    studentUrl: '/become-a-practice-client/',
    summary: 'Looks after marketing, social media and enrolment: she answers enquiries from prospective students and guides them through enrolment. She also coordinates the teaching of macrobiotics. Georgia is a student of the training herself.',
  },
  {
    id: 'fabio-malizia',
    name: 'Fabio Malizia',
    title: 'Head of Digital Learning and Operations',
    image: '/assets/images/people/students/fabio-malizia.jpg',
    studentUrl: '/become-a-practice-client/',
    summary: 'Runs the school’s website, learning platform and digital tools, and supports teachers with module planning and learning design. A teacher in Italian public schools, Fabio is a third-level student of the training.',
  },
];
