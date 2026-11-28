import { describe, expect, it } from 'vitest';
import { portfolio, createContactMailto } from '@/data/portfolio';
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
 it('keeps language levels unspecified',()=>{expect(portfolio.languages).toEqual([{name:'Arabic',level:''},{name:'French',level:''},{name:'English',level:''}])});
 it('preserves the education period and qualification',()=>{expect(portfolio.education.period).toBe('September 2023 – June 2028');expect(portfolio.education.qualification).toBe('State Engineer Degree + Master 2 (Expected)')});
 it('uses the supplied contact details',()=>{expect(portfolio.personal.email).toBe('m_nadji@estin.dz');expect(portfolio.personal.phone).toBe('+213661857720');expect(portfolio.personal.github).toBe('https://github.com/manar-2006');expect(portfolio.personal.linkedin).toBe('https://www.linkedin.com/in/manar-nadji-572774289/')});
 it('encodes the mail subject and visitor details without changing the recipient',()=>{const url=createContactMailto({name:'Jane & Joe',email:'jane@example.com',subject:'Hello & collaboration?',message:'Line 1\nLine 2 + details'});expect(url.split('?')[0]).toBe('mailto:m_nadji@estin.dz');const params=new URLSearchParams(url.split('?')[1]);expect(params.get('subject')).toBe('Hello & collaboration?');expect(params.get('body')).toBe('Name: Jane & Joe\nEmail: jane@example.com\n\nLine 1\nLine 2 + details')});
});
