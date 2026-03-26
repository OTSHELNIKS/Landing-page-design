const CLIENT_CREDENTIALS = 'MDE5Yzk5YTQtMzFmMC03YmVmLWI0NGItMTdlZTEwMjRjYmVmOjRiMWJkMzFiLTNjNzYtNGMzMy1hNDIxLTFiZWYxYzBhNGE5Mg==';

let accessToken = '';

async function getAccessToken() {
  if (accessToken) return accessToken;
  
  const res = await fetch('/api/gigachat-oauth/api/v2/oauth', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'Authorization': `Basic ${CLIENT_CREDENTIAL
