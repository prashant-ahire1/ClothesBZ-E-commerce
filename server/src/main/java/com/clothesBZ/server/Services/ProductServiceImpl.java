package com.clothesBZ.server.Services;

import com.clothesBZ.server.Dto.ProductDto;
import com.clothesBZ.server.Entities.*;
import com.clothesBZ.server.Exceptions.ResourceNotFoundEx;
import com.clothesBZ.server.Mapper.ProductMapper;
import com.clothesBZ.server.Repo.ProductRepo;
import com.clothesBZ.server.Specification.ProductSpecification;
import org.apache.coyote.BadRequestException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class ProductServiceImpl implements ProductService {

    @Autowired
    private ProductRepo productRepo;

    @Autowired
    private CategoryService categoryService;

    @Autowired
    private ProductMapper productMapper;

    @Override
    public Product addProduct(ProductDto productDto){
        Product product = productMapper.mapToProductEntity(productDto);
        return productRepo.save(product);
}

    @Override
    public List<ProductDto> getAllProducts(UUID categoryId, UUID typeId){

        Specification<Product> productSpecification = Specification.allOf();
        if(null != categoryId){
            productSpecification = productSpecification.and(ProductSpecification.hasCategoryId(categoryId));
        }

        if(null != typeId){
            productSpecification = productSpecification.and(ProductSpecification.hasCategoryTypeId(typeId));
        }

        List<Product> products = productRepo.findAll(productSpecification);
        return productMapper.getProductDtos(products);
    }

    @Override
    public ProductDto getProductBySlug(String slug) {
        Product product = productRepo.findBySlug(slug);
        if(null == product) {
            throw new ResourceNotFoundEx("Product Not Found!");
        }
        ProductDto productDto = productMapper.mapProductToDto(product);
        productDto.setCategoryId(product.getCategory().getId());
        productDto.setCategoryTypeId(product.getCategoryType().getId());
        productDto.setVariants(productMapper. mapProductVariantListToDto(product.getProductVariants()));
        productDto.setProductResources(productMapper.mapProductResourcesListDto(product.getResources()));
        return productDto;
    }

    @Override
    public ProductDto getProductById(UUID id) {
        Product product = productRepo.findById(id).orElseThrow(() -> new ResourceNotFoundEx("Product Not Found!"));
//        if(null == product) {
//            throw new ResourceNotFoundEx("Product Not Found!");
//        }
        ProductDto productDto = productMapper.mapProductToDto(product);
        productDto.setCategoryId(product.getCategory().getId());
        productDto.setCategoryTypeId(product.getCategoryType().getId());
        productDto.setVariants(productMapper.mapProductVariantListToDto(product.getProductVariants()));
        productDto.setProductResources(productMapper.mapProductResourcesListDto(product.getResources()));
        return productDto;
    }

    @Override
    public Product updateProduct(ProductDto productDto) {
        Product product = productRepo.findById(productDto.getId()).orElseThrow(() -> new ResourceNotFoundEx("Product Not Found!"));
        return productRepo.save( productMapper.mapToProductEntity(productDto));
    }


    @Override
    public Product fetchProductById(UUID id) throws Exception {
        return productRepo.findById(id).orElseThrow(BadRequestException::new);
    }

    @Override
    public void deleteProduct(UUID productId) {
        productRepo.deleteById(productId);
    }
    
}
//    @GetMapping("/{id}")
//    public ResponseEntity<Category> getCategoryById(@PathVariable(value = "id", required = true) UUID categoryId){
//        Category category = categoryService.getCategory(categoryId);
//        return new ResponseEntity<>(category, HttpStatus.OK);
//    }




