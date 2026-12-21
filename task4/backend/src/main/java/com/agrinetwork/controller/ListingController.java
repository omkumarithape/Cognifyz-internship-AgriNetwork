package com.agrinetwork.controller;

import com.agrinetwork.dto.ListingRequest;
import com.agrinetwork.model.Listing;
import com.agrinetwork.model.User;
import com.agrinetwork.service.ListingService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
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
@RequestMapping("/api/listings")
public class ListingController {

    private final ListingService listingService;

    public ListingController(ListingService listingService) {
        this.listingService = listingService;
    }

    @GetMapping
    public List<Listing> list(
            @RequestParam(required = false) String crop,
            @RequestParam(required = false) String district) {
        return listingService.findAll(crop, district);
    }

    @GetMapping("/{id}")
    public Listing get(@PathVariable Long id) {
        return listingService.findById(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Listing create(@Valid @RequestBody ListingRequest request, @AuthenticationPrincipal User user) {
        return listingService.create(request, user);
    }

    @PutMapping("/{id}")
    public Listing update(
            @PathVariable Long id,
            @Valid @RequestBody ListingRequest request,
            @AuthenticationPrincipal User user) {
        return listingService.update(id, request, user);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id, @AuthenticationPrincipal User user) {
        listingService.delete(id, user);
    }
}
