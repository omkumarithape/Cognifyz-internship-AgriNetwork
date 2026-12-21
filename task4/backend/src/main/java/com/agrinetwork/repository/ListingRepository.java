package com.agrinetwork.repository;

import com.agrinetwork.model.Listing;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface ListingRepository extends JpaRepository<Listing, Long> {

    @Query("""
            select l from Listing l
            where (:crop is null or lower(l.crop) = lower(:crop))
              and (:district is null or lower(l.district) = lower(:district))
            order by l.id desc
            """)
    List<Listing> search(@Param("crop") String crop, @Param("district") String district);
}
