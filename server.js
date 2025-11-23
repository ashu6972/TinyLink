require('dotenv').config();
const express = require('express');
const path = require('path');
const morgan = require('morgan');
const expressLayouts = require('express-ejs-layouts');
const connectDB = require('./config/db');
const apiRoutes = require('./routes/api');
const webRoutes = require('./routes/web');
const errorHandler = require('./middleware/errorHandler');


const app = express();
connectDB();


app.use(expressLayouts);
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.set('layout', 'layouts/layout');
app.use(express.static(path.join(__dirname, 'public')));


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));


app.get('/healthz', (req, res) => {
res.status(200).json({ ok: true, version: '1.0' });
});


app.use('/api', apiRoutes);
app.use('/', webRoutes);


app.use(errorHandler);


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Server running on ' + PORT));