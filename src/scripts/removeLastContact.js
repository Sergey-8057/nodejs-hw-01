import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';

export const removeLastContact = async () => {
  let dataBase = await readContacts();
  if (dataBase.length === 0) {
    console.log('The database is empty!');
    return;
  }
  dataBase.pop();
  writeContacts(dataBase);
};

removeLastContact();
