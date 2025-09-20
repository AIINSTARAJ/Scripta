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
           
    // Handle download with enhanced PDF styling
    downloadBtn.addEventListener("click", () => {
      const data = JSON.parse(downloadBtn.dataset.article);
         
      const wrapper = `
        <div style="
          font-family: 'Georgia', 'Times New Roman', serif; 
          line-height: 1.8; 
          color: #2c3e50; 
          max-width: 800px; 
          margin: 0 auto;
          background: #ffffff;
          padding: 0;
        ">
          <!-- Header Section -->
          <header style="
            background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
            color: white;
            padding: 40px 60px;
            text-align: center;
            margin: 0 0 40px 0;
            box-shadow: 0 4px 20px rgba(0,0,0,0.1);
          ">
            <div style="margin: 0 auto 20px; text-align: center;">
              <img src="../img/logo.png" alt="Scripta Logo" style="
                width: 64px;
                height: 64px;
                border-radius: 16px;
                box-shadow: 0 8px 32px rgba(255,255,255,0.2);
                background: rgba(255,255,255,0.1);
                padding: 8px;
              "/>
            </div>
            <h1 style="
              margin: 0 0 10px 0;
              font-size: 32px;
              font-weight: 400;
              letter-spacing: 3px;
              text-transform: uppercase;
              text-shadow: 0 2px 4px rgba(0,0,0,0.3);
            ">Scripta</h1>
            <div style="
              height: 2px;
              width: 100px;
              background: rgba(255,255,255,0.5);
              margin: 0 auto;
            "></div>
          </header>

          <!-- Article Title Section -->
          <div style="padding: 0 60px; margin-bottom: 40px;">
            <h1 style="
              font-size: 36px;
              font-weight: 400;
              line-height: 1.3;
              color: #1a1a1a;
              margin: 0 0 30px 0;
              padding: 0 0 20px 0;
              border-bottom: 3px solid #3498db;
              text-align: left;
            ">${data.title}</h1>

            <!-- Meta Information -->
            <div style="
              background: #f8f9fc;
              padding: 25px 30px;
              border-radius: 12px;
              border-left: 5px solid #3498db;
              margin-bottom: 40px;
              box-shadow: 0 2px 10px rgba(0,0,0,0.05);
            ">
              <div style="display: flex; flex-wrap: wrap; gap: 30px; align-items: center;">
                <div style="display: flex; align-items: center;">
                  <span style="
                    background: #3498db;
                    color: white;
                    padding: 6px 12px;
                    border-radius: 20px;
                    font-size: 12px;
                    font-weight: 600;
                    text-transform: uppercase;
                    margin-right: 10px;
                    letter-spacing: 1px;
                  ">Author</span>
                  <span style="font-weight: 600; color: #2c3e50; font-size: 16px;">${data.author}</span>
                </div>
                
                <div style="display: flex; align-items: center;">
                  <span style="
                    background: #27ae60;
                    color: white;
                    padding: 6px 12px;
                    border-radius: 20px;
                    font-size: 12px;
                    font-weight: 600;
                    text-transform: uppercase;
                    margin-right: 10px;
                    letter-spacing: 1px;
                  ">Date</span>
                  <span style="font-weight: 600; color: #2c3e50; font-size: 16px;">${data.date}</span>
                </div>
                
                <div style="display: flex; align-items: center;">
                  <span style="
                    background: #e74c3c;
                    color: white;
                    padding: 6px 12px;
                    border-radius: 20px;
                    font-size: 12px;
                    font-weight: 600;
                    text-transform: uppercase;
                    margin-right: 10px;
                    letter-spacing: 1px;
                  ">Read Time</span>
                  <span style="font-weight: 600; color: #2c3e50; font-size: 16px;">${data.readTime}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Article Content -->
          <div style="padding: 0 60px; margin-bottom: 60px;">
            <div style="
              font-size: 18px;
              line-height: 1.8;
              color: #2c3e50;
              text-align: justify;
            ">
              ${data.html
                .replace(/<h1[^>]*>/g, '<h1 style="font-size: 32px; font-weight: 600; color: #1a1a1a; margin: 40px 0 20px 0; padding-top: 20px; border-top: 2px solid #ecf0f1;">')
                .replace(/<h2[^>]*>/g, '<h2 style="font-size: 28px; font-weight: 500; color: #2c3e50; margin: 35px 0 15px 0; padding-left: 15px; border-left: 4px solid #3498db;">')
                .replace(/<h3[^>]*>/g, '<h3 style="font-size: 24px; font-weight: 500; color: #34495e; margin: 30px 0 12px 0;">')
                .replace(/<h4[^>]*>/g, '<h4 style="font-size: 20px; font-weight: 500; color: #34495e; margin: 25px 0 10px 0;">')
                .replace(/<h5[^>]*>/g, '<h5 style="font-size: 18px; font-weight: 600; color: #34495e; margin: 20px 0 8px 0;">')
                .replace(/<h6[^>]*>/g, '<h6 style="font-size: 16px; font-weight: 600; color: #34495e; margin: 18px 0 6px 0;">')
                .replace(/<p[^>]*>/g, '<p style="margin: 0 0 20px 0; text-indent: 0; font-size: 18px; line-height: 1.8;">')
                .replace(/<blockquote[^>]*>/g, '<blockquote style="background: #f8f9fc; border-left: 5px solid #3498db; padding: 20px 25px; margin: 25px 0; font-style: italic; font-size: 20px; color: #2c3e50; border-radius: 0 8px 8px 0;">')
                .replace(/<code[^>]*>/g, '<code style="background: #2c3e50; color: #ffffff; padding: 3px 8px; border-radius: 4px; font-family: \'Monaco\', \'Consolas\', monospace; font-size: 16px;">')
                .replace(/<pre[^>]*>/g, '<pre style="background: #2c3e50; color: #ffffff; padding: 20px; border-radius: 8px; margin: 20px 0; overflow-x: auto; font-family: \'Monaco\', \'Consolas\', monospace; font-size: 14px; line-height: 1.5;">')
                .replace(/<ul[^>]*>/g, '<ul style="margin: 20px 0; padding-left: 30px;">')
                .replace(/<ol[^>]*>/g, '<ol style="margin: 20px 0; padding-left: 30px;">')
                .replace(/<li[^>]*>/g, '<li style="margin: 8px 0; font-size: 18px; line-height: 1.7;">')
                .replace(/<a[^>]*>/g, '<a style="color: #3498db; text-decoration: none; font-weight: 600; border-bottom: 1px solid #3498db;">')
                .replace(/<strong[^>]*>/g, '<strong style="font-weight: 700; color: #1a1a1a;">')
                .replace(/<em[^>]*>/g, '<em style="font-style: italic; color: #2c3e50;">')
                .replace(/<img([^>]*)>/g, '<div style="text-align: center; margin: 30px 0;"><img$1 style="max-width: 100%; height: auto; border-radius: 8px; box-shadow: 0 4px 20px rgba(0,0,0,0.1);"></div>')
                .replace(/<hr[^>]*>/g, '<hr style="border: none; height: 2px; background: linear-gradient(90deg, transparent, #3498db, transparent); margin: 40px 0;">')
              }
            </div>
          </div>

          <!-- Footer Section -->
          <footer style="
            background: linear-gradient(135deg, #34495e 0%, #2c3e50 100%);
            color: white;
            padding: 40px 60px;
            text-align: center;
            margin-top: 60px;
          ">
            <div style="
              height: 2px;
              width: 100px;
              background: rgba(255,255,255,0.3);
              margin: 0 auto 20px;
            "></div>
            
            <p style="
              margin: 0 0 10px 0;
              font-size: 14px;
              opacity: 0.9;
              font-weight: 500;
              letter-spacing: 1px;
            ">⚖️ This PDF is generated legally for personal use only</p>
            
            <p style="
              margin: 0;
              font-size: 12px;
              opacity: 0.7;
              font-style: italic;
            ">Generated by Scripta • ${new Date().toLocaleDateString()}</p>
          </footer>
        </div>
      `;
         
      html2pdf()
        .from(wrapper)
        .set({
          margin: [15, 15, 15, 15],
          filename: `Scripta_${data.title.replace(/[^a-z0-9]/gi, "_").substring(0, 50)}.pdf`,
          html2canvas: { 
            scale: 2,
            useCORS: true,
            letterRendering: true,
            allowTaint: true,
            backgroundColor: '#ffffff'
          },
          jsPDF: { 
            unit: "mm", 
            format: "a4", 
            orientation: "portrait",
            compressPDF: true
          }
        })
        .save();
    });
});