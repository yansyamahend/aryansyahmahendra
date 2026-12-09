export const focusRoles = [
  'Web Application Security',
  'AI Security',
  'Fullstack Web Developer',
  'CTF Player',
  'Cyber Security Enthusiast',
  'Prompt Engineer',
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
}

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
   {
    title: 'Advanced Web Pentest Instructor',
    company: 'Xechcybersecurity',
    logo: 'xechcybersecurity.jpg',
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
    employmentType: 'WFA',
    period: 'Juli 2025 – Juli 2026',
    location: 'Mojokerto, East Java, Indonesia',
    workMode: 'Onsite',
    description: 'Mengidentifikasi kendala dalam proses rekapitulasi berkas pendaftaran kuliah siswa yang sebelumnya dilakukan secara manual menggunakan Google Drive. Berinisiatif merancang dan mengembangkan aplikasi berbasis web untuk mempermudah pengelolaan data pendaftaran siswa ke Perguruan Tinggi Negeri (PTN), Perguruan Tinggi Swasta (PTS), dan sekolah kedinasan (IKDIN).',
  },

  {
    title: 'Advanced Web Pentest Instructor',
    company: 'Xechcybersecurity',
    logo: 'xechcybersecurity.jpg',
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
