import { describe, expect, it } from 'vitest';
import { portfolio, createContactMailto, getAllSkills } from '@/data/portfolio';
describe('Supplied portfolio facts',()=>{
 it('preserves exactly eight certificate titles and verification URLs',()=>{
 expect(portfolio.certificates.map(c=>[c.title,c.verify])).toEqual([
 ['Machine Learning Specialization','https://coursera.org/verify/specialization/7Z79ISZQ3XNJ'],
 ['Supervised Machine Learning: Regression and Classification','https://coursera.org/verify/QIVIN4IT7C8L'],
 ['Advanced Learning Algorithms','https://coursera.org/verify/J4MSXPH02W22'],
 ['Unsupervised Learning, Recommenders, Reinforcement Learning','https://coursera.org/verify/MUO7Q5JEI2X2'],
 ['SQL for Data Science','https://coursera.org/verify/RJ36I85BVEJ4'],
 ['Introduction to Data Science in Python','https://coursera.org/verify/CDTYT8CNFJYG'],
 ['Applied Machine Learning in Python','https://coursera.org/verify/6BSWBP6L1O8C'],
 ['Applied Plotting, Charting & Data Representation in Python','https://coursera.org/verify/EC3RBBO46K15'],
 ]);
 });
 it('preserves supplied certificate completion dates',()=>{expect(portfolio.certificates.map(c=>c.date)).toEqual(['Aug 15, 2026','Aug 4, 2026','Aug 9, 2026','Aug 15, 2026','Aug 23, 2026','Sep 3, 2026','Sep 20, 2026','Sep 12, 2026'])});
 it('preserves the supplied three experience titles and periods',()=>{expect(portfolio.experience.map(e=>[e.title,e.organization,e.period])).toEqual([['Multimedia Manager','School of AI Club','October 2026 – Present'],['Front-End Developer Intern','Salrus','July 2026 – October 2026'],['Secretariat & Coordinator','ByteCraft','September 2025 – September 2026']]);});
 it('contains four actual repositories with no fabricated demos or contributions',()=>{expect(portfolio.projects.map(p=>p.repository)).toEqual(['https://github.com/manar-2006/khaddamni','https://github.com/manar-2006/tourguide','https://github.com/manar-2006/stage1','https://github.com/manar-2006/acadimy-ai']);expect(portfolio.projects.every(p=>p.demo===''&&p.description===''&&p.contribution===''&&p.technologies.length===0)).toBe(true)});
 it('preserves Arabic proficiency at exactly 100%',()=>{expect(portfolio.languages.find(language=>language.name==='Arabic')?.proficiency).toBe(100)});
 it('preserves French proficiency at exactly 80%',()=>{expect(portfolio.languages.find(language=>language.name==='French')?.proficiency).toBe(80)});
 it('preserves English proficiency at exactly 75%',()=>{expect(portfolio.languages.find(language=>language.name==='English')?.proficiency).toBe(75)});
 it('preserves the education period and qualification',()=>{expect(portfolio.education.period).toBe('September 2023 – June 2028');expect(portfolio.education.qualification).toBe('State Engineer Degree + Master 2 (Expected)')});
 it('keeps exactly two ByteCraft leadership certificates separate from the eight Coursera records',()=>{expect(portfolio.certificates).toHaveLength(8);expect(portfolio.leadershipCertificates.map(d=>[d.recipient,d.organization,d.position,d.season,d.date])).toEqual([['Manar Nadji','ByteCraft Club','Secretary','Second semester of 2025–2026','July 24, 2026'],['Manar Nadji','ByteCraft Club','Coordinator','2025–2026','July 24, 2026']])});
 it('preserves the one Solrus document without changing the Salrus experience',()=>{expect(portfolio.internshipAttestations.map(d=>[d.title,d.recipient,d.organization,d.position,d.date])).toEqual([['Attestation de Stage','Manar Nadji','Solrus','Développeuse Front-End','November 10, 2026']]);expect(portfolio.experience.find(e=>e.title==='Front-End Developer Intern')?.organization).toBe('Salrus')});
 it('keeps the internship dates printed on the corrected attestation',()=>{expect(portfolio.internshipAttestations.map(d=>[d.startDate,d.endDate])).toEqual([['July 20, 2026','October 5, 2026']])});
 it('includes every supplied technology exactly once in All Skills',()=>{expect(getAllSkills()).toEqual(['Python','JavaScript','TypeScript','C','HTML','CSS','React.js','Next.js','Redux','React Router','Tailwind CSS','Machine Learning','Supervised Learning','Unsupervised Learning','Scikit-learn','Python for Data Science','Pandas','NumPy','SQL','Data Analysis','Data Visualization','Django','PostgreSQL','SQLite','Git','GitHub','Docker','Figma'])});
 it('uses the supplied contact details',()=>{expect(portfolio.personal.email).toBe('m_nadji@estin.dz');expect(portfolio.personal.phone).toBe('+213661857720');expect(portfolio.personal.github).toBe('https://github.com/manar-2006');expect(portfolio.personal.linkedin).toBe('https://www.linkedin.com/in/manar-nadji-572774289/')});
 it('encodes the mail subject and visitor details without changing the recipient',()=>{const url=createContactMailto({name:'Jane & Joe',email:'jane@example.com',subject:'Hello & collaboration?',message:'Line 1\nLine 2 + details'});expect(url.split('?')[0]).toBe('mailto:m_nadji@estin.dz');const params=new URLSearchParams(url.split('?')[1]);expect(params.get('subject')).toBe('Hello & collaboration?');expect(params.get('body')).toBe('Name: Jane & Joe\nEmail: jane@example.com\n\nLine 1\nLine 2 + details')});
});
