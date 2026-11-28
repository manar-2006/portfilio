import { createFileRoute } from '@tanstack/react-router';
import { PortfolioPage } from '@/components/portfolio/portfolio-page';
export const Route = createFileRoute('/')({
  component: PortfolioPage,
  head: () => ({ meta: [
    { title: 'Manar Nadji — AI Student Engineer & Front-End Developer' },
    { name: 'description', content: 'Explore Manar Nadji’s projects, skills, and certifications in Artificial Intelligence, Data Science, Front-End Development, and UI/UX Design.' },
    { property: 'og:title', content: 'Manar Nadji — AI, Code & Creative Design' },
    { property: 'og:description', content: 'The personal portfolio of Manar Nadji, an AI and Data Science student at ESTIN, Front-End Developer and UI/UX Designer.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
});
