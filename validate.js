export function validateuser(username) {
  const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
  return usernameRegex.test(username);
}

export function Authenticate(email, password) {
  const Emailregex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const p = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

       const isEmailValid = Emailregex.test(email);
      const isPasswordValid = p.test(password);
fetch('https://example.com/api/authenticate', {
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ email, password }),
})
.then(response => response.json())
.then(data => {
  console.log('Success:', data);
})
.catch((error) => {
  console.error('Error:', error);
});
    return isEmailValid && isPasswordValid;
}
