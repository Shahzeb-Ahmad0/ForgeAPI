import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import Api from "./models/api.js";
import ExpressError from "./utils/ExpressError.js"
import session from "express-session";
import User from "./models/user.js";
import passport from "passport";
import LocalStrategy from "passport-local";
import userJoiSchema from "./utils/joiSchema.js";

const app = express();

app.use(express.json());
app.use(cors());
app.use(express.urlencoded({extended:true}));
app.use(session({
  secret:"mysupersecretcode",
  resave:false,
  saveUninitialized:true,
  cookie:{
    expires:Date.now() + 7*24*60*60*1000,
    maxAge:7*24*60*60*1000,
    httpOnly:true,
  }
}));


app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());



app.post("/api/signup",async (req,res,next)=> {

  let {error} = userJoiSchema.validate(req.body);

  if (error) {
    const msg = error.details.map(el => el.message).join(", ");
    return next(new ExpressError(400, msg));
  }

  try{
    let { username, email, password} = req.body;
    let newUser  = new User({
      email : email,
      username : username,
    });

    let user = await User.register(newUser,password);

    req.login(user,(err)=> {
      if(err) {
          return next(err);
      }
      
      res.json({ 
          success:true,
          message:"User Recieved",
      })
    })
  }
  catch(e) {
    return next(e);
  }
})

app.post("/api/login", (req, res, next) => {
  passport.authenticate("local", (err, user) => {

    if (err) return next(err);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid username or password",
      });
    }

    req.login(user, (err) => {
      if (err) return next(err);

      return res.json({
        success: true,
        message: "Access Granted",
      });
    });

  })(req, res, next);

});


app.post('/api/logout',(req,res,next)=> {
  if(!req.user) {
    return next(new ExpressError(401,"Invalid request"))
  }

  req.logout((err)=> {
    if(err) {
      return next(err);
    }

    res.json({
      success:true,
      message:"Sucessfully logout"
    })
  })
})


app.get('/api/auth',(req,res)=>{
  if(req.isAuthenticated()) {
    res.json({
      loggedIn:true,
      message:"authenticated"
    })
  }
  else {
    res.json({
      loggedIn:false,
      message:"unauthenticated"
    })
  }
})


app.get("/api/dashboard",(req,res)=> {
  if(!req.isAuthenticated()) {
    res.json({
      success:false,
      message:"unauthenticated"
    })
  }
  else {
    let userData = req.user;
    res.json({
      success:true,
      email:userData.email,
    })
  }
})



app.get("/api/home",async (req,res,next)=> {
  try {
    let apisData = await Api.find({});
    res.json(apisData);
  }
  catch(e) {
    next(new ExpressError(404,"Not Found"));
  }
})

app.post("/api/:id",async (req,res,next) => {

  if(!req.isAuthenticated()) {
    return next(new ExpressError(200,"unauthrized"));
  }

  try {
    let {id} = req.params;

    if(!id) {
      return next(new ExpressError(404,"Undefined"));
    }

    let api = await Api.findById(id);
    res.json(api);
  }
  catch(e) {
    next(new ExpressError(404,"database Error"))
  }
})

app.all("/*splat",(req,res)=> {
    res.status(404).json({
    success: false,
    message: "Route Not Found",
  });
} )

app.use((err,req,res,next) => {
  let {message,status=500} = err;

  res.status(status).json({
    success:false,
    message:message,
  });
})


const port = process.env.PORT || 8000;
app.listen(port,() => {
    console.log(`App is listening on port ${port}`);
})
