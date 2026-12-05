export const focusRoles = [
  'Web Application Security',
  'Web Pentester',
  'Junior Fullstack Web Developer',
  'CTF Player',
  'Intermediate CTF Instructor',
  'Advanced Web Pentest Instructor',
] as const;

export const profile = {
  name: 'Aryansyah Mahendra',
  initials: 'AM',
  focus: focusRoles[0],
  intro: 'I study Information Systems at Telkom University Surabaya.',
  portraitPosition: '50% 42%',
  about: [
    'I build web apps and practice web security through capture-the-flag (CTF) challenges. I’m especially interested in how apps decide who can see or change data.',
  ],
  experience: [
    { title: 'CTF Instructor', description: 'I prepared materials for 10 sessions and taught at a vocational high school (SMK).' },
    { title: 'Junior Web Pentester', description: 'I prepared materials for 10 sessions and taught at a vocational high school (SMK).'},
    { title: 'Fullstack Volunteer', description: 'I prepared materials for 10 sessions and taught at a vocational high school (SMK).' },
  ],
  contact: {
    github: 'https://github.com/yansyamahend',
    linkedin: 'https://www.linkedin.com/in/aryansyah-mahendra-689b1a427',
    instagram: 'https://www.instagram.com/arymahendra._/',
    email: 'yansyahmahend@gmail.com',
    cv: 'cv.pdf',
  },
};
