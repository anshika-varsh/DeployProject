require('dotenv').config()
const express=require('express');
const app=express();
const port=process.env.PORT || 3000

app.get('/',(req,res)=>{
    res.send("Hello World");
})
app.get('/api/jokes',(req,res)=>{
    const jokes=[
        {
            id:1,
            joke:"Why don't scientists trust atoms? Because they make up everything!"
        },
        {
            id:2,
            joke:"Why did the scarecrow win an award? Because he was outstanding in his field!"
        
        },
        {
            id:3,
            joke:"Why don't skeletons fight each other? They don't have the guts!"
        },
        {
            id:4,
            joke:"Why did the bicycle fall over? Because it was two-tired!"
        },
        {
            id:5,
            joke:"Why did the tomato turn red? Because it saw the salad dressing!"
        }
    ]
    res.send(jokes);
})
app.listen(port,()=>{
    console.log(`Server is listeing at ${port}`);
})