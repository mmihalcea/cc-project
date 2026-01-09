package edu.travelerdb.repository;

import edu.travelerdb.domain.DeviceRegistration;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DeviceRegistrationRepository extends JpaRepository<DeviceRegistration, Long> {

    Optional<DeviceRegistration> findByUserIdAndDeviceType(Long userId, String deviceType);

    List<DeviceRegistration> findByUserIdIn(List<Long> usersId);

}
