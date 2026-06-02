package com.example.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProductDto {
    private Long id;
    private String name;
    private Double price;
    private String image;
    private List<String> relatedImages;
    private String category;
    private String description;
    private Double rating;
    private Integer reviews;
    private List<String> sizes;
    private List<String> colors;
    private Integer stock;
}
