const {readdata,writedata}=require("./helper")
const express=require("express")
const port=3000;
const app=express();
app.use(express.json());

app.get("/user",(req,res,next)=>
{
    let users=readdata();
    return res.status(200).json(users)
})

app.post("/user",(req,res,next)=>
{
    const {name,age,email}=req.body 
    let users=readdata();
    if (!name || !email || !age) {
    return res.status(400).json({ message: "Name, email, and age are required." });
    }
     const user=users.find((ele)=> 
        { return ele.email===email })
     if(user)
     {
        return res.status(409).json({message:"Email already exists."})
     }
     else
     {
        let id = users.length > 0 ? users[users.length - 1].id + 1 : 1;
        users.push({id,name,email,age})
         writedata(users) 
         return res.status(201).json({message:"user add successfuly"})
     }
})


app.get("/user/getByname",(req,res,next)=>
{
    const name=req.query.name;
    let users=readdata();
    if (!name)
    {
         return res.status(409).json({message:"name is requied"})
    }
    const user=users.find((ele)=>
    {
        return ele.name===name
    })
    if(user)
    {
         return res.status(200).json(user)
    }   
    else
    {
         return res.status(409).json({message:"user not found."})
    }
})

app.get("/user/filter",(req,res,next)=>
{
    const minage=req.query.minage
    if(!minage)
    {
        return res.status(409).json({message:"minage is requied"})   
    }
    let users=readdata();
    const user=users.filter((ele)=>
    {
        return ele.age>=minage 
    })
    if(user.length>0)
    {
        return res.status(200).json(user)
    }
    else
    {
         return res.status(409).json({message:"user not found."})
    }
})


app.get("/user/:id",(req,res,next)=>
{
    let users=readdata();
    const id=Number(req.params.id)
    const user=users.find((ele)=>
    {
        return ele.id===id 
    })
    if(user)
    {
        return res.status(200).json(user)
    }
    else
    {
        return res.status(409).json({message:"user not found."})
    }
})

app.patch("/user/:id",(req,res,next)=>
{
    let{name,age,email}=req.body
    let id=Number(req.params.id)
    if(isNaN(id))
    {
         return res.end(JSON.stringify({message:"id is reqired"}))
    }
    let users=readdata();
    const user=users.find((ele)=>
    {
        return ele.id===id
    })
    if(user)
    {
        if(name)
        {
            user.name=name
        }
        if(age)
        {
            user.age=age
        }
        if(email)
        {
            const E_exit=users.find((ele)=>
            {
                return ele.email==email
            })
            if(E_exit)
            {
                return res.status(409).json({message:"emil is exit"}) 
            }
            else
            {
                user.email=email
            }
        }
        writedata(users)
        return res.status(201).json({message:"user updated successfuly"})
    }
    else
    {
        return res.status(409).json({message:"user not found"}) 
    }
})


app.delete("/user{/:id}",(req,res,next)=>
{
    let id=Number(req.params.id)
    let users=readdata();
    if(isNaN(id))
    {
         return res.end(JSON.stringify({message:"id is reqired"}))
    }
    const user=users.filter((ele)=>
    {
        return ele.id!=id
    })
    if(users.length==user.length)
    {
        return res.status(409).json({message:"user not found"}) 
    }
    else
    {
        writedata(user)
        return res.status(201).json({message:"user deleted successfuly"})
    }
    
})


app.all("{/*dumy}",(req,res,next)=>
{
    return res.status(409).json({message:"invalid routing"})
})
app.listen(port,()=>
{
    console.log(`server is running on port ${port}`);
    
})