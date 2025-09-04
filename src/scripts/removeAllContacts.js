import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';

export const removeAllContacts = async () => {
  let dataBase = await readContacts();
  if (dataBase.length === 0) {
    console.log('The database is empty!');
    return;
  }
  dataBase.length = 0;
  writeContacts(dataBase);
};

removeAllContacts();
