package com.agrinetwork.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;
import java.time.LocalDate;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "market_prices")
@Getter
@Setter
@NoArgsConstructor
public class MarketPrice {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 120)
    private String market;

    @Column(nullable = false, length = 60)
    private String district;

    @Column(nullable = false, length = 80)
    private String crop;

    @Column(nullable = false)
    private Integer pricePerQuintal;

    @Column(nullable = false)
    private LocalDate updatedOn;

    @PrePersist
    @PreUpdate
    protected void touch() {
        updatedOn = LocalDate.now();
    }
}
