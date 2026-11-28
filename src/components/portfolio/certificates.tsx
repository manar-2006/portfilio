import { useEffect, useState } from 'react';
import { ArrowUpRight, Award, Download, ExternalLink, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { portfolio, type Certificate, type ProfessionalDocument } from '@/data/portfolio';
import { Reveal, SafeImage, SectionHeading } from './shared';

function useDocumentAvailable(file: string) {
 const [available, setAvailable] = useState<boolean | null>(null);
 useEffect(()=>{
  const controller=new AbortController();
  setAvailable(null);
  if(!file){setAvailable(false);return;}
  fetch(file,{method:'HEAD',signal:controller.signal}).then(response=>{
   const type=response.headers.get('content-type')??'';
   setAvailable(response.ok&&(type.includes('application/pdf')||type.startsWith('image/')));
  }).catch(()=>{if(!controller.signal.aborted)setAvailable(false)});
  return()=>controller.abort();
 },[file]);
 return available;
}

function DocumentCard({document,isPdf,onView}:{document:ProfessionalDocument;isPdf:boolean;onView:()=>void}) {
 const available=useDocumentAvailable(document.file);
 const copy=portfolio.documentsCopy;
 return <Reveal className="certificate-card professional-card">
  <div className="certificate-image"><SafeImage src={document.image} alt={`${document.title} — ${document.recipient}`} fallback={<span>{copy.imageFallback}</span>}/></div>
  <div className="certificate-body">
   <span className="small-label"><Award/>{copy.issueDate} {document.date}</span>
   <h4>{document.title}</h4><p>{document.organization}</p>
   <dl className="document-facts"><div><dt>{copy.recipient}</dt><dd>{document.recipient}</dd></div><div><dt>{copy.position}</dt><dd>{document.position}</dd></div>{document.season&&<div><dt>{copy.season}</dt><dd>{document.season}</dd></div>}</dl>
   <p className="document-description">{document.description}</p>
   {isPdf&&!document.startDate&&!document.endDate&&<p>{copy.blankDates}</p>}
   <div className="card-actions">
    <Button variant="link" disabled={available!==true} onClick={onView}>{isPdf?copy.viewDocument:copy.viewCertificate}<ArrowUpRight/></Button>
    {available===true&&<Button variant="ghost" size="sm" asChild><a href={document.file} download={document.filename}><Download/>{isPdf?copy.downloadPdf:copy.download}</a></Button>}
   </div>
   {available!==true&&<p role="status">{available===null?copy.checking:copy.unavailable}</p>}
  </div>
 </Reveal>
}

export function Certificates() {
 const [certificate,setCertificate]=useState<Certificate|null>(null);
 const [document,setDocument]=useState<ProfessionalDocument|null>(null);
 const copy=portfolio.documentsCopy;
 return <>
  <section id="certificates" className="section"><div className="container">
   <SectionHeading number="05" label="CERTIFICATES & PROFESSIONAL DOCUMENTS" title={portfolio.copy.headings.certificates}/>
   <div className="document-category"><h3 className="document-category-heading"><Award/>{copy.coursera}</h3>
    <div className="certificates-grid">{portfolio.certificates.map(c=><Reveal className="certificate-card" key={c.id}>
     <div className="certificate-image"><SafeImage src={c.image} alt={`${c.title} certificate awarded to Manar Nadji`} fallback={<span>{copy.imageFallback}</span>}/><span className="certificate-id">{c.id}</span></div>
     <div className="certificate-body"><span className="small-label"><Award/>{c.date}</span><h4>{c.title}</h4><p>{c.institution}</p><div className="card-actions"><Button variant="link" onClick={()=>setCertificate(c)}>{copy.viewCertificate}<ArrowUpRight/></Button><Button variant="ghost" size="sm" asChild><a href={c.verify} target="_blank" rel="noopener noreferrer">Verify<ExternalLink/></a></Button></div></div>
    </Reveal>)}</div>
   </div>
   <div className="document-category"><h3 className="document-category-heading"><Award/>{copy.leadership}</h3><div className="professional-grid">{portfolio.leadershipCertificates.map(d=><DocumentCard key={d.id} document={d} isPdf={false} onView={()=>setDocument(d)}/>)}</div></div>
   <div className="document-category"><h3 className="document-category-heading"><FileText/>{copy.internships}</h3><div className="internship-grid">{portfolio.internshipAttestations.map(d=><DocumentCard key={d.id} document={d} isPdf onView={()=>setDocument(d)}/>)}</div></div>
  </div></section>
  <Dialog open={Boolean(certificate)} onOpenChange={open=>{if(!open)setCertificate(null)}}><DialogContent className="certificate-dialog"><DialogTitle>{certificate?.title}</DialogTitle><DialogDescription>{certificate?.institution} · {certificate?.date}</DialogDescription>{certificate&&<><SafeImage src={certificate.image} alt={certificate.title} className="certificate-full" fallback={<p>{copy.imageFallback}</p>}/><div className="dialog-actions"><Button asChild><a href={certificate.verify} target="_blank" rel="noopener noreferrer">Verify Certificate<ExternalLink/></a></Button>{certificate.pdf&&<Button variant="outline" asChild><a href={certificate.pdf} target="_blank" rel="noopener noreferrer"><ExternalLink/>Open PDF</a></Button>}</div></>}</DialogContent></Dialog>
  <Dialog open={Boolean(document)} onOpenChange={open=>{if(!open)setDocument(null)}}><DialogContent className="certificate-dialog"><DialogTitle>{document?.title}</DialogTitle><DialogDescription>{document?.organization} · {document?.position} · {document?.date}</DialogDescription>{document&&<><SafeImage src={document.image} alt={`${document.title} — ${document.recipient}`} className="certificate-full" fallback={<p>{copy.imageFallback}</p>}/><div className="dialog-actions"><Button asChild><a href={document.file} download={document.filename}><Download/>{document.filename.endsWith('.pdf')?copy.downloadPdf:copy.download}</a></Button>{document.filename.endsWith('.pdf')&&<Button variant="outline" asChild><a href={document.file} target="_blank" rel="noopener noreferrer">Open PDF<ExternalLink/></a></Button>}</div></>}</DialogContent></Dialog>
 </>
}