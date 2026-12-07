import { useEffect } from 'react';
import { useQuery } from '@apollo/client';
import { Alert, Box, Grid2 as Grid, Skeleton } from '@mui/material';
import ProductCard from './ProductCard';
import { useStoreContext } from '../utils/GlobalState';
import { GET_SUBSCRIPTION_BOXES } from '../utils/queries';
import { UPDATE_PRODUCTS } from '../utils/actions';
import { idbPromise } from '../utils/helpers';

const gridSize = { xs: 12, sm: 6, md: 4 };

function ProductList() {
  const [{ subscriptionBoxes }, dispatch] = useStoreContext();
  const { loading, data } = useQuery(GET_SUBSCRIPTION_BOXES);

  useEffect(() => {
    if (data) {
      dispatch({ type: UPDATE_PRODUCTS, subscriptionBoxes: data.getSubscriptionBoxes });
      data.getSubscriptionBoxes.forEach((box) => idbPromise('SubscriptionBox', 'put', box));
    } else if (!loading) {
      // Offline or API error: fall back to the last list we cached.
      idbPromise('SubscriptionBox', 'get').then((cached) =>
        dispatch({ type: UPDATE_PRODUCTS, subscriptionBoxes: cached })
      );
    }
  }, [data, loading, dispatch]);

  if (loading && !subscriptionBoxes.length) {
    return (
      <Grid container spacing={3}>
        {Array.from({ length: 6 }, (_, i) => (
          <Grid key={i} size={gridSize}>
            <Skeleton variant="rounded" height={460} />
          </Grid>
        ))}
      </Grid>
    );
  }

  if (!subscriptionBoxes.length) {
    return (
      <Box sx={{ maxWidth: 480, mx: 'auto' }}>
        <Alert severity="info">No boxes are available right now. Check back soon!</Alert>
      </Box>
    );
  }

  return (
    <Grid container spacing={3}>
      {subscriptionBoxes.map((box) => (
        <Grid key={box._id} size={gridSize}>
          <ProductCard box={box} />
        </Grid>
      ))}
    </Grid>
  );
}

export default ProductList;
