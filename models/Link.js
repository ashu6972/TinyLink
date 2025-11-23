const mongoose = require('mongoose');


const LinkSchema = new mongoose.Schema({
code: { type: String, required: true, unique: true },
longUrl: { type: String, required: true },
clicks: { type: Number, default: 0 },
lastClicked: { type: Date, default: null },
}, { timestamps: true });


module.exports = mongoose.model('Link', LinkSchema);