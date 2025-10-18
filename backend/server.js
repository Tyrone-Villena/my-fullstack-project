const express = require('express');
// 🚨 MISSING LINE: You must require the cors module
const cors = require('cors'); 

const app = express();
const port = 5000;

// Now 'cors' is defined and can be used
app.use(cors()); 
app.use(express.json());

// A simple API route
app.get('/api/status', (req, res) => {
    res.json({ 
        status: 'OK', 
        message: 'Express API is running and healthy!',
        port: port
    });
});

app.listen(port, () => {
    console.log(`🚀 Backend listening on port ${port}`);
});