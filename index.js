import express from 'express'


const port = 3000;

const app = express();


app.get("/", (req, res) => {
    res.send("it is woking buddy");
})

app.get("/health", (req, res) => {
    res.send('health page is opened buddy');
})

app.listen(port, () => {
    console.log(`app is started on http://localhost:${port}`);
})