import { notFound } from 'next/navigation';
import { PublicPortfolioShell } from '@/components/public-portfolio/public-portfolio-shell';
import { sampleUsers } from '@/lib/mock-data';

export default function PublicPortfolioPage({ params }: { params: { id: string } }) {
  const user = sampleUsers.find((entry) => entry.id === params.id);

  if (!user) {
    notFound();
  }

  return <PublicPortfolioShell user={user} />;
}