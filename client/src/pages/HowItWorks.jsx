import { Link as RouterLink } from 'react-router-dom';
import { Box, Button, Container, Grid2 as Grid, Typography } from '@mui/material';
import PageHeader from '../components/PageHeader';
import { STEPS } from './howItWorksSteps';

function HowItWorks() {
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
      <PageHeader
        eyebrow="How it works"
        title="Carefully selected items that fit your interests"
        subtitle="Getting started takes a couple of minutes. Here's what to expect."
      />

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 6, md: 10 } }}>
        {STEPS.map((step, i) => (
          <Grid
            key={step.title}
            container
            spacing={{ xs: 3, md: 8 }}
            alignItems="center"
            direction={{ xs: 'column', md: i % 2 ? 'row-reverse' : 'row' }}
          >
            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                component="img"
                src={step.image}
                alt=""
                sx={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', borderRadius: 4 }}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography variant="overline" color="secondary.main">
                Step {i + 1}
              </Typography>
              <Typography variant="h4" component="h2" sx={{ mt: 1 }}>
                {step.title}
              </Typography>
              <Typography color="text.secondary" sx={{ mt: 2, fontSize: '1.1rem' }}>
                {step.body}
              </Typography>
            </Grid>
          </Grid>
        ))}
      </Box>

      <Box sx={{ textAlign: 'center', mt: { xs: 8, md: 12 } }}>
        <Button component={RouterLink} to="/" variant="contained" size="large">
          Browse the boxes
        </Button>
      </Box>
    </Container>
  );
}

export default HowItWorks;
