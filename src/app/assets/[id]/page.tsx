import { notFound } from 'next/navigation';
import { UI_ASSETS } from '@/data/assetsData';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AssetDetailClient from '@/components/AssetDetailClient';

interface PageProps {
  params: Promise<{ id: string }>;
}

// Generate static params for all assets to support static generation
export async function generateStaticParams() {
  return UI_ASSETS.map((asset) => ({
    id: asset.id,
  }));
}

export default async function AssetDetailsPage({ params }: PageProps) {
  const { id } = await params;
  const asset = UI_ASSETS.find((a) => a.id === id);

  if (!asset) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-12 flex flex-col">
        <AssetDetailClient asset={asset} />
      </main>
      <Footer />
    </>
  );
}
