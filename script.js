// Draggable Icons
let draggedElement = null;
let offsetX = 0;
let offsetY = 0;
let hasMoved = false;
let startX = 0;
let startY = 0;

// Function to randomly position icons on page load
function randomizeIconPositions() {
    const icons = document.querySelectorAll('.icon');
    const iconWidth = 80; // Icon width
    const iconHeight = 100; // Approximate icon height including label
    const padding = 20; // Padding from edges
    
    icons.forEach(icon => {
        // Get viewport dimensions
        const maxX = window.innerWidth - iconWidth - padding;
        const maxY = window.innerHeight - iconHeight - padding;
        
        // Generate random positions
        const randomX = Math.floor(Math.random() * (maxX - padding)) + padding;
        const randomY = Math.floor(Math.random() * (maxY - padding)) + padding;
        
        // Apply random positions
        icon.style.left = randomX + 'px';
        icon.style.top = randomY + 'px';
    });
}

// Randomize icon positions when page loads
window.addEventListener('DOMContentLoaded', () => {
    randomizeIconPositions();
});

// Also randomize on window resize to keep icons visible
window.addEventListener('resize', () => {
    // Only randomize if icons are off-screen
    const icons = document.querySelectorAll('.icon');
    let needsReposition = false;
    
    icons.forEach(icon => {
        const rect = icon.getBoundingClientRect();
        if (rect.right > window.innerWidth || rect.bottom > window.innerHeight) {
            needsReposition = true;
        }
    });
    
    if (needsReposition) {
        randomizeIconPositions();
    }
});

// Function to handle drag start (works for both mouse and touch)
function handleDragStart(e, icon) {
    if (e.target.closest('.icon')) {
        draggedElement = e.target.closest('.icon');
        const rect = draggedElement.getBoundingClientRect();
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        offsetX = clientX - rect.left;
        offsetY = clientY - rect.top;
        startX = clientX;
        startY = clientY;
        hasMoved = false;
        draggedElement.style.zIndex = '1000';
        if (e.touches) {
            e.preventDefault(); // Prevent scrolling on touch
        }
    }
}

// Function to handle drag move (works for both mouse and touch)
function handleDragMove(e) {
    if (draggedElement) {
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        const deltaX = Math.abs(clientX - startX);
        const deltaY = Math.abs(clientY - startY);
        if (deltaX > 5 || deltaY > 5) {
            hasMoved = true;
        }
        draggedElement.style.left = (clientX - offsetX) + 'px';
        draggedElement.style.top = (clientY - offsetY) + 'px';
        if (e.touches) {
            e.preventDefault(); // Prevent scrolling while dragging
        }
    }
}

// Function to handle drag end (works for both mouse and touch)
function handleDragEnd() {
    if (draggedElement) {
        draggedElement.style.zIndex = '10';
        setTimeout(() => {
            draggedElement = null;
            hasMoved = false;
        }, 100);
    }
}

document.querySelectorAll('.icon').forEach(icon => {
    let touchStartTime = 0;
    
    // Make icons draggable with mouse
    icon.addEventListener('mousedown', (e) => handleDragStart(e, icon));
    
    // Make icons draggable with touch
    icon.addEventListener('touchstart', (e) => {
        touchStartTime = Date.now();
        handleDragStart(e, icon);
    }, { passive: false });
    
    // Open modal on click (but not when dragging)
    icon.addEventListener('click', (e) => {
        if (!hasMoved && draggedElement === icon) {
            const app = icon.getAttribute('data-app');
            openModal(app + '-modal');
        }
    });
    
    // Handle tap for touch devices (with a small delay to distinguish from drag)
    icon.addEventListener('touchend', (e) => {
        const touchDuration = Date.now() - touchStartTime;
        // Only open modal if it was a quick tap (not a drag) and icon wasn't moved
        if (!hasMoved && draggedElement === icon && touchDuration < 300) {
            const app = icon.getAttribute('data-app');
            openModal(app + '-modal');
            e.preventDefault();
        }
        handleDragEnd();
    });
});

// Mouse move for dragging
document.addEventListener('mousemove', handleDragMove);

// Mouse up to stop dragging
document.addEventListener('mouseup', handleDragEnd);

// Touch move for dragging
document.addEventListener('touchmove', handleDragMove, { passive: false });

// Touch end to stop dragging
document.addEventListener('touchend', handleDragEnd);

// Modal Functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        // Initialize app-specific features
        if (modalId === 'photo-gallery-modal') {
            initPhotoGallery();
        } else if (modalId === 'music-player-modal') {
            initMusicPlayer();
        }
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        // Cleanup
        if (modalId === 'music-player-modal') {
            stopMusic();
        }
    }
}

// Close button handlers
document.querySelectorAll('.close-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const modalId = btn.getAttribute('data-close');
        closeModal(modalId);
    });
});

// Close modal when clicking outside
document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            stopMusic();
        }
    });
});

// Photo Gallery
// ============================================
// EDIT YOUR PHOTOS HERE!
// ============================================
// Replace these with your own image file paths
// You can add as many photos as you want - just add more paths to the array
const photoGallery = [
    'n1.jpg',           // Photo 1 - change this to your image filename
    'n2.jpg',           // Photo 2 - change this to your image filename
    'n3.jpg',           // Photo 3 - change this to your image filename
    'n4.jpg',           // Photo 4 - change this to your image filename
    'n5.jpg',
    'n6.jpg',
    // Add more photos by adding more lines like: 'photo6.jpg',
];

let currentPhotoIndex = 0; // Changed to 0 because arrays start at 0
const totalPhotos = photoGallery.length; // Automatically uses the number of photos you added

function initPhotoGallery() {
    currentPhotoIndex = 0;
    // Update total photos count display
    document.getElementById('total-photos').textContent = totalPhotos;
    updatePhoto();
}

function updatePhoto() {
    const photo = document.getElementById('gallery-photo');
    const photoNumber = document.getElementById('photo-number');
    
    // Use your photos from the array
    photo.src = photoGallery[currentPhotoIndex];
    photoNumber.textContent = currentPhotoIndex + 1; // +1 to show 1, 2, 3... instead of 0, 1, 2...
    
    // Add fade effect
    photo.style.opacity = '0';
    setTimeout(() => {
        photo.style.opacity = '1';
    }, 150);
}

document.querySelector('.left-arrow').addEventListener('click', () => {
    currentPhotoIndex = currentPhotoIndex > 0 ? currentPhotoIndex - 1 : totalPhotos - 1;
    updatePhoto();
});

document.querySelector('.right-arrow').addEventListener('click', () => {
    currentPhotoIndex = currentPhotoIndex < totalPhotos - 1 ? currentPhotoIndex + 1 : 0;
    updatePhoto();
});

// Keyboard navigation for photo gallery
document.addEventListener('keydown', (e) => {
    const photoModal = document.getElementById('photo-gallery-modal');
    if (photoModal && photoModal.classList.contains('active')) {
        if (e.key === 'ArrowLeft') {
            currentPhotoIndex = currentPhotoIndex > 0 ? currentPhotoIndex - 1 : totalPhotos - 1;
            updatePhoto();
        } else if (e.key === 'ArrowRight') {
            currentPhotoIndex = currentPhotoIndex < totalPhotos - 1 ? currentPhotoIndex + 1 : 0;
            updatePhoto();
        }
    }
});

// Music Player
let isPlaying = false;
let currentTime = 0;
let totalTime = 180; // 3 minutes in seconds
let musicInterval = null;

const tracks = [
    { title: 'Beautiful Day', artist: 'Cute Music' },
    { title: 'Sunshine Melody', artist: 'Happy Tunes' },
    { title: 'Dreamy Vibes', artist: 'Chill Beats' }
];
let currentTrackIndex = 0;

function initMusicPlayer() {
    updateTrackInfo();
    updateProgress();
}

function updateTrackInfo() {
    const track = tracks[currentTrackIndex];
    document.getElementById('track-title').textContent = track.title;
    document.getElementById('track-artist').textContent = track.artist;
}

function updateProgress() {
    const progressFill = document.getElementById('progress-fill');
    const currentTimeEl = document.getElementById('current-time');
    const totalTimeEl = document.getElementById('total-time');
    
    const progress = (currentTime / totalTime) * 100;
    progressFill.style.width = progress + '%';
    
    currentTimeEl.textContent = formatTime(currentTime);
    totalTimeEl.textContent = formatTime(totalTime);
}

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function playMusic() {
    isPlaying = true;
    document.getElementById('play-pause-btn').textContent = '⏸';
    
    musicInterval = setInterval(() => {
        currentTime += 0.1;
        if (currentTime >= totalTime) {
            currentTime = 0;
            nextTrack();
        }
        updateProgress();
    }, 100);
}

function pauseMusic() {
    isPlaying = false;
    document.getElementById('play-pause-btn').textContent = '▶';
    if (musicInterval) {
        clearInterval(musicInterval);
        musicInterval = null;
    }
}

function stopMusic() {
    pauseMusic();
    currentTime = 0;
    updateProgress();
}

function nextTrack() {
    currentTrackIndex = (currentTrackIndex + 1) % tracks.length;
    updateTrackInfo();
    currentTime = 0;
    updateProgress();
}

function prevTrack() {
    currentTrackIndex = (currentTrackIndex - 1 + tracks.length) % tracks.length;
    updateTrackInfo();
    currentTime = 0;
    updateProgress();
}

document.getElementById('play-pause-btn').addEventListener('click', () => {
    if (isPlaying) {
        pauseMusic();
    } else {
        playMusic();
    }
});

document.getElementById('next-btn').addEventListener('click', () => {
    nextTrack();
    if (isPlaying) {
        pauseMusic();
        playMusic();
    }
});

document.getElementById('prev-btn').addEventListener('click', () => {
    prevTrack();
    if (isPlaying) {
        pauseMusic();
        playMusic();
    }
});

// Progress bar click to seek
document.querySelector('.progress-bar').addEventListener('click', (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percentage = clickX / rect.width;
    currentTime = percentage * totalTime;
    updateProgress();
});

// Image Editor - Make text draggable
let textDragging = false;
let textOffsetX = 0;
let textOffsetY = 0;

const editableText = document.getElementById('editable-text');

editableText.addEventListener('mousedown', (e) => {
    if (e.target === editableText || editableText.contains(e.target)) {
        textDragging = true;
        const rect = editableText.getBoundingClientRect();
        const wrapperRect = editableText.parentElement.getBoundingClientRect();
        textOffsetX = e.clientX - rect.left;
        textOffsetY = e.clientY - rect.top;
        editableText.style.cursor = 'move';
    }
});

document.addEventListener('mousemove', (e) => {
    if (textDragging) {
        const wrapper = editableText.parentElement;
        const wrapperRect = wrapper.getBoundingClientRect();
        const newX = e.clientX - wrapperRect.left - textOffsetX;
        const newY = e.clientY - wrapperRect.top - textOffsetY;
        
        // Keep text within bounds
        const maxX = wrapperRect.width - editableText.offsetWidth;
        const maxY = wrapperRect.height - editableText.offsetHeight;
        
        editableText.style.left = Math.max(0, Math.min(newX, maxX)) + 'px';
        editableText.style.top = Math.max(0, Math.min(newY, maxY)) + 'px';
        editableText.style.transform = 'none';
    }
});

document.addEventListener('mouseup', () => {
    if (textDragging) {
        textDragging = false;
        editableText.style.cursor = 'text';
    }
});

// Prevent text editing while dragging
editableText.addEventListener('selectstart', (e) => {
    if (textDragging) {
        e.preventDefault();
    }
});

// Quiz App
// All options are correct, so clicking any option shows a positive message
document.querySelectorAll('.quiz-option').forEach(option => {
    option.addEventListener('click', () => {
        // Remove selected class from all options
        document.querySelectorAll('.quiz-option').forEach(opt => {
            opt.classList.remove('selected');
        });
        
        // Add selected class to clicked option
        option.classList.add('selected');
        
        // Show positive result (all options are correct!)
        // EDIT THIS MESSAGE: Change the text below to customize the result message
        const resultDiv = document.getElementById('quiz-result');
        resultDiv.textContent = 'You are right, you are the best and my most favorite person!';
        resultDiv.className = 'quiz-result correct';
        
        // Reset after 3 seconds
        setTimeout(() => {
            option.classList.remove('selected');
            resultDiv.textContent = '';
            resultDiv.className = 'quiz-result';
        }, 3000);
    });
});
