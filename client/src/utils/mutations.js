import { gql } from '@apollo/client';

export const REGISTER = gql`
  mutation register($name: String!, $email: String!, $password: String!) {
    register(name: $name, email: $email, password: $password) {
      token
      user {
        _id
      }
    }
  }
`;

export const LOGIN = gql`
  mutation login($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      token
      user {
        _id
      }
    }
  }
`;

export const ADD_ORDER = gql`
  mutation addOrder($subscriptionBoxes: [ID]!) {
    addOrder(subscriptionBoxes: $subscriptionBoxes) {
      _id
      subscriptionBoxes {
        _id
      }
    }
  }
`;

export const UPDATE_ORDER_STATUS = gql`
  mutation updateOrderStatus($id: ID!, $status: String!) {
    updateOrderStatus(id: $id, status: $status) {
      _id
      orderStatus
    }
  }
`;

export const CHECKOUT = gql`
  mutation checkout($subscriptionBoxes: [SubscriptionBoxInput]) {
    checkout(subscriptionBoxes: $subscriptionBoxes) {
      session
      url
    }
  }
`;
