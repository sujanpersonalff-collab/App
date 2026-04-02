// ========== DOM ELEMENTS ==========
const loginScreen     = document.getElementById('loginScreen');
const dashboardScreen = document.getElementById('dashboardScreen');
const loadingOverlay  = document.getElementById('loadingOverlay');
const toast           = document.getElementById('toast');
const toastMessage    = document.getElementById('toastMessage');

const googleSignInBtn = document.getElementById('googleSignInBtn');
const signOutBtn      = document.getElementById('signOutBtn');

const userPhoto   = document.getElementById('userPhoto');
const userName    = document.getElementById('userName');
const userEmail   = document.getElementById('userEmail');
const userUID     = document.getElementById('userUID');
const lastSignIn  = document.getElementById('lastSignIn');


// ========== SHOW / HIDE HELPERS ==========
function showLoading() {
    loadingOverlay.classList.remove('hidden');
}

function hideLoading() {
    loadingOverlay.classList.add('hidden');
}

function showToast(message, duration = 3000) {
    toastMessage.textContent = message;
    toast.classList.remove('hidden');
    // Trigger reflow for animation
    void toast.offsetWidth;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.classList.add('hidden'), 300);
    }, duration);
}

function showLogin() {
    loginScreen.classList.remove('hidden');
    dashboardScreen.classList.add('hidden');
}

function showDashboard(user) {
    loginScreen.classList.add('hidden');
    dashboardScreen.classList.remove('hidden');

    // Populate user data
    userPhoto.src       = user.photoURL || 'https://ui-avatars.com/api/?name=' + encodeURIComponent(user.displayName || 'U');
    userName.textContent  = user.displayName || 'No Name';
    userEmail.textContent = user.email;
    userUID.textContent   = user.uid;

    // Format last sign-in time
    if (user.metadata && user.metadata.lastSignInTime) {
        const date = new Date(user.metadata.lastSignInTime);
        lastSignIn.textContent = date.toLocaleDateString('en-US', {
            month: 'short', day: 'numeric', year: 'numeric',
            hour: '2-digit', minute: '2-digit'
        });
    }
}


// ========== AUTH STATE LISTENER ==========
auth.onAuthStateChanged((user) => {
    hideLoading();
    if (user) {
        showDashboard(user);
        showToast(`Welcome, ${user.displayName || 'User'}! 👋`);
    } else {
        showLogin();
    }
});


// ========== SIGN IN ==========
googleSignInBtn.addEventListener('click', async () => {
    try {
        showLoading();
        await auth.signInWithPopup(provider);
        // onAuthStateChanged handles the rest
    } catch (error) {
        hideLoading();
        console.error('Sign-in error:', error);

        if (error.code === 'auth/popup-closed-by-user') {
            showToast('Sign-in cancelled');
        } else if (error.code === 'auth/network-request-failed') {
            showToast('Network error. Please try again.');
        } else {
            showToast('Sign-in failed. Please try again.');
        }
    }
});


// ========== SIGN OUT ==========
signOutBtn.addEventListener('click', async () => {
    try {
        showLoading();
        await auth.signOut();
        showToast('Signed out successfully');
    } catch (error) {
        hideLoading();
        console.error('Sign-out error:', error);
        showToast('Sign-out failed');
    }
});