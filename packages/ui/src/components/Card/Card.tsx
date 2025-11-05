'use client';

import { Card as MuiCard, CardProps as MuiCardProps } from '@mui/material';
import styled from 'styled-components';

export interface CardProps extends MuiCardProps {
  hoverable?: boolean;
}

const StyledCard = styled(MuiCard)<{ hoverable?: boolean }>`
  ${({ hoverable }) =>
    hoverable &&
    `
    transition: all 0.3s ease-in-out;
    cursor: pointer;

    &:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 24px rgba(0,0,0,0.15);
    }
  `}
`;

export const Card = ({ children, hoverable, ...props }: CardProps) => {
  return (
    <StyledCard hoverable={hoverable} {...props}>
      {children}
    </StyledCard>
  );
};

