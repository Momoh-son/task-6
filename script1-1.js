
// APPLICATION FOR CONTACT BOOK 

// Contact book array
const myContactBook = [];

// FUNCTION TO ADD A NEW CONTACT

function addContact(name, phone, email) {
    const contact = {
        name: name,
        phone: phone,
        email: email
    };

   myContactBook.push(contact);

    console.log(`Contact "${name}" successfully added.`);
}

// FUNCTION TO SEARCH FOR A CONTACT BY NAME

function searchContact(name) {
    const contact = myContactBook.find(
        contact => contact.name.toLowerCase() === name.toLowerCase()
    );

    if (contact) {
        console.log("CONTACT ACTIVE:");
        console.log("                    ");
        console.log(`Name : ${contact.name}`);
        console.log(`Phone: ${contact.phone}`);
        console.log(`Email: ${contact.email}`);
        console.log("                  ");
    } else {
        console.log(`contact  with the name "${name}" NOT found.`);
    }
}

// FUNCTION TO LIST ALL CONTACTS
// IN ALPHABETICAL ORDER

function listContacts() {

    const sortedContacts = [...myContactBook].sort((a, b) =>
        a.name.localeCompare(b.name)
    );

    console.log("\n CONTACT LIST");

    sortedContacts.forEach((contact, index) => {
        console.log(`
${index + 1}. ${contact.name}
   Phone: ${contact.phone}
   Email: ${contact.email}
        `);
    });

    console.log("                  \n");
}

// ADDING 5 CONTACTS

addContact(
    "Amos Austine",
    "08012345678",
    "amosaustine@gmail.com"
);

addContact(
    "PeterJohnson",
    "08123456789",
    "peterjohnson@gmail.com"
);

addContact(
    "Grace Simba",
    "07098765432",
    "gracesimba@gmail.com"
);

addContact(
    "Mark Madu",
    "09011223344",
    "madumark@gmail.com"
);

addContact(
    "kelvin A. Kelvin",
    "08099887766",
    "kelvinkelvin@gmail.com"
);

// ALL FUNCTIONS

// List all contacts alphabetically
listContacts();

// Search for existing contact
searchContact("Mark Madu");

// Search for another existing contact
searchContact("kelvin A. Kelvin");

// Search for non-existing contact
searchContact("Faith Billy");