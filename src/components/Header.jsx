import React from 'react';
import {ShoppingBag,Search} from 'lucide-react';

function Header({searchQuery, setSearchQuery}){
    return(
        <header className="app-header">
            <div className="logo-container">
                <ShoppingBag size={32} color="#4f46e5"/>
                <h1>E-Shop Catalog</h1>
                </div>
                <div className="search-container">
                                        <Search className="search-icon" size={20} />
                                        <input
                                          type="text"
                                          placeholder="Search products by name..."
                                          value={searchQuery}
                                          onChange={(e) => setSearchQuery(e.target.value)}
                                        />
                                      </div>
                </header>
                );
            }
        export default Header;