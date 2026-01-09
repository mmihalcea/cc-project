package edu.travelerdb.repository;


import edu.travelerdb.domain.AttractionType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AttractionTypeRepository extends JpaRepository<AttractionType, Integer> {
}
