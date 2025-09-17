const queryInput = document.getElementById('query');
const submitBtn = document.getElementById('submit');
const responseArea = document.getElementById('response-area');
const loading = document.getElementById('loading');

submitBtn.addEventListener('click', handleQuery);
queryInput.addEventListener('keydown', function(e) {
  if (e.key === 'Enter') handleQuery();
});

function handleQuery() {
  const query = queryInput.value.trim();
  if (!query) return;
  responseArea.innerHTML = '';
  loading.style.display = 'block';
  setTimeout(() => {
    loading.style.display = 'none';
    responseArea.innerHTML = `<h2>Response</h2><p>${escapeHtml(query)} (This is a demo response.)</p>
      <button onclick="copyResponse()">Copy</button>
      <button onclick="shareResponse()">Share</button>`;
  }, 1200);
}

function escapeHtml(text) {
  return text.replace(/[&<>'"]/g, function (c) {
    return {'&':'&amp;','<':'&lt;','>':'&gt;','\'':'&#39;','"':'&quot;'}[c];
  });
}

window.copyResponse = function() {
  const text = responseArea.innerText;
  navigator.clipboard.writeText(text);
  alert('Copied to clipboard!');
}

window.shareResponse = function() {
  const text = responseArea.innerText;
  if (navigator.share) {
    navigator.share({ text });
  } else {
    alert('Share not supported on this browser.');
  }
}
