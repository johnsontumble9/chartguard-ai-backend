document.getElementById("analyze").onclick = async () => {
  document.getElementById("result").textContent = "Analyzing chart...";

  chrome.tabs.captureVisibleTab(null, { format: "png" }, async (img) => {

    const payload = {
      image: img,
      timeframe: document.getElementById("timeframe").value,
      tradeType: document.getElementById("tradeType").value
    };

    try {
      const res = await fetch("http://localhost:5000/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      document.getElementById("result").textContent = data.result;

    } catch (err) {
      document.getElementById("result").textContent = "Backend not running!";
    }
  });
};
