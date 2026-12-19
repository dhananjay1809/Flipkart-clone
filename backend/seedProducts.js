
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config({
    path: path.join(__dirname, "config", "config.env")
});

const User = require("./models/userModel");
const Product = require("./models/productModel");

const seedProducts = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Connected");

        let user = await User.findOne({
            email: "admin@flipkart.com"
        });

        if (!user) {
            user = await User.create({
                name: "Flipkart Admin",
                email: "admin@flipkart.com",
                gender: "Male",
                password: "Admin12345"
            });
        }

        const products = [
            // 1. MOBILES
            {
                name: "Samsung Galaxy S24",
                description: "Samsung smartphone with premium features.",
                highlights: ["AMOLED Display", "High quality camera", "Fast processor"],
                specifications: [
                    { title: "Brand", description: "Samsung" },
                    { title: "Display", description: "AMOLED" }
                ],
                price: 54999,
                cuttedPrice: 69999,
                images: [{
                    public_id: "sample_samsung",
                    url: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800"
                }],
                brand: {
                    name: "Samsung",
                    logo: {
                        public_id: "samsung_logo",
                        url: "https://placehold.co/200x100?text=Samsung"
                    }
                },
                category: "Mobiles",
                stock: 20,
                user: user._id
            },

            // 2. ELECTRONICS
            {
                name: "Sony Wireless Headphones",
                description: "Wireless headphones with excellent sound.",
                highlights: ["Wireless", "Comfortable design", "Clear sound"],
                specifications: [
                    { title: "Brand", description: "Sony" },
                    { title: "Type", description: "Wireless" }
                ],
                price: 4999,
                cuttedPrice: 6999,
                images: [{
                    public_id: "sample_headphones",
                    url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800"
                }],
                brand: {
                    name: "Sony",
                    logo: {
                        public_id: "sony_logo",
                        url: "https://placehold.co/200x100?text=Sony"
                    }
                },
                category: "Electronics",
                stock: 30,
                user: user._id
            },

            // 3. LAPTOPS
            {
                name: "HP Pavilion 15 Laptop",
                description: "HP laptop for work, study and entertainment.",
                highlights: ["Intel Core i5", "16GB RAM", "512GB SSD"],
                specifications: [
                    { title: "Processor", description: "Intel Core i5" },
                    { title: "RAM", description: "16GB" },
                    { title: "Storage", description: "512GB SSD" }
                ],
                price: 65000,
                cuttedPrice: 75000,
                images: [{
                    public_id: "hp_laptop",
                    url: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800"
                }],
                brand: {
                    name: "HP",
                    logo: {
                        public_id: "hp_logo",
                        url: "https://placehold.co/200x100?text=HP"
                    }
                },
                category: "Laptops",
                stock: 10,
                user: user._id
            },

            // 4. FASHION
            {
                name: "Men Casual Cotton T-Shirt",
                description: "Comfortable casual cotton T-shirt.",
                highlights: ["Cotton fabric", "Regular fit", "Comfortable"],
                specifications: [
                    { title: "Material", description: "Cotton" },
                    { title: "Fit", description: "Regular" }
                ],
                price: 499,
                cuttedPrice: 999,
                images: [{
                    public_id: "fashion_tshirt",
                    url: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800"
                }],
                brand: {
                    name: "Puma",
                    logo: {
                        public_id: "puma_logo",
                        url: "https://placehold.co/200x100?text=Puma"
                    }
                },
                category: "Fashion",
                stock: 25,
                user: user._id
            },

            // 5. APPLIANCES
            {
                name: "LG 7kg Washing Machine",
                description: "Fully automatic washing machine.",
                highlights: ["7kg capacity", "Energy efficient", "Easy operation"],
                specifications: [
                    { title: "Capacity", description: "7kg" },
                    { title: "Type", description: "Fully Automatic" }
                ],
                price: 18000,
                cuttedPrice: 22000,
                images: [{
                    public_id: "lg_washing",
                    url: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=800"
                }],
                brand: {
                    name: "LG",
                    logo: {
                        public_id: "lg_logo",
                        url: "https://placehold.co/200x100?text=LG"
                    }
                },
                category: "Appliances",
                stock: 10,
                user: user._id
            },

            // 6. HOME
            {
                name: "Wooden Study Table",
                description: "Modern wooden table for home and office.",
                highlights: ["Durable design", "Modern look", "Easy assembly"],
                specifications: [
                    { title: "Material", description: "Engineered Wood" },
                    { title: "Usage", description: "Home and Office" }
                ],
                price: 3500,
                cuttedPrice: 5000,
                images: [{
                    public_id: "study_table",
                    url: "https://images.unsplash.com/photo-1499933374294-4584851497cc?w=800"
                }],
                brand: {
                    name: "Generic",
                    logo: {
                        public_id: "generic_logo",
                        url: "https://placehold.co/200x100?text=Generic"
                    }
                },
                category: "Home",
                stock: 15,
                user: user._id
            }
        ];

        // Insert only products that don't already exist
        let inserted = 0;

        for (const product of products) {
            const exists = await Product.findOne({
                name: product.name
            });

            if (!exists) {
                await Product.create(product);
                inserted++;
                console.log("Added:", product.name);
            } else {
                console.log("Already exists:", product.name);
            }
        }

        console.log(`Successfully added ${inserted} new products!`);

    } catch (error) {
        console.error("Seeding Error:", error);
    } finally {
        await mongoose.disconnect();
    }
};

seedProducts();
