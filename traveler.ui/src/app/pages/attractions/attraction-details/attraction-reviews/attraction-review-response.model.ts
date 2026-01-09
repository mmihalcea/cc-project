import {AttractionReviewRequest} from "./attraction-review-request.model";

export class AttractionReviewResponse extends AttractionReviewRequest {
  datePosted = new Date();
  user: { fullName: string } = {fullName: ''};
}
