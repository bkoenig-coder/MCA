/**
 * PayPal address that receives donations from the Donation page.
 *
 * Empty while the association's own PayPal account is being set up: the page then says that online donations
 * are in preparation. Enter the address here (only an account in the association's name) and the donation
 * form appears again.
 */
export const DONATION_PAYPAL_ACCOUNT: string = '';

/**
 * Set to true once the association has its own bank account. Then the "Bank transfer" box shows on the Donation
 * page, and the note "please don't pay yet" disappears from the paid memberships.
 */
export const BANK_TRANSFER_READY: boolean = false;
