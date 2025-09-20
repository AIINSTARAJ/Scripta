chrome.runtime.onInstalled.addListener(() => {    
    chrome.contextMenus.create({
      id: "downloadArticle",
      title: "📥 Download Article as PDF",
      contexts: ["page"]
    });
  });
  
  chrome.contextMenus.onClicked.addListener((info, tab) => {
    if (info.menuItemId === "downloadArticle") {
      chrome.action.openPopup();
    }
  });


  