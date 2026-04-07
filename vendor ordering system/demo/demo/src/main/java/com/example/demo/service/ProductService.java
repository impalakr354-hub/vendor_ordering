package com.example.demo.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.model.Product;
import com.example.demo.repository.ProductRepository;

@Service
public class ProductService {

    @Autowired
    private ProductRepository repo;

    public Product save(Product p) {
        return repo.save(p);
    }

    public List<Product> getAll() {
        return repo.findAll();
    }

    public Product update(Long id, Product payload) {
        Product existing = repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found: " + id));

        existing.setName(payload.getName());
        existing.setPrice(payload.getPrice());
        existing.setVendor(payload.getVendor());
        return repo.save(existing);
    }

    public void delete(Long id) {
        if (!repo.existsById(id)) {
            throw new RuntimeException("Product not found: " + id);
        }
        repo.deleteById(id);
    }
}