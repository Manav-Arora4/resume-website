// Loaded after first paint so Motion's animation engine stays out of the initial bundle.
// domMax (not domAnimation) because the project tabs use a shared-layout underline (layoutId).
export { domMax as default } from 'motion/react';
