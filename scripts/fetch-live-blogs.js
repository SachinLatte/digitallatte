const https = require('https');

function fetchUrl(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        let redirectUrl = res.headers.location;
        if (!redirectUrl.startsWith('http')) {
          redirectUrl = new URL(redirectUrl, url).href;
        }
        return resolve(fetchUrl(redirectUrl));
      }
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ statusCode: res.statusCode, data }));
    }).on('error', reject);
  });
}

async function scrapeLiveBlogs() {
  console.log('Fetching live blog page 1...');
  const res1 = await fetchUrl('https://www.digitallatte.in/digital-marketing-blog/');
  console.log('Page 1 Status:', res1.statusCode, 'Length:', res1.data.length);

  // Check pagination links
  const pageLinks = new Set();
  const linkRegex = /href=["'](https:\/\/www\.digitallatte\.in\/digital-marketing-blog\/[^"']*)["']/g;
  let m;
  while ((m = linkRegex.exec(res1.data)) !== null) {
    pageLinks.add(m[1]);
  }
  console.log('Links found on page 1:', Array.from(pageLinks));

  // Extract article links or blog post URLs from page 1
  const postRegex = /href=["'](https:\/\/www\.digitallatte\.in\/digital-marketing-blog\/([a-zA-Z0-9_-]+)\/?)["']/g;
  const posts = new Set();
  while ((m = postRegex.exec(res1.data)) !== null) {
    if (!m[2].startsWith('page') && !m[2].startsWith('category') && !m[2].startsWith('tag')) {
      posts.add(m[2]);
    }
  }
  console.log('Extracted unique post slugs from page 1:', Array.from(posts));

  // Check pagination: page/2/, page/3/, etc.
  let page = 2;
  while (page <= 10) {
    const pageUrl = `https://www.digitallatte.in/digital-marketing-blog/page/${page}/`;
    try {
      const resP = await fetchUrl(pageUrl);
      if (resP.statusCode !== 200) {
        console.log(`Page ${page} returned ${resP.statusCode}, ending pagination.`);
        break;
      }
      let foundOnPage = 0;
      let pm;
      const pPostRegex = /href=["'](https:\/\/www\.digitallatte\.in\/digital-marketing-blog\/([a-zA-Z0-9_-]+)\/?)["']/g;
      while ((pm = pPostRegex.exec(resP.data)) !== null) {
        if (!pm[2].startsWith('page') && !pm[2].startsWith('category') && !pm[2].startsWith('tag')) {
          if (!posts.has(pm[2])) {
            posts.add(pm[2]);
            foundOnPage++;
          }
        }
      }
      console.log(`Page ${page}: found ${foundOnPage} new posts. Total so far: ${posts.size}`);
      if (foundOnPage === 0) break;
      page++;
    } catch (e) {
      console.log(`Page ${page} error:`, e.message);
      break;
    }
  }

  console.log('Total live blog posts found across all pages:', posts.size);
  console.log('All live blog slugs:', Array.from(posts));
}

scrapeLiveBlogs().catch(console.error);
