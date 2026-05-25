import { Link } from 'gatsby';
import styled from 'styled-components';
import { buttonTypes } from '../../constants/buttonTypes';

export const ButtonStyles = styled(Link)`
  display: inline-block;
  cursor: pointer;
  outline: none;
  border: none;
  padding: 1.2rem 2.4rem;
  border-radius: 12px;
  font-size: 1.5rem;
  font-weight: 600;
  letter-spacing: 0.5px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  background: ${({ variant }) =>
    variant === buttonTypes.primary
      ? 'linear-gradient(135deg, var(--secondary) 0%, var(--primary) 100%)'
      : variant === buttonTypes.secondary
      ? 'var(--white)'
      : 'rgba(255, 255, 255, 0.03)'};
  border: ${({ variant }) =>
    variant === buttonTypes.outline ? '1px solid rgba(0, 229, 255, 0.4)' : '1px solid transparent'};
  color: ${({ variant }) =>
    variant === buttonTypes.secondary ? 'var(--black-1)' : 'var(--white)'};
  backdrop-filter: ${({ variant }) => (variant === buttonTypes.outline ? 'blur(10px)' : 'none')};
  box-shadow: ${({ variant }) =>
    variant === buttonTypes.primary ? '0 4px 14px 0 rgba(99, 102, 241, 0.39)' : 'none'};
  
  &:hover {
    transform: translateY(-2px) scale(1.02);
    border-color: ${({ variant }) =>
      variant === buttonTypes.outline ? 'var(--primary)' : 'transparent'};
    box-shadow: ${({ variant }) =>
      variant === buttonTypes.outline 
      ? '0 0 20px rgba(0, 229, 255, 0.2)' 
      : '0 6px 20px rgba(99, 102, 241, 0.6)'};
  }

  @media only screen and (max-width: 768px) {
    padding: 0.8rem 1.2rem;
    font-size: 1.4rem;
  }
`;