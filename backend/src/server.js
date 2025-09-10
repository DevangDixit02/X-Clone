import expres from 'express';

const app = expres();

app.listen(5001, () => {
    console.log('Server running on port 5001');
});

