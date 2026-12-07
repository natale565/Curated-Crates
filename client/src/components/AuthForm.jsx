import { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import PropTypes from 'prop-types';
import {
  Alert,
  Box,
  Button,
  Checkbox,
  Container,
  FormControlLabel,
  Link,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';

const REMEMBERED_EMAIL_KEY = 'email';

/**
 * Shared layout and state for the sign-in and sign-up forms.
 * `onSubmit` receives the field values and should resolve to a JWT.
 */
function AuthForm({ title, subtitle, fields, submitLabel, onSubmit, footer }) {
  const rememberedEmail = localStorage.getItem(REMEMBERED_EMAIL_KEY) || '';
  const [values, setValues] = useState(() =>
    Object.fromEntries(fields.map(({ name }) => [name, name === 'email' ? rememberedEmail : '']))
  );
  const [rememberMe, setRememberMe] = useState(Boolean(rememberedEmail));
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      if (rememberMe) localStorage.setItem(REMEMBERED_EMAIL_KEY, values.email);
      else localStorage.removeItem(REMEMBERED_EMAIL_KEY);
      await onSubmit(values);
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
      setSubmitting(false);
    }
  };

  return (
    <Container maxWidth="xs" sx={{ py: { xs: 6, md: 10 } }}>
      <Paper variant="outlined" sx={{ p: { xs: 3, sm: 5 } }}>
        <Typography variant="h4" component="h1">
          {title}
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 1, mb: 4 }}>
          {subtitle}
        </Typography>

        <Box component="form" onSubmit={handleSubmit}>
          <Stack spacing={2.5}>
            {error && <Alert severity="error">{error}</Alert>}
            {fields.map(({ name, ...props }, i) => (
              <TextField
                key={name}
                name={name}
                value={values[name]}
                onChange={handleChange}
                required
                autoFocus={i === 0 && !values[name]}
                {...props}
              />
            ))}
            <FormControlLabel
              control={<Checkbox checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} />}
              label="Remember my email"
            />
            <Button type="submit" variant="contained" size="large" disabled={submitting} fullWidth>
              {submitting ? 'Please wait…' : submitLabel}
            </Button>
          </Stack>
        </Box>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 3, textAlign: 'center' }}>
          {footer.text}{' '}
          <Link component={RouterLink} to={footer.to} color="secondary.main" fontWeight={600}>
            {footer.linkLabel}
          </Link>
        </Typography>
      </Paper>
    </Container>
  );
}

AuthForm.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
  fields: PropTypes.arrayOf(PropTypes.shape({ name: PropTypes.string.isRequired })).isRequired,
  submitLabel: PropTypes.string.isRequired,
  onSubmit: PropTypes.func.isRequired,
  footer: PropTypes.shape({
    text: PropTypes.string,
    to: PropTypes.string,
    linkLabel: PropTypes.string,
  }).isRequired,
};

export default AuthForm;
