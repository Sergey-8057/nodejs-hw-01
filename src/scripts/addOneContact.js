import { createFakeContact } from '../utils/createFakeContact.js';
import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';

export const addOneContact = async () => {
  const user = createFakeContact();
  const dataBase = await readContacts();
  const newDataBase = dataBase.concat(user);
  writeContacts(newDataBase);
};

addOneContact();
