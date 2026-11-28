import profile from '@/assets/profile.jpg.asset.json';
import c01 from '@/assets/certificate-01.jpg.asset.json';
import c02 from '@/assets/certificate-02.jpg.asset.json';
import c03 from '@/assets/certificate-03.jpg.asset.json';
import c04 from '@/assets/certificate-04.jpg.asset.json';
import c05 from '@/assets/certificate-05.jpg.asset.json';
import c06 from '@/assets/certificate-06.jpg.asset.json';
import c07 from '@/assets/certificate-07.jpg.asset.json';
import c08 from '@/assets/certificate-08.jpg.asset.json';
import p01 from '@/assets/certificate-01.pdf.asset.json';
import p02 from '@/assets/certificate-02.pdf.asset.json';
import p03 from '@/assets/certificate-03.pdf.asset.json';
import p04 from '@/assets/certificate-04.pdf.asset.json';
import p05 from '@/assets/certificate-05.pdf.asset.json';
import p06 from '@/assets/certificate-06.pdf.asset.json';
import p07 from '@/assets/certificate-07.pdf.asset.json';
import p08 from '@/assets/certificate-08.pdf.asset.json';
import secretary from '@/assets/bytecraft-secretary.png.asset.json';
import coordinator from '@/assets/bytecraft-coordinator.png.asset.json';
import internshipPdf from '@/assets/solrus-internship.pdf.asset.json';
import internshipImage from '@/assets/solrus-attestation.jpg.asset.json';
export interface Certificate { id: string; title: string; institution: string; date: string; verify: string; image: string; pdf: string }
export interface ProfessionalDocument { id: string; title: string; recipient: string; organization: string; position: string; season: string; date: string; image: string; file: string; filename: string; description: string; startDate: string; endDate: string }
export interface Project { name: string; repository: string; image: string; description: string; technologies: string[]; contribution: string; demo: string }
export interface Experience { title: string; organization: string; period: string; description: string }
export interface SkillCategory { title: string; skills: string[] }
export interface Language { name: string; proficiency: number; monogram: string }
export const portfolio = {
 personal: { name: 'Manar Nadji', brand: 'Manar.Nadji', firstName: 'Manar', lastName: 'Nadji', profile: profile.url, headline: 'Artificial Intelligence Student Engineer & Front-End Developer', eyebrow: 'BUILDING INTELLIGENT & MEANINGFUL DIGITAL EXPERIENCES', introduction: 'I combine machine learning, data science and interface design to build modern, responsive and user-friendly digital experiences.', titles: ['AI Enthusiast', 'Front-End Developer', 'UI/UX Designer', 'Machine Learning Enthusiast'], location: "M’sila / Béjaïa, Algeria", email: 'm_nadji@estin.dz', phone: '+213661857720', github: 'https://github.com/manar-2006', linkedin: 'https://www.linkedin.com/in/manar-nadji-572774289/' },
 navigation: ['About', 'Education', 'Skills', 'Experience', 'Certificates', 'Projects', 'CV', 'Contact'],
 biography: ["I’m Manar, an Artificial Intelligence and Data Science student at ESTIN, exploring the intersection of intelligent systems and thoughtful digital design.", 'With a strong interest in Front-End Development, UI/UX Design, and Machine Learning, I enjoy combining technical knowledge with creativity to build modern, responsive, and user-friendly experiences.', 'I approach problems with curiosity and a desire to keep learning, developing my skills through academic projects, internships, certifications, and hands-on practice. My goal is to bring intelligent ideas to life through meaningful, accessible interfaces.'],
 interests: ['Artificial Intelligence', 'Machine Learning', 'Data Science', 'Modern Web Technologies', 'Front-End Development', 'UI/UX Design'],
 focus: [{ title: 'Artificial Intelligence', description: 'Machine Learning & Data Science' }, { title: 'Front-End Development', description: 'Modern responsive interfaces' }, { title: 'UI/UX Design', description: 'User-centered interface design' }, { title: 'Data Science', description: 'Data analysis & visualization' }],
 education: { institution: "ESTIN — École Supérieure d'Informatique", location: 'Béjaïa, Algeria', specialization: 'Artificial Intelligence & Data Science', qualification: 'State Engineer Degree + Master 2 (Expected)', period: 'September 2023 – June 2028', focus: 'Studying AI & Data Science at ESTIN' },
 skills: [
 { title: 'Programming Languages', skills: ['Python', 'JavaScript', 'TypeScript', 'C'] },
 { title: 'Front-End Development', skills: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Next.js', 'Redux', 'React Router', 'Tailwind CSS'] },
 { title: 'AI & Machine Learning', skills: ['Machine Learning', 'Supervised Learning', 'Unsupervised Learning', 'Scikit-learn'] },
 { title: 'Data Science', skills: ['Python for Data Science', 'Pandas', 'NumPy', 'SQL', 'Data Analysis', 'Data Visualization'] },
 { title: 'Backend & Databases', skills: ['Django', 'PostgreSQL', 'SQLite'] },
 { title: 'Tools & Design', skills: ['Git', 'GitHub', 'Docker', 'Figma'] },
 ] satisfies SkillCategory[],
 experience: [
 { title: 'Multimedia Manager', organization: 'School of AI Club', period: 'October 2026 – Present', description: '' },
 { title: 'Front-End Developer Intern', organization: 'Salrus', period: 'July 2026 – October 2026', description: '' },
 { title: 'Secretariat & Coordinator', organization: 'ByteCraft', period: 'September 2025 – September 2026', description: '' },
 ] satisfies Experience[],
 certificates: [
 {id:'01',title:'Machine Learning Specialization',institution:'Stanford Online / DeepLearning.AI',date:'Aug 15, 2026',verify:'https://coursera.org/verify/specialization/7Z79ISZQ3XNJ',image:c01.url,pdf:p01.url},
 {id:'02',title:'Supervised Machine Learning: Regression and Classification',institution:'DeepLearning.AI / Stanford Online',date:'Aug 4, 2026',verify:'https://coursera.org/verify/QIVIN4IT7C8L',image:c02.url,pdf:p02.url},
 {id:'03',title:'Advanced Learning Algorithms',institution:'DeepLearning.AI / Stanford Online',date:'Aug 9, 2026',verify:'https://coursera.org/verify/J4MSXPH02W22',image:c03.url,pdf:p03.url},
 {id:'04',title:'Unsupervised Learning, Recommenders, Reinforcement Learning',institution:'DeepLearning.AI / Stanford Online',date:'Aug 15, 2026',verify:'https://coursera.org/verify/MUO7Q5JEI2X2',image:c04.url,pdf:p04.url},
 {id:'05',title:'SQL for Data Science',institution:'University of California, Davis (Coursera)',date:'Aug 23, 2026',verify:'https://coursera.org/verify/RJ36I85BVEJ4',image:c05.url,pdf:p05.url},
 {id:'06',title:'Introduction to Data Science in Python',institution:'University of Michigan (Coursera)',date:'Sep 3, 2026',verify:'https://coursera.org/verify/CDTYT8CNFJYG',image:c06.url,pdf:p06.url},
 {id:'07',title:'Applied Machine Learning in Python',institution:'University of Michigan (Coursera)',date:'Sep 20, 2026',verify:'https://coursera.org/verify/6BSWBP6L1O8C',image:c07.url,pdf:p07.url},
 {id:'08',title:'Applied Plotting, Charting & Data Representation in Python',institution:'University of Michigan (Coursera)',date:'Sep 12, 2026',verify:'https://coursera.org/verify/EC3RBBO46K15',image:c08.url,pdf:p08.url},
 ] satisfies Certificate[],
 leadershipCertificates: [
  { id:'bytecraft-secretary', title:'Secretary Certificate', recipient:'Manar Nadji', organization:'ByteCraft Club', position:'Secretary', season:'Second semester of 2025–2026', date:'July 24, 2026', image:secretary.url, file:secretary.url, filename:'Manar_Nadji_ByteCraft_Secretary.webp', description:'Recognition of leadership, dedication, valuable contributions, commitment, teamwork, and positive impact on the club’s journey.', startDate:'', endDate:'' },
  { id:'bytecraft-coordinator', title:'Coordinator Certificate', recipient:'Manar Nadji', organization:'ByteCraft Club', position:'Coordinator', season:'2025–2026', date:'July 24, 2026', image:coordinator.url, file:coordinator.url, filename:'Manar_Nadji_ByteCraft_Coordinator.webp', description:'Recognition of leadership, dedication, valuable contributions, commitment, teamwork, and positive impact on the club’s journey.', startDate:'', endDate:'' },
 ] satisfies ProfessionalDocument[],
 internshipAttestations: [
  { id:'solrus-internship', title:'Attestation de Stage', recipient:'Manar Nadji', organization:'Solrus', position:'Développeuse Front-End', season:'', date:'November 10, 2026', image:internshipImage.url, file:internshipPdf.url, filename:'Attestation_de_stage_Manar_Nadji.pdf', description:'Successful completion of a Front-End internship, recognizing technical skills, initiative, and professional progress. Contribution to the development of a partner and donor relationship management platform.', startDate:'July 20, 2026', endDate:'October 5, 2026' },
 ] satisfies ProfessionalDocument[],
 documentsCopy: { coursera:'Coursera Certificates', leadership:'Leadership & Club Certificates', internships:'Internship Attestations', recipient:'Recipient', season:'Academic season', issueDate:'Issued', position:'Position', viewCertificate:'View Certificate', viewDocument:'View Document', download:'Download', downloadPdf:'Download PDF', unavailable:'This document is currently unavailable.', checking:'Checking document…', blankDates:'Start and end dates are not specified in the attestation.', imageFallback:'Document preview unavailable', allSkills:'All Skills' },
 courses: [{title:'MySQL',institution:'DataCamp'},...['Introduction to AI','Security Informatics','Computer Architecture','Electronics','Operations Research','Operating Systems'].map(title=>({title,institution:'ESTIN'}))],
 activities: [{title:'InnoByte2 — Hackathon',location:'Béjaïa',date:'May 2026'}],
 projects: [
 {name:'Khaddamni',repository:'https://github.com/manar-2006/khaddamni',image:'/images/projects/khaddamni.png',description:'',technologies:[],contribution:'',demo:''},
 {name:'TourGuide',repository:'https://github.com/manar-2006/tourguide',image:'/images/projects/tourguide.png',description:'',technologies:[],contribution:'',demo:''},
 {name:'Stage1',repository:'https://github.com/manar-2006/stage1',image:'/images/projects/stage1.png',description:'',technologies:[],contribution:'',demo:''},
 {name:'Acadimy AI',repository:'https://github.com/manar-2006/acadimy-ai',image:'/images/projects/acadimy-ai.png',description:'',technologies:[],contribution:'',demo:''},
 ] satisfies Project[],
 cv: { title: 'My curriculum vitae', path:'/documents/cv/Manar_Nadji_CV.pdf', external:'', unavailable:'My CV is being prepared. In the meantime, let’s connect to discuss my background and interests.' },
 languages: [{name:'Arabic',proficiency:100,monogram:'ع'},{name:'French',proficiency:80,monogram:'Fr'},{name:'English',proficiency:75,monogram:'En'}] satisfies Language[],
 languagesHeading: 'Languages',
 copy: { missingDetails:'Details to be confirmed', missingResponsibilities:'Responsibilities to be added', missingLevel:'Level to be added', mailNotice:'Please review and send the draft in your email application. This website has not sent your message. If no application opened, email m_nadji@estin.dz directly.', copyright:'© 2026 Manar Nadji. All rights reserved.', headings: { about:'A curious mind. A creative approach.', education:'Learning with purpose.', skills:'My technical toolkit.', experience:'Growing through experience.', certificates:'Turning curiosity into knowledge.', projects:'Ideas, brought to life.', cv:'A closer look at my journey.', contact:'Let’s build something meaningful.' } },
};
export function createContactMailto(fields: {name:string;email:string;subject:string;message:string}) {
 return `mailto:${portfolio.personal.email}?subject=${encodeURIComponent(fields.subject)}&body=${encodeURIComponent(`Name: ${fields.name}\nEmail: ${fields.email}\n\n${fields.message}`)}`;
}
export function getAllSkills() { return [...new Set(portfolio.skills.flatMap(category=>category.skills))]; }
