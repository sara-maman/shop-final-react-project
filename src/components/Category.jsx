import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import categories from "../data/categories";
import { ProductCard } from "./ProductCard";
import { useState } from "react";

function Category() {;
    const [search, setSearch] = useState("")
    const { categorySlug } = useParams();
    const products = useSelector(state => state.products)
    const selectedCategory = categories.find(cat => cat.slug === categorySlug);

    const filteredProducts = products.products.filter(
        product => selectedCategory.subCategories.includes(product.category) && product.title.includes(search)
    );

    if (products.loading) 
        return <h1>Loading...</h1>;
    if (products.error) {
        return (
            <div>
                <h1>Error: {products.error}</h1>
                <button onClick={() => window.location.reload()}>Retry</button>
            </div>
        )
    }

    return (
        <div>
            <h1>{selectedCategory.name}</h1>
            <input type="text" id="search" placeholder="search" onChange={(e) => setSearch(e.target.value)} />
            <div className="products">
                {filteredProducts.map(product => <ProductCard key={product.id} product={product} />)}
            </div>
            {filteredProducts.length === 0 && <p>No products found in this category.</p>}
        </div>
    );
}

export default Category;
