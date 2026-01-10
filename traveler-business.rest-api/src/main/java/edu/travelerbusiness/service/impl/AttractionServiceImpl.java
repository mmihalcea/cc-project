package edu.travelerbusiness.service.impl;

import edu.travelerbusiness.client.TravelerDbClient;
import edu.travelerbusiness.dto.request.AttractionRequest;
import edu.travelerbusiness.dto.request.AttractionReviewRequest;
import edu.travelerbusiness.dto.request.RecommendationRequest;
import edu.travelerbusiness.dto.request.SearchAttractionRequest;
import edu.travelerbusiness.dto.response.*;
import edu.travelerbusiness.service.AttractionService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class AttractionServiceImpl implements AttractionService {

    private final TravelerDbClient travelerDbClient;

    @Override
    public PageResponse<AttractionResponse> searchAttractions(SearchAttractionRequest request) {
        log.debug("Searching attractions with request: {}", request);
        return travelerDbClient.searchAttractions(request);
    }

    @Override
    public AttractionDetailsResponse getAttractionDetails(Long id) {
        log.debug("Getting attraction details for id: {}", id);
        return travelerDbClient.getAttractionById(id);
    }

    @Override
    public AddAttractionDataResponse getAddAttractionData() {
        log.debug("Getting data for adding attraction");
        List<IdNameResponse> types = travelerDbClient.getAttractionTypes();
        List<AttractionFacilityResponse> facilities = travelerDbClient.getAttractionFacilities();
        List<AttractionPolicyTypeResponse> policyTypes = travelerDbClient.getAttractionPolicyTypes();
        List<IdNameResponse> priceUnits = travelerDbClient.getPriceUnits();
        List<CountyResponse> counties = travelerDbClient.getCounties();
        List<IdNameResponse> owners = travelerDbClient.getOwners();

        return new AddAttractionDataResponse(types, facilities, policyTypes, priceUnits, counties, owners);
    }

    @Override
    public UpdateAttractionDataResponse getUpdateAttractionData(Long id) {
        log.debug("Getting data for updating attraction: {}", id);
        AttractionDetailsResponse attraction = travelerDbClient.getAttractionById(id);
        List<IdNameResponse> types = travelerDbClient.getAttractionTypes();
        List<AttractionFacilityResponse> facilities = travelerDbClient.getAttractionFacilities();
        List<AttractionPolicyTypeResponse> policyTypes = travelerDbClient.getAttractionPolicyTypes();
        List<IdNameResponse> priceUnits = travelerDbClient.getPriceUnits();
        List<CountyResponse> counties = travelerDbClient.getCounties();
        List<IdNameResponse> owners = travelerDbClient.getOwners();

        AddAttractionDataResponse formData = new AddAttractionDataResponse(types, facilities, policyTypes, priceUnits, counties, owners);
        return new UpdateAttractionDataResponse(formData, attraction);
    }

    @Override
    public AttractionFilterDataResponse getAttractionFilters() {
        log.debug("Getting attraction filter data");
        List<IdNameResponse> types = travelerDbClient.getAttractionTypes();
        List<AttractionFacilityResponse> facilities = travelerDbClient.getAttractionFacilities();

        List<SortFieldResponse> sortFields = Arrays.asList(
                new SortFieldResponse("title", "Nume", "ASC"),
                new SortFieldResponse("price", "Pret (crescator)", "ASC"),
                new SortFieldResponse("price", "Pret (descrescator)", "DESC"),
                new SortFieldResponse("rating", "Rating", "DESC"),
                new SortFieldResponse("distance", "Distanta", "ASC")
        );

        return new AttractionFilterDataResponse(types, facilities, sortFields);
    }

    @Override
    public ResponseMessage addAttraction(AttractionRequest request) {
        log.debug("Adding new attraction: {}", request.getTitle());
        try {
            travelerDbClient.createAttraction(request);
            return new ResponseMessage("Adaugat cu succes!", false);
        } catch (Exception e) {
            log.error("Error adding attraction", e);
            return new ResponseMessage("Problema in adaugarea atractiei!", true);
        }
    }

    @Override
    public ResponseMessage updateAttraction(AttractionRequest request) {
        log.debug("Updating attraction: {}", request.getId());
        try {
            travelerDbClient.updateAttraction(request);
            return new ResponseMessage("Atractie actualizata!", false);
        } catch (Exception e) {
            log.error("Error updating attraction", e);
            return new ResponseMessage("Atractia nu exista!", true);
        }
    }

    @Override
    public ResponseMessage deleteAttraction(Long id) {
        log.debug("Deleting attraction: {}", id);
        try {
            travelerDbClient.deleteAttraction(id);
            return new ResponseMessage("Atractie stearsa!", false);
        } catch (Exception e) {
            log.error("Error deleting attraction", e);
            return new ResponseMessage("Eroare la stergerea atractiei!", true);
        }
    }

    @Override
    public AttractionDetailsResponse addReview(Long attractionId, AttractionReviewRequest request) {
        log.debug("Adding review for attraction: {}", attractionId);
        request.setAttractionId(attractionId);
        travelerDbClient.createReview(request);
        return travelerDbClient.getAttractionById(attractionId);
    }

    @Override
    public PageResponse<AttractionResponse> getRecommendations(Integer pageNr, Integer pageSize, Integer distance, Double lat, Double lon, Long userId) {
        log.debug("Getting recommendations for user: {}", userId);

        Set<Integer> recommendationTypeIds = null;

        if (userId != null) {
            List<RecommendationResponse> recommendations = travelerDbClient.getRecommendationsByUserId(userId);
            if (recommendations != null && !recommendations.isEmpty()) {
                recommendationTypeIds = recommendations.stream()
                        .map(r -> r.getAttractionTypeId().intValue())
                        .collect(Collectors.toSet());
            }
        }

        SearchAttractionRequest searchRequest = new SearchAttractionRequest(
                null,           // searchText
                null,           // typeIds
                pageNr,         // pageNr
                pageSize,       // pageSize
                lat,            // latitude
                lon,            // longitude
                distance,       // distance
                recommendationTypeIds,  // recommendationTypeIds
                null            // sortField
        );

        return travelerDbClient.searchAttractions(searchRequest);
    }
}
