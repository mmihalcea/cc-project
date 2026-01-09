package edu.travelerdb.repository;

import edu.travelerdb.domain.AttractionReview;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AttractionReviewRepository extends JpaRepository<AttractionReview, Long> {
    List<AttractionReview> findAllByAttractionId(long attractionId);

    List<AttractionReview> findByAttractionId(long attractionId);
}
