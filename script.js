// The initial JSON data with the two starting customers
const rawJsonData = `
[
  {
    "customerId": "CUST-001",
    "firstName": "Alice",
    "lastName": "Smith",
    "email": "alice.smith@example.com",
    "phone": "555-0101",
    "address": "123 Maple St",
    "city": "Springfield",
    "state": "IL",
    "zipCode": "62701",
    "status": "Active"
  },
  {
    "customerId": "CUST-002",
    "firstName": "Bob",
    "lastName": "Johnson",
    "email": "bob.j@example.com",
    "phone": "555-0102",
    "address": "456 Oak Ave",
    "city": "Metropolis",
    "state": "NY",
    "zipCode": "10001",
    "status": "Inactive"
  }
]
`;

// Parse the JSON string into a JavaScript array of customer objects
const customers = JSON.parse(rawJsonData);

// Grab the HTML container where the customer cards will be displayed
const container = document.getElementById('customer-container');

// --- 1. RENDER FUNCTION ---
function renderCustomers() {
  // Clear out any existing cards before re-rendering
  container.innerHTML = '';

  // Show a helpful message if all customers have been deleted
  if (customers.length === 0) {
    container.innerHTML = '<p class="empty-message">No customers in the directory. Use the form above to add one.</p>';
    return;
  }

  // Keep track of each customer's array index for the Delete button
  let currentIndex = 0;

  // Loop through the current customers array
  for (const customer of customers) {
    const id = customer.customerId;
    const fullName = `${customer.firstName} ${customer.lastName}`;
    const email = customer.email;
    const phone = customer.phone;
    const address = `${customer.address}, ${customer.city}, ${customer.state} ${customer.zipCode}`;
    const status = customer.status;

    // Create a new div element for the customer card
    const cardDiv = document.createElement('div');
    cardDiv.className = 'customer-card';
    const statusClass = `status-${status.toLowerCase()}`;

    // Build the card HTML and pass currentIndex to deleteCustomer()
    cardDiv.innerHTML = `
      <h3>${fullName} <span>(#${id})</span></h3>
      <button type="button" class="delete-btn" onclick="deleteCustomer(${currentIndex})">Delete</button>
      <p><strong>Contact:</strong> ${email} | ${phone}</p>
      <p><strong>Address:</strong> ${address}</p>
      <span class="status ${statusClass}">${status}</span>
    `;

    // Add the card to the page container
    container.appendChild(cardDiv);

    // Move to the next array index
    currentIndex++;
  }
}

// --- 2. INITIAL RENDER ---
renderCustomers();

// --- 3. ADD NEW CUSTOMER FUNCTION ---
function addCustomer() {
  const newCustomer = {
    customerId: document.getElementById('inputId').value,
    firstName: document.getElementById('inputFirstName').value,
    lastName: document.getElementById('inputLastName').value,
    email: document.getElementById('inputEmail').value,
    phone: document.getElementById('inputPhone').value,
    address: document.getElementById('inputAddress').value,
    city: document.getElementById('inputCity').value,
    state: document.getElementById('inputState').value,
    zipCode: document.getElementById('inputZipCode').value,
    status: document.getElementById('inputStatus').value
  };

  // Add the new customer object to the customers array
  customers.push(newCustomer);

  // Clear the form inputs
  document.getElementById('inputId').value = '';
  document.getElementById('inputFirstName').value = '';
  document.getElementById('inputLastName').value = '';
  document.getElementById('inputEmail').value = '';
  document.getElementById('inputPhone').value = '';
  document.getElementById('inputAddress').value = '';
  document.getElementById('inputCity').value = '';
  document.getElementById('inputState').value = '';
  document.getElementById('inputZipCode').value = '';
  document.getElementById('inputStatus').value = 'Active';

  // Refresh the displayed customer cards
  renderCustomers();
  console.log('Customer added! Total array length is now: ' + customers.length);
}

// --- 4. DELETE CUSTOMER FUNCTION ---
// Removes one customer from the array at the given index and refreshes the cards
function deleteCustomer(indexToRemove) {
  // Remove 1 item starting at indexToRemove
  customers.splice(indexToRemove, 1);

  // Re-render the cards so the remaining items get updated indexes
  renderCustomers();

  console.log('Customer deleted at index ' + indexToRemove + '! Total array length is now: ' + customers.length);
}
