'use client';

import { Box, CircularProgress, Typography } from '@mui/material';
import styled from 'styled-components';

export interface LoadingProps {
  message?: string;
  fullscreen?: boolean;
}

const LoadingContainer = styled(Box)<{ fullscreen?: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  min-height: ${({ fullscreen }) => (fullscreen ? '100vh' : '400px')};
`;

export const Loading = ({ message = 'Loading...', fullscreen = false }: LoadingProps) => {
  return (
    <LoadingContainer fullscreen={fullscreen}>
      <CircularProgress size={40} />
      {message && (
        <Typography variant="body1" color="text.secondary">
          {message}
        </Typography>
      )}
    </LoadingContainer>
  );
};

