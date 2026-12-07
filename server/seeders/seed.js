const mongoose = require('mongoose');
const { connectDB } = require('../config/connections');
const { User, SubscriptionBox, Order, Review } = require('../models');
const { users, subscriptionBoxes, orders, reviews } = require('./data');

async function seedDatabase() {
  try {
    await connectDB();
    console.log('Database connected.');

    await Promise.all([
      User.deleteMany({}),
      SubscriptionBox.deleteMany({}),
      Order.deleteMany({}),
      Review.deleteMany({}),
    ]);

    // User.create runs the pre-save hook, which hashes each password.
    const savedUsers = await User.create(users);
    const savedBoxes = await SubscriptionBox.insertMany(subscriptionBoxes);

    for (const { userIndex, boxIndex, ...details } of orders) {
      const user = savedUsers[userIndex];
      const order = await Order.create({
        ...details,
        user: user._id,
        subscriptionBoxes: [savedBoxes[boxIndex]._id],
      });
      await User.findByIdAndUpdate(user._id, { $push: { orders: order } });
    }

    await Review.insertMany(
      reviews.map(({ userIndex, boxIndex, ...review }) => ({
        ...review,
        user: savedUsers[userIndex]._id,
        box: savedBoxes[boxIndex]._id,
      }))
    );

    console.log(
      `Seeded ${savedUsers.length} users, ${savedBoxes.length} boxes, ${orders.length} orders, ${reviews.length} reviews.`
    );
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
}

seedDatabase();
