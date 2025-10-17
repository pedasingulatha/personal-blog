// Select DOM elements
const postForm = document.getElementById('postForm');
const postTitle = document.getElementById('postTitle');
const postContent = document.getElementById('postContent');
const postTags = document.getElementById('postTags');
const postsContainer = document.getElementById('postsContainer');
const searchInput = document.getElementById('searchInput');

// Load posts from local storage or initialize empty array
let posts = JSON.parse(localStorage.getItem('personalBlogPosts')) || [];

// Display posts (used by both full and filtered listing)
function displayPosts(postsToDisplay) {
  postsContainer.innerHTML = '';
  if (postsToDisplay.length === 0) {
    postsContainer.innerHTML = '<p>No posts found.</p>';
    return;
  }
  postsToDisplay.forEach((post, index) => {
    const postDiv = document.createElement('div');
    postDiv.classList.add('post');
    postDiv.innerHTML = `
      <div class="post-title">${post.title}</div>
      <div class="post-content">${post.content}</div>
      <div class="post-tags">${post.tags.map(tag => `<span class="tag">${tag}</span>`).join(' ')}</div>
      <div class="post-buttons">
        <button class="edit">Edit</button>
        <button class="delete">Delete</button>
      </div>
    `;
    postsContainer.appendChild(postDiv);

    // Edit button handler
    postDiv.querySelector('.edit').addEventListener('click', () => editPost(index));

    // Delete button handler
    postDiv.querySelector('.delete').addEventListener('click', () => deletePost(index));
  });
}

// Add new post
postForm.addEventListener('submit', function(e) {
  e.preventDefault();
  const tagsArray = postTags.value.split(',').map(tag => tag.trim().toLowerCase());
  const newPost = {
    title: postTitle.value,
    content: postContent.value,
    tags: tagsArray
  };
  posts.push(newPost);
  savePosts();
  displayPosts(posts);
  postForm.reset();
});

// Edit a post
function editPost(index) {
  const post = posts[index];
  postTitle.value = post.title;
  postContent.value = post.content;
  postTags.value = post.tags.join(', ');
  // Remove current post from array
  posts.splice(index, 1);
  savePosts();
  displayPosts(posts);
}

// Delete a post
function deletePost(index) {
  if (confirm('Are you sure you want to delete this post?')) {
    posts.splice(index, 1);
    savePosts();
    displayPosts(posts);
  }
}

// Save posts to local storage
function savePosts() {
  localStorage.setItem('personalBlogPosts', JSON.stringify(posts));
}

// Search posts by title or tags
searchInput.addEventListener('input', () => {
  const searchTerm = searchInput.value.toLowerCase();
  const filteredPosts = posts.filter(post =>
    post.title.toLowerCase().includes(searchTerm) ||
    post.tags.some(tag => tag.includes(searchTerm))
  );
  displayPosts(filteredPosts);
});

// Initialize and display all posts on page load
displayPosts(posts);
