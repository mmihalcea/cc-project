package edu.travelerbusiness.service;

import edu.travelerbusiness.dto.request.AttractionRequest;
import edu.travelerbusiness.dto.request.AttractionReviewRequest;
import edu.travelerbusiness.dto.request.SearchAttractionRequest;
import edu.travelerbusiness.dto.response.*;

public interface AttractionService {

    PageResponse<AttractionResponse> searchAttractions(SearchAttractionRequest request);

    AttractionDetailsResponse getAttractionDetails(Long id);

    AddAttractionDataResponse getAddAttractionData();

    UpdateAttractionDataResponse getUpdateAttractionData(Long id);

    AttractionFilterDataResponse getAttractionFilters();

    ResponseMessage addAttraction(AttractionRequest request);

    ResponseMessage updateAttraction(AttractionRequest request);

    ResponseMessage deleteAttraction(Long id);

    AttractionDetailsResponse addReview(Long attractionId, AttractionReviewRequest request);

    PageResponse<AttractionResponse> getRecommendations(Integer pageNr, Integer pageSize, Integer distance, Double lat, Double lon, Long userId);
}
