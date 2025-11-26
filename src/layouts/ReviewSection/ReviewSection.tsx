import { SectionElStyle } from "./ReviewSection.style";
import data from "../../data.json";
import ReviewCard from "../../components/ReviewCard/ReviewCard";

const ReviewSection = () => {
  return (
    <SectionElStyle>
      {data.reviews.map((review) => (
        <ReviewCard key={review.path} review={review} />
      ))}
    </SectionElStyle>
  );
};

export default ReviewSection;
