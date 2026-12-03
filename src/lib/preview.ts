/**
 * Single Stage-A preview flag.
 * Set NEXT_PUBLIC_UI_PREVIEW="false" (or remove in Stage B9) to switch to real backend services.
 */
export const IS_UI_PREVIEW = process.env.NEXT_PUBLIC_UI_PREVIEW !== "false";

export const PREVIEW_VERIFICATION_CODE = "123456";
