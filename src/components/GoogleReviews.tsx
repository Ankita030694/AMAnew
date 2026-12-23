import { GOOGLE_PROFILE_URL, pickGoogleReviews, type GoogleReviewTopic } from "@/data/googleReviews";

interface GoogleReviewsProps {
  /** Which reviews to prefer: debt and loan matters, trademark work, or general legal help. */
  topic?: GoogleReviewTopic;
  /** Any stable string (the page slug). Different seeds show different reviews. */
  seed?: string;
  count?: number;
  /** Anchor id, so a page's table of contents can still link to this block. */
  id?: string;
}

// Shows real reviews from the firm's Google Business Profile, word for word.
// Works in both server and client pages: no hooks, no browser APIs.
export default function GoogleReviews({ topic = "debt", seed = "", count = 3, id }: GoogleReviewsProps) {
  const reviews = pickGoogleReviews(topic, seed, count);
  if (!reviews.length) return null;

  return (
    <section id={id} className="my-10 md:my-14 scroll-mt-24 md:scroll-mt-32" aria-label="Google reviews of AMA Legal Solutions">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-xl md:text-3xl font-bold text-[#30261C] mb-2">What clients say on Google</h2>
        <p className="text-sm md:text-base text-gray-600 mb-6">
          These reviews are copied as written from our Google Business Profile.
        </p>
        {/* Cards wrap by the width of the column they sit in, not the screen, so they stay readable inside narrow article columns. */}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(15rem,100%),1fr))] gap-4 md:gap-6">
          {reviews.map((review) => (
            <figure
              key={review.author}
              className="flex flex-col rounded-xl border border-gray-200 bg-white p-5 text-left shadow-sm"
            >
              <div className="mb-3 text-[#D2A02A]" role="img" aria-label={`${review.rating} out of 5 stars`}>
                {"★".repeat(review.rating)}
                <span className="text-gray-300">{"★".repeat(5 - review.rating)}</span>
              </div>
              <blockquote className="flex-1 whitespace-pre-line text-sm leading-relaxed text-gray-700">
                {review.text}
              </blockquote>
              <figcaption className="mt-4 text-sm">
                <span className="block font-semibold text-[#30261C]">{review.author}</span>
                <span className="text-gray-500">Google review</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <a
          href={GOOGLE_PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-block text-sm font-semibold text-[#30261C] underline underline-offset-4"
        >
          Read all reviews on Google
        </a>
      </div>
    </section>
  );
}
