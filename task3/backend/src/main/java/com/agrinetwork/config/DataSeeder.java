package com.agrinetwork.config;

import com.agrinetwork.model.Listing;
import com.agrinetwork.model.ListingStatus;
import com.agrinetwork.model.MarketPrice;
import com.agrinetwork.service.ListingService;
import com.agrinetwork.service.PriceService;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.io.IOException;
import java.io.InputStream;
import java.util.List;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;

@Component
public class DataSeeder implements CommandLineRunner {

    private final PriceService priceService;
    private final ListingService listingService;
    private final ObjectMapper objectMapper;

    public DataSeeder(PriceService priceService, ListingService listingService, ObjectMapper objectMapper) {
        this.priceService = priceService;
        this.listingService = listingService;
        this.objectMapper = objectMapper;
    }

    @Override
    public void run(String... args) throws IOException {
        try (InputStream stream = new ClassPathResource("data/seed-prices.json").getInputStream()) {
            List<MarketPrice> prices = objectMapper.readValue(stream, new TypeReference<List<MarketPrice>>() {});
            prices.forEach(priceService::create);
        }

        listingService.create(new Listing(null, "Ramesh Patil", "9876543210", "Onion", 120, 1900, "Nashik", ListingStatus.AVAILABLE, null));
        listingService.create(new Listing(null, "Sunita Jadhav", "9123456780", "Soybean", 80, 4650, "Latur", ListingStatus.NEGOTIATING, null));
        listingService.create(new Listing(null, "Dnyaneshwar More", "9988776655", "Wheat", 200, 2500, "Pune", ListingStatus.AVAILABLE, null));
    }
}
