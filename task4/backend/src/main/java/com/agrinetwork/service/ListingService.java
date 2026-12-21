package com.agrinetwork.service;

import com.agrinetwork.dto.ListingRequest;
import com.agrinetwork.exception.ForbiddenException;
import com.agrinetwork.exception.ResourceNotFoundException;
import com.agrinetwork.model.Listing;
import com.agrinetwork.model.Role;
import com.agrinetwork.model.User;
import com.agrinetwork.repository.ListingRepository;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ListingService {

    private final ListingRepository repository;

    public ListingService(ListingRepository repository) {
        this.repository = repository;
    }

    @Transactional(readOnly = true)
    public List<Listing> findAll(String crop, String district) {
        return repository.search(blankToNull(crop), blankToNull(district));
    }

    @Transactional(readOnly = true)
    public Listing findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Listing " + id + " was not found"));
    }

    @Transactional
    public Listing create(ListingRequest request, User owner) {
        Listing listing = new Listing();
        listing.setOwnerId(owner.getId());
        listing.setFarmerName(owner.getFullName());
        listing.setMobile(owner.getMobile() != null ? owner.getMobile() : request.mobile());
        return repository.save(apply(listing, request));
    }

    @Transactional
    public Listing update(Long id, ListingRequest request, User actor) {
        Listing listing = findById(id);
        assertCanManage(listing, actor);
        return repository.save(apply(listing, request));
    }

    @Transactional
    public void delete(Long id, User actor) {
        Listing listing = findById(id);
        assertCanManage(listing, actor);
        repository.delete(listing);
    }

    private void assertCanManage(Listing listing, User actor) {
        boolean isOwner = listing.getOwnerId().equals(actor.getId());
        if (!isOwner && actor.getRole() != Role.ADMIN) {
            throw new ForbiddenException("You can only modify your own listings.");
        }
    }

    private Listing apply(Listing listing, ListingRequest request) {
        listing.setCrop(request.crop().trim());
        listing.setQuantityQuintal(request.quantityQuintal());
        listing.setExpectedPrice(request.expectedPrice());
        listing.setDistrict(request.district().trim());
        listing.setStatus(request.status());
        return listing;
    }

    private String blankToNull(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }
}
