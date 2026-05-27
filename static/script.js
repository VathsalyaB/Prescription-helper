console.log("script.js loaded!");

// Remove placeholder display from output-type change
document.getElementById('output-type').addEventListener('change', function () {
  const display = document.getElementById('output-display');
  display.innerHTML = ""; // Clear content when user changes the option
});

document.getElementById('uploadForm').addEventListener('submit', async function (e) {
  e.preventDefault();

  const formData = new FormData(this);
  const outputType = formData.get('type');
  const display = document.getElementById('output-display');

  if (outputType === 'text') {
    try {
      const res = await fetch('http://127.0.0.1:5000/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();

      if (data.success) {
        display.innerHTML = `
          <h2>Simplified Text Summary</h2>
          <p>${data.summary.replace(/\n/g, '<br>')}</p>
        `;
      } else {
        display.innerHTML = `<p>Error: ${data.error}</p>`;
      }
    } catch (error) {
      console.error('Fetch failed:', error);
      display.innerHTML = `<p>Something went wrong. Please try again.</p>`;
    }
  } else if (outputType === 'visual') {
    display.innerHTML = "<h2>Visual Summary</h2><p>[Diagram or visual representation of the prescription]</p>";
  }else if (outputType === 'audio') {
  display.innerHTML = `
    <h2>Audio Summary</h2>
    <p>Reading the text aloud...</p>
  `;

  if (data.summary) {
    const utterance = new SpeechSynthesisUtterance(data.summary);
    console.log("Speaking: " + data.summary);
    speechSynthesis.speak(utterance);
  } else {
    display.innerHTML += `<p style="color:red;">No summary received to read aloud.</p>`;
  }
}

});
