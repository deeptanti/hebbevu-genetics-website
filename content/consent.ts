import { cmsReader } from "./cms";
import cmsData from "./.cms/consent.json";

const cms = cmsReader(cmsData, "consent");

/** Cookie banner copy. Purposes mirror the privacy policy's cookie table (§4); the policy, linked from the banner, names the providers. */
export const cookieConsentCopy = cms("cookieConsentCopy", {
  heading: "Cookies on this site",
  body: "We use analytics cookies to see how the site is used, and advertising cookies to measure our campaigns, only if you agree. Change your mind any time under Cookie settings, at the foot of every page.",
  policyLink: "Read our privacy policy",
  legend: "Choose which cookies to allow",
  necessary: { label: "Strictly necessary.", text: "Make the site work: page delivery, security, form submission. Always on." },
  analytics: { label: "Analytics.", text: "To understand how the site is used." },
  advertising: { label: "Advertising.", text: "To measure and target our campaigns." },
  accept: "Accept all",
  reject: "Reject all",
  choose: "Choose",
  save: "Save choices",
  footerLink: "Cookie settings",
});
