export const focusRoles = [
  'Web Application Security',
  'AI Security',
  'CTF Player',
  'Cyber Security Enthusiast',
] as const;

export interface ExperienceEntry {
  title: string;
  company?: string;
  employmentType?: string;
  period?: string;
  location?: string;
  workMode?: string;
  description?: string;
  logo?: string;
  logoAlt?: string;
}

export const profile = {
  name: 'Aryansyah Mahendra',
  initials: 'AM',
  focus: focusRoles[0],
  intro: 'I study Information Systems at Telkom University Surabaya.',
  portraitPosition: '50% 42%',
  about: [
    'I’m Aryansyah Mahendra, an Information Systems student at Telkom University Surabaya. I build web applications and focus on how they protect user data.',
    'I teach web penetration testing at Xechcybersecurity and mentor students at Hackta Camp as they work through Capture the Flag (CTF) challenges.',
    'My team placed second at CyberFrontier 2026. I share our competition writeups here alongside projects like AI Asisten Kampus, a prototype that helps students find campus information.',
  ],
  aboutLocation: 'Surabaya, Indonesia',
  aboutUniversity: 'Telkom University Surabaya',
  aboutProgram: '(S1) Information Systems',
  currentFocus: ['Web Application Security', 'CTF', 'AI Security'],
  experience: [
   {
    title: 'Advanced Web Pentest Instructor',
    company: 'Xechcybersecurity',
    logo: 'xechcybersecurity.jpg',
    logoAlt: 'Xechcyber Community seal with a stylized X',
    employmentType: 'WFA/WFC',
    period: 'January 2026 – Present',
    location: 'Semarang, Central Java, Indonesia',
    workMode: 'Remote',
    description: 'Berperan dalam kegiatan pembelajaran Web Penetration Testing dengan fokus pada praktik langsung, pengembangan materi, dan pendampingan peserta dalam mempelajari keamanan aplikasi web.',
  },
  {
    title: 'CTF Instructor',
    company: 'Hackta Camp',
    logo: 'hackta-camp.png',
    logoAlt: 'Hackta Tech Academy logo with interlocking black and gold shapes',
    employmentType: 'WFA/WFC',
    period: 'Oktober 2026 – Present',
    location: 'Mojokerto, East Java, Indonesia',
    workMode: 'Remote',
    description: 'Berperan dalam kegiatan pembelajaran Capture The Flag (CTF) untuk membantu peserta mengembangkan kemampuan teknis cybersecurity, berpikir analitis, dan menyelesaikan tantangan keamanan melalui pendekatan praktis.',
  },
  {
    title: 'Fullstack Web Developer',
    company: 'MA Amanatul Ummah Pacet',
    logo: 'ma-au.jpg',
    logoAlt: 'MA Amanatul Ummah emblem with three green geometric shapes',
    employmentType: 'WFA',
    period: 'Juli 2025 – Juli 2026',
    location: 'Mojokerto, East Java, Indonesia',
    workMode: 'Onsite',
    description: 'Mengidentifikasi kendala dalam proses rekapitulasi berkas pendaftaran kuliah siswa yang sebelumnya dilakukan secara manual menggunakan Google Drive. Berinisiatif merancang dan mengembangkan aplikasi berbasis web untuk mempermudah pengelolaan data pendaftaran siswa ke Perguruan Tinggi Negeri (PTN), Perguruan Tinggi Swasta (PTS), dan sekolah kedinasan (IKDIN).',
  },

  
  
  ] satisfies ExperienceEntry[],
  contact: {
    github: 'https://github.com/yansyamahend',
    linkedin: 'https://www.linkedin.com/in/aryansyah-mahendra-689b1a427',
    instagram: 'https://www.instagram.com/arymahendra._/',
    email: 'yansyahmahend@gmail.com',
    cv: 'cv.pdf',
  },
};
