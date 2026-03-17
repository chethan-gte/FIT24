package com.fit24.repository;

import com.fit24.model.PageVisit;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface PageVisitRepository extends JpaRepository<PageVisit, Long> {

    @Query("SELECT COUNT(DISTINCT p.ipAddress) FROM PageVisit p")
    long countUniqueVisitors();

    List<PageVisit> findTop10ByOrderByVisitTimeDesc();
}
