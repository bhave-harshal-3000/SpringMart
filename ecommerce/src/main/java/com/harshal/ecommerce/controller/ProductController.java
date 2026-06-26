package com.harshal.ecommerce.controller;

import java.io.IOException;
import java.util.List;

import com.harshal.ecommerce.entity.Product;
import com.harshal.ecommerce.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;



@RestController
@CrossOrigin
@RequestMapping("/api")
public class ProductController {

    @Autowired
    private ProductService service;


    @GetMapping("/products")
    public ResponseEntity<List<Product>> getProducts(){
        return new ResponseEntity<>(service.getProducts(), HttpStatus.OK);
    }

    @GetMapping("/product/{id}")
    public ResponseEntity<Product> getProductById(@PathVariable int id){
        Product prod = service.getProductById(id);
        if(prod!=null){
            return new ResponseEntity<>(prod,HttpStatus.OK);
        }
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }

    @PostMapping("/product")
    public ResponseEntity<Product> addProduct(@RequestBody Product product) {
        Product saved = service.addProduct(product);
        return new ResponseEntity<>(saved,HttpStatus.CREATED);
    }

//    @GetMapping("/product/{id}/image")
//    public ResponseEntity<byte[]> getImageByProductId(@PathVariable int id){
//        Product product=service.getProductById(id);
//        byte[] imageFile= product.getImageData();
//        return ResponseEntity.ok()
//                .contentType(MediaType.valueOf(product.getImageType()))
//                .body(imageFile);
//    }

    @PutMapping("/product/{id}")
    public ResponseEntity<String> updateProduct(@PathVariable int id,@RequestBody Product product) {

        Product updated = service.updateProduct(id, product);

        if(updated != null){
            return new ResponseEntity<>("UPDATED", HttpStatus.OK);
        }

        return new ResponseEntity<>("FAILED TO UPDATE", HttpStatus.BAD_REQUEST);
    }


    @DeleteMapping("product/{id}")
    public ResponseEntity<String> deleteProduct(@PathVariable int id){
        Product prod = service.getProductById(id);
        if(prod!=null){
            service.deleteProduct(id);
            return new ResponseEntity<>("DELETED", HttpStatus.OK);
        }
        else{
            return new ResponseEntity<>("NOT FOUND",HttpStatus.NOT_FOUND);
        }

    }

    @GetMapping("products/search")
    public ResponseEntity<List<Product>> getProductsByKeyword(@RequestParam String keyword){
        System.out.println("Searching with " + keyword);
        List<Product> products = service.getProductsByKeyword(keyword);
        return new ResponseEntity<>(products,HttpStatus.OK);
    }



    @PostMapping("/test")
    public String test() {
        return "POST Works";
    }

    
}
