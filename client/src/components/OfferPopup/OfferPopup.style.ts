import styled from 'styled-components';
import { breakpoints, CTAButton } from '../../layouts/AppLayout.style';
import { easeOut, canHover } from '../../styles/animations';

// A small card in the bottom-left corner, clear of the WhatsApp bubble on the
// right. It never covers the page, so visitors can keep reading around it. On
// phones it spans the width and sits above the bubble.
export const PopupCard = styled.aside<{ $visible: boolean }>`
  position: fixed;
  left: 1rem;
  right: 1rem;
  bottom: calc(5.5rem + env(safe-area-inset-bottom));
  z-index: 1001;
  padding: 1.5rem 1.25rem 1.25rem;
  border-radius: 1.5rem;
  background: rgb(17 17 17 / 92%);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  color: #fff;
  box-shadow: 0 24px 60px -20px rgb(0 0 0 / 80%);
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transform: ${({ $visible }) => ($visible ? 'none' : 'translateY(1.25rem) scale(0.98)')};
  pointer-events: ${({ $visible }) => ($visible ? 'auto' : 'none')};
  transition: opacity 400ms ease, transform 600ms ${easeOut};

  /* The same gradient edge as the pricing cards */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    padding: 2px;
    border-radius: inherit;
    background: linear-gradient(135deg, #8e44f3, #a084ff, #d2b4ff);
    -webkit-mask:
      linear-gradient(#fff 0 0) content-box,
      linear-gradient(#fff 0 0);
    -webkit-mask-composite: destination-out;
    mask-composite: exclude;
    pointer-events: none;
  }

  @media (min-width: ${breakpoints.sm}) {
    right: auto;
    width: 22.5rem;
  }

  @media (min-width: ${breakpoints.md}) {
    left: 1.5rem;
    bottom: 1.5rem;
    padding: 1.75rem 1.75rem 1.5rem;
  }

  @media (min-width: ${breakpoints.xl}) {
    width: 26rem;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: opacity 200ms ease;
    transform: none;
  }
`;

export const PopupBadge = styled.span`
  display: inline-block;
  padding: 0.25rem 0.625rem;
  border-radius: 999px;
  background: linear-gradient(135deg, #a084ff, #f780ff);
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.02em;
`;

export const PopupTitle = styled.p`
  margin: 0.875rem 0 0;
  padding-right: 1.5rem;
  font-size: 1.5rem;
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.04em;

  @media (min-width: ${breakpoints.md}) {
    font-size: 1.75rem;
  }
`;

export const PopupText = styled.p`
  margin: 0.625rem 0 0;
  font-size: 0.9375rem;
  line-height: 1.5;
  color: #ccc;
`;

export const PopupActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem 1rem;
  margin-top: 1.25rem;
`;

export const PopupButton = styled(CTAButton)`
  display: inline-block;

  /* Keep the popup's size steady on wide screens, where CTAButton scales with the window */
  @media (min-width: ${breakpoints.xl}) {
    padding: 0.5rem 1.5rem;
    font-size: 1rem;
    border-radius: 1.5rem;
    border-width: 0.125rem;
  }
`;

export const PopupLater = styled.button`
  padding: 0.5rem 0;
  border: 0;
  background: none;
  color: #999;
  font: inherit;
  font-size: 0.875rem;
  cursor: pointer;
  transition: color 200ms ease;

  ${canHover} {
    &:hover {
      color: #fff;
    }
  }

  &:focus-visible {
    outline: 2px solid #f780ff;
    outline-offset: 3px;
  }
`;

export const PopupClose = styled.button`
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  display: grid;
  place-items: center;
  width: 2.25rem;
  height: 2.25rem;
  border: 0;
  border-radius: 50%;
  background: rgb(255 255 255 / 8%);
  color: #fff;
  cursor: pointer;
  transition: background-color 200ms ease, transform 160ms ${easeOut};

  svg {
    width: 1rem;
    height: 1rem;
  }

  ${canHover} {
    &:hover {
      background: rgb(255 255 255 / 15%);
    }
  }

  &:active {
    transform: scale(0.94);
  }

  &:focus-visible {
    outline: 2px solid #f780ff;
    outline-offset: 3px;
  }
`;
