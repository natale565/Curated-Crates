import { gql } from '@apollo/client';

const BOX_FIELDS = gql`
  fragment BoxFields on SubscriptionBox {
    _id
    name
    description
    price
    shippingFrequency
    image
    items
  }
`;

export const QUERY_USER = gql`
  ${BOX_FIELDS}
  query user {
    user {
      _id
      email
      name
      orders {
        _id
        orderStatus
        createdAt
        subscriptionBoxes {
          ...BoxFields
        }
      }
    }
  }
`;

export const GET_SUBSCRIPTION_BOXES = gql`
  ${BOX_FIELDS}
  query getSubscriptionBoxes {
    getSubscriptionBoxes {
      ...BoxFields
    }
  }
`;
