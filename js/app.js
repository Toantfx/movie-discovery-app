// Dữ liệu các bộ phim
const moviesData = [
    {
        id: 1,
        title: "The Shawshank Redemption",
        year: 1994,
        genres: ["Drama"],
        poster: "images/poster1.jpg",
        director: "Frank Darabont",
        actors: ["Tim Robbins", "Morgan Freeman", "Bob Gunton"],
        rating: 9.3,
        description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
        duration: "142 min"
    },
    {
        id: 2,
        title: "The Godfather",
        year: 1972,
        genres: ["Crime", "Drama"],
        poster: "images/poster2.jpg",
        director: "Francis Ford Coppola",
        actors: ["Marlon Brando", "Al Pacino", "James Caan"],
        rating: 9.2,
        description: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.",
        duration: "175 min"
    },
    {
        id: 3,
        title: "The Dark Knight",
        year: 2008,
        genres: ["Action", "Crime", "Drama"],
        poster: "images/poster3.jpg",
        director: "Christopher Nolan",
        actors: ["Christian Bale", "Heath Ledger", "Aaron Eckhart"],
        rating: 9.0,
        description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
        duration: "152 min"
    },
    {
        id: 4,
        title: "Inception",
        year: 2010,
        genres: ["Action", "Sci-Fi", "Thriller"],
        poster: "images/poster4.jpg",
        director: "Christopher Nolan",
        actors: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Ellen Page"],
        rating: 8.8,
        description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
        duration: "148 min"
    },
    {
        id: 5,
        title: "Parasite",
        year: 2019,
        genres: ["Comedy", "Drama", "Thriller"],
        poster: "images/poster5.jpg",
        director: "Bong Joon Ho",
        actors: ["Song Kang-ho", "Lee Sun-kyun", "Cho Yeo-jeong"],
        rating: 8.6,
        description: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
        duration: "132 min"
    },
    {
        id: 6,
        title: "Avengers: Endgame",
        year: 2019,
        genres: ["Action", "Adventure", "Drama"],
        poster: "images/poster6.jpg",
        director: "Anthony Russo, Joe Russo",
        actors: ["Robert Downey Jr.", "Chris Evans", "Mark Ruffalo"],
        rating: 8.4,
        description: "After the devastating events of Avengers: Infinity War, the Avengers assemble once more in order to reverse Thanos' actions and restore balance to the universe.",
        duration: "181 min"
    },
    {
        id: 7,
        title: "Spirited Away",
        year: 2001,
        genres: ["Animation", "Adventure", "Family"],
        poster: "images/poster7.jpg",
        director: "Hayao Miyazaki",
        actors: ["Rumi Hiiragi", "Miyu Irino", "Mari Natsuki"],
        rating: 8.6,
        description: "During her family's move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits, and where humans are changed into beasts.",
        duration: "125 min"
    },
    {
        id: 8,
        title: "Interstellar",
        year: 2014,
        genres: ["Adventure", "Drama", "Sci-Fi"],
        poster: "images/poster8.jpg",
        director: "Christopher Nolan",
        actors: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain"],
        rating: 8.6,
        description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
        duration: "169 min"
    },
    {
        id: 9,
        title: "The Matrix",
        year: 1999,
        genres: ["Action", "Sci-Fi"],
        poster: "images/poster9.jpg",
        director: "Lana Wachowski, Lilly Wachowski",
        actors: ["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss"],
        rating: 8.7,
        description: "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.",
        duration: "136 min"
    },
    {
        id: 10,
        title: "La La Land",
        year: 2016,
        genres: ["Comedy", "Drama", "Music"],
        poster: "images/poster10.jpg",
        director: "Damien Chazelle",
        actors: ["Ryan Gosling", "Emma Stone", "John Legend"],
        rating: 8.0,
        description: "While navigating their careers in Los Angeles, a pianist and an actress fall in love while attempting to reconcile their aspirations for the future.",
        duration: "128 min"
    }
];

// Biến toàn cục
let filteredMovies = [...moviesData];
let selectedGenres = [];
let searchTerm = '';
let sortByYearAsc = true;

// DOM Elements
const moviesContainer = document.getElementById('movies-container');
const genreFiltersContainer = document.getElementById('genre-filters');
const searchInput = document.getElementById('search-input');
const themeCheckbox = document.getElementById('theme-checkbox');
const themeText = document.getElementById('theme-text');
const movieModal = document.getElementById('movie-modal');
const modalBody = document.getElementById('modal-body');
const closeModal = document.querySelector('.close-modal');
const noResults = document.getElementById('no-results');
const totalMovies = document.getElementById('total-movies');
const showingMovies = document.getElementById('showing-movies');
const sortYearBtn = document.getElementById('sort-year');

// Hàm debounce tối ưu tìm kiếm
function debounce(func, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

// Lấy tất cả thể loại duy nhất từ dữ liệu phim
function getAllGenres() {
    const genres = new Set();
    moviesData.forEach(movie => {
        movie.genres.forEach(genre => genres.add(genre));
    });
    return Array.from(genres).sort();
}

// Tạo bộ lọc thể loại
function createGenreFilters() {
    const genres = getAllGenres();
    
    genres.forEach(genre => {
        const filterOption = document.createElement('div');
        filterOption.className = 'filter-option';
        
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.id = `genre-${genre.toLowerCase()}`;
        checkbox.value = genre;
        checkbox.addEventListener('change', handleGenreFilter);
        
        const label = document.createElement('label');
        label.htmlFor = `genre-${genre.toLowerCase()}`;
        label.textContent = genre;
        
        filterOption.appendChild(checkbox);
        filterOption.appendChild(label);
        genreFiltersContainer.appendChild(filterOption);
    });
}

// Xử lý lọc thể loại
function handleGenreFilter() {
    selectedGenres = Array.from(document.querySelectorAll('.filter-option input:checked'))
        .map(checkbox => checkbox.value);
    
    applyFilters();
}

// Xử lý tìm kiếm
function handleSearch() {
    searchTerm = searchInput.value.toLowerCase().trim();
    applyFilters();
}

// Hàm debounced cho tìm kiếm
const debouncedSearch = debounce(handleSearch, 300);

// Áp dụng tất cả bộ lọc
function applyFilters() {
    // Lọc theo thể loại
    if (selectedGenres.length > 0) {
        filteredMovies = moviesData.filter(movie => 
            selectedGenres.some(genre => movie.genres.includes(genre))
        );
    } else {
        filteredMovies = [...moviesData];
    }
    
    // Lọc theo từ khóa tìm kiếm
    if (searchTerm) {
        filteredMovies = filteredMovies.filter(movie =>
            movie.title.toLowerCase().includes(searchTerm)
        );
    }
    
    // Sắp xếp
    sortMovies();
    
    // Cập nhật giao diện
    updateMoviesDisplay();
    updateStats();
}

// Sắp xếp phim
function sortMovies() {
    filteredMovies.sort((a, b) => {
        return sortByYearAsc ? a.year - b.year : b.year - a.year;
    });
}

// Cập nhật hiển thị danh sách phim
function updateMoviesDisplay() {
    moviesContainer.innerHTML = '';
    
    if (filteredMovies.length === 0) {
        noResults.classList.remove('hidden');
        moviesContainer.classList.add('hidden');
    } else {
        noResults.classList.add('hidden');
        moviesContainer.classList.remove('hidden');
        
        filteredMovies.forEach(movie => {
            const movieCard = createMovieCard(movie);
            moviesContainer.appendChild(movieCard);
        });
    }
}

// Tạo thẻ phim
function createMovieCard(movie) {
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.dataset.id = movie.id;
    
    card.innerHTML = `
        <img src="${movie.poster}" alt="${movie.title}" class="movie-poster">
        <div class="movie-info">
            <h3 class="movie-title">${movie.title}</h3>
            <div class="movie-year">${movie.year}</div>
            <div class="movie-genres">
                ${movie.genres.map(genre => `<span class="genre-tag">${genre}</span>`).join('')}
            </div>
            <div class="movie-rating">
                <i class="fas fa-star" style="color: #ffd700; margin-right: 0.3rem;"></i>
                ${movie.rating}
            </div>
        </div>
    `;
    
    card.addEventListener('click', () => showMovieDetails(movie.id));
    return card;
}

// Cập nhật thống kê
function updateStats() {
    totalMovies.textContent = moviesData.length;
    showingMovies.textContent = filteredMovies.length;
}

// Hiển thị chi tiết phim trong modal
function showMovieDetails(movieId) {
    const movie = moviesData.find(m => m.id === movieId);
    if (!movie) return;
    
    modalBody.innerHTML = `
        <img src="${movie.poster}" alt="${movie.title}" class="modal-poster">
        <h2 class="modal-title">${movie.title}</h2>
        <div class="modal-meta">
            <span><i class="fas fa-calendar-alt"></i> ${movie.year}</span>
            <span><i class="fas fa-clock"></i> ${movie.duration}</span>
            <span><i class="fas fa-star" style="color: #ffd700;"></i> ${movie.rating}/10</span>
        </div>
        
        <div class="modal-section">
            <h3><i class="fas fa-info-circle"></i> Mô tả</h3>
            <p>${movie.description}</p>
        </div>
        
        <div class="modal-section">
            <h3><i class="fas fa-user-tie"></i> Đạo diễn</h3>
            <p>${movie.director}</p>
        </div>
        
        <div class="modal-section">
            <h3><i class="fas fa-users"></i> Diễn viên</h3>
            <div class="cast-list">
                ${movie.actors.map(actor => `<span class="cast-member">${actor}</span>`).join('')}
            </div>
        </div>
        
        <div class="modal-section">
            <h3><i class="fas fa-film"></i> Thể loại</h3>
            <div class="cast-list">
                ${movie.genres.map(genre => `<span class="cast-member">${genre}</span>`).join('')}
            </div>
        </div>
    `;
    
    movieModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

// Đóng modal
function closeMovieModal() {
    movieModal.classList.add('hidden');
    document.body.style.overflow = 'auto';
}

// Xử lý chế độ sáng/tối
function toggleTheme() {
    const isDarkMode = document.body.classList.toggle('dark-mode');
    themeText.textContent = isDarkMode ? 'Light Mode' : 'Dark Mode';
    
    // Lưu vào localStorage
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
}

// Khởi tạo theme từ localStorage
function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeCheckbox.checked = true;
        themeText.textContent = 'Light Mode';
    } else {
        themeText.textContent = 'Dark Mode';
    }
}

// Xử lý sắp xếp
function handleSort() {
    sortByYearAsc = !sortByYearAsc;
    sortYearBtn.innerHTML = `<i class="fas ${sortByYearAsc ? 'fa-sort-numeric-down' : 'fa-sort-numeric-up'}"></i> 
                           ${sortByYearAsc ? 'Sắp xếp theo năm (tăng dần)' : 'Sắp xếp theo năm (giảm dần)'}`;
    applyFilters();
}

// Khởi tạo ứng dụng
function initApp() {
    // Tạo bộ lọc thể loại
    createGenreFilters();
    
    // Hiển thị phim ban đầu
    updateMoviesDisplay();
    updateStats();
    
    // Khởi tạo theme
    initTheme();
    
    // Event Listeners
    searchInput.addEventListener('input', debouncedSearch);
    themeCheckbox.addEventListener('change', toggleTheme);
    closeModal.addEventListener('click', closeMovieModal);
    movieModal.addEventListener('click', (e) => {
        if (e.target === movieModal) closeMovieModal();
    });
    sortYearBtn.addEventListener('click', handleSort);
    
    // Đóng modal bằng phím ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !movieModal.classList.contains('hidden')) {
            closeMovieModal();
        }
    });
}

// Khởi chạy ứng dụng khi DOM đã tải xong
document.addEventListener('DOMContentLoaded', initApp);
// Thêm vào cuối file app.js để mở rộng tính năng

// Phân trang
let currentPage = 1;
const moviesPerPage = 6;

function updatePagination() {
    // Thêm phân trang nếu có nhiều phim
}

// Thêm vào filter-options
function createYearFilter() {
    // Tạo bộ lọc theo năm
}

// Lưu trạng thái bộ lọc vào URL
function updateURL() {
    const params = new URLSearchParams();
    if (selectedGenres.length > 0) params.set('genres', selectedGenres.join(','));
    if (searchTerm) params.set('search', searchTerm);
    window.history.replaceState({}, '', `${location.pathname}?${params}`);
}

// Đọc bộ lọc từ URL khi tải trang
function readFiltersFromURL() {
    const params = new URLSearchParams(location.search);
    const genresParam = params.get('genres');
    const searchParam = params.get('search');
    
    if (genresParam) {
        selectedGenres = genresParam.split(',');
        selectedGenres.forEach(genre => {
            const checkbox = document.querySelector(`input[value="${genre}"]`);
            if (checkbox) checkbox.checked = true;
        });
    }
    
    if (searchParam) {
        searchInput.value = searchParam;
        searchTerm = searchParam.toLowerCase();
    }
}