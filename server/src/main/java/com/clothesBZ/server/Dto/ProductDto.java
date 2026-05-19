package com.clothesBZ.server.Dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class ProductDto {

    private UUID id;
    private String name;
    private String description;
    private BigDecimal price;
    private String brand;
    private Float rating;
    private Boolean isNewArrival;
    private String thumbnail;
    private String slug;
    private UUID categoryId;
    private UUID categoryTypeId;
    private List<ProductVariantDto> variants;
    private List<ProductResourceDto> productResources;


}
