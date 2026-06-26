package com.harshal.ecommerce.entity;

import java.math.BigDecimal;
import java.util.Date;

import com.fasterxml.jackson.annotation.JsonProperty;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;


@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Product {

    @Id
    @GeneratedValue(strategy=GenerationType.IDENTITY)
    @JsonProperty(access = JsonProperty.Access.READ_ONLY)
    private Integer id;
    private String name;
    private String brand;
    private String description;
    private BigDecimal price;
    private String category;
    private Integer stockQuantity;
    private Date releaseDate;
    private boolean productAvailable;

    private String imageUrl;

//    private String ImageName;
//    private String ImageType;
//    @Lob
//    private byte[] ImageData;

}
