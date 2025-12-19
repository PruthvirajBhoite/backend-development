import express from 'express';
const app = express();
app.use(express.static('dist'));

app.get('/',(req,res) => {
    res.send('Server is ready');
});


//get  a list of 5 jokes
app.get('/api/jokes', (req, res) => {
    const jokes = [
        { id: 1, title: "Joke 1", content: "Why don’t skeletons fight? They don’t have the guts!" },
        { id: 2, title: "Joke 2", content: "I'm reading a book on anti-gravity. It's impossible to put down!" },
        { id: 3, title: "Joke 3", content: "Why did the scarecrow win an award? He was outstanding in his field!" },
        { id: 4, title: "Joke 4", content: "Why don’t eggs tell jokes? They’d crack each other up!" },
        { id: 5, title: "Joke 5", content: "I told my wife she was drawing her eyebrows too high. She looked surprised." }
    ];

    res.send(jokes);
});


const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`Serve at http://localhost:${port}`);
}
);