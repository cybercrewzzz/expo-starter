import { QueryClientProvider } from '@tanstack/react-query';
import { render, screen, userEvent } from '@testing-library/react-native';
import type { ReactNode } from 'react';

import { api } from '@/api/client';
import { ApiError } from '@/api/errors';
import { createQueryClient } from '@/api/queryClient';
import { useSession } from '@/store/session';

import { SignInScreen } from './SignInScreen';

// The network is mocked at the API client, never inside the component.
const post = jest.spyOn(api, 'post');

let queryClient = createQueryClient();

function wrapper({ children }: { children: ReactNode }) {
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}

async function fillIn(email: string, password: string) {
  const user = userEvent.setup();
  await user.type(screen.getByLabelText('Email'), email);
  await user.type(screen.getByLabelText('Password'), password);
  await user.press(screen.getByRole('button', { name: 'Sign in' }));
}

beforeEach(async () => {
  post.mockReset();
  queryClient = createQueryClient();
  await useSession.getState().signOut();
});

afterEach(() => queryClient.clear());

test('signs in and stores the session', async () => {
  post.mockResolvedValue({ data: { accessToken: 'a1', refreshToken: 'r1' } });
  await render(<SignInScreen />, { wrapper });

  await fillIn('qa@example.com', 'correct horse');

  expect(post).toHaveBeenCalledWith('/auth/login', { email: 'qa@example.com', password: 'correct horse' });
  expect(useSession.getState().status).toBe('signedIn');
});

test('says so when the password is wrong', async () => {
  post.mockRejectedValue(new ApiError(401, 'unauthorized', 'Unauthorized'));
  await render(<SignInScreen />, { wrapper });

  await fillIn('qa@example.com', 'wrong');

  expect(await screen.findByText('Email or password is wrong.')).toBeOnTheScreen();
  expect(useSession.getState().status).toBe('signedOut');
});

test('shows a schema mismatch as a friendly message, not a crash', async () => {
  jest.spyOn(console, 'warn').mockImplementation(() => {}); // the schema warning is expected here
  post.mockResolvedValue({ data: { token: 'unexpected shape' } });
  await render(<SignInScreen />, { wrapper });

  await fillIn('qa@example.com', 'correct horse');

  expect(await screen.findByText(/Please update the app/)).toBeOnTheScreen();
});

test('keeps the button disabled until both fields are filled', async () => {
  await render(<SignInScreen />, { wrapper });
  expect(screen.getByRole('button', { name: 'Sign in' })).toBeDisabled();
});
