/**
 * Google Play mark, single colour.
 *
 * The official logo is a four-part triangle; at 16–20px those parts collapse
 * into one silhouette, so a rounded triangle reads correctly and stays crisp
 * on light and dark backgrounds alike.
 */
const PlayStoreIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden="true"
    focusable="false"
    className={className}
  >
    <path
      d="M5.4 3.4 5.4 20.6 19.6 12Z"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  </svg>
);

export default PlayStoreIcon;
