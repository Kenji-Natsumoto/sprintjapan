import { ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { keieiJuku, KeieiJukuVariant, NOTE_URL } from '@/data/keieiJukuContent';
import { trackKeieiJukuNoteClick } from '@/hooks/useAnalytics';

const KeieiJukuStoryCard = ({ variant }: { variant: KeieiJukuVariant }) => {
  const { story } = keieiJuku;

  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4 max-w-3xl">
        <article className="glass-card p-6 md:p-10">
          <p className="text-sm font-semibold text-primary mb-3">{story.label}</p>
          <h2 className="text-xl md:text-2xl font-bold mb-4 leading-snug">{story.title}</h2>
          <p className="text-foreground/80 leading-relaxed mb-6">{story.body}</p>
          {NOTE_URL ? (
            <Button variant="hero" asChild>
              <a
                href={NOTE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackKeieiJukuNoteClick(variant)}
              >
                {story.button}
                <ExternalLink className="ml-2" size={16} />
              </a>
            </Button>
          ) : (
            <div>
              <Button
                type="button"
                disabled
                aria-disabled="true"
                className="bg-muted text-muted-foreground cursor-not-allowed disabled:opacity-100"
              >
                {story.button}
              </Button>
              <p className="text-xs text-muted-foreground mt-2">{story.pending}</p>
            </div>
          )}
        </article>
      </div>
    </section>
  );
};

export default KeieiJukuStoryCard;
