package com.agrinetwork.service;

import com.agrinetwork.dto.PriceRequest;
import com.agrinetwork.exception.ResourceNotFoundException;
import com.agrinetwork.model.MarketPrice;
import com.agrinetwork.repository.MarketPriceRepository;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class PriceService {

    private final MarketPriceRepository repository;

    public PriceService(MarketPriceRepository repository) {
        this.repository = repository;
    }

    @Transactional(readOnly = true)
    public List<MarketPrice> findAll(String market, String crop) {
        return repository.search(blankToNull(market), blankToNull(crop));
    }

    @Transactional(readOnly = true)
    public MarketPrice findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Price entry " + id + " was not found"));
    }

    @Transactional
    public MarketPrice create(PriceRequest request) {
        return repository.save(apply(new MarketPrice(), request));
    }

    @Transactional
    public MarketPrice update(Long id, PriceRequest request) {
        return repository.save(apply(findById(id), request));
    }

    @Transactional
    public void delete(Long id) {
        repository.delete(findById(id));
    }

    private MarketPrice apply(MarketPrice price, PriceRequest request) {
        price.setMarket(request.market().trim());
        price.setDistrict(request.district().trim());
        price.setCrop(request.crop().trim());
        price.setPricePerQuintal(request.pricePerQuintal());
        return price;
    }

    private String blankToNull(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }
}
