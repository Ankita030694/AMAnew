import { permanentRedirect } from "next/navigation";

// The individual story pages were written as examples, not taken from real client files,
// so they are retired. Old links go to the success stories page, which shows Google reviews.
export default function RetiredSuccessStoryPage() {
  permanentRedirect("/success-stories");
}
