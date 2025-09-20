document.addEventListener("DOMContentLoaded", () => {
    const downloadBtn = document.getElementById("downloadBtn");
  
    // Request article data from the content script
    chrome.tabs.query({ active: true, currentWindow: true }, ([tab]) => {
        chrome.scripting.executeScript(
          {
            target: { tabId: tab.id },
            files: ["Scripts/core.js"],
          },
          () => {
            chrome.tabs.sendMessage(tab.id, { action: "getArticleData" }, (data) => {
              if (chrome.runtime.lastError) {
                console.error("Messaging error:", chrome.runtime.lastError.message);
                return;
              }
      
              if (data) {
                document.getElementById("title").innerText = data.title;
                document.getElementById("author").innerText = data.author;
                document.getElementById("date").innerText = data.date;
                document.getElementById("readtime").innerText = data.readTime;
      
                downloadBtn.dataset.article = JSON.stringify(data);
              }
            });
          }
        );
      });
      
  
    // Handle download
    downloadBtn.addEventListener("click", () => {
      const data = JSON.parse(downloadBtn.dataset.article);
  
      const wrapper = `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <header style="text-align:center; margin-bottom: 20px;">
            <img src="../img/logo.png" alt="Logo" width="50"/>
            <h2 style="margin: 5px 0;">Medium PDF Converter</h2>
            <hr/>
          </header>
  
          <h1>${data.title}</h1>
          <p><b>Author:</b> ${data.author} | <b>Date:</b> ${data.date} | <b>Read time:</b> ${data.readTime}</p>
          <hr/>
          ${data.html}
  
          <footer style="text-align:center; margin-top: 40px; font-size: 12px; color: gray;">
            <hr/>
            <p>⚖️ This PDF is generated legally for personal use only.</p>
          </footer>
        </div>
      `;
  
      html2pdf()
        .from(wrapper)
        .set({
          margin: 10,
          filename: `MediumPDF_${data.title.replace(/[^a-z0-9]/gi, "_")}.pdf`,
          html2canvas: { scale: 2 },
          jsPDF: { unit: "mm", format: "a4", orientation: "portrait" }
        })
        .save();
    });
  });
  