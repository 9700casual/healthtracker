const fs = require('fs');
const path = require('path');

const outPath = path.join(__dirname, 'firebase-config.js');
const rawJson = process.env.FIREBASE_CONFIG_JSON;
const apiKey = process.env.FIREBASE_API_KEY;
const projectId = process.env.FIREBASE_PROJECT_ID;

if (rawJson && rawJson.trim()) {
    fs.writeFileSync(
        outPath,
        '// Generated during Vercel build from FIREBASE_CONFIG_JSON\n' +
        'window.DEFAULT_FIREBASE_CONFIG_RAW = ' + JSON.stringify(rawJson) + ';\n'
    );
    console.log('Generated firebase-config.js from FIREBASE_CONFIG_JSON');
} else if (apiKey && projectId) {
    const cfg = {
        apiKey: apiKey.trim(),
        authDomain: (process.env.FIREBASE_AUTH_DOMAIN || `${projectId.trim()}.firebaseapp.com`).trim(),
        projectId: projectId.trim(),
        storageBucket: (process.env.FIREBASE_STORAGE_BUCKET || `${projectId.trim()}.firebasestorage.app`).trim(),
        messagingSenderId: (process.env.FIREBASE_MESSAGING_SENDER_ID || '').trim(),
        appId: (process.env.FIREBASE_APP_ID || '').trim()
    };
    fs.writeFileSync(
        outPath,
        '// Generated during Vercel build from FIREBASE_* env vars\n' +
        'window.DEFAULT_FIREBASE_CONFIG = ' + JSON.stringify(cfg) + ';\n'
    );
    console.log('Generated firebase-config.js from individual FIREBASE_* env vars');
} else if (!fs.existsSync(outPath)) {
    fs.writeFileSync(
        outPath,
        '// Optional: set FIREBASE_CONFIG_JSON in Vercel Environment Variables or configure via Database & Sky\n'
    );
    console.log('Created placeholder firebase-config.js');
} else {
    console.log('Keeping existing firebase-config.js');
}
