// ============================================================
//  Locker Tracker — configuration
// ============================================================
// Paste your Google OAuth *Client ID* below. See SETUP.md for
// the 5-minute walkthrough of how to create one for free.
//
// It looks like:  1234567890-abc123def456.apps.googleusercontent.com
// ------------------------------------------------------------
window.LOCKER_CONFIG = {
  GOOGLE_CLIENT_ID: "PASTE_YOUR_CLIENT_ID_HERE",

  // Name of the folder created in the user's Drive to hold their data.
  APP_FOLDER_NAME: "Locker Tracker Data",

  // Name of the single JSON file that stores all lockers/items.
  DATA_FILE_NAME: "locker-tracker-data.json"
};
