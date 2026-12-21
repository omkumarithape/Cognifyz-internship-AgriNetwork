package com.agrinetwork.controller;

import com.agrinetwork.dto.PriceRequest;
import com.agrinetwork.model.MarketPrice;
import com.agrinetwork.service.PriceService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/prices")
public class PriceController {

    private final PriceService priceService;

    public PriceController(PriceService priceService) {
        this.priceService = priceService;
    }

    @GetMapping
    public List<MarketPrice> list(
            @RequestParam(required = false) String market,
            @RequestParam(required = false) String crop) {
        return priceService.findAll(market, crop);
    }

    @GetMapping("/{id}")
    public MarketPrice get(@PathVariable Long id) {
        return priceService.findById(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public MarketPrice create(@Valid @RequestBody PriceRequest request) {
        return priceService.create(request);
    }

    @PutMapping("/{id}")
    public MarketPrice update(@PathVariable Long id, @Valid @RequestBody PriceRequest request) {
        return priceService.update(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        priceService.delete(id);
    }
}
