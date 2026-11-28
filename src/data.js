// All portfolio content lives here. Edit this file to update the site.
export const profile = {
  name: 'Rajeshwari',
  fullName: 'Rajeshwari D',
  email: 'drajeshwari158@gmail.com',
  phone: '+91 9944385394',
  location: 'Chennai, Tamil Nadu, India',
  github: 'https://github.com/RAJESHWARI-WEB',
  linkedin: 'https://www.linkedin.com/in/rajeshwarid05/',
  skillrack: 'http://www.skillrack.com/profile/438007/d80313730cb98421460ecc3923203dfdc5741364',
  resume: '/resume.pdf', // replace public/resume.pdf to update
  photo: '/profile.jpg',
}

export const roles = ['Java Developer', 'Software Engineer', 'Backend Developer']

export const nav = ['About', 'Skills', 'Projects', 'Experience', 'Achievements', 'Certifications', 'Contact']

export const skills = {
  primary: [
    { name: 'Java', note: 'OOP, core programming' },
    { name: 'Spring Boot', note: 'Backend development' },
    { name: 'MySQL', note: 'Oracle certified DBA' },
  ],
  groups: [
    { title: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'React.js'] },
    { title: 'AI & Computer Vision', items: ['YOLOv8', 'OpenCV', 'Machine Learning', 'Natural Language Processing'] },
    { title: 'Core Concepts', items: ['Object-Oriented Programming', 'DBMS', 'Operating Systems', 'REST API'] },
    { title: 'Tools & Platforms', items: ['Git', 'GitHub', 'VS Code', 'Eclipse', 'Postman'] },
  ],
}

export const projects = [
  {
    name: 'VisionGuard AI',
    category: 'AI-Based Construction Safety Monitoring System',
    tech: ['YOLOv8', 'OpenCV', 'Computer Vision'],
    description:
      'An AI-powered construction site safety monitoring system designed to identify unsafe working conditions and improve worker safety. It uses computer vision and YOLOv8 to analyze CCTV or webcam footage and detect safety-related violations.',
    features: [
      'Helmet detection',
      'Identification of workers without proper safety equipment',
      'Monitoring unsafe working conditions',
      'Video-based safety monitoring',
      'Generation of safety reports',
    ],
    github: 'https://github.com/RAJESHWARI-WEB/VisionGuard-AI',
    gradient: 'from-violet-600/40 via-blue-600/30 to-cyan-500/30',
  },
  {
    name: 'AgriPredict AI',
    category: 'AI-Based Agriculture Recommendation System',
    tech: ['Machine Learning', 'Random Forest', 'Flask REST API'],
    description:
      'An agriculture-focused recommendation system that helps farmers make informed decisions about crop selection and fertilizer use. It uses soil nutrients (N, P, K), temperature, humidity, pH and rainfall to generate recommendations.',
    features: [
      'Crop recommendation',
      'Fertilizer recommendation',
      'Soil parameter-based analysis',
      'Agricultural data-driven recommendations',
      'User-friendly recommendation interface',
    ],
    github: 'https://github.com/RAJESHWARI-WEB/AgriPredict',
    gradient: 'from-emerald-500/30 via-cyan-600/30 to-blue-600/40',
  },
]

export const experience = [
  {
    company: 'Infosys Springboard',
    role: 'AI / NLP Intern',
    period: 'February 2025 – April 2025 · Remote',
    project: 'Neural Language Translation System',
    points: [
      'Worked on a system for translating multiple languages into English.',
      'Participated in project documentation.',
      'Tested translation outputs using different input sentences.',
      'Compared generated translations against expected outputs.',
      'Gained exposure to NLP and AI concepts.',
    ],
  },
  {
    company: 'TVK Technologies',
    role: 'Java Technologies Intern',
    period: '',
    project: 'Hotel Room Booking System',
    points: [
      'Built a Hotel Room Booking System in Java.',
      'Gained practical experience in Java development, application design, problem-solving and team collaboration.',
    ],
  },
  {
    company: 'AICTE',
    role: 'Data Analytics and Machine Learning Intern',
    period: '',
    project: 'Crop and Fertilizer Recommendation System',
    points: ['Gained exposure to data analytics and machine learning through an agriculture-based recommendation project.'],
  },
]

export const education = [
  { title: 'B.E. Computer Science and Engineering', place: 'RMD Engineering College, Tiruvallur', period: '2023 – 2027 (Expected)', extra: 'CGPA: 8.46' },
  { title: 'Higher Secondary (HSC)', place: 'VOC Matric Higher Secondary School, Chennai', period: '2022 – 2023', extra: '90.5%' },
]

export const achievements = [
  {
    title: 'RUSA Startup Cafe – Anna University',
    badge: 'Top 25 Finalist',
    project: 'Automatic Drainage Cleaning System',
    text: 'In a team of four, developed a concept to remove waste from open drainage systems using a rotating metal shaft, reducing manual cleaning and improving worker safety.',
  },
  {
    title: 'Flex Innovation Challenge Hackathon',
    badge: 'Top 5 Team',
    project: 'Future Smart Workspace / Future Smart Factory',
    text: 'Focus areas: Artificial Intelligence, Automation, Robotics, Predictive Systems and Employee Well-being.',
  },
]

export const certifications = [
  { name: 'Oracle MySQL 8.0 Database Administrator', provider: 'Oracle', category: 'Database', url: 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=07220F6516A79372462B8EBC0D16E1C417EF24BB5B4D2E5C2D1F5576A22E1B3D' },
  { name: 'Infosys Java Foundation', provider: 'Infosys Springboard', category: 'Java', url: 'https://drive.google.com/file/d/1FvbRWYVuu8UAYGDpF21zOblwCiAHF1-h/view?usp=sharing' },
  { name: 'Programming in Java', provider: 'NPTEL', category: 'Java', url: 'https://drive.google.com/file/d/1KHbIuwqvQl1sKD1WAEMjFWbcMaQRF5QR/view?usp=sharing' },
]
