import React from 'react';

function Sidebar({categories, selectCategory, onSelectCategory}){
    return(
        <aside className="sidebar">
            <h3>Categories</h3>
            <div className="category-list">

                <button
                className={`category-btn ${selectCategory===null? 'active' : '' }`}
                onClick={()=> onSelectCategory(null)}
                >
                All Products
                </button>

                {categories.map((cat)=> (
                    <button
                    key={cat.id}
                    className={`category-btn ${selectCategory===cat.id ? 'active' : ''}`}
                    onClick={()=> onSelectCategory(cat.id)}
                    >
                    {cat.name}
                    </button>
                        ))}
                    </div>
                    </aside>
                    );
                }
            export default Sidebar;