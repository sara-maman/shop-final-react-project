import { useNavigate } from "react-router-dom"
import categories from "../data/categories";
import { useSelector } from "react-redux";
import { ProductCard } from "./ProductCard";

function Home() {

    const navigate = useNavigate();
    const productsState = useSelector((state) => state.products);
    const products = productsState.products;
    const featuredProducts = [5, 40, 60, 80, 100, 120, 140, 160]
        .map((index) => products[index])
        .filter(Boolean);
    
    if (productsState.loading)
        return <h1>Loading...</h1>;
    if (productsState.error) {
        return (
            <div>
                <h1>Error: {productsState.error}</h1>
                <button onClick={() => window.location.reload()}>Retry</button>
            </div>
        )
    }
    if (products.length === 0) return <h1>Loading...</h1>;

    return (
        <div className="home-page">
            <h1>Welcome to the E-commerce Store</h1>
            <div className="categories">
                {categories.map(category => (
                    <div key={category.id} className="category">
                        <h2>{category.name}</h2>
                        <button onClick={() => navigate(`/category/${category.slug}`)}>View Products</button>
                    </div>
                ))}
            </div>
            <section>
                <div className="section-heading">
                    <div><span className="eyebrow">A FEW GOOD FINDS</span><h2>Selected for you</h2></div>
                    <button className="text-button" onClick={() => navigate('/category/electronics')}>Explore the store</button>
                </div>
                <div className="products">
                    {featuredProducts.map(product => <ProductCard key={product.id} product={product} />)}
                </div>
            </section>
        </div>
    )
}

export default Home
