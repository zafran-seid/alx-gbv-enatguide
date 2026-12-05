import React from 'react';

const paths = {
  ArrowRight: <><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></>,
  ArrowLeft: <><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></>,
  Check: <path d="m5 12 4 4L19 6"/>,
  BookOpen: <><path d="M12 7v14"/><path d="M3 18V5a2 2 0 0 1 2-2h3a4 4 0 0 1 4 4 4 4 0 0 1 4-4h3a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2h-4a3 3 0 0 0-3 2 3 3 0 0 0-3-2H5a2 2 0 0 1-2-2Z"/></>,
  HeartHandshake: <><path d="m12 21-1.4-1.3C5.4 14.9 2 11.8 2 8a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 3.8-3.4 6.9-8.6 11.7L12 21Z"/><path d="m8 12 2 2 3-3 3 3"/></>,
  Users: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/></>,
  Shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></>,
  Menu: <><path d="M4 6h16M4 12h16M4 18h16"/></>,
  X: <><path d="m18 6-12 12M6 6l12 12"/></>,
  Moon: <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z"/>,
  Sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></>,
  ChevronDown: <path d="m6 9 6 6 6-6"/>,
  ExternalLink: <><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></>,
  Share2: <><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4m-6.8 9 6.8 4"/></>,
  RotateCcw: <><path d="M3 12a9 9 0 1 0 2.6-6.4L3 8"/><path d="M3 3v5h5"/></>,
  Facebook: <path d="M14 8h3V4h-3a5 5 0 0 0-5 5v3H6v4h3v5h4v-5h3l1-4h-4V9a1 1 0 0 1 1-1Z"/>,
  Instagram: <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></>,
  Youtube: <><rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3z"/></>,
  Linkedin: <><path d="M4 9v11M4 4h.01M9 20v-7a4 4 0 0 1 8 0v7m0-7a4 4 0 0 1 4-4"/></>
};

export function Icon({name,size=18,...props}) { return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" focusable="false" {...props}>{paths[name]}</svg>; }
export const ArrowRight = p => <Icon name="ArrowRight" {...p}/>;
export const ArrowLeft = p => <Icon name="ArrowLeft" {...p}/>;
export const Check = p => <Icon name="Check" {...p}/>;
export const BookOpen = p => <Icon name="BookOpen" {...p}/>;
export const HeartHandshake = p => <Icon name="HeartHandshake" {...p}/>;
export const Users = p => <Icon name="Users" {...p}/>;
export const Shield = p => <Icon name="Shield" {...p}/>;
export const Menu = p => <Icon name="Menu" {...p}/>;
export const X = p => <Icon name="X" {...p}/>;
export const Moon = p => <Icon name="Moon" {...p}/>;
export const Sun = p => <Icon name="Sun" {...p}/>;
export const ChevronDown = p => <Icon name="ChevronDown" {...p}/>;
export const ExternalLink = p => <Icon name="ExternalLink" {...p}/>;
export const Share2 = p => <Icon name="Share2" {...p}/>;
export const RotateCcw = p => <Icon name="RotateCcw" {...p}/>;
export const Facebook = p => <Icon name="Facebook" {...p}/>;
export const Instagram = p => <Icon name="Instagram" {...p}/>;
export const Youtube = p => <Icon name="Youtube" {...p}/>;
export const Linkedin = p => <Icon name="Linkedin" {...p}/>;

Object.assign(paths, {
  MessageCircle: <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 21l2.1-5.4A8.5 8.5 0 1 1 21 11.5Z"/>,
  MapPin: <><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></>,
  Landmark: <path d="M3 22h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 2 3 7h18l-9-5Z"/>,
  Send: <><path d="m22 2-7 20-4-9-9-4 20-7Z"/><path d="M22 2 11 13"/></>,
  Lock: <><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></>,
  Target: <><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/></>
});
export const MessageCircle = p => <Icon name="MessageCircle" {...p}/>;
export const MapPin = p => <Icon name="MapPin" {...p}/>;
export const Landmark = p => <Icon name="Landmark" {...p}/>;
export const Send = p => <Icon name="Send" {...p}/>;
export const Lock = p => <Icon name="Lock" {...p}/>;
export const Target = p => <Icon name="Target" {...p}/>;
