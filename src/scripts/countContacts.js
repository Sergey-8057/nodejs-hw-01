import { readContacts } from '../utils/readContacts.js';

export const countContacts = async () => {
  const dataBase = await readContacts();
  return dataBase.length;
};

console.log('Number of contacts =', await countContacts());
