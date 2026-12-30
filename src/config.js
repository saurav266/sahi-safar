// Edit these values to update the whole site.
export const SITE = {
  name: 'Sahi Safar',
  url: 'https://sahisafar.in',
  phone: '+919852768376',
  phoneText: '+91 98527 68376',
  wa: '919852768376',
  email: 'book.sahisafar@gmail.com',
};

// Sample rates (Rs per km, per car in the same order as CARS). Replace with your real rates.
export const RATES = [11, 12, 16, 19];
export const DA = 300; // driver allowance per day
export const NH = 300; // night halt per night
 // minimum billed km per day

export const waLink = (text) => `https://wa.me/${SITE.wa}?text=${encodeURIComponent(text)}`;
