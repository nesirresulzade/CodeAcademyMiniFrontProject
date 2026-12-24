function readList(key) {
    try {
        const items = JSON.parse(localStorage.getItem(key));
        return Array.isArray(items) ? items : [];
    } catch {
        return [];
    }
}

function saveList(key, items) {
    try {
        localStorage.setItem(key, JSON.stringify(items));
        return true;
    } catch {
        return false;
    }
}
