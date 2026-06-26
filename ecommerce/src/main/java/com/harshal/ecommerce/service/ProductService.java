package com.harshal.ecommerce.service;

import java.io.IOException;
import java.util.List;

import com.harshal.ecommerce.entity.Product;
import com.harshal.ecommerce.repository.ProductRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.multipart.MultipartFile;

@Service
public class ProductService {

    @Autowired
    private ProductRepo repo;

    public List<Product> getProducts(){
        return repo.findAll();
    }

    public Product getProductById(int id){
        return repo.findById(id).orElse(null);
    }

    public Product addProduct(Product product){
        return repo.save(product);
    }


    public Product updateProduct(int id, Product product) {
        product.setId(id);
        return repo.save(product);
    }

    public void deleteProduct(int id) {
        repo.deleteById(id);
    }

    public List<Product> getProductsByKeyword(String keyword) {
        return repo.getProductsByKeyword(keyword);
    }
}
