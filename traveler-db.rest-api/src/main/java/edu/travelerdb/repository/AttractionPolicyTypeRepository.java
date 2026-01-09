package edu.travelerdb.repository;

import edu.travelerdb.domain.AttractionPolicyType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AttractionPolicyTypeRepository extends JpaRepository<AttractionPolicyType, Integer> {
}
