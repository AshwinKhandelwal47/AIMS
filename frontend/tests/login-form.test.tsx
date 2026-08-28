import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { LoginForm } from '@/components/login-form';

jest.mock('next/navigation', () => ({ useRouter: jest.fn() }));

jest.mock('axios');
const mockedAxios = axios;

test('shows default error message when login fails', async () => {
  (useRouter as jest.Mock).mockReturnValue({ push: jest.fn() });
  mockedAxios.post.mockRejectedValueOnce(new Error('Network error'));
  render(<LoginForm />);

  await userEvent.type(screen.getByLabelText(/email/i), 'fake@example.com');
  await userEvent.click(screen.getByRole('button', { name: /get otp/i }));

  await waitFor(() => expect(mockedAxios.post).toHaveBeenCalledTimes(1));
  await waitFor(() => expect(screen.getByText(/an error occurred/i)).toBeInTheDocument());
});
