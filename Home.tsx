import { useState, useMemo } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import CategoryCard from "@/components/CategoryCard";
import ProductCard from "@/components/ProductCard";
import TrustSection from "@/components/TrustSection";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import CheckoutForm from "@/components/CheckoutForm";
import { type Product } from "@/context/CartContext";

import firstAidImage from "@assets/generated_images/first_aid_category_image.png";
import vitaminsImage from "@assets/generated_images/vitamins_category_image.png";
import personalCareImage from "@assets/generated_images/personal_care_category_image.png";
import medicalEquipmentImage from "@assets/generated_images/medical_equipment_category_image.png";

// todo: remove mock functionality - replace with real product data from API
const categories = [
  { name: "First Aid", image: firstAidImage },
  { name: "Vitamins", image: vitaminsImage },
  { name: "Personal Care", image: personalCareImage },
  { name: "Medical Equipment", image: medicalEquipmentImage },
];

// todo: remove mock functionality - replace with real product data from API
const mockProducts: Product[] = [
  { id: 1, name: "Premium First Aid Kit - Complete Emergency Set", price: 29.99, image: firstAidImage, category: "First Aid", inStock: true },
  { id: 2, name: "Adhesive Bandages Variety Pack - 100 Count", price: 8.99, image: firstAidImage, category: "First Aid", inStock: true },
  { id: 3, name: "Sterile Gauze Pads - Medical Grade", price: 12.49, image: firstAidImage, category: "First Aid", inStock: true },
  { id: 4, name: "Antiseptic Wound Cleaning Spray", price: 6.99, image: firstAidImage, category: "First Aid", inStock: false },
  { id: 5, name: "Vitamin D3 5000 IU - 120 Softgels", price: 15.99, image: vitaminsImage, category: "Vitamins", inStock: true },
  { id: 6, name: "Multivitamin Complete Daily Formula", price: 24.99, image: vitaminsImage, category: "Vitamins", inStock: true },
  { id: 7, name: "Vitamin C 1000mg with Rose Hips", price: 11.99, image: vitaminsImage, category: "Vitamins", inStock: true },
  { id: 8, name: "Omega-3 Fish Oil 1200mg - 90 Capsules", price: 18.99, image: vitaminsImage, category: "Vitamins", inStock: true },
  { id: 9, name: "Hand Sanitizer Gel - 8oz Pump", price: 4.99, image: personalCareImage, category: "Personal Care", inStock: true },
  { id: 10, name: "Moisturizing Lotion - Sensitive Skin", price: 9.99, image: personalCareImage, category: "Personal Care", inStock: true },
  { id: 11, name: "Cotton Swabs - 500 Count", price: 3.99, image: personalCareImage, category: "Personal Care", inStock: true },
  { id: 12, name: "Facial Cleansing Wipes - 60 Pack", price: 7.49, image: personalCareImage, category: "Personal Care", inStock: false },
  { id: 13, name: "Digital Thermometer - Fast Read", price: 12.99, image: medicalEquipmentImage, category: "Medical Equipment", inStock: true },
  { id: 14, name: "Blood Pressure Monitor - Automatic", price: 49.99, image: medicalEquipmentImage, category: "Medical Equipment", inStock: true },
  { id: 15, name: "Pulse Oximeter - Finger Clip", price: 24.99, image: medicalEquipmentImage, category: "Medical Equipment", inStock: true },
  { id: 16, name: "Stethoscope - Professional Grade", price: 39.99, image: medicalEquipmentImage, category: "Medical Equipment", inStock: true },
];

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showCheckout, setShowCheckout] = useState(false);

  const filteredProducts = useMemo(() => {
    return mockProducts.filter((product) => {
      const matchesCategory = !selectedCategory || product.category === selectedCategory;
      const matchesSearch = !searchQuery || 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  if (showCheckout) {
    return (
      <div className="min-h-screen bg-background">
        <Header
          selectedCategory={selectedCategory}
          onCategorySelect={setSelectedCategory}
          onSearch={setSearchQuery}
        />
        <CheckoutForm onBack={() => setShowCheckout(false)} />
        <CartDrawer onCheckout={() => setShowCheckout(true)} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header
        selectedCategory={selectedCategory}
        onCategorySelect={setSelectedCategory}
        onSearch={setSearchQuery}
      />

      <main>
        <HeroSection onShopNow={scrollToProducts} />

        <section className="py-12 md:py-20">
          <div className="max-w-7xl mx-auto px-4 lg:px-8">
            <h2 className="font-serif text-2xl md:text-3xl font-semibold text-center mb-8">
              Shop by Category
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {categories.map((category) => (
                <CategoryCard
                  key={category.name}
                  name={category.name}
                  image={category.image}
                  onClick={() => {
                    setSelectedCategory(category.name);
                    scrollToProducts();
                  }}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="products" className="py-12 md:py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 lg:px-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
              <h2 className="font-serif text-2xl md:text-3xl font-semibold">
                {selectedCategory ? selectedCategory : "All Products"}
              </h2>
              {selectedCategory && (
                <button
                  onClick={() => setSelectedCategory(null)}
                  className="text-primary text-sm hover:underline"
                  data-testid="button-clear-filter"
                >
                  Clear filter
                </button>
              )}
            </div>
            
            {filteredProducts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No products found. Try a different search or category.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </section>

        <TrustSection />
      </main>

      <Footer />
      <CartDrawer onCheckout={() => setShowCheckout(true)} />
    </div>
  );
}
