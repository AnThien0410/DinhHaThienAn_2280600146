let products = [
    { id: 1, name: "iPhone 15", price: 20000000, category: "Phone" },
    { id: 2, name: "MacBook M3", price: 30000000, category: "Laptop" }
];

export const getProducts = (req, res) => {
    res.json(products);
};

export const createProduct = (req, res) => {
    const newProduct = { id: Date.now(), ...req.body };
    products.push(newProduct);
    res.status(201).json(newProduct);
};

export const deleteProduct = (req, res) => {
    products = products.filter(p => p.id !== parseInt(req.params.id));
    res.json({ message: "Deleted" });
};