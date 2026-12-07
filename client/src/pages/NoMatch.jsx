import { Link as RouterLink } from 'react-router-dom';
import { Button, Container, Typography } from '@mui/material';

function NoMatch() {
  return (
    <Container maxWidth="sm" sx={{ py: { xs: 10, md: 16 }, textAlign: 'center' }}>
      <Typography variant="overline" color="secondary.main">
        404
      </Typography>
      <Typography variant="h3" component="h1" sx={{ mt: 1 }}>
        We couldn&apos;t find that page
      </Typography>
      <Typography color="text.secondary" sx={{ mt: 2 }}>
        The link may be broken, or the page may have moved.
      </Typography>
      <Button component={RouterLink} to="/" variant="contained" size="large" sx={{ mt: 4 }}>
        Back to the shop
      </Button>
    </Container>
  );
}

export default NoMatch;
