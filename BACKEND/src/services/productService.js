const fs = require('fs');
const path = require('path');
const dataPath = path.join(__dirname, '../../data/products.json');

const readData = () => JSON.parse(fs.readFileSync(dataPath, 'utf8'));
const writeData = (data) => fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));

exports.findAll = (query) => {
    let products = readData();
    const { category, search } = query;
    if (category) products = products.filter(p => p.category === category);
    if (search) products = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
    return products;
};

exports.findById = (id) => readData().find(p => p.id === parseInt(id));

exports.create = (data) => {
    const products = readData();
    const newProduct = { id: Date.now(), ...data };
    products.push(newProduct);
    writeData(products);
    return newProduct;
};

exports.update = (id, data) => {
    const products = readData();
    const index = products.findIndex(p => p.id === parseInt(id));
    if (index === -1) return null;
    products[index] = { ...products[index], ...data };
    writeData(products);
    return products[index];
};

exports.remove = (id) => {
    const products = readData();
    const newProducts = products.filter(p => p.id !== parseInt(id));
    writeData(newProducts);
    return true;
};