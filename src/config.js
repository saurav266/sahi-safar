// Edit these values to update the whole site.
export const SITE = {
  name: 'Sahi Safar',
  url: 'https://sahisafar.in',
  phone: '+919113178401',
  phoneText: '+91 91131 78401',
  wa: '919113178401',
  email: 'book.sahisafar@gmail.com',
};

// Sample rates (Rs per km, per car in the same order as CARS). Replace with your real rates.
export const RATES = [11, 12, 16, 19];
export const DA = 300; // driver allowance per day
export const NH = 300; // night halt per night
export const MIN = 250; // minimum billed km per day

export const waLink = (text) => `https://wa.me/${SITE.wa}?text=${encodeURIComponent(text)}`;
