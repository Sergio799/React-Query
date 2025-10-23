import express from 'express';

const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.send('Hello from the backend!');
});

app.get('/api/products', (req, res) => {
    const products = [
        { id: 1, name: 'matal', price: 100 },
        { id: 2, name: 'silver', price: 200 },
        { id: 3, name: 'gold', price: 300 },
    ];

    if (req.query.search) {
        const filterProducts = products.filter(product =>
            product.name.toLowerCase().includes(req.query.search.toLowerCase())
        );
        return res.send(filterProducts);
    }

    setTimeout(() => {
        res.send(products);
    }, 3000); // Simulate a delay of 2 seconds
});
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
}); 