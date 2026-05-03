// Common function to fetch and display data
async function loadData(url, containerId, template = (item) => `<li>${item.question || item.title || item.tip || item.problem}</li>`) {
  try {
    const res = await fetch(url);
    const data = await res.json();
    const container = document.getElementById(containerId);
    container.innerHTML = data.map(template).join('');
  } catch (err) {
    console.error('Load error:', err);
  }
}

// Add form handler
function setupForm(formId, url) {
  document.getElementById(formId).addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    if (data.options) data.options = data.options.split(',');
    
    await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    e.target.reset();
    loadData(url.replace('POST', 'GET'), formId.replace('form', 'list')); // Reload
  });
}
