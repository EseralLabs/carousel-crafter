import { ReelCrafter } from '@/components/reel-crafter';

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <header className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent-foreground font-headline">
            Reel Carousel Crafter
          </h1>
          <p className="text-lg text-muted-foreground mt-3 max-w-2xl mx-auto">
            Craft viral Instagram carousels in seconds. Just provide a prompt and let our AI do the heavy lifting.
          </p>
        </header>
        <ReelCrafter />
      </div>
    </main>
  );
}
