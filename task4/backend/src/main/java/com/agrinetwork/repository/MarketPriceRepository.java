package com.agrinetwork.repository;

import com.agrinetwork.model.MarketPrice;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface MarketPriceRepository extends JpaRepository<MarketPrice, Long> {

    @Query("""
            select p from MarketPrice p
            where (:market is null or lower(p.market) like lower(concat('%', :market, '%')))
              and (:crop is null or lower(p.crop) like lower(concat('%', :crop, '%')))
            order by p.id
            """)
    List<MarketPrice> search(@Param("market") String market, @Param("crop") String crop);
}
