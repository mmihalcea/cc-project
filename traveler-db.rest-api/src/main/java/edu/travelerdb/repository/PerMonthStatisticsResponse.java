package edu.travelerdb.repository;

import java.math.BigDecimal;

public interface PerMonthStatisticsResponse {
    Long getBookings();
    Integer getMonth();
    BigDecimal getTotalRevenue();
}
