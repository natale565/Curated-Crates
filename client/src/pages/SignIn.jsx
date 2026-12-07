import { useMutation } from '@apollo/client';
import AuthForm from '../components/AuthForm';
import { LOGIN } from '../utils/mutations';
import Auth from '../utils/auth';

const FIELDS = [
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'password', label: 'Password', type: 'password', autoComplete: 'current-password' },
];

function SignIn() {
  const [login] = useMutation(LOGIN);

  const handleSubmit = async ({ email, password }) => {
    try {
      const { data } = await login({ variables: { email, password } });
      Auth.login(data.login.token);
    } catch {
      throw new Error('That email and password combination did not match.');
    }
  };

  return (
    <AuthForm
      title="Welcome back"
      subtitle="Sign in to manage your subscriptions."
      fields={FIELDS}
      submitLabel="Sign in"
      onSubmit={handleSubmit}
      footer={{ text: 'New to Curated Crates?', to: '/signup', linkLabel: 'Create an account' }}
    />
  );
}

export default SignIn;
