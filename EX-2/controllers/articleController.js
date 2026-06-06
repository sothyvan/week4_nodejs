import { articles, journalists, categories } from '../models/data.js';

// Helper to generate new ID
const getNextId = (arr) => arr.length > 0 ? Math.max(...arr.map(a => a.id)) + 1 : 1;

// GET all articles
const getAllArticles = (req, res) => {
    res.status(200).json(articles);
};

// GET a single article by ID
const getArticleById = (req, res) => {
    const id = parseInt(req.params.id);
    const article = articles.find(a => a.id === id);
    if (!article){
        return res.status(404).json({error: 'Article not found!'});
    }
    res.status(200).json(article);
};

// Create a new article
const createArticle = (req,res) => {
    const { title, content, journalistId, categoryId } = req.body;
    if (!title || !content || !journalistId || !categoryId){
        return res.status(400).json({error: 'Missing required fields!'});
    }
    if (!journalists.find(j => j.id === journalistId)) {
        return res.status(400).json({error: 'Invalid journalistId!'});
    }
    if (!categories.find(c => c.id === categoryId)) {
        return res.status(400).json({error: 'Invalid categoryId!'});
    }
    const newArticle = {
        id: getNextId(articles),
        title,
        content,
        journalistId,
        categoryId
    }
    articles.push(newArticle);
    res.status(201).json(newArticle);
};

// Update an article by ID (update only provided fields)
const updateArticle = (req,res) => {
    const id = parseInt(req.params.id);
    const index = articles.findIndex(a => a.id === id);
    if (index === -1){
        return res.status(404).json({error: 'Article not found!'});
    }
    const { title, content, journalistId, categoryId } = req.body;
    if (journalistId && !journalists.find(j => j.id === journalistId)) {
        return res.status(400).json({error: 'Invalid journalistId!'});
    }
    if (categoryId && !categories.find(c => c.id === categoryId)) {
        return res.status(400).json({error: 'Invalid categoryId!'});
    }
    articles[index] = {
        ...articles[index],
        title: title || articles[index].title,
        content: content || articles[index].content,
        journalistId: journalistId || articles[index].journalistId,
        categoryId: categoryId || articles[index].categoryId
    };
    res.status(200).json(articles[index]);
}

// Delete an article by ID
const deleteArticle = (req,res) => {
    const id = parseInt(req.params.id);
    const index = articles.findIndex(a => a.id === id);
    if (index === -1) {
        return res.status(404).json({error: 'Article not found!'});
    }
    articles.splice(index, 1);
    res.status(204).send();
}

// Export all controller functions
export {
    getAllArticles,
    getArticleById,
    createArticle,
    updateArticle,
    deleteArticle
};