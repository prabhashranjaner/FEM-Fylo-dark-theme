import type { ReviewType } from "../../types";
import {
  AvatarStyle,
  CardStyle,
  ContentStyle,
  DetailWrapperStyle,
  FooterStyle,
} from "./ReviewCard.style";

const ReviewCard = ({ review }: PropsType) => {
  return (
    <CardStyle>
      <ContentStyle>{review.content}</ContentStyle>
      <FooterStyle>
        <AvatarStyle>
          <img alt={review.name} src={review.path} />
        </AvatarStyle>
        <DetailWrapperStyle>
          <h3>{review.name}</h3>
          <p>{review.post}</p>
        </DetailWrapperStyle>
      </FooterStyle>
    </CardStyle>
  );
};

export default ReviewCard;

type PropsType = {
  review: ReviewType;
};
