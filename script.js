const quotesList = document.getElementById('quotes-list');
const modal = document.getElementById('detail-modal');
const detailContent = document.getElementById('quote-detail');
const closeBtn = document.querySelector('.close-btn');


fetch("https://api.allorigins.win/get?url=" + encodeURIComponent("https://zenquotes.io/api/quotes"))
  .then(res => res.json())
  .then(data => {
    const quotes = JSON.parse(data.contents);
    quotes.forEach(element => {
        const li = document.createElement('li');
                    li.className = 'quote-item';
                    const previewText = element.q.length > 100 ? element.q.substring(0, 100) + '...' : element.q;
                    li.innerHTML = `
                        <p class="quote-preview">${previewText}</p>
                        <p class="author-preview">${element.a}</p>
                    `;
                    li.addEventListener('click', () => showQuoteDetails(element));
                    quotesList.appendChild(li);
    });
  });   
// Show detailed view in modal
        function showQuoteDetails(quoteObj) {
            detailContent.innerHTML = `
                ${quoteObj.h}
            `;
            modal.style.display = 'flex';
        }

        // Close modal
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });

        // Close modal on outside click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });