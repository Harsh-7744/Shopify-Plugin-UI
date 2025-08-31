import React, { useState } from 'react';
import { Modal, TextField, Box, InlineStack, Text } from '@shopify/polaris';

export default function LoginModal({ open, onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function validateAndLogin() {
    if (!email.includes('@')) {
      setError('Please enter a valid email.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setError('');
    onLogin?.();
  }

  return (
    <Modal
      open={open}
      onClose={() => {}}
      title="Login"
      primaryAction={{ content: 'Login', onAction: validateAndLogin }}
    >
      <Modal.Section>
        <Box paddingBlockEnd="300">
          <TextField
            label="Email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={setEmail}
          />
        </Box>
        <Box paddingBlockEnd="300">
          <TextField
            label="Password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={setPassword}
          />
        </Box>
        {error && (
          <InlineStack>
            <Text tone="critical">{error}</Text>
          </InlineStack>
        )}
      </Modal.Section>
    </Modal>
  );
}
