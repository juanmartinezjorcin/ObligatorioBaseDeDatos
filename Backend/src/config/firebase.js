// Inicializacion de Firebase Admin.
// Prioriza un JSON de service account si existe, y si no usa variables de entorno.

const fs = require('fs');
const path = require('path');
const { initializeApp, cert, getApps } = require('firebase-admin/app');
const { getAuth } = require('firebase-admin/auth');

function loadServiceAccount() {
  const jsonPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH
    ? path.resolve(process.env.FIREBASE_SERVICE_ACCOUNT_PATH)
    : path.resolve(__dirname, '..', '..', 'firebase-service-account.json');

  if (fs.existsSync(jsonPath)) {
    return require(jsonPath);
  }

  const serviceAccount = {
    projectId: process.env.FIREBASE_PROJECT_ID,
    privateKeyId: process.env.private_key_id,
    privateKey: process.env.private_key?.replace(/\\n/g, '\n'),
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL || process.env.client_email,
  };

  const missingFields = Object.entries(serviceAccount)
    .filter(([, value]) => !value)
    .map(([key]) => key);

  if (missingFields.length > 0) {
    throw new Error(
      `Faltan credenciales de Firebase: no existe el JSON en ${jsonPath} y faltan variables de entorno: ${missingFields.join(', ')}`
    );
  }

  return serviceAccount;
}

if (!getApps().length) {
  initializeApp({
    credential: cert(loadServiceAccount()),
  });
}

module.exports = { getAuth };
