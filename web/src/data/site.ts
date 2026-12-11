// Site-wide switches.

/**
 * Shows labelled placeholders where new photographs are needed (shop floor, inspection room, team).
 * Set to false before going live if the photos have not arrived yet.
 */
export const showPhotoSlots = true;

/** Fired by a product card's "Request a quote" link; the enquiry form preselects that product. */
export const REQUIREMENT_EVENT = "jts:requirement";

/** FormSubmit AJAX endpoint: enquiries are emailed to this address. The first submission sends an activation email there. */
export const FORM_ENDPOINT = "https://formsubmit.co/ajax/contact@jtsprecitech.com";
