package edu.travelerdb.repository;


import edu.travelerdb.domain.Role;
import edu.travelerdb.domain.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.Set;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);

    List<User> findAllByRolesContaining(Set<Role> roles);

    @Query(value = "select * from  users where users.address_id in (select  id from address where  ST_DWithin(location::geography,ST_SetSRID(ST_MakePoint(:lat, :lon), 4326)::geography, :radius))", nativeQuery = true)
    List<User> findUsersWithinRadius(double lat, double lon, double radius);
}