'use strict';

const express = require('express');
const axios = require('axios');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// API Endpoint to get weather data
app.get('/api/weather', async (req, res) => {
    const { city } = req.query;
    const apiKey = 'YOUR_API_KEY';
    if (!city) {
        return res.status(400).send('City is required');
    }
    try {
        const response = await axios.get(`http://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
        res.json(response.data);
    } catch (error) {
        res.status(500).send('Error fetching weather data');
    }
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
