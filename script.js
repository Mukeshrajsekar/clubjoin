/* ==========================================================================
   ClubJoin – College Club Registration Portal
   Vanilla JavaScript (Validation, DOM Manipulation & LocalStorage Persistence)
   ========================================================================== */

// Key used to store registered students in browser LocalStorage
const STORAGE_KEY = "clubjoin_registered_students";

// Regular expression for validating standard email addresses
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

// Application state: array of registered student objects
let students = [];

// DOM Element References
const registrationForm = document.getElementById("registrationForm");
const studentNameInput = document.getElementById("studentName");
const departmentSelect = document.getElementById("department");
const studentEmailInput = document.getElementById("studentEmail");
const clubChoiceSelect = document.getElementById("clubChoice");

const nameError = document.getElementById("nameError");
const departmentError = document.getElementById("departmentError");
const emailError = document.getElementById("emailError");
const clubError = document.getElementById("clubError");

const formFeedback = document.getElementById("formFeedback");
const studentListContainer = document.getElementById("studentList");
const emptyState = document.getElementById("emptyState");
const emptyTitle = document.getElementById("emptyTitle");
const emptySubtitle = document.getElementById("emptySubtitle");

const totalCounter = document.getElementById("totalCounter");
const headerCount = document.getElementById("headerCount");
const searchInput = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const clubPills = document.querySelectorAll(".club-pill");

let feedbackTimer = null;

/**
 * Load registered students safely from LocalStorage.
 * @returns {Array} Array of saved student objects
 */
function loadStudentsFromStorage() {
  try {
    const rawData = localStorage.getItem(STORAGE_KEY);
    if (!rawData) {
      return [];
    }
    const parsed = JSON.parse(rawData);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Failed to load students from LocalStorage:", error);
    return [];
  }
}

/**
 * Save the current students array to LocalStorage.
 */
function saveStudentsToStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  } catch (error) {
    console.error("Failed to save students to LocalStorage:", error);
  }
}

/**
 * Show a temporary status message banner above the form.
 * @param {string} message - Feedback text to display
 * @param {"success" | "error"} type - Banner style type
 */
function showFeedback(message, type) {
  if (feedbackTimer) {
    clearTimeout(feedbackTimer);
  }

  formFeedback.textContent = message;
  formFeedback.className = `feedback-banner ${type}`;

  // Automatically hide success banners after 4.5 seconds
  if (type === "success") {
    feedbackTimer = setTimeout(() => {
      formFeedback.classList.add("hidden");
    }, 4500);
  }
}

/**
 * Set or clear an inline error message for a specific form field.
 * @param {HTMLElement} inputEl - The form input or select element
 * @param {HTMLElement} errorEl - The span element displaying the error text
 * @param {string} message - Error text (pass empty string to clear)
 */
function setFieldError(inputEl, errorEl, message) {
  errorEl.textContent = message;
  if (message) {
    inputEl.classList.add("input-error");
    inputEl.setAttribute("aria-invalid", "true");
  } else {
    inputEl.classList.remove("input-error");
    inputEl.removeAttribute("aria-invalid");
  }
}

/**
 * Clear all inline validation errors on the form.
 */
function clearAllErrors() {
  setFieldError(studentNameInput, nameError, "");
  setFieldError(departmentSelect, departmentError, "");
  setFieldError(studentEmailInput, emailError, "");
  setFieldError(clubChoiceSelect, clubError, "");
}

/**
 * Check if an email address is already registered (case-insensitive).
 * @param {string} email
 * @returns {boolean}
 */
function isDuplicateEmail(email) {
  const normalizedEmail = email.trim().toLowerCase();
  return students.some((student) => student.email.toLowerCase() === normalizedEmail);
}

/**
 * Validate all registration form inputs.
 * @returns {boolean} True if all fields are valid, otherwise false
 */
function validateForm() {
  clearAllErrors();

  const nameValue = studentNameInput.value.trim();
  const departmentValue = departmentSelect.value.trim();
  const emailValue = studentEmailInput.value.trim();
  const clubValue = clubChoiceSelect.value.trim();

  let isValid = true;
  let firstInvalidField = null;

  // 1. Validate Student Name
  if (!nameValue) {
    setFieldError(studentNameInput, nameError, "Please enter your full name.");
    isValid = false;
    firstInvalidField = firstInvalidField || studentNameInput;
  } else if (nameValue.length < 2) {
    setFieldError(studentNameInput, nameError, "Name must be at least 2 characters long.");
    isValid = false;
    firstInvalidField = firstInvalidField || studentNameInput;
  }

  // 2. Validate Department
  if (!departmentValue) {
    setFieldError(departmentSelect, departmentError, "Please select your department.");
    isValid = false;
    firstInvalidField = firstInvalidField || departmentSelect;
  }

  // 3. Validate Email Address (Required, Regex Format, and Duplicate Check)
  if (!emailValue) {
    setFieldError(studentEmailInput, emailError, "Please enter your email address.");
    isValid = false;
    firstInvalidField = firstInvalidField || studentEmailInput;
  } else if (!EMAIL_REGEX.test(emailValue)) {
    setFieldError(
      studentEmailInput,
      emailError,
      "Please enter a valid email address (e.g., name@college.edu)."
    );
    isValid = false;
    firstInvalidField = firstInvalidField || studentEmailInput;
  } else if (isDuplicateEmail(emailValue)) {
    setFieldError(
      studentEmailInput,
      emailError,
      "This email address is already registered. Duplicate registrations are not allowed."
    );
    isValid = false;
    firstInvalidField = firstInvalidField || studentEmailInput;
  }

  // 4. Validate Club Choice
  if (!clubValue) {
    setFieldError(clubChoiceSelect, clubError, "Please choose a club to join.");
    isValid = false;
    firstInvalidField = firstInvalidField || clubChoiceSelect;
  }

  if (!isValid && firstInvalidField) {
    showFeedback("Please fix the highlighted errors before registering.", "error");
    firstInvalidField.focus();
  }

  return isValid;
}

/**
 * Update the registration counters in both the header and directory section.
 */
function updateCounters() {
  const count = students.length;
  totalCounter.textContent = count;
  headerCount.textContent = count;
}

/**
 * Build a single student card DOM element cleanly without innerHTML injection risks.
 * @param {Object} student - Student registration record
 * @returns {HTMLElement}
 */
function createStudentCard(student) {
  const card = document.createElement("article");
  card.className = "student-card";
  card.setAttribute("data-id", student.id);

  // Left info container
  const infoDiv = document.createElement("div");
  infoDiv.className = "student-info";

  const topRow = document.createElement("div");
  topRow.className = "student-top-row";

  const nameEl = document.createElement("h3");
  nameEl.className = "student-name";
  nameEl.textContent = student.name;

  const deptBadge = document.createElement("span");
  deptBadge.className = "dept-badge";
  deptBadge.textContent = student.department;

  const clubBadge = document.createElement("span");
  clubBadge.className = "club-badge";
  clubBadge.textContent = student.club;

  topRow.appendChild(nameEl);
  topRow.appendChild(deptBadge);
  topRow.appendChild(clubBadge);

  const emailEl = document.createElement("p");
  emailEl.className = "student-email";
  emailEl.textContent = student.email;

  infoDiv.appendChild(topRow);
  infoDiv.appendChild(emailEl);

  // Right delete action container
  const actionsDiv = document.createElement("div");
  actionsDiv.className = "student-actions";

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "btn btn-delete";
  deleteBtn.textContent = "Delete";
  deleteBtn.setAttribute("aria-label", `Delete registration for ${student.name}`);

  deleteBtn.addEventListener("click", () => {
    deleteStudent(student.id);
  });

  actionsDiv.appendChild(deleteBtn);

  card.appendChild(infoDiv);
  card.appendChild(actionsDiv);

  return card;
}

/**
 * Render the list of registered students dynamically in the DOM,
 * applying any active search filter by name or department.
 */
function renderStudents() {
  const query = searchInput.value.trim().toLowerCase();

  // Show/hide clear search button
  if (query.length > 0) {
    clearSearchBtn.classList.remove("hidden");
  } else {
    clearSearchBtn.classList.add("hidden");
  }

  // Filter students by name or department
  const filteredStudents = students.filter((student) => {
    if (!query) return true;
    const matchesName = student.name.toLowerCase().includes(query);
    const matchesDept = student.department.toLowerCase().includes(query);
    return matchesName || matchesDept;
  });

  // Clear existing cards
  studentListContainer.innerHTML = "";

  // Update total counter
  updateCounters();

  // Handle empty directory vs. empty search results
  if (students.length === 0) {
    emptyTitle.textContent = "No Registered Students Yet";
    emptySubtitle.textContent =
      "Be the first student to join a college club using the registration form!";
    emptyState.classList.remove("hidden");
    return;
  }

  if (filteredStudents.length === 0) {
    emptyTitle.textContent = "No Matching Students Found";
    emptySubtitle.textContent = `No registered students matched "${searchInput.value.trim()}". Try searching another name or department.`;
    emptyState.classList.remove("hidden");
    return;
  }

  // Hide empty state and append student cards
  emptyState.classList.add("hidden");
  const fragment = document.createDocumentFragment();
  filteredStudents.forEach((student) => {
    fragment.appendChild(createStudentCard(student));
  });
  studentListContainer.appendChild(fragment);
}

/**
 * Add a new student registration record and persist it.
 * @param {Event} event
 */
function handleRegistrationSubmit(event) {
  event.preventDefault();

  if (!validateForm()) {
    return;
  }

  const newStudent = {
    id: `stu_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    name: studentNameInput.value.trim(),
    department: departmentSelect.value.trim(),
    email: studentEmailInput.value.trim(),
    club: clubChoiceSelect.value.trim(),
    registeredAt: new Date().toISOString()
  };

  // Add newest registration at the top of the list
  students.unshift(newStudent);
  saveStudentsToStorage();

  // Clear active search filter so the newly registered student is immediately visible
  if (searchInput.value.trim() !== "") {
    searchInput.value = "";
  }

  renderStudents();
  registrationForm.reset();
  clearAllErrors();

  showFeedback(
    `Registration successful! Welcome, ${newStudent.name}, to the ${newStudent.club}.`,
    "success"
  );
}

/**
 * Delete a registered student by unique ID and update LocalStorage + DOM.
 * @param {string} studentId
 */
function deleteStudent(studentId) {
  const removedStudent = students.find((student) => student.id === studentId);
  students = students.filter((student) => student.id !== studentId);

  saveStudentsToStorage();
  renderStudents();

  if (removedStudent) {
    showFeedback(
      `Removed ${removedStudent.name} (${removedStudent.club}) from the registration list.`,
      "success"
    );
  }
}

/**
 * Attach live event listeners for form inputs, search, and club pill shortcuts.
 */
function initializeEventListeners() {
  registrationForm.addEventListener("submit", handleRegistrationSubmit);

  // Clear individual errors as soon as the user edits a field
  studentNameInput.addEventListener("input", () => {
    setFieldError(studentNameInput, nameError, "");
  });

  departmentSelect.addEventListener("change", () => {
    setFieldError(departmentSelect, departmentError, "");
  });

  studentEmailInput.addEventListener("input", () => {
    setFieldError(studentEmailInput, emailError, "");
  });

  clubChoiceSelect.addEventListener("change", () => {
    setFieldError(clubChoiceSelect, clubError, "");
  });

  // Real-time search by student name or department
  searchInput.addEventListener("input", renderStudents);

  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    renderStudents();
    searchInput.focus();
  });

  // Optional UX enhancement: clicking a club pill pre-selects that club in the form
  clubPills.forEach((pill) => {
    pill.style.cursor = "pointer";
    pill.title = `Select ${pill.textContent}`;
    pill.addEventListener("click", () => {
      clubChoiceSelect.value = pill.textContent.trim();
      setFieldError(clubChoiceSelect, clubError, "");
      document.getElementById("register-section").scrollIntoView({ behavior: "smooth" });
      studentNameInput.focus();
    });
  });
}

// Initialize portal once the DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  students = loadStudentsFromStorage();
  initializeEventListeners();
  renderStudents();
});
