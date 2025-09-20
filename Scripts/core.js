function getArticleData() {
    const title = document.querySelector("h1")?.innerText || "Untitled";
    const author = document.querySelector("meta[name='author']")?.content || document.querySelector("a[href*='@']")?.innerText || "Unknown";
    const date = document.querySelector("span[data-testid='storyPublishDate']")?.innerText || document.querySelector("time")?.innerText || "Unknown date";
    const readTime = document.querySelector("span[data-testid='storyReadTime']")?.innerText || "N/A";
    const content = document.querySelector("article")?.innerHTML || "<p>No content found</p>";
  
    return { title, author, date, readTime, html: content };
  }
  
  // Listen for popup requests
  chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
    if (msg.action === "getArticleData") {
      sendResponse(getArticleData());
      return true;
    }
  });
  