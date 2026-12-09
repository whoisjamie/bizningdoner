interface BusinessDetails {
  tagline: string;
  phone: string | null;
  address: string | null;
  hours: string | null;
  instagramUrl: string | null;
  channelUrl: string | null;
}

// TODO(BizningDoner setup): replace these null placeholders after the owner
// supplies the new shop's details. Keeping them null prevents this independent
// copy from publishing the source shop's details or constructing invalid links.
export const BUSINESS: BusinessDetails = {
  tagline: "BizningDoner fast food buyurtmalari",
  phone: null,
  address: null,
  hours: null,
  instagramUrl: null,
  channelUrl: null,
};
