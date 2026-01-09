package edu.travelerdb.repository;


import edu.travelerdb.domain.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Set;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {

    List<Booking> findByUserId(long userId);

    List<Booking> findByAttractionId(long attractionId);

    List<Booking> findByAttractionIdIn(List<Long> attractionIds);

    @Query(value = "SELECT    COUNT(*) as bookings, date_part('month', start_date) as month, SUM(total_price) as totalRevenue " +
            "FROM booking WHERE attraction_id in (:attractionsIds) GROUP BY date_part('month', start_date);", nativeQuery = true)
    Set<PerMonthStatisticsResponse> getPerMonthStatistics(List<Long> attractionsIds);

    @Query(value = "SELECT    COUNT(*) as bookings,attraction.id as attractionId, attraction.title as attractionName, SUM(total_price) as revenue\n" +
            "FROM      booking\n" +
            "inner join attraction on booking.attraction_id = attraction.id AND attraction_id in (:attractionsIds)\n" +
            "GROUP BY attraction.id;", nativeQuery = true)
    Set<PerAttractionStatisticsResponse> getPerAttractionStatistics(List<Long> attractionsIds);
}
