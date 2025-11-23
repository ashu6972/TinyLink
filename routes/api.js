const express = require('express');
const Link = require('../models/Link');
const validate = require('../middleware/validateUrl');
const router = express.Router();


router.post('/links', validate, async (req, res) => {
try {
let { longUrl, code } = req.body;
    
// Generate random code if not provided
if (!code) {
code = Math.random().toString(36).substring(2, 8);
}

const exists = await Link.findOne({ code });


if (exists) return res.status(409).json({ error: 'Code already exists' });


const link = await Link.create({ longUrl, code });
res.json(link);
} catch (err) {
res.status(500).json({ error: 'Server Error' });
}
});


router.get('/links', async (req, res) => {
const links = await Link.find().sort({ createdAt: -1 });
res.json(links);
});


router.get('/links/:code', async (req, res) => {
const link = await Link.findOne({ code: req.params.code });
if (!link) return res.status(404).json({ error: 'Not found' });
res.json(link);
});


router.delete('/links/:code', async (req, res) => {
const link = await Link.findOneAndDelete({ code: req.params.code });
if (!link) return res.status(404).json({ error: 'Not found' });
res.json({ success: true });
});


module.exports = router;