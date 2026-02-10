const express = require("express")
const fs = require("fs").promises;

const app = express();

app.get("/callback", (req, res) => {
    setTimeout(() => {
      try {
        res.json({ id: "n01736775", name: "Ashley Atento" });
      } catch {
        res.status(500).json({ error: "Callback error" });
      }
    }, 1000);
  });

function getDataPromise() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            try {
                const data = { id: "n01736775", name: "Ashley Atento" };
                resolve(data);
            } catch (err) {
                reject(err);
            }
        }, 1000);
    });
}

app.get('/promise', (req, res) => {
    getDataPromise()
    .then((data) => res.json(data))
    .catch(() => res.status(500).json({error: "Promise error"}));
});

app.get('/async', async(req, res) => {
    try {
        const data = await getDataPromise();
        res.json(data);
    } catch {
        res.status(500).json({error: "Async error"});
    }
});

app.get ('/file', async(req,res) => {
    try {
        const content = await fs.readFile("file.txt", "utf-8");
        res.send(content);
    } catch {
        res.status(500).json({error: "file error"})
    }
});

function simulateDelay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

app.get('/chain', async (req, res) => {
    try {
        const steps = [];

        await simulateDelay(500);
        steps.push("Login complete");
        console.log("Login complete");

        await simulateDelay(500);
        steps.push("Fetched user data");
        console.log("Fetched user data");
        
        await simulateDelay(500);
        steps.push("Rendered UI");
        console.log("Rendered UI");
        
        res.json({ steps });
    } catch {
        res.status(500).json({ error: "chain error" });
    }
});
    

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000')
})