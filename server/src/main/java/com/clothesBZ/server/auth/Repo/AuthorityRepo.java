package com.clothesBZ.server.auth.Repo;

import com.clothesBZ.server.auth.Entities.Authority;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface AuthorityRepo extends JpaRepository<Authority, UUID> {
//    Authority findByRoleCode(String user);
    Authority findByRoleCode(String roleCode);



}
