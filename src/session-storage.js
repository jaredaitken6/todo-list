// checking to see if browser storage is available
function storageAvailable(type) {
  let storage;
  try {
    storage = window[type];
    const x = "__storage_test__";
    storage.setItem(x, x);
    storage.removeItem(x);
    return true;
  } catch (e) {
    return (
      e instanceof DOMException &&
      e.name === "QuotaExceededError" &&
      storage &&
      storage.length !== 0
    );
  }
}

const ACTIVE_FOLDER_KEY = "activeFolder";

export function getActiveFolder() {
    // checks if the browser has localStorage
    if (!storageAvailable("sessionStorage")) return null;

    const rawData = sessionStorage.getItem(ACTIVE_FOLDER_KEY);
    // Returns empty array on a user's first visit, or the parsed array if data exists
    return rawData ? JSON.parse(rawData) : [];
}

export function setActiveFolder(activeFolder) {
    sessionStorage.setItem("activeFolder", JSON.stringify(activeFolder));
    console.log('IS THIS ACTIVE FOLDER ID?????');
    console.log(typeof activeFolder);
}