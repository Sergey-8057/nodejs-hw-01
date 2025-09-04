import { faker } from '@faker-js/faker';
import { createFakeContact } from '../utils/createFakeContact.js';
import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';

const numberOfContacts = 5;

const generateContacts = async (number) => {
  const users = faker.helpers.multiple(createFakeContact, {
    count: number,
  });
  const dataBase = await readContacts();
  const newDataBase = dataBase.concat(users);
  writeContacts(newDataBase);
};

await generateContacts(numberOfContacts);
