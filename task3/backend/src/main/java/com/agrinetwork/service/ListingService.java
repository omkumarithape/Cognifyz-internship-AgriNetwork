package com.agrinetwork.service;

import com.agrinetwork.exception.ResourceNotFoundException;
import com.agrinetwork.model.Listing;
import java.time.LocalDateTime;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentSkipListMap;
import java.util.concurrent.atomic.AtomicLong;
import org.springframework.stereotype.Service;

@Service
public class ListingService {

    private final Map<Long, Listing> store = new ConcurrentSkipListMap<>(Comparator.<Long>reverseOrder());
    private final AtomicLong sequence = new AtomicLong();

    public List<Listing> findAll(String crop, String district) {
        return store.values().stream()
                .filter(listing -> crop == null || crop.isBlank() || listing.crop().equalsIgnoreCase(crop.trim()))
                .filter(listing -> district == null || district.isBlank() || listing.district().equalsIgnoreCase(district.trim()))
                .toList();
    }

    public Listing findById(Long id) {
        Listing listing = store.get(id);
        if (listing == null) {
            throw new ResourceNotFoundException("Listing " + id + " was not found");
        }
        return listing;
    }

    public Listing create(Listing input) {
        long id = sequence.incrementAndGet();
        Listing saved = new Listing(
                id,
                input.farmerName().trim(),
                input.mobile(),
                input.crop(),
                input.quantityQuintal(),
                input.expectedPrice(),
                input.district(),
                input.status(),
                LocalDateTime.now());
        store.put(id, saved);
        return saved;
    }

    public Listing update(Long id, Listing input) {
        Listing existing = findById(id);
        Listing updated = new Listing(
                id,
                input.farmerName().trim(),
                input.mobile(),
                input.crop(),
                input.quantityQuintal(),
                input.expectedPrice(),
                input.district(),
                input.status(),
                existing.createdAt());
        store.put(id, updated);
        return updated;
    }

    public void delete(Long id) {
        findById(id);
        store.remove(id);
    }
}
