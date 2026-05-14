// Firebase configuration and authentication
import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js';
import { 
    getAuth, 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword, 
    signOut, 
    onAuthStateChanged,
    updateProfile
} from 'https://www.gstatic.com/firebasejs/11.9.1/firebase-auth.js';
import { 
    getFirestore, 
    doc, 
    setDoc, 
    getDoc 
} from 'https://www.gstatic.com/firebasejs/11.9.1/firebase-firestore.js';
import { firebaseConfig } from './firebase-config.js';

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// DOM elements
const authContainer = document.getElementById('authContainer');
const notesApp = document.getElementById('notesApp');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const userName = document.getElementById('userName');

// Form elements
const loginEmail = document.getElementById('loginEmail');
const loginPassword = document.getElementById('loginPassword');
const signupName = document.getElementById('signupName');
const signupEmail = document.getElementById('signupEmail');
const signupPassword = document.getElementById('signupPassword');
const confirmPassword = document.getElementById('confirmPassword');

// Error/Success message elements
const loginError = document.getElementById('loginError');
const loginSuccess = document.getElementById('loginSuccess');
const signupError = document.getElementById('signupError');
const signupSuccess = document.getElementById('signupSuccess');

// Utility functions
function showError(element, message) {
    element.textContent = message;
    element.style.display = 'block';
    setTimeout(() => {
        element.style.display = 'none';
    }, 5000);
}

function showSuccess(element, message) {
    element.textContent = message;
    element.style.display = 'block';
    setTimeout(() => {
        element.style.display = 'none';
    }, 3000);
}

function showLoading(button) {
    const span = button.querySelector('span');
    const loading = button.querySelector('.loading');
    span.style.display = 'none';
    loading.style.display = 'block';
    button.disabled = true;
}

function hideLoading(button) {
    const span = button.querySelector('span');
    const loading = button.querySelector('.loading');
    span.style.display = 'block';
    loading.style.display = 'none';
    button.disabled = false;
}

function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const icon = input.nextElementSibling;
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

function toggleForm(formType) {
    if (formType === 'signup') {
        loginForm.classList.remove('active');
        signupForm.classList.add('active');
    } else {
        signupForm.classList.remove('active');
        loginForm.classList.add('active');
    }
    
    // Clear any error messages
    loginError.style.display = 'none';
    signupError.style.display = 'none';
    loginSuccess.style.display = 'none';
    signupSuccess.style.display = 'none';
}

// Utility to capitalize each word in a name
function capitalizeName(name) {
    return name.replace(/\b\w/g, c => c.toUpperCase()).replace(/\B\w*/g, c => c.toLowerCase());
}

window.welcomeTimeout = null;

function showNotesApp(user) {
    authContainer.style.display = 'none';
    notesApp.style.display = 'block';

    // Fetch the user's full name from Firestore and display first name in header, and full info in settings
    getDoc(doc(db, 'ubnotesuser', user.uid)).then(userDoc => {
        let displayName = user.displayName || user.email;
        let fullName = user.displayName || '';
        let email = user.email;
        if (userDoc.exists() && userDoc.data().fullName) {
            const docData = userDoc.data();
            fullName = docData.fullName;
            displayName = fullName.split(' ')[0];
            email = docData.userEmail || user.email;
        } else if (user.displayName) {
            displayName = user.displayName.split(' ')[0];
            fullName = user.displayName;
        }
        userName.textContent = `Welcome, ${displayName}`;
        // Hide welcome after 15 seconds
        if (window.welcomeTimeout) clearTimeout(window.welcomeTimeout);
        window.welcomeTimeout = setTimeout(() => { userName.textContent = ''; }, 15000);
        // Update settings panel
        const settingsFullName = document.getElementById('settingsFullName');
        const settingsEmail = document.getElementById('settingsEmail');
        if (settingsFullName) settingsFullName.textContent = fullName;
        if (settingsEmail) settingsEmail.textContent = email;
    }).catch(() => {
        // fallback to email or displayName
        userName.textContent = user.displayName ? `Welcome, ${user.displayName.split(' ')[0]}` : `Welcome, ${user.email}`;
        if (window.welcomeTimeout) clearTimeout(window.welcomeTimeout);
        window.welcomeTimeout = setTimeout(() => { userName.textContent = ''; }, 15000);
        const settingsFullName = document.getElementById('settingsFullName');
        const settingsEmail = document.getElementById('settingsEmail');
        if (settingsFullName) settingsFullName.textContent = user.displayName || '';
        if (settingsEmail) settingsEmail.textContent = user.email;
    });

    // Initialize notes functionality here
    initializeNotes(user);
}

function showAuthContainer() {
    notesApp.style.display = 'none';
    authContainer.style.display = 'flex';
    
    // Clear forms
    loginForm.reset();
    signupForm.reset();
}

// Authentication functions
async function signUpWithEmail(email, password, displayName) {
    try {
        const capitalizedName = capitalizeName(displayName);
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        
        // Update profile with display name
        await updateProfile(user, {
            displayName: capitalizedName
        });
        
        // Create user document in Firestore ubnotesuser collection
        await setDoc(doc(db, 'ubnotesuser', user.uid), {
            userEmail: user.email,
            fullName: capitalizedName,
            accountCreatedTime: new Date(),
            uid: user.uid,
            lastLogin: new Date()
        });
        
        return user;
    } catch (error) {
        throw error;
    }
}

async function signInWithEmail(email, password) {
    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        
        // Check if user document exists in ubnotesuser collection
        const userDoc = await getDoc(doc(db, 'ubnotesuser', user.uid));
        
        if (!userDoc.exists()) {
            // Create user document if it doesn't exist (for existing users)
            await setDoc(doc(db, 'ubnotesuser', user.uid), {
                userEmail: user.email,
                fullName: user.displayName || 'Unknown User',
                accountCreatedTime: new Date(),
                uid: user.uid,
                lastLogin: new Date()
            });
        } else {
            // Update last login for existing users
            await setDoc(doc(db, 'ubnotesuser', user.uid), {
                lastLogin: new Date()
            }, { merge: true });
        }
        
        return user;
    } catch (error) {
        throw error;
    }
}

async function signOutUser() {
    try {
        await signOut(auth);
        showAuthContainer();
    } catch (error) {
        console.error('Error signing out:', error);
    }
}

// Event listeners
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = loginEmail.value.trim();
    const password = loginPassword.value;
    const submitBtn = loginForm.querySelector('button[type="submit"]');
    
    if (!email || !password) {
        showError(loginError, 'Please fill in all fields');
        return;
    }
    
    showLoading(submitBtn);
    
    try {
        await signInWithEmail(email, password);
        showSuccess(loginSuccess, 'Successfully signed in!');
    } catch (error) {
        let errorMessage = 'An error occurred during sign in';
        
        switch (error.code) {
            case 'auth/user-not-found':
                errorMessage = 'No account found with this email';
                break;
            case 'auth/wrong-password':
                errorMessage = 'Incorrect password';
                break;
            case 'auth/invalid-email':
                errorMessage = 'Invalid email address';
                break;
            case 'auth/too-many-requests':
                errorMessage = 'Too many failed attempts. Please try again later';
                break;
            case 'auth/user-disabled':
                errorMessage = 'This account has been disabled';
                break;
        }
        
        showError(loginError, errorMessage);
    } finally {
        hideLoading(submitBtn);
    }
});

signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const name = signupName.value.trim();
    const email = signupEmail.value.trim();
    const password = signupPassword.value;
    const confirm = confirmPassword.value;
    const submitBtn = signupForm.querySelector('button[type="submit"]');
    
    if (!name || !email || !password || !confirm) {
        showError(signupError, 'Please fill in all fields');
        return;
    }
    
    if (password !== confirm) {
        showError(signupError, 'Passwords do not match');
        return;
    }
    
    if (password.length < 6) {
        showError(signupError, 'Password must be at least 6 characters long');
        return;
    }
    
    showLoading(submitBtn);
    
    try {
        const user = await signUpWithEmail(email, password, name);
        showSuccess(signupSuccess, 'Account created successfully!');
        // Wait for Firestore document to be available, then show notes app
        const userDocRef = doc(db, 'ubnotesuser', user.uid);
        let userDoc;
        for (let i = 0; i < 5; i++) { // Try up to 5 times
            userDoc = await getDoc(userDocRef);
            if (userDoc.exists()) break;
            await new Promise(res => setTimeout(res, 200));
        }
        showNotesApp(user);
    } catch (error) {
        let errorMessage = 'An error occurred during sign up';
        
        switch (error.code) {
            case 'auth/email-already-in-use':
                errorMessage = 'An account with this email already exists';
                break;
            case 'auth/invalid-email':
                errorMessage = 'Invalid email address';
                break;
            case 'auth/weak-password':
                errorMessage = 'Password is too weak';
                break;
            case 'auth/operation-not-allowed':
                errorMessage = 'Email/password accounts are not enabled';
                break;
        }
        
        showError(signupError, errorMessage);
    } finally {
        hideLoading(submitBtn);
    }
});

// Global functions for HTML onclick handlers
window.togglePassword = togglePassword;
window.toggleForm = toggleForm;
window.signOut = signOutUser;

// Notes functionality placeholder
function initializeNotes(user) {
    const notesContent = document.getElementById('notesContent');
    if (notesContent) {
        notesContent.innerHTML = '';
    }
}

// Auth state observer
onAuthStateChanged(auth, (user) => {
    if (user) {
        // User is signed in
        showNotesApp(user);
    } else {
        // User is signed out
        showAuthContainer();
    }
});

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    // Check if user is already signed in
    const user = auth.currentUser;
    if (user) {
        showNotesApp(user);
    }
}); 