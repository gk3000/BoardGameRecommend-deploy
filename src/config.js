// const URL = `http://localhost:3040`;

const URL = window.location.href.includes('localhost')
  ? 'http://localhost:3040/api'
  : 'https://boardgamesadvisorbyadam.vercel.app/api';

export { URL };
