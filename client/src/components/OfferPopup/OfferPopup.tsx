import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { IoClose } from 'react-icons/io5';
import { GradientText } from '../../layouts/AppLayout.style';
import { CTA_LABEL, PROMO_BADGE, PROMO_END } from '../../data/offer';
import {
  PopupActions, PopupBadge, PopupButton, PopupCard, PopupClose, PopupLater, PopupText, PopupTitle,
} from './OfferPopup.style';

// Pages where the visitor is already applying, or where the offer is the page
const HIDDEN_ON = ['/contact'];
// Shown after this long on the site, or sooner once the visitor scrolls a screen
const DELAY_MS = 8000;
// Once closed, it stays away this long
const SNOOZE_DAYS = 7;
const STORAGE_KEY = 'rumilab-offer-popup-closed';

// Storage can be blocked (private windows, strict settings): then the popup
// simply shows once per visit.
const closedRecently = () => {
  try {
    const closedAt = Number(localStorage.getItem(STORAGE_KEY));
    return Date.now() - closedAt < SNOOZE_DAYS * 864e5;
  } catch {
    return false;
  }
};

const rememberClosed = () => {
  try {
    localStorage.setItem(STORAGE_KEY, String(Date.now()));
  } catch {
    // Nothing to do: it won't reappear during this visit anyway
  }
};

const OfferPopup = () => {
  const { pathname } = useLocation();
  // Nothing renders until the browser decides to show it, so the pre-rendered
  // HTML and the first render in the browser match.
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed || mounted) return;
    if (Date.now() > new Date(`${PROMO_END}T23:59:59+08:00`).getTime() || closedRecently()) return;

    const show = () => setMounted(true);
    const timer = window.setTimeout(show, DELAY_MS);
    const onScroll = () => {
      if (window.scrollY > window.innerHeight) show();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, [dismissed, mounted]);

  // Mount hidden, then slide in on the next frame so the transition runs
  useEffect(() => {
    if (!mounted) return;
    const frame = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(frame);
  }, [mounted]);

  const close = () => {
    rememberClosed();
    setVisible(false);
    setDismissed(true);
  };

  useEffect(() => {
    if (!visible) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [visible]);

  if (!mounted || HIDDEN_ON.includes(pathname)) return null;

  return (
    <PopupCard $visible={visible && !dismissed} aria-labelledby="offer-popup-title" aria-hidden={!visible || dismissed}>
      <PopupBadge>{PROMO_BADGE}</PopupBadge>
      <PopupTitle id="offer-popup-title">
        Start 2027 with a <GradientText>free website.</GradientText>
      </PopupTitle>
      <PopupText>
        Our next 3 clients get a custom website built for free. After 3 months, it's just $25/month for hosting.
      </PopupText>
      <PopupActions>
        <PopupButton as={Link} to="/contact" onClick={close}>
          {CTA_LABEL}
        </PopupButton>
        <PopupLater type="button" onClick={close}>
          Maybe later
        </PopupLater>
      </PopupActions>
      <PopupClose type="button" onClick={close} aria-label="Close offer">
        <IoClose aria-hidden="true" />
      </PopupClose>
    </PopupCard>
  );
};

export default OfferPopup;
