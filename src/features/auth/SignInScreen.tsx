import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';

import { toApiError } from '@/api/errors';
import { errorMessages } from '@/api/messages';
import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { Screen } from '@/components/Screen';
import { TextField } from '@/components/TextField';
import { useSession } from '@/store/session';

import { signIn } from './api';

export function SignInScreen() {
  const setTokens = useSession((s) => s.setTokens);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const mutation = useMutation({
    mutationFn: () => signIn(email.trim(), password),
    onSuccess: (tokens) => setTokens(tokens),
  });
  const error = mutation.error ? toApiError(mutation.error) : null;

  return (
    <Screen>
      <AppText variant="largeTitle">Sign in</AppText>
      <TextField
        label="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        autoComplete="email"
        keyboardType="email-address"
        textContentType="emailAddress"
        error={error?.fields.email}
      />
      <TextField
        label="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        autoComplete="current-password"
        textContentType="password"
        error={error?.fields.password}
      />
      {error ? (
        <AppText tone="error" role="alert">
          {error.code === 'unauthorized' ? 'Email or password is wrong.' : errorMessages[error.code]}
        </AppText>
      ) : null}
      <Button
        label="Sign in"
        testID="sign-in-submit"
        onPress={() => mutation.mutate()}
        loading={mutation.isPending}
        disabled={!email || !password}
      />
    </Screen>
  );
}
