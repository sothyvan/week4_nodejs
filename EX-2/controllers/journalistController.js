import { journalists } from '../models/data.js';

const getNextId = (arr) => arr.length > 0 ? Math.max(...arr.map(j => j.id)) + 1 : 1;

const getAllJournalists = (req, res) => {
    res.status(200).json(journalists);
};

const getJournalistByID = (req, res) => {
    const id = parseInt(req.params.id);
    const journalist = journalists.find(j => j.id === id);
    if (!journalist) {
    return res.status(404).json({ error: 'Journalist not found!' });
    }
    res.status(200).json(journalist);
};

const createJournalist = (req, res) => {
    const { name, email } = req.body;
    if (!name || !email) {
        return res.status(400).json({ error: 'Missing required fields!' });
    }
    const newJournalist = {
        id: getNextId(journalists),
        name: name,
        email: email
    };
    journalists.push(newJournalist);
    res.status(201).json(newJournalist);
};

const updateJournalist = (req, res) => {
    const id = parseInt(req.params.id);
    const index = journalists.findIndex(j => j.id === id);
    if (index === -1) {
        return res.status(404).json({ error: 'Journalist not found!' });
    }
    const { name, email } = req.body;
    journalists[index] = {
        ...journalists[index],
        name: name || journalists[index].name,
        email: email || journalists[index].email
    };
    res.status(200).json(journalists[index]);
};

const deleteJournalist = (req, res) => {
    const id = parseInt(req.params.id);
    const index = journalists.findIndex(j => j.id === id);
    if (index === -1) {
        return res.status(404).json({ error: 'Journalist not found!' });
    }
    journalists.splice(index, 1);
    res.status(204).send();
};

export {
    getAllJournalists,
    getJournalistByID,
    createJournalist,
    updateJournalist,
    deleteJournalist
};