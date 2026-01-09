package edu.travelerdb.repository;

import com.vividsolutions.jts.geom.Point;
import edu.travelerdb.domain.Address;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AddressRepository extends JpaRepository<Address, Long> {

    @Query(value = "SELECT * from address where ST_DistanceSphere(location, :p) < :distanceM", nativeQuery = true)
    List<Address> findNearWithinDistance(Point p, double distanceM);
}
