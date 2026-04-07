package com.example.demo.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.model.Vendor;
import com.example.demo.repository.VendorRepository;

@Service
public class VendorService {

    @Autowired
    private VendorRepository repo;

    public Vendor save(Vendor v) {
        return repo.save(v);
    }

    public List<Vendor> getAll() {
        return repo.findAll();
    }

    public Vendor update(Long id, Vendor payload) {
        Vendor existing = repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Vendor not found: " + id));

        existing.setName(payload.getName());
        existing.setLocation(payload.getLocation());
        return repo.save(existing);
    }

    public void delete(Long id) {
        if (!repo.existsById(id)) {
            throw new RuntimeException("Vendor not found: " + id);
        }
        repo.deleteById(id);
    }
}