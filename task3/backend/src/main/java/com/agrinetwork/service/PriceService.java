package com.agrinetwork.service;

import com.agrinetwork.exception.ResourceNotFoundException;
import com.agrinetwork.model.MarketPrice;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentSkipListMap;
import java.util.concurrent.atomic.AtomicLong;
import org.springframework.stereotype.Service;

@Service
public class PriceService {

    private final Map<Long, MarketPrice> store = new ConcurrentSkipListMap<>();
    private final AtomicLong sequence = new AtomicLong();

    public List<MarketPrice> findAll(String market, String crop) {
        return store.values().stream()
                .filter(price -> matches(price.market(), market))
                .filter(price -> matches(price.crop(), crop))
                .toList();
    }

    public MarketPrice findById(Long id) {
        MarketPrice price = store.get(id);
        if (price == null) {
            throw new ResourceNotFoundException("Price entry " + id + " was not found");
        }
        return price;
    }

    public MarketPrice create(MarketPrice input) {
        long id = sequence.incrementAndGet();
        MarketPrice saved = new MarketPrice(
                id, input.market(), input.district(), input.crop(), input.pricePerQuintal(), LocalDate.now());
        store.put(id, saved);
        return saved;
    }

    public MarketPrice update(Long id, MarketPrice input) {
        findById(id);
        MarketPrice updated = new MarketPrice(
                id, input.market(), input.district(), input.crop(), input.pricePerQuintal(), LocalDate.now());
        store.put(id, updated);
        return updated;
    }

    public void delete(Long id) {
        findById(id);
        store.remove(id);
    }

    private boolean matches(String value, String filter) {
        return filter == null || filter.isBlank() || value.toLowerCase().contains(filter.trim().toLowerCase());
    }
}
