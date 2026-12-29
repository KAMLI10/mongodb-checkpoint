# Checkpoint: MongoDB

CRUD operations on a `contactlist` collection in the `contact` database.

All the commands are in `contact.mongodb.js`, with comments. The images below show each command and its result from the MongoDB shell.

## 1. Create the database and the collection

![Create the database and the collection](screenshots/01-create-database-and-collection.png)

## 2. Insert the documents

![Insert the documents](screenshots/02-insert-documents.png)

## 3. Display all of the contacts

![Display all of the contacts](screenshots/03-display-all-contacts.png)

## 4. Display one person using the ID

![Display one person using the ID](screenshots/04-find-by-id.png)

## 5. Contacts with an age > 18

![Contacts with an age > 18](screenshots/05-age-over-18.png)

## 6. Contacts with an age > 18 and a name containing "ah"

![Contacts with an age > 18 and a name containing ah](screenshots/06-age-over-18-and-name-ah.png)

The result is empty: Moris Ben and brouge Emilie are over 18, but neither name contains "ah".

## 7. Change "Kefi Seif" to "Kefi Anis"

![Change Kefi Seif to Kefi Anis](screenshots/07-update-first-name.png)

## 8. Delete the contacts aged under 5

![Delete the contacts aged under 5](screenshots/08-delete-under-5.png)

## 9. Display all of the contacts again

![Display all of the contacts again](screenshots/09-display-final-list.png)
