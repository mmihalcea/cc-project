package edu.travelerdb.repository;

import edu.travelerdb.domain.Recommendation;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface RecommendationRepository extends JpaRepository<Recommendation, Long> {

    Recommendation findByAttractionTypeIdAndUserId(Integer attractionTypeId, Long userId);

    List<Recommendation> findByUserId(Long userId);

    java.util.Optional<Recommendation> findByUserIdAndAttractionTypeId(Long userId, Long attractionTypeId);
}
