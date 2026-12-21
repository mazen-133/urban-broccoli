function formatJSON() {
  const input = document.getElementById('json-input');
  const status = document.getElementById('json-status');
  try {
    const parsed = JSON.parse(input.value);
    input.value = JSON.stringify(parsed, null, 2);
    status.textContent = 'Valid JSON formatted successfully.';
    status.style.color = '#4ade80';
  } catch (err) {
    status.textContent = 'Invalid JSON: ' + err.message;
    status.style.color = '#f87171';
  }
}

function minifyJSON() {
  const input = document.getElementById('json-input');
  const status = document.getElementById('json-status');
  try {
    const parsed = JSON.parse(input.value);
    input.value = JSON.stringify(parsed);
    status.textContent = 'JSON minified.';
    status.style.color = '#4ade80';
  } catch (err) {
    status.textContent = 'Invalid JSON: ' + err.message;
    status.style.color = '#f87171';
  }
}

function generatePassword() {
  const length = document.getElementById('pass-length').value;
  const charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+';
  let password = '';
  const array = new Uint32Array(length);
  window.crypto.getRandomValues(array);
  for (let i = 0; i < length; i++) {
    password += charset[array[i] % charset.length];
  }
  document.getElementById('password-output').value = password;
}

window.onload = generatePassword;
