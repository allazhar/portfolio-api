const express = require('express');
const profileRoutes = require('./routes/profileRoutes');
const errorHandler = require('./middleware/errorHandler');
const requestLogger = require('./middleware/requestLogger');

const app = express();
app.use(express.json());
app.use(requestLogger);

app.get('/', (req, res) => {
    res.status(200).json({message: 'Portfolio API is running.'});
});

app.use('/api/profiles', profileRoutes);

app.use((req, res) => {
    res.status(404).json({
        error: "Not found",
        message: `Route ${req.method} ${req.originalUrl} does not exist`
    });
});

app.use(errorHandler);

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
})