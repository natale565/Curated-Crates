import { useMutation } from '@apollo/client';
import AuthForm from '../components/AuthForm';
import { REGISTER } from '../utils/mutations';
import Auth from '../utils/auth';

const MIN_PASSWORD_LENGTH = 8;

const FIELDS = [
  { name: 'name', label: 'Name', autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  {
    name: 'password',
    label: 'Password',
    type: 'password',
    autoComplete: 'new-password',
    helperText: `At least ${MIN_PASSWORD_LENGTH} characters`,
    inputProps: { minLength: MIN_PASSWORD_LENGTH },
  },
];

function SignUp() {
  const [register] = useMutation(REGISTER);

  const handleSubmit = async (variables) => {
    const { data } = await register({ variables });
    Auth.login(data.register.token);
  };

  return (
    <AuthForm
      title="Create your account"
      subtitle="Start your first subscription in minutes."
      fields={FIELDS}
      submitLabel="Create account"
      onSubmit={handleSubmit}
      footer={{ text: 'Already have an account?', to: '/signin', linkLabel: 'Sign in' }}
    />
  );
}

export default SignUp;
