const array_messages = [];

document.getElementById("sendBtn").addEventListener("click", writeMessage);


function writeMessage() {
  const searchInput = document.getElementById("input");
  const message = searchInput.value;
  if (!message) return;

  array_messages.push(message);

  const msgEl = document.createElement("div");
  msgEl.style.backgroundColor = '#d9fdd3';
  msgEl.style.padding = '10px'
  msgEl.style.borderRadius = '10px'
  msgEl.style.marginBottom = '1rem'
  msgEl.style.width = 'fit-content'

  const timeSpan = document.createElement('div')

  const time = new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: '2-digit'
  });

  timeSpan.textContent = time

  msgEl.textContent = array_messages.at(-1);


  msgEl.appendChild(timeSpan)
  document.getElementById("aa").appendChild(msgEl);

  searchInput.value = "";
}



