const { Schema, model }= require('mongoose');

const subscriptionBoxSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    shippingFrequency: {
        type: String,
        enum: ['weekly', 'monthly', 'quarterly'],
        default: 'monthly'
    },
    image: { 
        type: String
    },
    items: [String]
});

const SubscriptionBox = model('SubscriptionBox', subscriptionBoxSchema);
module.exports = SubscriptionBox;