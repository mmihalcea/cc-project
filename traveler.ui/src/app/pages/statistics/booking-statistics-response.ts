export interface BookingStatisticsResponse{
  totalRevenue: number;
  statisticsPerMonth: PerMonthBookingStatisticsResponse[];
  statisticsPerAttraction: PerAttractionBookingStatisticsResponse[];
}

interface PerMonthBookingStatisticsResponse{
  month: number;
  bookings: number;
  totalRevenue: number;
}

interface PerAttractionBookingStatisticsResponse{
  attractionId: number;
  attractionName: string;
  bookings: number;
  revenue: number;
}
