package com.example.backend.config;

import com.example.backend.entity.Product;
import com.example.backend.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Arrays;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final ProductRepository productRepository;

    @Override
    public void run(String... args) {
        @SuppressWarnings("null")
        if (productRepository.count() == 0) {
            productRepository.saveAll(Arrays.asList(
                createProduct("Men's Kurta", 1999.0, "assets/images/kurta.svg", 
                    Arrays.asList("assets/images/kurta.svg", "assets/images/kurta.svg", "assets/images/kurta.svg"),
                    "Kurta, pajama", "Comfortable kurta for men with traditional design.", 4.7, 156,
                    Arrays.asList("S", "M", "L", "XL"), Arrays.asList("White", "Cream", "Blue"), 75),
                createProduct("Men's Suit", 8999.0, "assets/images/suit.svg",
                    Arrays.asList("assets/images/suit.svg", "assets/images/suit.svg", "assets/images/suit.svg"),
                    "Formal Wear", "Premium suit for special occasions and business meetings.", 4.8, 234,
                    Arrays.asList("38", "40", "42", "44", "46"), Arrays.asList("Black", "Navy", "Gray"), 85),
                createProduct("Men's T-Shirt", 799.0, "assets/images/tshirt.svg",
                    Arrays.asList("assets/images/tshirt.svg", "assets/images/tshirt.svg", "assets/images/tshirt.svg"),
                    "Casual Wear", "Comfortable cotton t-shirt for casual everyday wear.", 4.4, 67,
                    Arrays.asList("XS", "S", "M", "L", "XL", "XXL"), Arrays.asList("White", "Black", "Blue", "Gray"), 80),
                createProduct("Men's Jeans", 1799.0, "assets/images/jeans.svg",
                    Arrays.asList("assets/images/jeans.svg", "assets/images/jeans.svg", "assets/images/jeans.svg"),
                    "Casual Wear", "Stylish jeans for all occasions with perfect fit.", 4.7, 345,
                    Arrays.asList("28", "30", "32", "34", "36"), Arrays.asList("Blue", "Black", "Gray"), 150),
                createProduct("Women's Saree", 4499.0, "assets/images/saree.svg",
                    Arrays.asList("assets/images/saree.svg", "assets/images/saree.svg", "assets/images/saree.svg"),
                    "Saree", "Traditional saree with elegant design for all occasions.", 4.9, 312,
                    Arrays.asList("Free Size"), Arrays.asList("Silk", "Cotton", "Chiffon"), 60),
                createProduct("Women's Formal Dress", 5999.0, "assets/images/formal-wear.svg",
                    Arrays.asList("assets/images/formal-wear.svg", "assets/images/formal-wear.svg", "assets/images/formal-wear.svg"),
                    "Office Wear", "Professional formal dress for office and business.", 4.6, 189,
                    Arrays.asList("XS", "S", "M", "L", "XL"), Arrays.asList("Black", "Navy", "Gray"), 70),
                createProduct("Women's Kurti", 1499.0, "assets/images/kurti.svg",
                    Arrays.asList("assets/images/kurti.svg", "assets/images/kurti.svg", "assets/images/kurti.svg"),
                    "Kurtis", "Stylish kurti for everyday wear with beautiful embroidery.", 4.5, 128,
                    Arrays.asList("XS", "S", "M", "L", "XL", "XXL"), Arrays.asList("Pink", "Blue", "Green"), 45),
                createProduct("Women's Skirt", 1199.0, "assets/images/skirt.svg",
                    Arrays.asList("assets/images/skirt.svg", "assets/images/skirt.svg", "assets/images/skirt.svg"),
                    "Skirt", "Trendy skirt for modern fashion and style.", 4.4, 123,
                    Arrays.asList("S", "M", "L", "XL"), Arrays.asList("Black", "Blue", "Red", "Floral"), 55),
                createProduct("Men's Shoes", 2999.0, "assets/images/shoes.svg",
                    Arrays.asList("assets/images/shoes.svg", "assets/images/shoes.svg", "assets/images/shoes.svg"),
                    "Casual Wear", "Stylish shoes for all occasions.", 4.5, 256,
                    Arrays.asList("6", "7", "8", "9", "10"), Arrays.asList("Black", "Brown", "Tan", "White"), 100),
                createProduct("Women's Sneakers", 2499.0, "assets/images/sneakers.svg",
                    Arrays.asList("assets/images/sneakers.svg", "assets/images/sneakers.svg", "assets/images/sneakers.svg"),
                    "Casual Wear", "Comfortable sneakers for everyday wear and sports.", 4.4, 312,
                    Arrays.asList("6", "7", "8", "9", "10"), Arrays.asList("White", "Black", "Red", "Blue"), 120),
                createProduct("Men's Watch", 7999.0, "assets/images/watch.svg",
                    Arrays.asList("assets/images/watch.svg", "assets/images/watch.svg", "assets/images/watch.svg"),
                    "Party Wear", "Elegant watch for timekeeping and style.", 4.7, 345,
                    Arrays.asList("One Size"), Arrays.asList("Gold", "Silver", "Rose Gold", "Black"), 45),
                createProduct("Women's Handbag", 3499.0, "assets/images/handbag.svg",
                    Arrays.asList("assets/images/handbag.svg", "assets/images/handbag.svg", "assets/images/handbag.svg"),
                    "Party Wear", "Fashionable handbag for style and utility.", 4.6, 267,
                    Arrays.asList("One Size"), Arrays.asList("Black", "Brown", "Red", "Blue"), 65),
                createProduct("Men's Jacket", 3499.0, "assets/images/jacket.svg",
                    Arrays.asList("assets/images/jacket.svg", "assets/images/jacket.svg", "assets/images/jacket.svg"),
                    "Jacket", "Stylish jacket for all seasons and occasions.", 4.5, 189,
                    Arrays.asList("S", "M", "L", "XL"), Arrays.asList("Black", "Brown", "Navy", "Leather"), 55),
                createProduct("Women's Coat", 5999.0, "assets/images/coat.svg",
                    Arrays.asList("assets/images/coat.svg", "assets/images/coat.svg", "assets/images/coat.svg"),
                    "Coat", "Elegant coat for formal occasions and winter.", 4.6, 145,
                    Arrays.asList("S", "M", "L", "XL"), Arrays.asList("Black", "Gray", "Beige", "Camel"), 40),
                createProduct("Men's Sherwani", 5999.0, "assets/images/sherwani.svg",
                    Arrays.asList("assets/images/sherwani.svg", "assets/images/sherwani.svg", "assets/images/sherwani.svg"),
                    "Sherwani", "Elegant sherwani for weddings and special occasions.", 4.8, 234,
                    Arrays.asList("S", "M", "L", "XL"), Arrays.asList("Black", "Maroon", "Navy", "Gold"), 50),
                createProduct("Women's Lehenga", 5999.0, "assets/images/lehenga.svg",
                    Arrays.asList("assets/images/lehenga.svg", "assets/images/lehenga.svg", "assets/images/lehenga.svg"),
                    "Lehenga choli", "Beautiful lehenga for weddings and festivals with heavy embroidery.", 4.7, 156,
                    Arrays.asList("S", "M", "L", "XL"), Arrays.asList("Red", "Pink", "Gold"), 95),
                createProduct("Men's Joggers", 1199.0, "assets/images/joggers.svg",
                    Arrays.asList("assets/images/joggers.svg", "assets/images/joggers.svg", "assets/images/joggers.svg"),
                    "Joggers", "Comfortable joggers for active lifestyle.", 4.4, 89,
                    Arrays.asList("S", "M", "L", "XL"), Arrays.asList("Black", "Gray", "Navy"), 65),
                createProduct("Women's Shorts", 899.0, "assets/images/shorts.svg",
                    Arrays.asList("assets/images/shorts.svg", "assets/images/shorts.svg", "assets/images/shorts.svg"),
                    "Shorts, Boxer", "Cool shorts for summer days and casual wear.", 4.3, 56,
                    Arrays.asList("S", "M", "L", "XL"), Arrays.asList("Blue", "Black", "Khaki"), 45),
                createProduct("Men's Dhoti", 1999.0, "assets/images/dhoti.svg",
                    Arrays.asList("assets/images/dhoti.svg", "assets/images/dhoti.svg", "assets/images/dhoti.svg"),
                    "Dhoti", "Traditional dhoti for ethnic occasions and ceremonies.", 4.6, 145,
                    Arrays.asList("Free Size"), Arrays.asList("White", "Cream", "Yellow"), 60),
                createProduct("Women's Bandhani Saree", 4999.0, "assets/images/bandhani.svg",
                    Arrays.asList("assets/images/bandhani.svg", "assets/images/bandhani.svg", "assets/images/bandhani.svg"),
                    "Bandhani", "Beautiful bandhani print saree for traditional occasions.", 4.7, 178,
                    Arrays.asList("Free Size"), Arrays.asList("Red", "Yellow", "Green", "Blue"), 45)
            ));
        }
    }

    private Product createProduct(String name, Double price, String image, 
                                   java.util.List<String> relatedImages, String category, 
                                   String description, Double rating, Integer reviews,
                                   java.util.List<String> sizes, java.util.List<String> colors, Integer stock) {
        Product product = new Product();
        product.setName(name);
        product.setPrice(price);
        product.setImage(image);
        product.setRelatedImages(relatedImages);
        product.setCategory(category);
        product.setDescription(description);
        product.setRating(rating);
        product.setReviews(reviews);
        product.setSizes(sizes);
        product.setColors(colors);
        product.setStock(stock);
        return product;
    }
}
