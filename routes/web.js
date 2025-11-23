const express = require('express');
const Link = require('../models/Link');
const router = express.Router();


router.get('/', async (req, res) => {
const links = await Link.find().sort({ createdAt: -1 });
res.render('pages/index', { links });
});


router.get('/code/:code', async (req, res) => {
const link = await Link.findOne({ code: req.params.code });
if (!link) return res.render('pages/404');
res.render('pages/stats', { link });
});


router.get('/:code', async (req, res) => {
const link = await Link.findOne({ code: req.params.code });
if (!link) return res.status(404).render('pages/404');


link.clicks++;
link.lastClicked = new Date();
await link.save();


res.redirect(link.longUrl);
});


module.exports = router;