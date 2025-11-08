export const showInvitePopup = () => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('showInvite', 'true');
  }
};

export const hideInvitePopup = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('showInvite');
  }
};

export const markInviteAsSkipped = () => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('inviteSkipped', 'true');
    localStorage.removeItem('showInvite');
  }
};

export const shouldShowInvitePopup = (): boolean => {
  if (typeof window !== 'undefined') {
    const hasSkipped = localStorage.getItem('inviteSkipped') === 'true';
    const shouldShow = localStorage.getItem('showInvite') === 'true';
    return shouldShow && !hasSkipped;
  }
  return false;
};

export const clearInviteFlags = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('showInvite');
    localStorage.removeItem('inviteSkipped');
  }
};
