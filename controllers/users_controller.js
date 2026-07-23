const User = require('../models/user.js')
module.exports.profile = async function(req,res){
  //  res.end('<h1>User Profile</h1>')
    const profile_user = await User.findById(req.params.id);
  return res.render('user_profile',{
      title : "profile",
      profile_user : profile_user
  })
};
module.exports.update = async function (req, res) {
  try {
    if (req.user.id !== req.params.id) {
      return res.status(403).send("Forbidden");
    }

    await User.findByIdAndUpdate(req.params.id, {
      name: req.body.name,
      email: req.body.email,
    });

    return res.redirect(req.get("Referrer") || "/");
  } catch (err) {
    console.log("Error in updating profile", err);
    return res.redirect("/");
  }
};
// render the sign up page
module.exports.signUp= function(req,res){
  if(req.isAuthenticated()){
    return res.redirect('/users/profile');
  }
 return   res.render('user_sign_up',{
  title :" codeial | Sign Up"
 })
};
// render the sign in page
module.exports.signIn= function(req,res){
      if (req.isAuthenticated()) {
        return res.redirect("/users/profile");
      }
 return   res.render('user_sign_In',{
  title :" codeial | Sign In"
 });
};
 // get the sign up data
 
 module.exports.create= async function(req,res){
  try{
    if(req.body.password !== req.body.confirm_password){
      return res.redirect('back');
    }
    const user = await User.findOne({email : req.body.email});
    if(!user){
      await User.create({
        name: req.body.name,
        email: req.body.email,
        password: req.body.password,
      });
      return res.redirect('/users/sign-in');
    }
   return res.redirect(req.get("Referrer") || "/");
  }catch(err){
      console.log('Error', err);
      return res.redirect(req.get("Referrer") || "/");
  }   
 }
  module.exports.createSesson= function(req,res){
       return res.redirect('/');    
 }

 module.exports.destroySession = function(req,res,next){
     req.logout(function(err){
      if(err){
          return next(err);
      }
        return res.redirect("/");
     });
 }