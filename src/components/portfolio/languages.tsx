import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Languages as LanguagesIcon } from 'lucide-react';
import { portfolio } from '@/data/portfolio';
import { usePortfolioReducedMotion } from './shared';

export function Languages() {
 const ref=useRef<HTMLDivElement>(null);
 const inView=useInView(ref,{once:true,amount:0.3});
 const reduced=usePortfolioReducedMotion();
 return <div ref={ref} className="languages-block" aria-labelledby="languages-heading">
  <h3 id="languages-heading"><LanguagesIcon/>{portfolio.languagesHeading}</h3>
  <div className="language-cards">{portfolio.languages.map((language,index)=><article className="language-card" key={language.name}>
   <div className="language-card-heading"><div className="language-card-name"><span className="language-monogram" aria-hidden="true">{language.monogram}</span><h4>{language.name}</h4></div><strong className="language-percentage">{language.proficiency}%</strong></div>
   <div className="language-progress" role="progressbar" aria-label={`${language.name} proficiency`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={language.proficiency} aria-valuetext={`${language.proficiency}%`}>
    <motion.div className="language-progress-fill" initial={{scaleX:0}} animate={{scaleX:inView?language.proficiency/100:0}} transition={{duration:reduced?0:1.1,delay:reduced?0:index*0.12,ease:[0.22,1,0.36,1]}}/>
   </div>
  </article>)}</div>
 </div>;
}