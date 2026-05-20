import { testimonials } from '@/data/testimonials';
import { StarIcon } from './icons';

export default function Testimonials() {
  return (
    <div className="grid grid--3">
      {testimonials.map((t) => (
        <figure
          key={t.name}
          className="testimonial"
          itemScope
          itemType="https://schema.org/Review"
        >
          <div
            className="testimonial__stars"
            aria-label="Rated 5 out of 5"
            itemProp="reviewRating"
            itemScope
            itemType="https://schema.org/Rating"
          >
            <meta itemProp="ratingValue" content="5" />
            <meta itemProp="bestRating" content="5" />
            {Array.from({ length: 5 }).map((_, i) => (
              <StarIcon key={i} />
            ))}
          </div>
          <blockquote itemProp="reviewBody">{t.quote}</blockquote>
          <figcaption
            itemProp="author"
            itemScope
            itemType="https://schema.org/Person"
          >
            <span itemProp="name">{t.name}</span>
            <span>{t.location}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
