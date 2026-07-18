const User = require('../models/user.js')
module.exports.profile = function(req,res){
  //  res.end('<h1>User Profile</h1>')
  return res.render('user_profile',{
      title : "profile"
  })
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
    return res.redirect('back');
  }catch(err){
      console.log('Error', err);
      return res.redirect('back');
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