document.addEventListener('DOMContentLoaded', () => {
    // --- DOM ELEMENT REFERENCES ---
    const addTextBtn = document.getElementById('add-text-btn');
    const addEmailBtn = document.getElementById('add-email-btn');
    const addDropdownBtn = document.getElementById('add-dropdown-btn');
    const dynamicForm = document.getElementById('dynamic-form');
    const formFieldsContainer = document.getElementById('form-fields');
    const errorMessageContainer = document.getElementById('error-message');

    let fieldCounter = 0; // To give unique IDs and names to fields

    // --- EVENT LISTENERS FOR BUTTONS ---
    addTextBtn.addEventListener('click', () => addField('text'));
    addEmailBtn.addEventListener('click', () => addField('email'));
    addDropdownBtn.addEventListener('click', () => addField('dropdown'));

    /**
     * Dynamically adds a form field based on the specified type.
     * Uses a switch statement to determine which field to create.
     * @param {string} fieldType - The type of field to add ('text', 'email', or 'dropdown').
     */
    function addField(fieldType) {
        fieldCounter++;
        const fieldWrapper = document.createElement('div');
        fieldWrapper.className = 'form-field';

        const label = document.createElement('label');
        const fieldId = `${fieldType}-${fieldCounter}`;
        label.setAttribute('for', fieldId);

        let field;

        // Use a switch statement to create the correct form element
        switch (fieldType) {
            case 'text':
                label.textContent = `Text Field #${fieldCounter}`;
                field = document.createElement('input');
                field.type = 'text';
                field.placeholder = 'Enter some text';
                break;
            case 'email':
                label.textContent = `Email Field #${fieldCounter}`;
                field = document.createElement('input');
                field.type = 'email';
                field.placeholder = 'Enter a valid email';
                break;
            case 'dropdown':
                label.textContent = `Dropdown #${fieldCounter}`;
                field = document.createElement('select');
                // Add a default, disabled option
                const defaultOption = document.createElement('option');
                defaultOption.value = '';
                defaultOption.textContent = '-- Please select an option --';
                defaultOption.disabled = true;
                defaultOption.selected = true;
                field.appendChild(defaultOption);
                // Add other options
                ['Option 1', 'Option 2', 'Option 3'].forEach(optText => {
                    const option = document.createElement('option');
                    option.value = optText.toLowerCase().replace(' ', '-');
                    option.textContent = optText;
                    field.appendChild(option);
                });
                break;
            default:
                // If an unknown type is passed, do nothing.
                return;
        }

        field.id = fieldId;
        field.name = fieldId; // Give a unique name for form submission
        fieldWrapper.appendChild(label);
        fieldWrapper.appendChild(field);
        formFieldsContainer.appendChild(fieldWrapper);
    }

    // --- FORM SUBMISSION AND VALIDATION ---
    dynamicForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Prevent default form submission
        
        // Clear previous errors
        errorMessageContainer.style.display = 'none';
        document.querySelectorAll('.invalid').forEach(el => el.classList.remove('invalid'));

        try {
            validateForm();
            // If validation passes, show a success message
            alert('Form submitted successfully!');
        } catch (error) {
            // If validation fails, display the error message
            errorMessageContainer.textContent = error.message;
            errorMessageContainer.style.display = 'block';
        }
    });

    /**
     * Validates all fields in the form.
     * Throws a custom error if any validation rule is not met.
     */
    function validateForm() {
        const fields = formFieldsContainer.querySelectorAll('input, select');
        
        for (const field of fields) {
            // Reset border for each validation attempt
            field.classList.remove('invalid');

            // 1. Text Field Validation
            if (field.type === 'text' && field.value.trim() === '') {
                field.classList.add('invalid'); // Highlight the invalid field
                throw new Error(`The field "${field.previousElementSibling.textContent}" cannot be empty.`);
            }

            // 2. Email Field Validation
            if (field.type === 'email') {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (field.value.trim() === '') {
                     field.classList.add('invalid');
                    throw new Error(`The email field "${field.previousElementSibling.textContent}" cannot be empty.`);
                }
                if (!emailRegex.test(field.value)) {
                    field.classList.add('invalid');
                    throw new Error(`Please enter a valid email for "${field.previousElementSibling.textContent}".`);
                }
            }
            
            // 3. Dropdown Validation
            if (field.tagName === 'SELECT' && field.value === '') {
                field.classList.add('invalid');
                throw new Error(`Please make a selection for the dropdown "${field.previousElementSibling.textContent}".`);
            }
        }
    }
});

