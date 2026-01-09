package edu.travelerdb.repository;

import edu.travelerdb.domain.AttractionFacility;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AttractionFacilityRepository extends JpaRepository<AttractionFacility, Integer> {
}
