// Phones use the iOS-style layout: narrow portrait screens, and short landscape phone screens.
// A normal laptop window is taller than 500px, so it keeps the desktop OS layout.
export const PHONE_QUERY = "(max-width: 700px), (max-height: 500px) and (max-width: 1000px)";
export const isPhoneLayout = () => typeof window !== "undefined" && window.matchMedia(PHONE_QUERY).matches;
