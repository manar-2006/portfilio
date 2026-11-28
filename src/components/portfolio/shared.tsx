import { motion, useReducedMotion } from 'framer-motion';
import { useHydrated } from '@tanstack/react-router';
import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import { portfolio } from '@/data/portfolio';
export function usePortfolioReducedMotion() { const hydrated=useHydrated(); const reduced=useReducedMotion(); return !hydrated || Boolean(reduced); }
export function Reveal({children,className=''}:{children:ReactNode;className?:string}) {const reduced=usePortfolioReducedMotion();return <motion.div className={className} initial={reduced?false:{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:0.1}} transition={{duration:0.55}}>{children}</motion.div>}
export function SectionHeading({number,label,title}:{number:string;label:string;title:string}) {return <div className="section-heading"><div className="eyebrow"><span>{number}</span><span className="eyebrow-line"/>{label}</div><h2>{title}</h2></div>}
export function SafeImage({src,alt,className='',fallback}:{src:string;alt:string;className?:string;fallback:ReactNode}) {const [failed,setFailed]=useState(false);return failed || !src ? <>{fallback}</>:<img src={src} alt={alt} loading="lazy" className={className} onError={()=>setFailed(true)}/>}
export function useCv() {const [available,setAvailable]=useState(false); useEffect(()=>{let live=true;fetch(portfolio.cv.path,{method:'HEAD'}).then(r=>{if(live)setAvailable(r.ok&&Boolean(r.headers.get('content-type')?.includes('application/pdf')))}).catch(()=>{});return()=>{live=false}},[]);return available}
export function CvButton({available,onUnavailable}:{available:boolean;onUnavailable:()=>void}) {return available?<Button variant="outline" size="lg" asChild><a href={portfolio.cv.path} download><Download/>Download CV</a></Button>:<Button variant="outline" size="lg" onClick={onUnavailable}><Download/>Download CV</Button>}
