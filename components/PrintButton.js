'use client';

import Icon from './Icon';

export default function PrintButton() {
  return (
    <button type="button" className="btn btn--primary btn--sm" onClick={() => window.print()}>
      Save as PDF <Icon name="download" size={16} className="btn__icon-down" />
    </button>
  );
}
