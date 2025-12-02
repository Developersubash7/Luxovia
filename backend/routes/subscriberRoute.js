const express = require('express');
const Subscriber=require('../models/subscriber')
// Create the router for subscriberRoute
const subscriberRoute = express.Router();

// POST route to subscribe a new email
subscriberRoute.post('/subscribe', async (req, res) => {
    try {
        const { email } = req.body;

        // Basic validation (you can add more robust validation with libraries like Joi or express-validator)
        if (!email || !email.includes('@')) {
            return res.status(400).json({ message: 'Valid email is required' });
        }

        // Check if subscriber already exists
        const existingSubscriber = await Subscriber.findOne({ email: email.toLowerCase() });
        if (existingSubscriber) {
            return res.status(400).json({ message: 'Email already subscribed' });
        }

        // Create and save the new subscriber
        const subscriber = new Subscriber({ email });
        await subscriber.save();

        res.status(201).json({ message: 'Subscribed successfully', subscriber });
    } catch (error) {
        // Handle other errors (e.g., database issues)
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

// // Optional: GET route to retrieve all subscribers (for admin purposes, add authentication in production)
// subscriberRoute.get('/subscribers', async (req, res) => {
//     try {
//         const subscribers = await Subscriber.find({});
//         res.status(200).json(subscribers);
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({ message: 'Server error' });
//     }
// });

module.exports = subscriberRoute;
