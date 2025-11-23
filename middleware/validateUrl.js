module.exports = (req, res, next) => {
const { longUrl, code } = req.body;


const urlRegex = /^(https?:\/\/)[\w.-]+(?:\.[\w\.-]+)+(?:[\w\-\._~:\/?#\[\]@!$&'()*+,;=.]+)?$/;
if (!urlRegex.test(longUrl)) {
return res.status(400).json({ error: 'Invalid URL' });
}


if (code && code.trim() !== '') {
if (code.length < 3 || code.length > 20) {
return res.status(400).json({ error: 'Code must be 3-20 characters' });
}
}


next();
};