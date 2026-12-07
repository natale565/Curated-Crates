import { Link as RouterLink, Navigate } from 'react-router-dom';
import PropTypes from 'prop-types';
import { useMutation, useQuery } from '@apollo/client';
import {
  Alert,
  Box,
  Button,
  Card,
  Chip,
  CircularProgress,
  Container,
  Stack,
  Typography,
} from '@mui/material';
import PageHeader from '../components/PageHeader';
import { QUERY_USER } from '../utils/queries';
import { UPDATE_ORDER_STATUS } from '../utils/mutations';
import { capitalize, formatPrice } from '../utils/helpers';
import Auth from '../utils/auth';

function formatDate(value) {
  const date = new Date(Number(value) || value);
  return Number.isNaN(date.getTime())
    ? ''
    : date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function OrderCard({ order }) {
  const [updateOrderStatus, { loading }] = useMutation(UPDATE_ORDER_STATUS);
  const active = order.orderStatus === 'active';

  const toggleStatus = () =>
    updateOrderStatus({ variables: { id: order._id, status: active ? 'inactive' : 'active' } });

  return (
    <Card sx={{ p: { xs: 2, sm: 3 } }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }} spacing={2}>
        <Box>
          <Typography variant="body2" color="text.secondary">
            Ordered {formatDate(order.createdAt)}
          </Typography>
          <Chip
            size="small"
            label={capitalize(order.orderStatus)}
            color={active ? 'success' : 'default'}
            variant={active ? 'filled' : 'outlined'}
            sx={{ mt: 0.5 }}
          />
        </Box>
        <Button variant={active ? 'outlined' : 'contained'} color={active ? 'error' : 'primary'} onClick={toggleStatus} disabled={loading}>
          {active ? 'Pause subscription' : 'Reactivate'}
        </Button>
      </Stack>

      <Stack spacing={2}>
        {order.subscriptionBoxes.map((box) => (
          <Stack key={box._id} direction="row" spacing={2} alignItems="center" sx={{ opacity: active ? 1 : 0.6 }}>
            <Box
              component="img"
              src={`/images/${box.image}`}
              alt=""
              sx={{ width: 72, height: 72, borderRadius: 2, objectFit: 'cover', flexShrink: 0 }}
            />
            <Box sx={{ flexGrow: 1, minWidth: 0 }}>
              <Typography fontWeight={600}>{box.name}</Typography>
              <Typography variant="body2" color="text.secondary" noWrap>
                {box.description}
              </Typography>
            </Box>
            <Box sx={{ textAlign: 'right' }}>
              <Typography fontWeight={600}>{formatPrice(box.price)}</Typography>
              <Typography variant="body2" color="text.secondary">
                {capitalize(box.shippingFrequency)}
              </Typography>
            </Box>
          </Stack>
        ))}
      </Stack>
    </Card>
  );
}

OrderCard.propTypes = {
  order: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    orderStatus: PropTypes.string,
    createdAt: PropTypes.string,
    subscriptionBoxes: PropTypes.arrayOf(PropTypes.object),
  }).isRequired,
};

function Dash() {
  const loggedIn = Auth.loggedIn();
  const { data, loading, error } = useQuery(QUERY_USER, { skip: !loggedIn });

  if (!loggedIn) return <Navigate to="/signin" replace />;

  const user = data?.user;
  const orders = [...(user?.orders ?? [])].reverse();

  return (
    <Container maxWidth="md" sx={{ py: { xs: 6, md: 10 } }}>
      <PageHeader
        eyebrow="Your account"
        title={user ? `Welcome back, ${user.name.split(' ')[0]}` : 'Your orders'}
        subtitle="Pause or reactivate any of your subscriptions below."
      />

      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
          <CircularProgress color="secondary" />
        </Box>
      )}

      {error && <Alert severity="error">We couldn&apos;t load your orders. Please sign in again.</Alert>}

      {user && !orders.length && (
        <Box sx={{ textAlign: 'center', py: 6 }}>
          <Typography color="text.secondary" sx={{ mb: 3 }}>
            You don&apos;t have any orders yet.
          </Typography>
          <Button component={RouterLink} to="/" variant="contained">
            Browse the boxes
          </Button>
        </Box>
      )}

      <Stack spacing={3}>
        {orders.map((order) => (
          <OrderCard key={order._id} order={order} />
        ))}
      </Stack>
    </Container>
  );
}

export default Dash;
