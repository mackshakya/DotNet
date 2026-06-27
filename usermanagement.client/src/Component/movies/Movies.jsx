import axios from "axios";
import { useQuery } from '@tanstack/react-query'
import { useEffect, useState } from "react";
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import InputBase from '@mui/material/InputBase';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import DirectionsIcon from '@mui/icons-material/Directions';
import Box from '@mui/material/Box';
import { useQueries } from '@tanstack/react-query';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
const Movies = () => {
    const [search, setSearch] = useState('');
    const [query, setQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [productList, setProductList] = useState([]);
    const style = {
        position: 'absolute',
        width: 1450,
        bgcolor: 'background.paper',
        border: '2px solid #000',
    };

    
    useEffect(() => {
       
        const timeout = setTimeout(() => {
            setQuery(search.trim()); 
        }, 500);
        return () => clearTimeout(timeout);
    }, [search]);

    
    const fetchProducts = async () => {
        let url = 'https://dummyjson.com/products';

        if  (query) {
            url = `https://dummyjson.com/products/search?q=${query}`;
        }

        const res = await axios.get(url);
        return res.data.products;
    };
    const fetchCategories = async () => {
        const res = await axios.get('https://dummyjson.com/products/category-list');
        return res.data;
    };
    
    //const { data = [], isLoading, error } = useQuery({
    //    queryKey: ['products', query],
    //    queryFn: fetchProducts,
    //    //enabled: !!query, // only run when query is non-empty
    //});

    
    //const {
    //    data: categories = [],
    //    isLoading: categoriesLoading,
    //    error: categoriesError
    //} = useQuery({
    //    queryKey: ['categories'],
    //    queryFn: fetchCategories,
    //});

   
    const handleInputChange = (e) => {
        setSearch(e.target.value);
    };
    const handleCategoryChange = (event) => {       
        setQuery('');
        setSelectedCategory(event.target.value);
       //setProductList('');
        //setQuery(event.target.value); 
    };

    const results = useQueries({
        queries: [
            {
                queryKey: ['products', query],
                queryFn: fetchProducts,
            },
            {
                queryKey: ['categories'],
                queryFn: fetchCategories,
            }
        ]
    });

    const [productsResult, categoriesResult] = results;
    const products = productsResult.data ?? [];
    
    const filteredProducts = products.filter(product => {
        const matchesSearch = product.title.toLowerCase().includes(query.toLowerCase());
        const matchesCategory = selectedCategory === '' || product.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });
    //setProductList(filtered);
    const categories = categoriesResult.data ?? [];

    const isLoading = productsResult.isLoading || categoriesResult.isLoading;
    const error = productsResult.error || categoriesResult.error;

    return (
        <Box sx={style}>
            
            <Paper
                component="form"
                sx={{ p: '2px 4px', display: 'flex', alignItems: 'center', width: 400, mb: 2 }}
                onSubmit={(e) => e.preventDefault()}
            >
                <IconButton sx={{ p: '10px' }} aria-label="menu">
                    <MenuIcon />
                </IconButton>
                <InputBase
                    sx={{ ml: 1, flex: 1 }}
                    placeholder="Search products"
                    value={search}
                    onChange={handleInputChange}
                    inputProps={{ 'aria-label': 'search products' }}
                />
                <IconButton type="submit" sx={{ p: '10px' }} aria-label="search">
                    <SearchIcon />
                </IconButton>
                <Divider sx={{ height: 28, m: 0.5 }} orientation="vertical" />
                <IconButton color="primary" sx={{ p: '10px' }} aria-label="directions">
                    <DirectionsIcon />
                </IconButton>
            </Paper>
            {categories.length > 0 && (
                <FormControl sx={{ minWidth: 200, mb: 2 }}>
                    <InputLabel id="category-label">Filter by Category</InputLabel>
                    <Select
                        labelId="category-label"
                        value={selectedCategory}
                        onChange={handleCategoryChange}
                        label="Filter by Category"
                    >
                        <MenuItem value="">All Categories</MenuItem>
                        {categories.map((cat, idx) => {
                            const categoryName = typeof cat === 'string' ? cat : String(cat);
                            return (
                                <MenuItem key={idx} value={categoryName}>
                                    {categoryName.charAt(0).toUpperCase() + categoryName.slice(1)}
                                </MenuItem>
                            );
                        })}
                    </Select>
                </FormControl>
            )}
           
            {isLoading && <p>Loading...</p>}
            {error && <p>Error: {error.message}</p>}
            {query && filteredProducts.length === 0 && <p>No products found</p>}

            
            {filteredProducts.length > 0 && (
                <TableContainer component={Paper}>
                    <Table sx={{ minWidth: 650 }} aria-label="products table">
                        <TableHead>
                            <TableRow>
                                <TableCell>Title</TableCell>
                                <TableCell align="right">Category</TableCell>
                                <TableCell align="right">Price</TableCell>
                                <TableCell align="right">Rating</TableCell>
                                <TableCell align="right">Stock</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {filteredProducts.map((item) => (
                                <TableRow key={item.id}>
                                    <TableCell>{item.title}</TableCell>
                                    <TableCell align="right">{item.category}</TableCell>
                                    <TableCell align="right">{item.price}</TableCell>
                                    <TableCell align="right">{item.rating}</TableCell>
                                    <TableCell align="right">{item.stock}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}
        </Box>
    );
};


export default Movies