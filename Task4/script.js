document.addEventListener('DOMContentLoaded', () => {
    // --- DOM ELEMENT REFERENCES ---
    const expenseForm = document.getElementById('expense-form');
    const descriptionInput = document.getElementById('description');
    const amountInput = document.getElementById('amount');
    const categoryInput = document.getElementById('category');
    const expenseList = document.getElementById('expense-list');
    const totalAmountSpan = document.getElementById('total-amount');
    const filterCategory = document.getElementById('filter-category');
    const errorMessageContainer = document.getElementById('error-message');
    const resetBtn = document.getElementById('reset-btn');

    // --- APP STATE ---
    let expenses = [];

    // --- CONSTRUCTOR FUNCTION ---
    /**
     * Expense constructor.
     * @param {string} id - Unique ID for the expense.
     * @param {string} description - The description of the expense.
     * @param {number} amount - The amount of the expense.
     * @param {string} category - The category of the expense.
     */
    function Expense(id, description, amount, category) {
        this.id = id;
        this.description = description;
        this.amount = amount;
        this.category = category;
    }

    // --- EVENT LISTENERS ---
    
    // Handle form submission to add a new expense
    expenseForm.addEventListener('submit', (e) => {
        e.preventDefault();
        errorMessageContainer.style.display = 'none'; // Hide previous errors

        try {
            // 1. Get and Validate Inputs
            const description = descriptionInput.value;
            const amountStr = amountInput.value;
            const category = categoryInput.value;

            if (!description || !amountStr || !category) {
                throw new Error('All fields are required.');
            }
            if (isNaN(amountStr) || Number(amountStr) <= 0) {
                throw new Error('Please enter a valid, positive number for the amount.');
            }
            const amount = parseFloat(amountStr);

            // 2. Create new expense object
            const newExpense = new Expense(Date.now().toString(), description, amount, category);
            
            // 3. Add to array
            expenses.push(newExpense);

            // 4. Re-render the list and update total
            renderExpenses();
            
            // 5. Clear form fields
            expenseForm.reset();

        } catch (error) {
            errorMessageContainer.textContent = error.message;
            errorMessageContainer.style.display = 'block';
        }
    });

    // Handle delete button clicks using event delegation
    expenseList.addEventListener('click', (e) => {
        if (e.target.classList.contains('delete-btn')) {
            const idToDelete = e.target.dataset.id;
            // Remove the expense from the array
            expenses = expenses.filter(expense => expense.id !== idToDelete);
            // Re-render the list
            renderExpenses();
        }
    });

    // Handle category filtering
    filterCategory.addEventListener('change', () => {
        renderExpenses();
    });

    // Handle reset button click
    resetBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to delete all expense data? This action cannot be undone.')) {
            expenses = [];
            renderExpenses();
        }
    });


    // --- RENDERING FUNCTIONS ---
    
    /**
     * Renders expenses in the table and updates the total.
     * Filters expenses based on the selected category.
     */
    function renderExpenses() {
        // Clear the current list
        expenseList.innerHTML = '';
        
        const selectedCategory = filterCategory.value;

        // Filter expenses based on the selected category
        const filteredExpenses = expenses.filter(expense => 
            selectedCategory === 'all' || expense.category === selectedCategory
        );

        // Populate the table
        filteredExpenses.forEach(expense => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${expense.description}</td>
                <td>$${expense.amount.toFixed(2)}</td>
                <td>${expense.category}</td>
                <td><button class="delete-btn" data-id="${expense.id}">Delete</button></td>
            `;
            expenseList.appendChild(row);
        });

        // Update the total amount
        updateTotal(filteredExpenses);
    }

    /**
     * Calculates and updates the total expense amount displayed on the page.
     * @param {Array} expensesToTotal - An array of expense objects to be summed up.
     */
    function updateTotal(expensesToTotal) {
        const total = expensesToTotal.reduce((sum, expense) => sum + expense.amount, 0);
        totalAmountSpan.textContent = total.toFixed(2);
    }
});

