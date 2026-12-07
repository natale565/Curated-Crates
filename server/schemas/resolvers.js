const Stripe = require('stripe');
const { User, SubscriptionBox, Order, Review } = require('../models');
const { signToken, AuthenticationError } = require('../utils/auth');

let stripeClient = null;
function getStripe() {
  if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error('Checkout is unavailable: STRIPE_SECRET_KEY is not configured.');
  }
  stripeClient ??= new Stripe(process.env.STRIPE_SECRET_KEY);
  return stripeClient;
}

function requireUser(context) {
  if (!context.user) throw AuthenticationError;
  return context.user;
}

const populateOrderBoxes = { path: 'orders.subscriptionBoxes', model: 'SubscriptionBox' };

const resolvers = {
  Query: {
    user: async (parent, args, context) => {
      const { _id } = requireUser(context);
      return User.findById(_id).populate(populateOrderBoxes);
    },

    getSubscriptionBoxes: async () => SubscriptionBox.find(),

    getSubscriptionBox: async (parent, { _id }) => SubscriptionBox.findById(_id),

    order: async (parent, { _id }, context) => {
      const user = await User.findById(requireUser(context)._id).populate(populateOrderBoxes);
      return user.orders.id(_id);
    },

    reviews: async (parent, { boxId }) => Review.find({ box: boxId }).populate('user'),
  },

  Mutation: {
    register: async (parent, { name, email, password }) => {
      if (await User.findOne({ email })) {
        throw new Error('An account with that email already exists.');
      }
      const user = await User.create({ name, email, password });
      return { token: signToken(user), user };
    },

    login: async (parent, { email, password }) => {
      const user = await User.findOne({ email });
      if (!user || !(await user.isCorrectPassword(password))) {
        throw AuthenticationError;
      }
      return { token: signToken(user), user };
    },

    addSubscriptionBox: async (parent, args) => SubscriptionBox.create(args),

    updateSubscriptionBox: async (parent, { id, ...updates }) =>
      SubscriptionBox.findByIdAndUpdate(id, updates, { new: true }),

    deleteSubscriptionBox: async (parent, { id }) => {
      await SubscriptionBox.findByIdAndDelete(id);
      return true;
    },

    addOrder: async (parent, { subscriptionBoxes }, context) => {
      const { _id: userId } = requireUser(context);
      const order = await Order.create({ subscriptionBoxes, user: userId });

      await User.findByIdAndUpdate(userId, { $push: { orders: order } });

      return Order.findById(order._id).populate('subscriptionBoxes');
    },

    // Orders are stored on the user document, so update the embedded copy
    // (which the dashboard reads) as well as the Order collection.
    updateOrderStatus: async (parent, { id, status }, context) => {
      const { _id: userId } = requireUser(context);

      const user = await User.findOneAndUpdate(
        { _id: userId, 'orders._id': id },
        { $set: { 'orders.$.orderStatus': status } },
        { new: true }
      );
      await Order.findByIdAndUpdate(id, { orderStatus: status });

      return user?.orders.id(id) ?? null;
    },

    addReview: async (parent, { boxId, rating, content }, context) => {
      const { _id: userId } = requireUser(context);
      return Review.create({ user: userId, box: boxId, rating, content });
    },

    checkout: async (parent, { subscriptionBoxes }, context) => {
      requireUser(context);
      const origin = new URL(context.headers.referer).origin;

      const line_items = subscriptionBoxes.map((box) => ({
        price_data: {
          currency: 'usd',
          product_data: {
            name: box.name,
            description: box.description,
            images: [`${origin}/images/${box.image}`],
          },
          unit_amount: Math.round(box.price * 100),
        },
        quantity: box.purchaseQuantity,
      }));

      const session = await getStripe().checkout.sessions.create({
        payment_method_types: ['card'],
        line_items,
        mode: 'payment',
        success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${origin}/`,
      });

      return { session: session.id, url: session.url };
    },
  },
};

module.exports = resolvers;
