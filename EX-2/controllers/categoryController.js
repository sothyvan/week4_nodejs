import { categories } from '../models/data.js';

const getNextId = (arr) => arr.length > 0 ? Math.max(...arr.map(c => c.id)) + 1 : 1;

const getAllCategories = (req, res) => {
    res.status(200).json(categories);
};

const getCategoryByID = (req, res) => {
    const id = parseInt(req.params.id);
    const category = categories.find(c => c.id === id);
    if (!category) {
        return res.status(404).json({ error: 'Category not found!' });
    }
    res.status(200).json(category);
};

const createCategory = (req, res) => {
    const { name } = req.body;
    if (!name) {
        return res.status(400).json({ error: 'Missing required field!' });
    }
    const newCategory = {
        id: getNextId(categories),
        name: name
    };
    categories.push(newCategory);
    res.status(201).json(newCategory);
};

const updateCategory = (req, res) => {
    const id = parseInt(req.params.id);
    const index = categories.findIndex(c => c.id === id);
    if (index === -1) {
        return res.status(404).json({ error: 'Category not found!' });
    }
    const { name } = req.body;
    categories[index] = {
        ...categories[index],
        name: name || categories[index].name
    };
    res.status(200).json(categories[index]);
};

const deleteCategory = (req, res) => {
    const id = parseInt(req.params.id);
    const index = categories.findIndex(c => c.id === id);
    if (index === -1) {
        return res.status(404).json({ error: 'Category not found!' });
    }
    categories.splice(index, 1);
    res.status(204).send();
};

export {
    getAllCategories,
    getCategoryByID,
    createCategory,
    updateCategory,
    deleteCategory
};