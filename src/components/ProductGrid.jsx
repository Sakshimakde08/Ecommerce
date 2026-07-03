import React from 'react';
import {Package} from 'lucide-react';

function ProductGrid ({ products, loading, error}){
    if (loading) return <div className="status-msg">🔃 Loading updated inventory...</div>;
    if (error) return <div className="status-msg error">⚠️ Error: {error}</div>;
    if (products.length== 0) return <div className="status-msg">No product found in this category</div>;

    return(
        <div className="product-grid">
            {products.map((product)=>(
                <div key={product.id} className="product-card">
                <div className="product-image-wrapper">
                    <Package size={48} strokeWidth={1}/>
                    </div>
                    <div className="product-info">
                       <span className="product-category">{product.category?.name}</span>
                           <h4 className="product-name">{product.name}</h4>
                               <p className="product-desc">{product.description}</p>
                                   <div className="product-footer">
                                       <span className="product-price">${product.price.toFixed(2)}</span>
                                           <button className="add-btn">Buy Now</button>
                                            </div>
                                            </div>
                                            </div>
                                            ))}
                                        </div>

        );
    }
export default ProductGrid;