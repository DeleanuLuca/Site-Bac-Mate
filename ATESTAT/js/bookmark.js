const storageKey = 'myBookmarks';

const getBookmarks = () => JSON.parse(localStorage.getItem(storageKey)) || [];

const inactiveBookmark = '<img class="img-responsive" src="../images/bookmark_inactive.png" alt="Inactive Bookmark" width="49">';
const activeBookmark = '<img class="img-responsive" src="../images/bookmark_active.png" alt="Active Bookmark" width="49">'; 


const saveBookmarks = (bookmarks) => {
  localStorage.setItem(storageKey, JSON.stringify(bookmarks));
};

const addBookmark = (id, title, chapter) => {
  const page = window.location.pathname.replace(/^\//, '');
  const bookmarks = getBookmarks();

  if (!bookmarks.find(b => b.id === id && b.page === page)) {
    bookmarks.push({ id, title, chapter, page });
    saveBookmarks(bookmarks);
  }
};

const removeBookmark = (id, page) => {
  let bookmarks = getBookmarks();
  bookmarks = bookmarks.filter(b => !(b.id === id && b.page === page));
  saveBookmarks(bookmarks);
};

const highlightBookmarked = () => {
  const bookmarks = getBookmarks();
  const currentPage = window.location.pathname.replace(/^\//, '');

  document.querySelectorAll('.bookmarkable').forEach(el => {
    const id = el.getAttribute('id');
    if (bookmarks.find(b => b.id === id && b.page === currentPage)) {
      const btn = el.querySelector('.bookmark-button');
      if (btn) {
        btn.classList.add('bookmarked');
        btn.innerHTML = activeBookmark;
      }
    }
  });
};

const setupBookmarkButtons = () => {
  document.querySelectorAll('.bookmark-button').forEach(btn => {
    btn.addEventListener('click', () => {
      const container = btn.closest('.bookmarkable');
      const id = container.getAttribute('id');
      const title = container.querySelector('h2')?.innerText || 'Untitled';
      const chapter_container = btn.closest('.container')
      const chapter = chapter_container.querySelector('h1')?.innerText || 'Untitled';
      const page = window.location.pathname.replace(/^\//, '');
      const bookmarks = getBookmarks();
      const isBookmarked = bookmarks.find(b => b.id === id && b.page === page);

      if (isBookmarked) {
        removeBookmark(id, page);
        btn.classList.remove('bookmarked');
        btn.innerHTML = inactiveBookmark;
      } else {
        addBookmark(id, title, chapter);
        btn.classList.add('bookmarked');
        btn.innerHTML = activeBookmark;
      }
    });
  });
};

const renderBookmarkList = (listElement) => {
  const bookmarks = getBookmarks();
  listElement.innerHTML = '';

  bookmarks.forEach(bookmark => {
    const li = document.createElement('li');

    const link = document.createElement('a');
    link.href = `/${bookmark.page}#${bookmark.id}`;
    link.textContent = `${bookmark.title}(${bookmark.chapter})`;
    link.style.marginRight = '10px';

    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'X'//'❌';
    removeBtn.onclick = () => {
      removeBookmark(bookmark.id, bookmark.page);
      renderBookmarkList(listElement);
      highlightBookmarked();
    };

    li.appendChild(link);
    li.appendChild(removeBtn);
    listElement.appendChild(li);
  });

  highlightBookmarked();
};

function initBookmarks({ showList = false, listSelector = '' } = {}) {
  document.addEventListener('DOMContentLoaded', () => {
    setupBookmarkButtons();
    highlightBookmarked();
    if (showList && listSelector) {
      const listEl = document.querySelector(listSelector);
      if (listEl) renderBookmarkList(listEl);
    }
  });
}

