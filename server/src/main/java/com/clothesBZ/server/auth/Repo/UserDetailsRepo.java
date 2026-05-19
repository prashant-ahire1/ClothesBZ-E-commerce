package com.clothesBZ.server.auth.Repo;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.clothesBZ.server.auth.Entities.User;

@Repository
public interface UserDetailsRepo extends JpaRepository<User, Long> {

    User findByEmail(String username);
}
