package edu.travelerdb.repository;

import java.math.BigDecimal;

public interface PerAttractionStatisticsResponse {
    Long getBookings();
    Long getAttractionId();
    String getAttractionName();
    BigDecimal getRevenue();
}
