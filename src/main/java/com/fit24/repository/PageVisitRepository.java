package com.fit24.repository;

import com.fit24.model.PageVisit;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface PageVisitRepository extends JpaRepository<PageVisit, Long> {

    @Query("SELECT COUNT(DISTINCT p.ipAddress) FROM PageVisit p WHERE p.pageUrl = '/'")
    long countUniqueVisitors();

    @Query("SELECT COUNT(p) FROM PageVisit p WHERE p.pageUrl = '/'")
    long countHomeVisits();

    @Query("SELECT p FROM PageVisit p WHERE p.pageUrl = '/' ORDER BY p.visitTime DESC")
    List<PageVisit> findTop10RecentHomeVisits();
}
