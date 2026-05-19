package com.clothesBZ.server.Repo;

import com.clothesBZ.server.Entities.Order;
import com.clothesBZ.server.auth.Entities.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface OrderRepo extends JpaRepository<Order, UUID> {
    List<Order> findByUser(User user);
}
