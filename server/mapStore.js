const sessions = new Map();

export async function list() {
    const now = new Date();
    return [...sessions.values()].filter((session) => session.expires > now);
}

export async function set(name, value, expires) {
    sessions.set(name, { name, value, expires });
}

export async function remove(name) {
    sessions.delete(name);
}

export async function clear() {
    sessions.clear();
}
