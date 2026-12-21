package com.agrinetwork.config;

import com.agrinetwork.dto.PriceRequest;
import com.agrinetwork.model.MarketPrice;
import com.agrinetwork.model.Role;
import com.agrinetwork.model.User;
import com.agrinetwork.repository.MarketPriceRepository;
import com.agrinetwork.repository.UserRepository;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.io.IOException;
import java.io.InputStream;
import java.util.List;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.io.ClassPathResource;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class SeedDataLoader implements CommandLineRunner {

    private final MarketPriceRepository priceRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final ObjectMapper objectMapper;
    private final String adminEmail;
    private final String adminPassword;

    public SeedDataLoader(
            MarketPriceRepository priceRepository,
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            ObjectMapper objectMapper,
            @Value("${app.admin.email}") String adminEmail,
            @Value("${app.admin.password}") String adminPassword) {
        this.priceRepository = priceRepository;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.objectMapper = objectMapper;
        this.adminEmail = adminEmail;
        this.adminPassword = adminPassword;
    }

    @Override
    public void run(String... args) throws IOException {
        seedPrices();
        seedAdmin();
    }

    private void seedPrices() throws IOException {
        if (priceRepository.count() > 0) {
            return;
        }

        try (InputStream stream = new ClassPathResource("data/seed-prices.json").getInputStream()) {
            List<PriceRequest> seeds = objectMapper.readValue(stream, new TypeReference<List<PriceRequest>>() {});
            List<MarketPrice> prices = seeds.stream().map(seed -> {
                MarketPrice price = new MarketPrice();
                price.setMarket(seed.market());
                price.setDistrict(seed.district());
                price.setCrop(seed.crop());
                price.setPricePerQuintal(seed.pricePerQuintal());
                return price;
            }).toList();
            priceRepository.saveAll(prices);
        }
    }

    private void seedAdmin() {
        if (userRepository.existsByEmailIgnoreCase(adminEmail)) {
            return;
        }

        User admin = new User();
        admin.setFullName("AgriNetwork Admin");
        admin.setEmail(adminEmail);
        admin.setPasswordHash(passwordEncoder.encode(adminPassword));
        admin.setRole(Role.ADMIN);
        admin.setDistrict("Pune");
        userRepository.save(admin);
    }
}
