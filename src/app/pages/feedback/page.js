
import { Suspense } from "react";
import FeedbackContent from "./feedbackContent";
import LottieLoader from "@/app/components/loading";

export default function FeedbackPage() {
  return (
    <Suspense fallback={<LottieLoader />}>
      <FeedbackContent />
    </Suspense>
  );
}
