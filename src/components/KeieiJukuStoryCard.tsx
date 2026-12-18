import { ExternalLink } from 'lucide-react';
import { keieiJuku, KeieiJukuVariant, NOTE_URL } from '@/data/keieiJukuContent';
import { trackKeieiJukuNoteClick } from '@/hooks/useAnalytics';

const KeieiJukuStoryCard = ({ variant }: { variant: KeieiJukuVariant }) => {
  const { story } = keieiJuku;

  return (
    <section className="kj-sec">
      <div className="wrap">
        <article className="svc-card kj-story kj-narrow">
          <span className="svc-no">{story.label}</span>
          <h2>{story.title}</h2>
          <p>{story.body}</p>
          {NOTE_URL ? (
            <a
              href={NOTE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              onClick={() => trackKeieiJukuNoteClick(variant)}
            >
              {story.button} <ExternalLink size={16} aria-hidden="true" style={{ display: 'inline', verticalAlign: '-2px' }} />
            </a>
          ) : (
            <>
              <button type="button" disabled aria-disabled="true" className="btn kj-btn-off">
                {story.button}
              </button>
              <p className="kj-note">{story.pending}</p>
            </>
          )}
        </article>
      </div>
    </section>
  );
};

export default KeieiJukuStoryCard;
