package com.clothesBZ.server.Services;


import com.clothesBZ.server.Dto.ProductDto;
import com.clothesBZ.server.Entities.Product;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public interface ProductService {

    public Product addProduct(ProductDto product);

    public List<ProductDto> getAllProducts(UUID categoryId, UUID typeId);

    ProductDto getProductBySlug(String slug);


    ProductDto getProductById(UUID id);

    Product updateProduct(ProductDto productDto);

    Product fetchProductById(UUID uuid) throws Exception;

    void deleteProduct(UUID productId);
}



//    public List<ProductDto> getAllProducts(UUID categoryId, UUID typeId);
//    public Product  addProduct(Product product);