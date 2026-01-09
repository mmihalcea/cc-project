package edu.travelerbusiness.controller;

import edu.travelerbusiness.dto.request.AttractionRequest;
import edu.travelerbusiness.dto.request.AttractionReviewRequest;
import edu.travelerbusiness.dto.request.SearchAttractionRequest;
import edu.travelerbusiness.dto.response.*;
import edu.travelerbusiness.service.AttractionService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@Slf4j
@RestController
@RequestMapping("/api/attraction")
@RequiredArgsConstructor
public class AttractionController {

    private final AttractionService attractionService;

    @PostMapping("/search")
    public ResponseEntity<PageResponse<AttractionResponse>> searchAttractions(
            @RequestBody SearchAttractionRequest request) {
        return ResponseEntity.ok(attractionService.searchAttractions(request));
    }

    @GetMapping("/{id}")
    public ResponseEntity<AttractionDetailsResponse> getAttractionDetails(@PathVariable Long id) {
        return ResponseEntity.ok(attractionService.getAttractionDetails(id));
    }

    @PreAuthorize("hasAnyRole('ROLE_ADMIN', 'ROLE_OWNER')")
    @GetMapping("/add-attraction-data")
    public ResponseEntity<AddAttractionDataResponse> getAddAttractionData() {
        return ResponseEntity.ok(attractionService.getAddAttractionData());
    }

    @PreAuthorize("hasAnyRole('ROLE_ADMIN', 'ROLE_OWNER')")
    @GetMapping("/update-attraction-data/{id}")
    public ResponseEntity<UpdateAttractionDataResponse> getUpdateAttractionData(@PathVariable Long id) {
        return ResponseEntity.ok(attractionService.getUpdateAttractionData(id));
    }

    @GetMapping("/filter-data")
    public ResponseEntity<AttractionFilterDataResponse> getFilterData() {
        return ResponseEntity.ok(attractionService.getAttractionFilters());
    }

    @PreAuthorize("hasAnyRole('ROLE_ADMIN', 'ROLE_OWNER')")
    @PostMapping
    public ResponseEntity<ResponseMessage> addAttraction(@RequestBody AttractionRequest request) {
        ResponseMessage response = attractionService.addAttraction(request);
        return new ResponseEntity<>(response, response.isError() ? HttpStatus.BAD_REQUEST : HttpStatus.OK);
    }

    @PreAuthorize("hasAnyRole('ROLE_ADMIN', 'ROLE_OWNER')")
    @PutMapping
    public ResponseEntity<ResponseMessage> updateAttraction(@RequestBody AttractionRequest request) {
        ResponseMessage response = attractionService.updateAttraction(request);
        return new ResponseEntity<>(response, response.isError() ? HttpStatus.BAD_REQUEST : HttpStatus.OK);
    }

    @PreAuthorize("hasAnyRole('ROLE_ADMIN', 'ROLE_OWNER')")
    @DeleteMapping("/{id}")
    public ResponseEntity<ResponseMessage> deleteAttraction(@PathVariable Long id) {
        ResponseMessage response = attractionService.deleteAttraction(id);
        return new ResponseEntity<>(response, response.isError() ? HttpStatus.BAD_REQUEST : HttpStatus.OK);
    }

    @PostMapping("/{id}/add-review")
    public ResponseEntity<AttractionDetailsResponse> addReview(
            @PathVariable Long id,
            @RequestBody AttractionReviewRequest request,
            @AuthenticationPrincipal UserResponse user) {
        if (user != null) {
            request.setUserId(user.getId());
        }
        return ResponseEntity.ok(attractionService.addReview(id, request));
    }

    @GetMapping("/recommendations")
    public ResponseEntity<PageResponse<AttractionResponse>> getRecommendations(
            @RequestParam(required = false) Integer pageNr,
            @RequestParam(required = false) Integer pageSize,
            @RequestParam(required = false) Integer distance,
            @RequestParam(required = false) Double lat,
            @RequestParam(required = false) Double lon,
            @AuthenticationPrincipal UserResponse user) {
        Long userId = user != null ? user.getId() : null;
        return ResponseEntity.ok(attractionService.getRecommendations(pageNr, pageSize, distance, lat, lon, userId));
    }
}
