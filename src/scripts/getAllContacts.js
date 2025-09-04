import { readContacts } from '../utils/readContacts.js';

export const getAllContacts = async () => {
  return await readContacts();
};

console.log('All contacts:\n', await getAllContacts());
