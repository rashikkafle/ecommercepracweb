const express =require ('express')
const app = express()
const usermodel = require('./models/mongo')

app.use(express.json())
app.use(express.urlencoded({extended :true}))

app.set('view engine','ejs')

 
app.get('/',(req,res)=>{
    res.render('index')
})

app.get('/deleteall',async (req,res)=>{
    const deletealldata = await usermodel.deleteMany({ })
    res.send(deletealldata)
}) 

app.get('/delete/:id',async (req,res)=>{
    const deletedata = await usermodel.findOneAndDelete({_id :req.params.id})
res.redirect('/show')
})
 
app.get('/show',async (req,res)=>{
let read =await usermodel.find()
 res.render('show',{username :read})

})

app.get('/edit/:id', async (req,res)=>{
    let edits = await usermodel.findOne({_id :req.params.id})
    res.render('edit',{username :edits})

})

app.post('/update/:id',async (req,res)=>{
    let {imageurl,name,email}=req.body
    await usermodel.findOneAndUpdate({_id:req.params.id},{imageurl,name,email},{new:true})
     res.redirect('/show')
})
app.post('/create',async(req,res)=>{
    let {name,email,imageurl}=req.body
 let create =await usermodel.create({
    name:name,
    email:email,
    imageurl:imageurl
})
res.redirect('/')
})
app.listen(3000)