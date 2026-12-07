import { createContext, useContext, useReducer } from 'react';
import PropTypes from 'prop-types';
import { reducer, initialState } from './reducers';

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const store = useReducer(reducer, initialState);
  return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>;
}

StoreProvider.propTypes = { children: PropTypes.node };

// eslint-disable-next-line react-refresh/only-export-components
export function useStoreContext() {
  return useContext(StoreContext);
}
