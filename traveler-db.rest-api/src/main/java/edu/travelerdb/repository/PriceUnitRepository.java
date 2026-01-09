package edu.travelerdb.repository;

import edu.travelerdb.domain.PriceUnit;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PriceUnitRepository extends JpaRepository<PriceUnit, Integer> {
}
