import express from "express";

const useMap = process.argv[2] === "map";
const store = await import(useMap ? "./mapStore.js" : "./dbStore.js");
const PORT = process.env.API_PORT || 3001;

const app = express();
app.use(express.json());

app.get("/api/sessions", async (req, res) => {
    res.json(await store.list());
});

app.post("/api/sessions", async (req, res) => {
    const { name, value = "", days = 1 } = req.body ?? {};

    if (!name) {
        return res.status(400).json({ error: "Name is required" });
    }

    const expires = new Date(Date.now() + Number(days) * 24 * 60 * 60 * 1000);
    await store.set(name, value, expires);
    res.status(201).json({ name, value, expires });
});

app.delete("/api/sessions/:name", async (req, res) => {
    await store.remove(req.params.name);
    res.json({ deleted: req.params.name });
});

app.delete("/api/sessions", async (req, res) => {
    await store.clear();
    res.json({ deleted: "all" });
});

app.listen(PORT, () => {
    console.log(`Session server (${useMap ? "Map" : "MySQL"}): http://localhost:${PORT}`);
});
